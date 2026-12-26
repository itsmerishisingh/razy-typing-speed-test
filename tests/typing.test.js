import { test } from "node:test";
import assert from "node:assert/strict";
import { PASSAGES, pickPassage, compareTyping, wordsPerMinute, scoreTest, levelFor, formatTime } from "../src/typing.js";

test("pickPassage wraps around", () => {
  assert.equal(pickPassage(0), PASSAGES[0]);
  assert.equal(pickPassage(PASSAGES.length), PASSAGES[0]);
});
test("compareTyping counts correct and incorrect", () => {
  const r = compareTyping("hello", "hallo");
  assert.equal(r.correct, 4); assert.equal(r.incorrect, 1); assert.equal(r.accuracy, 80);
});
test("compareTyping empty input is 100% accurate, not complete", () => {
  const r = compareTyping("hello", "");
  assert.equal(r.accuracy, 100); assert.equal(r.complete, false);
});
test("wordsPerMinute uses 5 chars per word", () => {
  assert.equal(wordsPerMinute(250, 60), 50);
  assert.equal(wordsPerMinute(250, 0), 0);
});
test("scoreTest combines accuracy and speed", () => {
  const r = scoreTest("hello world", "hello world", 12);
  assert.equal(r.accuracy, 100); assert.equal(r.complete, true); assert.ok(r.wpm > 0);
});
test("levelFor bands", () => {
  assert.equal(levelFor(10), "Starting"); assert.equal(levelFor(40), "Good"); assert.equal(levelFor(80), "Expert");
});
test("formatTime pads seconds", () => {
  assert.equal(formatTime(65), "1:05"); assert.equal(formatTime(0), "0:00");
});
