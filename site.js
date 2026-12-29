// Small things several pages share: reading the data files, dates and numbers, and choosing one of several panels.
export const $ = (s, from = document) => from.querySelector(s), $$ = (s, from = document) => [...from.querySelectorAll(s)];
export const h = (name, attr = {}, ...kids) => { const e = document.createElement(name); for (const k in attr) if (attr[k] != null && attr[k] !== false) e.setAttribute(k, attr[k] === true ? "" : attr[k]); e.append(...kids.filter((k) => k != null)); return e; };
export const get = async (file) => { const r = await fetch(file + ".json", { cache: "no-cache" }); if (!r.ok) throw Error(file + ": " + r.status); return r.json(); };
export const COLOUR = { "The Minds Sketch": "#b49aff", "Coinwise Sketch": "#35c2a4", "Tiny Streak": "#ff7e5f", "Outlasted It": "#ffd84a" };
const at = (iso) => new Date(iso.slice(0, 10) + "T12:00:00Z");
export const day = (iso, year = false) => at(iso).toLocaleDateString("en-GB", { day: "numeric", month: year ? "long" : "short", year: year ? "numeric" : undefined, timeZone: "UTC" });
export const num = (n) => n.toLocaleString("en-GB"), short = (n) => (n < 10000 ? num(n) : new Intl.NumberFormat("en-GB", { notation: "compact", maximumSignificantDigits: 3 }).format(n)), many = (n, one, more = one + "s") => `${num(n)} ${n === 1 ? one : more}`;
// only addresses on YouTube become links
export const film = (url) => (/^https:\/\/(youtu\.be|www\.youtube\.com)\//.test(url) ? url : null), watch = (id) => (/^[\w-]{6,20}$/.test(id) ? "https://youtu.be/" + id : null);

// Turns every [data-tabs] box into a row of buttons with one panel open. Without this script all panels simply follow each other.
export function tabs(box, opened = () => {}) {
  const panels = $$(":scope > [data-name]", box), hash = box.hasAttribute("data-hash"), slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-"), row = h("div", { class: "tabs", role: "tablist", "aria-label": box.dataset.tabs });
  const buttons = panels.map((p, i) => { p.id ||= "p-" + slug(p.dataset.name); const b = h("button", { type: "button", role: "tab", id: "t-" + p.id, "aria-controls": p.id }, p.dataset.name); p.setAttribute("role", "tabpanel"); p.setAttribute("aria-labelledby", b.id); b.onclick = () => open(i, true); return b; });
  const open = (i, mine) => { buttons.forEach((b, k) => { b.setAttribute("aria-selected", k === i); b.tabIndex = k === i ? 0 : -1; panels[k].hidden = k !== i; }); if (mine && hash) history.replaceState(null, "", "#" + panels[i].id); opened(panels[i], i); };
  row.onkeydown = (e) => { const now = buttons.indexOf(document.activeElement), to = { ArrowRight: now + 1, ArrowDown: now + 1, ArrowLeft: now - 1, ArrowUp: now - 1, Home: 0, End: buttons.length - 1 }[e.key]; if (to === undefined || now < 0) return; e.preventDefault(); const i = (to + buttons.length) % buttons.length; open(i, true); buttons[i].focus(); };
  row.append(...buttons); box.prepend(row); const asked = () => panels.findIndex((p) => "#" + p.id === location.hash); if (hash) addEventListener("hashchange", () => asked() >= 0 && open(asked())); open(hash && asked() >= 0 ? asked() : 0);
}
// runs again when the page gets another width, not when a phone's address bar slides away
export function sized(draw) { let was = 0, soon; const go = () => { if (innerWidth !== was) { was = innerWidth; draw(); } }; go(); addEventListener("resize", () => { clearTimeout(soon); soon = setTimeout(go, 120); }); document.fonts?.ready.then(() => { was = 0; go(); }); }
