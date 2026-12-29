// How it works: the visitor sends a capsule through every machine and says yes or no at the three valves.
import { calm, capsule, el, pipes, wait } from "./tubes.js?v=6ede6f8f";
import { $, $$, h, sized } from "./site.js?v=6ede6f8f";
const line = $("#line"), stops = $$(".stop"), svg = line.insertBefore(el("svg", { "aria-hidden": "true" }), line.firstChild), GATES = { script: 0, plan: 1, make: 2 }, name = (i) => stops[i].dataset.stop;
const what = $("#d-what"), say = $("#d-say"), parts = $("#d-parts"), pick = $("#d-pick"), go = $("#d-go"), no = $("#d-no"), CHECKS = ["Captions", "Pacing", "Opening and ending", "Format", "Decoding", "Frames", "Sound"];
let net, legs, drops, valves = [], cap, here = -1, turn = 0, open = [false, false, false], W;

// Every row of machines hangs under one pipe that comes out of the wall on the left and leaves on the right. In one column, the pipe comes down the left side.
function draw() {
  const box = line.getBoundingClientRect(), side = getComputedStyle($(".stops")).paddingLeft !== "0px", spots = stops.map((s) => { const r = s.getBoundingClientRect(), m = $(".mach", s).getBoundingClientRect(); return { x: m.left - box.left + m.width / 2, y: r.top - box.top + 24, mx: m.left - box.left, my: m.top - box.top + m.height / 2, top: m.top - box.top, end: r.right - box.left, low: r.bottom - box.top }; });
  svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`); svg.replaceChildren(); W = side ? 22 : 28; const X = 18, left = -box.left - 60, right = innerWidth - box.left + 60, list = [];
  if (side) list.push({ d: `M${X} 0V${box.height + 10}`, ends: "both" }); else for (const y of new Set(spots.map((s) => s.y))) list.push({ d: `M${left} ${y}H${right}`, ends: "" });
  const first = list.length; spots.forEach((s) => list.push({ d: side ? `M${X} ${s.my}H${s.mx - 2}` : `M${s.x} ${s.y}V${s.top + 4}`, ends: "end" }));
  const from = list.length; // the ways between two machines; round the corner of a row it goes out on the right and comes back in on the left
  spots.forEach((s, i) => { const p = spots[i - 1]; list.push({ d: side ? `M${X} ${i ? p.my : 0}V${s.my}` : p && p.y === s.y ? `M${p.x} ${s.y}H${s.x}` : `M${left} ${s.y}H${s.x}`, hidden: true }); });
  net = pipes(svg, W, list); drops = net.lines.slice(first, from);
  legs = net.lines.slice(from).map((l, i) => { const p = spots[i - 1]; if (side || !p || p.y === spots[i].y) return [l]; const out = el("path", { d: `M${p.x} ${p.y}H${right}` }); net.caps.parentNode.append(out); out.setAttribute("fill", "none"); return [out, l]; });
  valves = Object.keys(GATES).map((k) => { const i = stops.findIndex((s) => s.dataset.stop === k), s = spots[i], t = spots[i + 1], x = side ? X : t.y === s.y ? (s.x + t.x) / 2 : s.end - 12, y = side ? (s.low + t.top) / 2 : s.y, r = W * 0.86; const g = el("g", { class: "valve" }, ...[0, 60, 120].map((a) => el("rect", { x: -r, y: -2.5, width: r * 2, height: 5, class: "brass", transform: `rotate(${a})` })), el("circle", { r, fill: "none", stroke: "var(--brass)", "stroke-width": 5 }), el("circle", { r: r * 0.42, class: "lamp", stroke: "var(--felt)", "stroke-width": 2 })); svg.append(el("g", { transform: `translate(${x} ${y})` }, el("circle", { r: r + 5, fill: "var(--wall)" }), g)); return { g, at: side ? y - spots[i].my : x - s.x, leg: i + 1 }; });
  valves.forEach((v, i) => v.g.classList.toggle("open", open[i])); cap = capsule(net, $("#d-channel").value); if (here >= 0) cap.hide();
}

const tell = (a, b) => { what.textContent = a; say.textContent = b; };
let follow = true; for (const e of ["wheel", "touchmove"]) addEventListener(e, () => (follow = false), { passive: true });
const see = (i) => { if (!follow) return; const r = stops[i].getBoundingClientRect(), low = innerHeight - $("#desk").offsetHeight - 20; if (r.top < 0 || r.bottom > low) scrollBy({ top: r.top + r.height / 2 - low / 2, behavior: calm.matches ? "auto" : "smooth" }); };

async function travel() {
  const me = ++turn, dead = () => me !== turn, colour = $("#d-channel").value, who = $("#d-channel").selectedOptions[0].textContent; follow = true; open = [false, false, false]; valves.forEach((v) => v.g.classList.remove("open")); cap.colour(colour); here = -1; pick.hidden = true; no.hidden = true; go.textContent = "Stop"; go.onclick = () => finish("Stopped", "Nothing was made. Send it again whenever you like.");
  const show = (...kids) => { parts.hidden = !kids.length; parts.replaceChildren(...kids); };
  const enter = async (i) => { here = i; see(i); const d = drops[i]; await cap.run(d, { speed: 260, dead }); if (dead()) return; cap.hide(); stops[i].classList.add("on"); }, leave = async (i) => { stops[i].classList.remove("on"); if (dead()) return; await cap.run(drops[i], { from: drops[i].getTotalLength(), to: 0, speed: 260, dead }); };
  const ride = async (i, from = 0, to) => { const L = legs[i]; for (const l of L) { await cap.run(l, { from: l === L[0] ? from : 0, to: l === L[0] && to != null ? to : l.getTotalLength(), speed: 430, dead }); if (dead()) return; if (to != null) return; } };
  const work = async (i, a, b, time, extra) => { await enter(i); if (dead()) return; tell(a, b); if (extra) await extra(); else await wait(time); if (!dead()) await leave(i); };
  // the capsule waits in front of the shut valve until somebody answers
  const ask = (i, a, b) => new Promise((ok) => { tell(a, b); go.textContent = "Approve"; go.onclick = () => ok(true); no.hidden = false; no.onclick = () => ok(false); }).then((yes) => { no.hidden = true; go.textContent = "Stop"; go.onclick = () => finish("Stopped", "Nothing was made. Send it again whenever you like."); if (yes) { open[i] = true; valves[i].g.classList.add("open"); } return yes; });
  const gate = async (i, g, a, b, again) => { while (!dead()) { const v = valves[g], stop = v.at - W * 1.7; await ride(i + 1, 0, stop); if (dead()) return; if (await ask(g, a, b)) { if (dead()) return; await wait(calm.matches ? 0 : 500); return stop; } if (dead()) return; tell("Back it goes", again); await cap.run(legs[i + 1][0], { from: stop, to: 0, speed: 430, dead }); await work(i, "Changing it", again, 1700); } };
  const chips = Array.from({ length: 24 }, () => h("i")), check = () => CHECKS.map((c) => h("span", {}, c));
  const render = async (only) => { show(...chips); for (const [k, c] of chips.entries()) { if (dead()) return; if (only != null && k !== only) continue; c.className = "now"; await wait(only != null ? 900 : 70); c.className = "done"; } await wait(500); };
  const inspect = async (bad) => { const list = check(); show(...list); for (const [k, c] of list.entries()) { await wait(330); if (dead()) return; c.className = k === bad ? "bad" : "done"; if (k === bad) { tell("One scene didn’t pass", "In a frame of scene 17 a label sits on top of a face. Only that scene is made again."); await wait(2300); return; } } await wait(700); };

  show(); await ride(0); if (dead()) return;
  await work(0, "Topic", `A topic for ${who}. I queue it, or it comes from the pool.`, 1900); await ride(1); if (dead()) return;
  await work(1, "Script", "Claude writes the script, and a check compares it with everything I’ve published.", 2300); if (dead()) return;
  let from = await gate(1, 0, "Is the script good?", "Nothing goes on until it’s approved.", "The script is rewritten with your notes and shown again."); if (dead()) return; await ride(2, from); if (dead()) return;
  await work(2, "Scene plan", "Every scene gets a picture, its words and its movement.", 2100); if (dead()) return;
  from = await gate(2, 1, "Is the scene plan good?", "Changing a plan costs a minute. Changing a finished film costs a night.", "The scenes you didn’t like are planned again."); if (dead()) return; await ride(3, from); if (dead()) return;
  await work(3, "Voice and pictures", "The voice is recorded, the words are timed, and there’s music, a thumbnail and a preview of each scene.", 2500); if (dead()) return;
  from = await gate(3, 2, "Do the pictures look right?", "This is the last valve. After it, the machine works alone.", "The previews are made again."); if (dead()) return; await ride(4, from); if (dead()) return;
  await work(4, "Render", "Every scene is made by itself, then they’re joined with the sound.", 0, () => render()); show(); await ride(5); if (dead()) return;
  await work(5, "Checks", "Seven checks, always in this order. Pacing only gives a warning.", 0, () => inspect(5)); show(); if (dead()) return;
  await cap.run(legs[5][0], { from: legs[5][0].getTotalLength(), to: 0, speed: 430, dead }); if (dead()) return; chips[16].className = "bad";
  await work(4, "Render, but only scene 17", "The other 23 haven’t changed, so they’re used again.", 0, () => render(16)); show(); await ride(5); if (dead()) return;
  await work(5, "All seven checks again", "It’s a new film now, so everything is checked again.", 0, () => inspect(-1)); show(); await ride(6); if (dead()) return;
  await work(6, "Upload", `It goes to ${who}’s own account. Private, unless public is chosen on purpose.`, 2300); await ride(7); if (dead()) return;
  await work(7, "What happened", "Views, viewing time and comments go into the next topics.", 2300); if (dead()) return;
  finish("That’s one video", "It went through three approvals and seven checks. Then the next capsule is on its way.");
}
function finish(a, b) { turn++; here = -1; cap.hide(); stops.forEach((s) => s.classList.remove("on")); parts.hidden = true; no.hidden = true; pick.hidden = false; go.textContent = "Send another"; go.onclick = travel; tell(a, b); }
$("#desk").hidden = false; go.onclick = travel; sized(() => { if (go.textContent !== "Send it" && pick.hidden) finish("Stopped", "The page changed its size. Send it again."); draw(); });
