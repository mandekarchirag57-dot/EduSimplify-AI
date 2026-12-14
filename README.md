# EduSimplify AI

**Complex Concepts. Simple Understanding.**

An AI-powered educational web application built for **IBM SkillsBuild – AICTE 2026 (Problem Statement 19 / 24: Course Content Simplification Agent)**. EduSimplify AI transforms complex textbooks, research papers, lecture notes, and academic PDFs into clear explanations, practical examples, technical glossaries, and interactive quizzes using **IBM Granite 4.2 8B** via **OpenRouter**.

---

## Features

- **PDF Upload & Text Extraction:** Upload text-based academic PDFs up to **10 MB** (`pdfjs-dist`), with automatic validation and scanned/empty PDF detection.
- **Manual Text Input:** Large academic text editor with word/character counters and a one-click sample passage.
- **Three Adaptive Learning Levels:**
  - **Beginner:** Simple English, short sentences, everyday analogies, explains from basics.
  - **Intermediate:** Balanced explanations, defined technical terms, practical examples.
  - **Expert:** Detailed technical explanations, advanced terminology, full rigor.
- **Practical Real-World Examples:** Concrete scenarios grounded in the source material.
- **Technical Glossary:** Filterable terminology cards with simple definitions, explanations, and examples.
- **Interactive 5-Question Quiz:** Multiple-choice questions (4 options each), instant scoring, answer explanations, and retake support.
- **Results Dashboard & History:** Copy buttons for every section, full-notes copy, and local session history in the Dashboard.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS 4 + Lucide React icons
- **AI Platform & Model:** OpenRouter (`/chat/completions`) + IBM Granite 4.2 8B (`ibm-granite/granite-4.2-8b`)
- **PDF Processing:** `pdfjs-dist`
- **Validation:** Zod

---

## Project Structure

```text
src/
├── app/
│   ├── page.tsx                 # Landing Page
│   ├── dashboard/page.tsx       # Dashboard (Overview, History, Settings)
│   ├── workspace/page.tsx       # Learning Workspace (PDF + Manual Input)
│   ├── results/page.tsx         # Results Dashboard (Explanation, Examples, Glossary, Quiz)
│   ├── about/page.tsx           # About EduSimplify AI
│   └── api/
│       ├── extract-pdf/route.ts # Server-side PDF validation & text extraction
│       ├── simplify/route.ts    # Server-side IBM Granite simplification endpoint
│       └── health/route.ts      # OpenRouter + IBM Granite configuration status check
├── components/
│   ├── layout/                  # BrandLogo, Navbar, DashboardSidebar, DashboardShell
│   ├── workspace/               # LevelSelector, TextEditor, PdfDropzone
│   ├── results/                 # ExplanationSection, ExamplesSection, GlossarySection, QuizSection
│   └── ui/                      # CopyButton, LevelBadge
├── lib/
│   ├── ibm/                     # config.ts (OpenRouter config), granite.ts (chat API), prompts.ts
│   ├── pdf/                     # extract.ts (pdfjs-dist)
│   ├── schemas/                 # learning.ts (Zod schemas)
│   └── utils/                   # chunker.ts, quiz.ts, storage.ts
├── types/
│   └── learning.ts              # Shared TypeScript interfaces
└── __tests__/
    └── core.test.ts             # Unit tests
```

---

## Setup & Running Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure OpenRouter & IBM Granite Credentials
Copy `.env.example` to `.env.local` (already created in this workspace) and add your OpenRouter API key:

```env
OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
IBM_GRANITE_MODEL_ID=ibm-granite/granite-4.2-8b
```

- **API Key:** Create an API key in your OpenRouter account dashboard (`https://openrouter.ai/keys`).
- **Base URL:** `https://openrouter.ai/api/v1` (calls `POST /chat/completions`).
- **Model ID:** `ibm-granite/granite-4.2-8b`.

> **Security Note:** `.env.local` is listed in `.gitignore` and is never exposed to browser code.

### 3. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Run Tests, Linter, and Production Build
```bash
npm test
npm run lint
npm run build
```
*(Note: On restricted Windows environments where Turbopack junction points are blocked, use `npx next build --webpack`.)*
