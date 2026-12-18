const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const script = readFileSync(path.join(__dirname, "../effects.js"), "utf8");

function node(initial = []) {
  const classes = new Set(initial);
  const attributes = {};
  return {
    children: [],
    style: { setProperty(key, value) { this[key] = value; } },
    classList: {
      add: (...names) => names.forEach(name => classes.add(name)),
      remove: (...names) => names.forEach(name => classes.delete(name)),
      contains: name => classes.has(name),
      toggle(name, value) { value ? classes.add(name) : classes.delete(name); },
    },
    setAttribute(key, value) { attributes[key] = value; },
    getAttribute(key) { return attributes[key]; },
    appendChild(child) { this.children.push(child); },
    remove() { this.removed = true; },
  };
}

function setup({ locked = true, reduced = false, observerAvailable = true, allSections = false, random = Math.random } = {}) {
  const root = node(locked ? ["quylam-locked"] : []);
  const card = node();
  const secondCard = node();
  const sections = Object.fromEntries([".gt_container", ".tc_hero", ".tc_cal", ".tc_countdown", ".tc_map", ".tc_family", ".moi_desc3", ".album_header", ".rsvp", ".gift_box", ".thank_container"].map(selector => [selector, node()]));
  const listeners = {};
  const timers = [];
  const observers = [];
  const document = {
    documentElement: root,
    body: node(),
    hidden: false,
    querySelector: selector => allSections ? sections[selector] || null : null,
    querySelectorAll: selector =>
      selector === ".tc_card" ? (allSections ? [card, secondCard] : [card]) : selector === "[data-fx]" ? [card] : [],
    createElement: () => node(),
    addEventListener(name, fn) { listeners[name] = fn; },
  };
  class Observer {
    constructor(callback) { this.callback = callback; this.targets = []; observers.push(this); }
    observe(target) { this.targets.push(target); }
    notify(isIntersecting) { this.callback([{ target: card, isIntersecting }]); }
  }
  const sandbox = {
    document, Math: Object.assign(Object.create(Math), { random }), Element: function () {}, matchMedia: () => ({ matches: reduced }),
    requestAnimationFrame(fn) { fn(); }, addEventListener() {},
    setTimeout(fn) { timers.push(fn); }, innerHeight: 800, scrollY: 0,
  };
  sandbox.window = sandbox;
  if (observerAvailable) sandbox.IntersectionObserver = Observer;
  root.scrollHeight = 1800;
  vm.runInNewContext(script, sandbox);
  return { root, card, secondCard, sections, document, listeners, timers, observers };
}

test("envelope defers section motion until the open transition", () => {
  const { root, card, listeners, timers, observers } = setup();
  assert.equal(card.getAttribute("data-fx"), "card");
  assert.equal(observers.length, 0);
  assert.equal(root.classList.contains("fx-ready"), true);
  assert.equal(card.classList.contains("fx-in"), false);
  listeners["thiep:open"]();
  assert.equal(observers.length, 0);
  timers.shift()();
  assert.equal(observers.length, 1);
  assert.equal(observers[0].targets.includes(card), true);
});

test("entrance runs once while viewport state updates", () => {
  const { card, observers } = setup({ locked: false });
  observers[0].notify(true);
  assert.equal(card.classList.contains("fx-in"), true);
  assert.equal(card.classList.contains("fx-active"), true);
  observers[0].notify(false);
  assert.equal(card.classList.contains("fx-in"), true);
  assert.equal(card.classList.contains("fx-active"), false);
  observers[0].notify(true);
  assert.equal(card.classList.contains("fx-active"), true);
});

test("reduced motion and observer fallback do not hide content", () => {
  for (const options of [{ reduced: true }, { observerAvailable: false }]) {
    const { root, card, listeners, timers, observers } = setup(options);
    assert.equal(root.classList.contains("fx-ready"), false);
    listeners["thiep:open"]();
    timers.shift()();
    assert.equal(observers.length, 0);
    assert.equal(card.classList.contains("fx-in"), true);
  }
});

test("visibility changes pause/resume animation", () => {
  const { root, document, listeners } = setup({ locked: false });
  document.hidden = true;
  listeners.visibilitychange();
  assert.equal(root.classList.contains("fx-page-hidden"), true);
  document.hidden = false;
  listeners.visibilitychange();
  assert.equal(root.classList.contains("fx-page-hidden"), false);
});

test("invitation restores original motifs and adds new ones without duplicating layers", () => {
  const { card } = setup({ locked: false });
  const layers = card.children.filter(child => child.className.includes("fx-celestial"));
  assert.equal(layers.length, 1);
  assert.equal(layers[0].getAttribute("aria-hidden"), "true");
  const types = layers[0].children.map(child => child.getAttribute("data-motif"));
  for (const type of ["moon", "star4", "star5", "ring", "dashed", "orbit", "heart", "flower", "diamond", "butterfly", "doubleRing"]) {
    assert.ok(types.includes(type), type);
  }
  for (const motif of layers[0].children) {
    assert.match(motif.className, /motif-(left|right)/);
  }
  assert.equal(setup({ reduced: true }).card.children.length, 0);
});
test("mouse hearts follow coordinates, throttle fast events, ignore touch, and clean up", () => {
  const { document, listeners, timers } = setup({ locked: false });
  const move = (x, y, t, pointerType = "mouse") =>
    listeners.pointermove({ clientX: x, clientY: y, timeStamp: t, pointerType });
  const hearts = () => document.body.children.filter(child => child.className === "fx-heart fx-heart-trail");
  move(90, 100, 100);
  assert.equal(hearts().length, 1);
  assert.equal(hearts()[0].style.left, "90px");
  assert.equal(hearts()[0].style.top, "100px");
  assert.equal(hearts()[0].textContent, "\u2665");
  move(200, 200, 120);
  move(94, 102, 200);
  move(300, 300, 300, "touch");
  assert.equal(hearts().length, 1);
  for (let i = 0; i < 45; i++) move(200 + 20 * i, 200, 400 + 100 * i);
  assert.equal(hearts().length, 32);
  timers.shift()();
  assert.equal(hearts()[0].removed, true);
  move(2000, 300, 6000);
  assert.equal(hearts().length, 33);
  assert.equal(setup({ reduced: true }).listeners.pointermove, undefined);
});
test("every wedding section has its own motif layout with bounded variation per visit", () => {
  const getLayers = (random) => {
    const { card, secondCard, sections } = setup({ allSections: true, random });
    return [card, secondCard, ...Object.values(sections)].map(el =>
      el.children.find(child => child.className.includes("fx-celestial")));
  };
  const first = getLayers(() => .1);
  const second = getLayers(() => .9);
  assert.equal(first.length, 13);
  assert.equal(new Set(first.map(layer => layer.getAttribute("data-layout"))).size, 13);
  const signatures = first.map(layer => layer.children.map(m => m.className).join("|"));
  assert.equal(new Set(signatures).size, 13);
  for (let i = 0; i < first.length; i++) {
    assert.ok(first[i].children.length >= 4);
    assert.notEqual(first[i].children[0].style["--duration"], second[i].children[0].style["--duration"]);
    assert.ok(Math.abs(parseFloat(first[i].children[0].style["--x"]) - parseFloat(second[i].children[0].style["--x"])) >= 30);
    for (const motif of first[i].children) {
      const x = parseFloat(motif.style["--x"]);
      assert.ok(x >= 9 && x <= 91);
      const y = parseFloat(motif.style["--y"]);
      assert.ok(y >= 4 && y <= 96);
      assert.ok(Math.abs(parseFloat(motif.style["--edge-shift"])) <= 2);
    }
  }
});