// Radar: my channels against the ones I watch, on pressure pipes, then the same numbers as a table.
import { el } from "./tubes.js?v=6ede6f8f";
import { $, $$, day, get, h, many, num, short, sized, tabs, watch } from "./site.js?v=6ede6f8f";
const KINDS = [["subs", "Subscribers", true], ["median_views", "Views of a typical long video", true], ["uploads_30d", "Uploads in the last 30 days", false]];
const middle = (a) => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

function gauge(g, [key, title, log]) {
  const mine = g.mine[0]?.[key], others = g.competitors.filter((c) => c[key] != null), them = g.compare[key]?.[1] ?? middle(others.map((c) => c[key])), top = Math.max(mine ?? 0, ...others.map((c) => c[key]), 1), box = h("figure", { class: "gauge" });
  const draw = () => {
    const w = box.clientWidth || 600, x0 = 20, x1 = w - 26, y = 62, H = 34, step = [1, 2, 5, 10, 20, 25, 50, 100, 200, 500].find((s) => top / s <= 5) ?? 1000, end = log ? Math.ceil(Math.log10(top + 1)) : Math.ceil(top / step) * step, x = (v) => x0 + (x1 - x0) * (log ? Math.log10(v + 1) / end : v / end), ticks = log ? Array.from({ length: end + 1 }, (_, i) => (i ? 10 ** i : 0)) : Array.from({ length: end / step + 1 }, (_, i) => i * step);
    const svg = el("svg", { viewBox: `0 0 ${w} 122`, role: "img", "aria-label": `${title}: mine ${mine == null ? "unknown" : num(mine)}, the middle one of ${others.length} channels I watch ${num(Math.round(them))}.` }), text = (s, a) => { const t = el("text", a); t.textContent = s; svg.append(t); return t; };
    svg.append(el("rect", { x: x0 - 16, y: y - H / 2, width: x1 - x0 + 32, height: H, rx: 7, fill: "var(--bore)", stroke: "var(--glass)", "stroke-width": 2 }), el("rect", { x: x0 - 8, y: y - H / 2 + 5, width: x1 - x0 + 16, height: 3, rx: 1.5, fill: "#fff", "fill-opacity": 0.3 }));
    ticks.forEach((t, i) => { if (log && w < 480 && i % 2 && i !== end) return; svg.append(el("path", { d: `M${x(t)} ${y + H / 2 + 3}v7`, stroke: "var(--dim)", "stroke-width": 1.5 })); text(short(t), { x: x(t), y: y + H / 2 + 26, "text-anchor": "middle" }); });
    const tip = $(".tip", box) ?? box.appendChild(h("div", { class: "tip", hidden: true, "aria-hidden": "true" }));
    const over = (dot, label, v) => { dot.addEventListener("pointerenter", () => { dot.previousSibling?.classList?.add("lit"); tip.textContent = `${label}: ${num(v)}`; tip.hidden = false; const wide = tip.offsetWidth / 2; tip.style.left = Math.max(wide, Math.min(w - wide, x(v))) + "px"; tip.style.top = y - 24 + "px"; }); dot.addEventListener("pointerleave", () => { dot.previousSibling?.classList?.remove("lit"); tip.hidden = true; }); };
    for (const c of others) { const hit = el("rect", { x: x(c[key]) - 11, y: y - 20, width: 22, height: 40, fill: "transparent" }); svg.append(el("circle", { cx: x(c[key]), cy: y, r: 6 }), hit); over(hit, c.title, c[key]); }
    svg.append(el("rect", { x: x(them) - 2, y: y - 25, width: 4, height: 50, rx: 2, fill: "var(--ink)" }));
    if (mine != null) { const cap = el("g", {}, el("rect", { x: x(mine) - 15, y: y - 10, width: 30, height: 20, rx: 6, fill: "var(--brass)" }), el("rect", { x: x(mine) - 10, y: y - 11, width: 4, height: 22, rx: 1.5, class: "felt" }), el("rect", { x: x(mine) + 6, y: y - 11, width: 4, height: 22, rx: 1.5, class: "felt" })), hit = el("rect", { x: x(mine) - 18, y: y - 22, width: 36, height: 44, fill: "transparent" }); svg.append(cap, hit); over(hit, g.mine[0].title, mine); }
    // the two numbers stand above their marks, and step apart when they are neighbours
    const a = `Mine ${short(mine ?? 0)}`, b = `Middle ${short(Math.round(them))}`; const wa = a.length * 8.2, wb = b.length * 8.2, room = 14; let ax = Math.max(0, x(mine ?? 0) - 24), bx = Math.min(w - wb / 2, Math.max(wb / 2, x(them))); if (them < (mine ?? 0)) { ax = Math.min(w - wa, Math.max(ax, bx + wb / 2 + room)); bx = Math.max(wb / 2, Math.min(bx, ax - room - wb / 2)); } else { bx = Math.min(w - wb / 2, Math.max(bx, ax + wa + room + wb / 2)); ax = Math.max(0, Math.min(ax, bx - wb / 2 - room - wa)); } text(a, { x: ax, y: 24, class: "mine" }); text(b, { x: bx, y: 24, class: "them", "text-anchor": "middle" }); $("svg", box)?.remove(); box.prepend(svg);
  };
  return { node: h("div", {}, h("h3", {}, title), box), draw };
}
const outliers = (list) => h("ul", { class: "list" }, ...list.map((v) => h("li", {}, h("a", { href: watch(v.id) }, h("b", {}, `${v.x >= 100 ? Math.round(v.x) : v.x}×`), h("span", {}, v.title, h("small", { class: "note" }, ` ${v.channel}, ${short(v.views)} views in ${many(v.age, "day")}`))))));

get("radar").then((r) => {
  const box = h("div", { "data-tabs": "Field" }), draws = new Map();
  for (const g of r.groups) {
    const [name, field] = g.name.replace(/ \(coming soon\)$/, "").split(" · "), gs = KINDS.map((k) => gauge(g, k)), rows = [...g.mine.map((c) => [c, true]), ...[...g.competitors].sort((a, b) => b.subs - a.subs).map((c) => [c, false])];
    const p = h("section", { class: "chan", "data-name": name, id: "r-" + g.slug }, h("h2", {}, field ? `Next to ${many(g.competitors.length, "channel")}: ${field}` : name), h("div", { class: "gauges" }, ...gs.map((x) => x.node)), h("p", { class: "note" }, "The first two pipes grow tenfold at every mark, otherwise mine would vanish at the left end."),
      h("div", {}, h("h3", { style: "margin-bottom:8px" }, "The same as a table"), h("div", { class: "scroll", tabindex: 0, role: "region", "aria-label": "Channels in numbers" }, h("table", { class: "nums" }, h("thead", {}, h("tr", {}, h("th", { scope: "col" }, "Channel"), h("th", { scope: "col", class: "n" }, "Subscribers"), h("th", { scope: "col", class: "n" }, "Typical views"), h("th", { scope: "col", class: "n far" }, "Uploads in 30 days"))), h("tbody", {}, ...rows.map(([c, me]) => h("tr", { class: me ? "me" : null }, h("th", { scope: "row" }, c.title), h("td", { class: "n" }, c.subs == null ? "hidden" : num(c.subs)), h("td", { class: "n" }, c.median_views == null ? "none yet" : num(Math.round(c.median_views))), h("td", { class: "n far" }, num(c.uploads_30d ?? 0)))))))),
      g.my_outliers.length ? h("div", {}, h("h3", { style: "margin-bottom:8px" }, "Mine that did better than usual"), outliers(g.my_outliers)) : null, g.competitor_outliers.length ? h("div", {}, h("h3", { style: "margin-bottom:8px" }, "Theirs that did far better than usual"), outliers(g.competitor_outliers)) : null);
    box.append(p); draws.set(p, () => gs.forEach((x) => x.draw()));
  }
  $("#rd").append(box); $("#rd-key").hidden = false; tabs(box, (p) => draws.get(p)()); sized(() => $$("[role=tabpanel]", box).forEach((p) => p.hidden || draws.get(p)())); $("#rd-date").textContent = `${r.channels} channels and ${num(r.videos)} videos, read on ${day(r.updated, true)}.`;
}).catch(() => { $("#rd").textContent = "The numbers didn’t load. Please try again in a moment."; });
