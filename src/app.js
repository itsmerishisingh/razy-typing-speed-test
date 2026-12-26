import { pickPassage, scoreTest, levelFor, formatTime } from "./typing.js";

const $ = (id) => document.getElementById(id);
let index = Math.floor(Math.random() * 100);
let passage = "";
let startedAt = null;
let timer = null;
const BEST_KEY = "razy-typing-best-wpm";
$("best").textContent = localStorage.getItem(BEST_KEY) || "0";

function renderPassage(typed = "") {
  $("passage").innerHTML = [...passage].map((ch, i) => {
    let style = "color:#a8a29e";
    if (i < typed.length) style = typed[i] === ch ? "color:#1c1917" : "color:#b91c1c;background:#fee2e2";
    return `<span style="${style}">${ch === " " ? "&nbsp;" : ch}</span>`;
  }).join("");
}

function reset(next = false) {
  if (next) index += 1;
  passage = pickPassage(index);
  startedAt = null;
  clearInterval(timer); timer = null;
  $("input").value = ""; $("input").disabled = false;
  $("wpm").textContent = "0"; $("accuracy").textContent = "100";
  $("time").textContent = "0:00"; $("level").textContent = "Starting";
  $("result").textContent = "";
  renderPassage();
  $("input").focus();
}

$("input").addEventListener("input", () => {
  const typed = $("input").value;
  if (startedAt === null && typed.length > 0) {
    startedAt = Date.now();
    timer = setInterval(tick, 250);
  }
  renderPassage(typed);
  tick();
});

function tick() {
  const typed = $("input").value;
  const elapsed = startedAt ? (Date.now() - startedAt) / 1000 : 0;
  const score = scoreTest(passage, typed, elapsed);
  $("wpm").textContent = String(score.wpm);
  $("accuracy").textContent = String(score.accuracy);
  $("time").textContent = formatTime(elapsed);
  $("level").textContent = levelFor(score.wpm);
  if (score.complete) {
    clearInterval(timer);
    $("input").disabled = true;
    const best = Math.max(Number(localStorage.getItem(BEST_KEY) || 0), score.wpm);
    localStorage.setItem(BEST_KEY, String(best));
    $("best").textContent = String(best);
    $("result").textContent = `Done — ${score.wpm} WPM at ${score.accuracy}% accuracy (${levelFor(score.wpm)}). Try a new passage.`;
  }
}

$("next").addEventListener("click", () => reset(true));
$("restart").addEventListener("click", () => reset(false));
reset();
