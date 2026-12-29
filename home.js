// Home: capsules go through the name letter by letter, then down the pipe to one of the four channels.
import { calm, capsule, pipes, wait, word } from "./tubes.js?v=6ede6f8f";
import { $, $$, COLOUR, day, get, many, num, sized } from "./site.js?v=6ede6f8f";
const outs = $$(".out"), post = $("#post"), hold = $("#hold"), svg = post.insertBefore(document.createElementNS("http://www.w3.org/2000/svg", "svg"), post.firstChild); svg.setAttribute("aria-hidden", "true");
let turn = 0, stopped = false, seen = true, wanted = -1;

function draw() {
  const me = ++turn, dead = () => me !== turn, go = () => !stopped && seen && !document.hidden, name = word($("#word"), innerWidth < 700);
  // the pipe under the name: along the wall and down to every channel; on a phone it comes down the left side
  const box = post.getBoundingClientRect(), side = getComputedStyle($(".outs")).paddingLeft !== "0px", W = side ? 20 : 26, spots = outs.map((o) => { const r = $("img", o).getBoundingClientRect(); return side ? [r.left - box.left - 6, r.top - box.top + r.height / 2] : [r.left - box.left + r.width / 2, r.top - box.top - 6]; }), last = spots.length - 1;
  svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`); svg.replaceChildren(); const M = side ? 14 : 24, far = -box.left - 40, R = side ? 16 : 24;
  const way = ([x, y]) => (side ? `M${M} 0V${y - R}A${R} ${R} 0 0 0 ${M + R} ${y}H${x}` : `M${far} ${M}H${x - R}A${R} ${R} 0 0 1 ${x} ${M + R}V${y}`);
  const net = pipes(svg, W, [{ d: way(spots[last]), ends: side ? "both" : "end" }, ...spots.slice(0, last).map(([x, y]) => ({ d: side ? `M${M} ${y}H${x}` : `M${x} ${M}V${y}`, ends: "end" })), ...spots.slice(0, last).map((s) => ({ d: way(s), hidden: true }))]), ways = [...net.lines.slice(last + 1), net.lines[0]];
  if (calm.matches) return name.ways.forEach((l, i) => capsule(name.net, COLOUR[outs[i % 4].dataset.name]).at(l, l.getTotalLength() * (0.3 + 0.06 * i)));
  let n = 0;
  const trip = async (late) => {
    const a = capsule(name.net, "#fff"), b = capsule(net, "#fff"); await wait(late);
    while (!dead()) {
      const to = wanted >= 0 ? wanted : n++ % outs.length, c = COLOUR[outs[to].dataset.name]; a.colour(c); b.colour(c);
      for (const l of name.ways) { const L = l.getTotalLength(), e = name.net.w * 0.7; await a.run(l, { from: e, to: L - e, speed: 520, go, dead }); a.hide(); if (dead()) return; }
      const L = ways[to].getTotalLength(); await b.run(ways[to], { from: 0, to: L - W * 0.9, speed: side ? 420 : 760, go, dead }); if (dead()) return; b.hide(); outs[to].classList.remove("hit"); void outs[to].offsetWidth; outs[to].classList.add("hit"); setTimeout(() => outs[to].classList.remove("hit"), 1300); await wait(500);
    }
  };
  trip(300); trip(3600);
}
new IntersectionObserver((e) => { seen = e.some((x) => x.isIntersecting); }).observe($("main"));
outs.forEach((o, i) => { for (const e of ["pointerenter", "focus"]) o.addEventListener(e, () => (wanted = i)); for (const e of ["pointerleave", "blur"]) o.addEventListener(e, () => (wanted = -1)); });
const button = () => { hold.hidden = calm.matches; hold.textContent = stopped ? "Let them run" : "Stop the capsules"; }; hold.onclick = () => { stopped = !stopped; button(); }; button(); calm.addEventListener("change", () => { button(); draw(); });
sized(draw); addEventListener("load", draw);

get("stats").then((s) => {
  for (const o of outs) { const c = s.channels.find((c) => c.name === o.dataset.name); if (c) { $(".num", o).textContent = `${many(c.videos, "public video")}, ${many(c.views, "view")}`; $(".num", o).hidden = false; } }
  $("#sofar").textContent = `So far that’s ${many(s.totals.videos, "public video")} with ${num(s.totals.views)} views together. Small numbers, counted on ${day(s.updated, true)}.`; $("#sofar").hidden = false; draw();
}).catch(() => {});
