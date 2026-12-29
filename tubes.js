// Glass pipes with brass fittings, and capsules that travel through them. Everything here is drawn as SVG.
export const el = (name, attr = {}, ...kids) => { const e = document.createElementNS("http://www.w3.org/2000/svg", name); for (const k in attr) e.setAttribute(k, attr[k]); e.append(...kids); return e; };
export const calm = matchMedia("(prefers-reduced-motion: reduce)"), wait = (ms) => new Promise((ok) => setTimeout(ok, ms));

// Draws pipes w wide along the lines in `list` ({ d, ends: "both" | "start" | "end" | "", rings: [places along it, 0 to 1] }).
// First every pipe's glass edge, then every bore: where two pipes meet they become one. Capsules go between the bore and the shine.
export function pipes(svg, w, list) {
  const layer = () => svg.appendChild(el("g", { fill: "none", "stroke-linecap": "butt", "stroke-linejoin": "round" })), edge = layer(), bore = layer(), caps = layer(), shine = layer(), brass = layer(), wall = Math.max(1.6, w * 0.085), lines = [];
  for (const { d, ends = "both", rings = [], hidden } of list) {
    const line = el("path", { d, class: "bore", "stroke-width": w - wall * 2 }); if (hidden) line.setAttribute("stroke-opacity", 0); else { edge.append(el("path", { d, class: "edge", "stroke-width": w })); const all = el("path", { d }).getTotalLength(), trim = ends ? w * 0.62 : 0; shine.append(el("path", { d, class: "shine", "stroke-width": w * 0.1, "stroke-linecap": "round", "stroke-dasharray": `${Math.max(1, all - trim * 2)} ${all}`, "stroke-dashoffset": -trim, transform: `translate(${-w * 0.2} ${-w * 0.2})` })); }
    bore.append(line); lines.push(line); if (hidden) continue; const long = line.getTotalLength();
    // a ring round the pipe, or a plate where it goes into the wall
    const fit = (at, plate) => { const [p, a] = place(line, at), t = w * (plate ? 0.24 : 0.2), h = w * (plate ? 1.42 : 1.16); brass.append(el("g", { transform: `translate(${p.x} ${p.y}) rotate(${a})` }, el("rect", { x: -t / 2, y: -h / 2, width: t, height: h, rx: t * 0.3, class: "brass" }), el("rect", { x: -t / 2, y: -h * 0.32, width: t, height: h * 0.16, class: "gleam" }))); };
    if (ends === "both" || ends === "start") fit(w * 0.1, true); if (ends === "both" || ends === "end") fit(long - w * 0.1, true); rings.forEach((r) => fit(r * long, false));
  }
  return { lines, caps, w };
}
// where a point on a line is, and which way the line goes there
export const place = (line, at) => { const long = line.getTotalLength(), a = line.getPointAtLength(Math.max(0, Math.min(long, at) - 1)), b = line.getPointAtLength(Math.min(long, Math.max(0, at) + 1)); return [line.getPointAtLength(at), (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI]; };

// a capsule: a coloured tube with felt rings that keep it tight in the pipe
export function capsule(net, colour) {
  const h = net.w * 0.68, L = net.w * 1.25, body = el("rect", { x: -L / 2, y: -h / 2, width: L, height: h, rx: h * 0.34, fill: colour }), ring = (x) => el("rect", { x: x - h * 0.1, y: -h * 0.56, width: h * 0.2, height: h * 1.12, rx: h * 0.06, class: "felt" });
  const g = el("g", { class: "capsule", visibility: "hidden" }, body, el("rect", { x: -L * 0.2, y: -h * 0.28, width: L * 0.4, height: h * 0.2, rx: h * 0.1, fill: "#fff", "fill-opacity": 0.55 }), ring(-L * 0.34), ring(L * 0.34)); net.caps.append(g);
  const me = { g, colour(c) { body.setAttribute("fill", c); }, hide() { g.setAttribute("visibility", "hidden"); }, at(line, s) { const [p, a] = place(line, s); g.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${a})`); g.setAttribute("visibility", "visible"); },
    // goes along a line from one place to another; `go()` turning false holds it where it is
    async run(line, { from = 0, to = line.getTotalLength(), speed = 900, soft = false, go = () => true, dead = () => false } = {}) {
      const far = to - from; if (calm.matches || !far) return me.at(line, to); let s = 0, last = performance.now(); const time = Math.abs(far) / speed;
      while (s < 1) { const now = await new Promise(requestAnimationFrame); if (dead()) return; const dt = Math.min(0.05, Math.max(0, now - last) / 1000); last = now; if (!go()) continue; s = Math.min(1, s + dt / time); me.at(line, from + far * (soft ? 1 - (1 - s) ** 2 : s)); }
    } }; return me;
}

// AutoTube, spelled in pipes. Each letter is one bend of pipe that comes out of the wall and goes back into it, in the order a capsule goes through them.
// Capital letters are 150 high and small ones 100; `more` is a second piece that belongs to the letter.
const LETTERS = { A: { w: 96, d: "M0 150V48A48 48 0 0 1 96 48V150", more: "M4 100H92", in: "" }, u: { w: 82, d: "M0 50V109A41 41 0 0 0 82 109V50" }, t: { w: 70, d: "M24 8V112A38 38 0 0 0 62 150H70", more: "M-8 54H62" }, o: { w: 100, d: "M50 150A50 50 0 0 0 50 50A50 50 0 0 0 50 150", ends: "", rings: [0.25, 0.75, 0] }, T: { w: 112, d: "M56 0V150", more: "M0 0H112", way: "M0 0H36A20 20 0 0 1 56 20V150", ends: "end" }, b: { w: 100, d: "M0 0V100A50 50 0 0 0 50 150A50 50 0 0 0 50 50A50 50 0 0 0 0 100", ends: "start", rings: [0.34] }, e: { w: 100, d: "M2 100H100A50 50 0 1 0 86 135", ends: "end" } };
const shift = (d, dx, dy) => { let axis = 0, cmd = "", n = 0; return d.replace(/[A-Z]|-?[\d.]+/g, (t) => { if (/[A-Z]/.test(t)) { cmd = t; n = 0; return t; } const v = +t; let out = v; if (cmd === "H") out = v + dx; else if (cmd === "V") out = v + dy; else if (cmd === "A") { const k = n % 7; if (k === 5) out = v + dx; if (k === 6) out = v + dy; } else out = n % 2 ? v + dy : v + dx; n++; return " " + out; }); };
export function word(svg, two = false, W = 31) {
  const list = [], ways = [], GAP = 54; let x = W / 2 + 8, y = W / 2 + 7, wide = 0;
  [..."AutoTube"].forEach((c, i) => { if (two && i === 4) { x = W / 2 + 8; y += 204; } const L = LETTERS[c]; if (L.more) list.push({ d: shift(L.more, x, y), ends: c === "A" ? "" : "both" }); ways.push(list.length); list.push({ d: shift(L.d, x, y), ends: L.ends ?? "both", rings: L.rings }); if (L.way) { ways[ways.length - 1] = list.length; list.push({ d: shift(L.way, x, y), hidden: true }); } wide = Math.max(wide, x + L.w); x += L.w + GAP; });
  svg.setAttribute("viewBox", `0 0 ${wide + W / 2 + 8} ${y + 150 + W / 2 + 8}`); svg.replaceChildren(); const net = pipes(svg, W, list); return { net, ways: ways.map((i) => net.lines[i]) };
}
