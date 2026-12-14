const DEFAULT_MAX_CHUNK_CHARS = 7500;

export function chunkAcademicText(
  text: string,
  maxChunkChars = DEFAULT_MAX_CHUNK_CHARS
): string[] {
  const normalized = text.trim();
  if (normalized.length <= maxChunkChars) {
    return [normalized];
  }

  const paragraphs = normalized.split(/\n\s*\n/);
  const chunks: string[] = [];
  let current = "";

  for (const paragraph of paragraphs) {
    const trimmed = paragraph.trim();
    if (!trimmed) continue;

    if (trimmed.length > maxChunkChars) {
      if (current) {
        chunks.push(current.trim());
        current = "";
      }
      // Split oversized paragraph by sentence boundaries
      const sentences = trimmed.split(/(?<=[.!?])\s+/);
      let sentenceBuffer = "";
      for (const sentence of sentences) {
        if ((sentenceBuffer + " " + sentence).trim().length > maxChunkChars) {
          if (sentenceBuffer) chunks.push(sentenceBuffer.trim());
          sentenceBuffer = sentence.slice(0, maxChunkChars);
        } else {
          sentenceBuffer = sentenceBuffer
            ? `${sentenceBuffer} ${sentence}`
            : sentence;
        }
      }
      if (sentenceBuffer) {
        chunks.push(sentenceBuffer.trim());
      }
      continue;
    }

    if ((current + "\n\n" + trimmed).length > maxChunkChars) {
      if (current) chunks.push(current.trim());
      current = trimmed;
    } else {
      current = current ? `${current}\n\n${trimmed}` : trimmed;
    }
  }

  if (current.trim()) {
    chunks.push(current.trim());
  }

  return chunks;
}
