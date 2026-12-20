/* Apex Tech Team - Telugu guessing game.
   Questions live in questions.js */
const Q = {};
for (const k in RAW) Q[k] = RAW[k].trim().split("\n").filter(l => l.trim()).map(l => {
  const [e, a, x = "", h = ""] = l.split("|");
  return [e, a, x ? x.split(",") : [], h];
});
const KIND = { movie: "Guess the movie", dialogue: "Which movie is this dialogue from?", song: "Guess the song" };
const MODES = { movie: "Movies", dialogue: "Dialogues", song: "Songs", mixed: "Mixed" };

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
// Accepts small spelling mistakes, since Telugu names have many English spellings.
const isRight = (guess, q) => {
  const g = norm(guess);
  return !!g && [q[1], ...q[2]].some(a => { a = norm(a); return lev(g, a) <= (a.length < 5 ? 0 : a.length < 10 ? 1 : 2); });
};

/* ---------- Leaderboard storage (Firebase, or this device if not set up) ---------- */
const CFG = window.FIREBASE_CONFIG;
const live = !!(CFG && CFG.apiKey && !/^PASTE/.test(CFG.apiKey));
let db;
if (live) { firebase.initializeApp(CFG); db = firebase.firestore(); }
async function saveScore(r) {
  if (live) return db.collection("scores").add({ ...r, ts: firebase.firestore.FieldValue.serverTimestamp() });
  const a = JSON.parse(localStorage.getItem("apexScores") || "[]"); a.push(r);
  localStorage.setItem("apexScores", JSON.stringify(a));
}
async function topScores() {
  if (live) { const s = await db.collection("scores").orderBy("score", "desc").limit(20).get(); return s.docs.map(d => d.data()); }
  return JSON.parse(localStorage.getItem("apexScores") || "[]").sort((a, b) => b.score - a.score).slice(0, 20);
}
async function loadBoard() {
  const list = $("#list"); list.innerHTML = "";
  $("#boardNote").textContent = live ? "Loading scores..." : "Firebase is not connected yet, so these scores stay on this device.";
  try {
    const rows = await topScores();
    if (live) $("#boardNote").textContent = rows.length ? "" : "No scores yet. Be the first to play!";
    else if (!rows.length) $("#boardNote").textContent += " No scores yet. Be the first to play!";
    rows.forEach((r, i) => {
      const li = document.createElement("li");
      li.innerHTML = '<span class="rk"></span><span class="nm"></span><span class="md"></span><span class="pt"></span>';
      li.children[0].textContent = ["🥇", "🥈", "🥉"][i] || i + 1;
      li.children[1].textContent = r.name;
      li.children[2].textContent = MODES[r.mode] || "";
      li.children[3].textContent = r.score + " pts";
      list.append(li);
    });
  } catch (e) { $("#boardNote").textContent = "Could not load scores. Check your Firebase config and rules."; }
}

/* ---------- Views ---------- */
function go(v) {
  clearInterval(G.t);
  $$(".view").forEach(e => e.hidden = e.id !== v);
  $$("nav [data-go]").forEach(b => b.classList.toggle("on", b.dataset.go === v));
  if (v === "board") loadBoard();
  if (v === "game") step("setup");
}
function step(id) { $$(".step").forEach(e => e.hidden = e.id !== id); }
document.addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b) go(b.dataset.go); });

$("#enter").onclick = () => { $("#intro").hidden = true; $("#nav").hidden = false; go("home"); };

/* ---------- Game ---------- */
let G = {};
$$("[data-mode]").forEach(b => b.onclick = () => start(b.dataset.mode));
function start(mode) {
  const name = $("#name").value.trim() || "Player";
  let pool = [];
  if (mode === "mixed") ["dialogue", "movie", "song"].forEach(k => Q[k].forEach(q => pool.push([...q, k])));
  else Q[mode].forEach(q => pool.push([...q, mode]));
  const seen = new Set(); pool = pool.filter(q => !seen.has(q[1]) && seen.add(q[1]));
  pool.sort(() => Math.random() - .5);
  G = { mode, name, qs: pool.slice(0, 10), i: 0, score: 0 };
  step("play"); next();
}
function next() {
  clearInterval(G.t);
  if (G.i >= G.qs.length) return finish();
  const q = G.qs[G.i];
  G.left = 30; G.hint = false; G.done = false;
  $("#prog").textContent = `Question ${G.i + 1} of ${G.qs.length}`;
  $("#score").textContent = G.score + " pts";
  $("#kind").textContent = KIND[q[4]];
  $("#emoji").textContent = q[0];
  $("#blanks").textContent = [...q[1]].map(c => c === " " ? "\u00A0" : "_").join(" ");
  $("#hint").textContent = ""; $("#fb").textContent = ""; $("#fb").className = "";
  $("#guess").value = ""; $("#guess").disabled = false; $("#guess").focus();
  tick();
  G.t = setInterval(() => { G.left--; tick(); if (G.left <= 0) reveal(false); }, 1000);
}
function tick() { $("#timer").textContent = G.left; $("#timer").classList.toggle("low", G.left <= 8); }
function reveal(correct, pts) {
  if (G.done) return; G.done = true; clearInterval(G.t);
  const q = G.qs[G.i];
  $("#guess").disabled = true;
  $("#blanks").textContent = q[1];
  $("#fb").className = correct ? "good" : "bad";
  $("#fb").textContent = correct ? `Correct! +${pts} points` : `The answer was ${q[1]}`;
  G.i++; setTimeout(next, 1500);
}
function check() {
  if (G.done) return;
  const q = G.qs[G.i];
  if (isRight($("#guess").value, q)) {
    const pts = Math.max(5, 10 + Math.floor(G.left / 3) - (G.hint ? 5 : 0));
    G.score += pts; $("#score").textContent = G.score + " pts"; reveal(true, pts);
  } else {
    $("#fb").className = "bad"; $("#fb").textContent = "Not quite. Try again!";
    $("#emoji").classList.remove("shake"); void $("#emoji").offsetWidth; $("#emoji").classList.add("shake");
  }
}
$("#check").onclick = check;
$("#guess").addEventListener("keydown", e => { if (e.key === "Enter") check(); });
$("#skip").onclick = () => reveal(false);
$("#hintBtn").onclick = () => {
  if (G.done || G.hint) return; G.hint = true;
  const q = G.qs[G.i];
  $("#hint").textContent = q[3] ? "Hint: " + q[3] : "Hint: first letter of each word revealed";
  $("#blanks").textContent = [...q[1]].map((c, i) => c === " " ? "\u00A0" : (i === 0 || q[1][i - 1] === " ") ? c : "_").join(" ");
};
async function finish() {
  step("end");
  $("#endTitle").textContent = G.score >= G.qs.length * 14 ? "You are an Apex guesser!" : "Round complete!";
  $("#final").textContent = G.score + " pts";
  $("#saveMsg").textContent = "Saving your score...";
  try { await saveScore({ name: G.name, score: G.score, mode: G.mode }); $("#saveMsg").textContent = "Score saved to the leaderboard."; }
  catch (e) { $("#saveMsg").textContent = "Could not save your score. Check your Firebase config and rules."; }
}
$("#again").onclick = () => step("setup");

/* ---------- Playful floating emoji background ---------- */
const bg = $("#bg");
"🎬🎵💬🎮🍿🎤🎧⭐".repeat(3).match(/./gu).forEach(ch => {
  const s = document.createElement("span");
  s.textContent = ch;
  s.style.left = Math.random() * 100 + "%";
  s.style.fontSize = 22 + Math.random() * 30 + "px";
  s.style.animationDuration = 14 + Math.random() * 18 + "s";
  s.style.animationDelay = -Math.random() * 30 + "s";
  bg.append(s);
});
