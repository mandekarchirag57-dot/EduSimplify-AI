import type { LearningSession } from "@/types/learning";

const HISTORY_KEY = "edusimplify_learning_history_v1";
const ACTIVE_SESSION_KEY = "edusimplify_active_session_v1";

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function getLearningHistory(): LearningSession[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLearningSession(session: LearningSession): void {
  if (!isBrowser()) return;
  try {
    const existing = getLearningHistory().filter((item) => item.id !== session.id);
    const updated = [session, ...existing].slice(0, 30);
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    window.localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function getActiveSession(): LearningSession | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(ACTIVE_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as LearningSession;
  } catch {
    return null;
  }
}

export function setActiveSession(session: LearningSession): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function getSessionById(id: string): LearningSession | null {
  const history = getLearningHistory();
  return history.find((item) => item.id === id) ?? null;
}

export function updateSessionQuizScore(
  sessionId: string,
  correct: number,
  total: number
): LearningSession | null {
  if (!isBrowser()) return null;
  const history = getLearningHistory();
  let updatedSession: LearningSession | null = null;

  const updatedHistory = history.map((item) => {
    if (item.id !== sessionId) return item;
    updatedSession = {
      ...item,
      quizScore: {
        correct,
        total,
        submittedAt: new Date().toISOString(),
      },
    };
    return updatedSession;
  });

  if (updatedSession) {
    try {
      window.localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
      const active = getActiveSession();
      if (active?.id === sessionId) {
        window.localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(updatedSession));
      }
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  return updatedSession;
}

export function deleteLearningSession(sessionId: string): void {
  if (!isBrowser()) return;
  try {
    const updated = getLearningHistory().filter((item) => item.id !== sessionId);
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    const active = getActiveSession();
    if (active?.id === sessionId) {
      window.localStorage.removeItem(ACTIVE_SESSION_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function clearLearningHistory(): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(HISTORY_KEY);
    window.localStorage.removeItem(ACTIVE_SESSION_KEY);
  } catch {
    // Ignore storage errors
  }
}
