export function normalizeAnswer(str) {
  return String(str)
    .toLowerCase()
    .trim()
    .replace(/^the\s+/, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function checkAnswer(userInput, acceptedAnswers) {
  if (!userInput) return false;
  const accepted = Array.isArray(acceptedAnswers) ? acceptedAnswers : [acceptedAnswers];
  const normalizedInput = normalizeAnswer(userInput);
  if (!normalizedInput) return false;
  return accepted.some((ans) => normalizeAnswer(ans) === normalizedInput);
}
