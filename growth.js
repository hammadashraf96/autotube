// Growth: a slider that wipes from an older picture to a newer one, and every public video as a capsule on its day.
import { el } from "./tubes.js?v=6ede6f8f";
import { $, $$, COLOUR, day, get, h, many, sized, tabs, watch } from "./site.js?v=6ede6f8f";
for (const box of $$(".grow")) {
  const pics = $$("img", box), range = $("input", box), says = $$("li", box), when = $(".when", box), frame = $(".wipe", box), n = pics.length - 1; range.hidden = false; when.hidden = false;
  const set = (v) => { range.value = v; const k = Math.min(n - 1, Math.floor(v)), f = v - k, near = Math.round(v); pics.forEach((p, i) => { if (i) p.style.clipPath = `inset(0 ${(1 - Math.min(1, Math.max(0, v - i + 1))) * 100}% 0 0)`; }); frame.style.setProperty("--x", f * 100 + "%"); says.forEach((s, i) => (s.hidden = i !== near)); when.textContent = says[near].dataset.when; range.setAttribute("aria-valuetext", `${says[near].dataset.when}: ${says[near].textContent}`); };
  range.oninput = () => set(+range.value); range.onkeydown = (e) => { const to = { ArrowRight: 0.1, ArrowUp: 0.1, ArrowLeft: -0.1, ArrowDown: -0.1, PageUp: 1, PageDown: -1 }[e.key]; if (to) { e.preventDefault(); set(Math.max(0, Math.min(n, +range.value + to))); } };
  // pulling on the picture itself does the same
  frame.ondragstart = () => false; frame.onpointerdown = (e) => { frame.setPointerCapture(e.pointerId); const k = Math.min(n - 1, Math.floor(+range.value)), to = (e) => { const r = frame.getBoundingClientRect(); set(k + Math.max(0, Math.min(1, (e.clientX - r.left) / r.width))); }; to(e); frame.onpointermove = to; }; frame.onpointerup = frame.onpointercancel = () => (frame.onpointermove = null);
  set(n - 0.5);
}
tabs($("[data-tabs]"));

get("evolution").then((e) => {
  const all = e.channels.flatMap((c) => c.videos.map((v) => ({ ...v, channel: c.name }))), days = all.map((v) => v.date).sort(), one = 864e5, from = Date.parse(days[0]), to = Date.parse(days.at(-1)), told = $("#told"), rest = told.textContent;
  sized(() => {
    const w = Math.min(1288, $("main").clientWidth - 2 * parseFloat(getComputedStyle($("main")).paddingLeft)), thin = w < 640, x0 = thin ? 10 : 150, step = (w - x0 - 14) / ((to - from) / one + 1), H = thin ? 40 : 46, gap = thin ? 84 : 66, x = (d) => x0 + ((Date.parse(d) - from) / one) * step, svg = el("svg", { class: "days", viewBox: `0 0 ${w} ${gap * e.channels.length + 26}`, role: "img", "aria-label": `${all.length} public videos from ${day(days[0])} to ${day(days.at(-1))}. The same videos are listed below.` });
    e.channels.forEach((c, r) => {
      const y = r * gap + (thin ? 28 : 6), t = el("text", { x: thin ? 0 : 0, y: thin ? y - 9 : y + H / 2 + 5, class: "name" }); t.textContent = c.name; svg.append(t, el("rect", { x: x0 - 6, y, width: w - x0 + 4, height: H, rx: 7, fill: "var(--bore)", stroke: "var(--glass)", "stroke-width": 2 }), el("rect", { x: x0, y: y + 5, width: w - x0 - 8, height: 3, rx: 1.5, fill: "#fff", "fill-opacity": 0.3 }));
      const same = {}; for (const v of c.videos) (same[v.date] ??= []).push(v);
      for (const [d, list] of Object.entries(same)) list.forEach((v, k) => { const tall = (H - 14) / list.length, a = el("a", { href: watch(v.id) ?? "#", tabindex: -1 }), box = el("rect", { class: "v", x: x(d) + 1, y: y + 10 + k * tall, width: Math.max(3, step - 2), height: Math.max(3, tall - 2), rx: Math.min(4, step / 3), fill: COLOUR[c.name] ?? "#fff" }); a.append(box); a.onpointerenter = () => (told.textContent = `${day(v.date)}, ${c.name}: ${v.title}`); a.onpointerleave = () => (told.textContent = rest); svg.append(a); });
    });
    for (let t = from, i = 0; t <= to; t += 7 * one, i++) if (!thin || i % 2 === 0) { const s = el("text", { x: x(new Date(t).toISOString().slice(0, 10)), y: gap * e.channels.length + 20 }); s.textContent = day(new Date(t).toISOString()); svg.append(s); }
    $("#days").replaceChildren(svg);
  });
  const lists = h("div", { "data-tabs": "Videos of" }); for (const c of e.channels) lists.append(h("div", { "data-name": c.name, class: "pane", id: "list-" + c.name.toLowerCase().replace(/\W+/g, "-") }, h("ul", { class: "list" }, ...[...c.videos].reverse().map((v) => h("li", {}, h("a", { href: watch(v.id) }, h("time", { datetime: v.date }, day(v.date)), h("span", {}, v.title))))))); $("#lists").append(lists); tabs(lists);
  $("#miles").append(...[...e.milestones].reverse().map((m) => h("li", {}, h("time", { datetime: m.date }, day(m.date)), h("b", {}, m.channel || "All channels"), h("span", {}, m.text)))); $("#evo-date").textContent = `${many(all.length, "video")}, counted on ${day(e.updated, true)}.`; $("#every").hidden = $("#mile-sec").hidden = false; dispatchEvent(new Event("resize"));
}).catch(() => {});
