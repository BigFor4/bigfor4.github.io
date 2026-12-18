const { test } = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const { readFileSync } = require("node:fs");
const path = require("node:path");

const source = readFileSync(path.join(__dirname, "../app.js"), "utf8");
const wishesSource = source.slice(source.indexOf("  var Wishes = (function () {"), source.indexOf("  // Read only the published"));
function element() {
  return {
    children: [], style: {}, clientHeight: 100, listeners: {},
    get offsetHeight() { return this.children.length * 38; },
    appendChild(child) { this.children.push(child); },
    replaceChildren(...children) { this.children = children; },
    setAttribute() {},
    classList: { toggle() {} },
    addEventListener(name, cb) { this.listeners[name] = cb; }
  };
}
function setup(reduced = false) {
  const box = element(), toggle = element(), frames = new Map(), timers = new Map();
  let id = 0, time = 0;
  const document = {
    hidden: false, listeners: {},
    getElementById(name) { return name === "wishes" ? box : name === "wishesToggle" ? toggle : null; },
    querySelector() { return null; },
    createElement: element,
    createTextNode: text => ({ textContent: text }),
    addEventListener(name, cb) { this.listeners[name] = cb; }
  };
  const ctx = {
    document, localStorage: { getItem() { return null; }, setItem() {} },
    matchMedia: () => ({ matches: reduced }), addEventListener() {},
    requestAnimationFrame(cb) { const key = ++id; frames.set(key, cb); return key; },
    cancelAnimationFrame(key) { frames.delete(key); },
    setTimeout(cb, delay) { const key = ++id; timers.set(key, { cb, delay }); return key; },
    clearTimeout(key) { timers.delete(key); }
  };
  ctx.window = ctx;
  vm.runInNewContext(wishesSource, ctx);
  function advance(ms = 50) {
    time += ms;
    const callbacks = [...frames.values()]; frames.clear();
    callbacks.forEach(cb => cb(time));
  }
  function y() {
    const t = box.children[0]?.style.transform;
    return t ? parseFloat(t.split(",")[1]) : undefined;
  }
  return { wishes: ctx.Wishes, box, toggle, frames, timers, advance, y, document };
}
const sample = [{ ten: "A", loiChuc: "Chúc mừng!" }, { ten: "B", loiChuc: "Hạnh phúc!" }];

test("wishes move at constant speed, finish the whole list, then wait exactly two seconds", () => {
  const { wishes, box, frames, timers, advance, y } = setup();
  wishes.set(sample);
  wishes.start();
  assert.equal(box.children[0].children.length, 2);
  assert.equal(y(), 100);
  advance(); // prime the clock
  advance(50);
  assert.ok(Math.abs(y() - 99.05) < .001);
  advance(100);
  assert.ok(Math.abs(y() - 97.15) < .001);
  wishes.start();
  assert.equal(frames.size, 1);
  for (let i = 0; i < 200 && !timers.size; i++) advance(100);
  assert.equal(box.children.length, 0);
  assert.equal(frames.size, 0);
  assert.equal(timers.size, 1);
  const [key, timer] = [...timers.entries()][0];
  assert.equal(timer.delay, 2000);
  timers.delete(key);
  timer.cb();
  assert.equal(box.children[0].children.length, 2);
  assert.equal(y(), 100);
});

test("new wishes append without jumping; hidden or background wishes pause", () => {
  const { wishes, box, toggle, frames, advance, y, document } = setup();
  wishes.set(sample);
  wishes.start();
  advance(); advance();
  const pos = y();
  wishes.pushNow({ ten: "C", loiChuc: "Vui vẻ!" });
  assert.equal(box.children[0].children.length, 3);
  assert.equal(y(), pos);
  toggle.listeners.click();
  assert.equal(frames.size, 0);
  advance(5000);
  assert.equal(y(), pos);
  toggle.listeners.click();
  advance(); advance();
  assert.ok(y() < pos);
  document.hidden = true;
  document.listeners.visibilitychange();
  assert.equal(frames.size, 0);
  wishes.set([]);
  assert.equal(box.children.length, 0);
});

test("reduced motion shows static wishes without a scrolling animation", () => {
  const { wishes, box, frames } = setup(true);
  wishes.set(sample);
  wishes.start();
  assert.equal(box.children[0].children.length, 2);
  assert.equal(frames.size, 0);
});
