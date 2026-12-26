// Pure typing maths — no DOM, fully testable in Node and the browser.
export const PASSAGES = [
  "Good design is quiet. It helps people finish their work without stopping to think about the tool in their hands.",
  "A small website can still feel premium when the spacing is calm, the type is clear, and every button does exactly what it promises.",
  "Practice a little every day. Speed grows from accuracy first, and accuracy grows when you slow down enough to notice each word.",
  "The best projects start with a real problem, a simple plan, and the patience to test the result on a real phone before calling it done.",
];

export function pickPassage(index = 0) {
  const i = Math.abs(Math.trunc(Number(index) || 0)) % PASSAGES.length;
  return PASSAGES[i];
}

export function compareTyping(target = "", typed = "") {
  const t = String(target);
  const u = String(typed);
  let correct = 0;
  const limit = Math.min(t.length, u.length);
  for (let i = 0; i < limit; i += 1) if (t[i] === u[i]) correct += 1;
  const incorrect = u.length - correct;
  const accuracy = u.length === 0 ? 100 : Math.round((correct / u.length) * 100);
  return { correct, incorrect, typedLength: u.length, accuracy, complete: u.length >= t.length && t.length > 0 };
}

export function wordsPerMinute(correctChars = 0, elapsedSeconds = 0) {
  const seconds = Number(elapsedSeconds);
  if (!Number.isFinite(seconds) || seconds <= 0) return 0;
  const words = Math.max(0, Number(correctChars) || 0) / 5; // standard: 5 chars = 1 word
  return Math.round(words / (seconds / 60));
}

export function scoreTest(target = "", typed = "", elapsedSeconds = 0) {
  const cmp = compareTyping(target, typed);
  return { ...cmp, wpm: wordsPerMinute(cmp.correct, elapsedSeconds), elapsedSeconds: Math.max(0, Number(elapsedSeconds) || 0) };
}

export function levelFor(wpm = 0) {
  const n = Number(wpm) || 0;
  if (n >= 70) return "Expert";
  if (n >= 50) return "Fast";
  if (n >= 35) return "Good";
  if (n >= 20) return "Building";
  return "Starting";
}

export function formatTime(seconds = 0) {
  const s = Math.max(0, Math.floor(Number(seconds) || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
