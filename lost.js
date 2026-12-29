// Not found: three tangled pipes, and one of them leads home. The tangle is different every time.
import { calm, capsule, el, pipes, wait } from "./tubes.js?v=6ede6f8f";
import { $, h } from "./site.js?v=6ede6f8f";
const box = $("#maze"), say = $("#lost-say"), C = ["#ffd84a", "#35c2a4", "#ff7e5f"], X = [110, 330, 550]; let busy = false;
function tangle() {
  const mix = () => X.map((_, i) => i).sort(() => Math.random() - 0.5), rows = [[0, 1, 2]]; while (rows.length < 4) { const m = mix(); if (m.some((v, i) => v === rows.at(-1)[i])) continue; rows.push(m); } const Y = [34, 142, 250, 358], home = Math.floor(Math.random() * 3);
  const svg = el("svg", { class: "maze", viewBox: "0 0 660 392", "aria-hidden": "true" }), nets = X.map((_, i) => { let d = `M${X[i]} 6V${Y[0]}`; for (let k = 1; k < 4; k++) { const a = X[rows[k - 1][i]], b = X[rows[k][i]], m = (Y[k] - Y[k - 1]) * 0.55; d += `C${a} ${Y[k - 1] + m} ${b} ${Y[k] - m} ${b} ${Y[k]}`; } d += "V386"; const g = el("g"); svg.append(g); g.append(el("path", { d, fill: "none", stroke: "var(--wall)", "stroke-width": 42 })); document.body.append(svg); return { net: pipes(g, 30, [{ d }]), end: rows[3][i] }; });
  const buttons = X.map((_, i) => { const b = h("button", { class: "btn line", type: "button" }, `Pipe ${i + 1}`); b.onclick = () => send(i); return b; }), ends = X.map((_, k) => h("span", { class: "plate" }, k === home ? "Home" : "Nowhere")); box.replaceChildren(h("div", { class: "three" }, ...buttons), svg, h("div", { class: "three" }, ...ends));
  async function send(i) { if (busy) return; busy = true; const { net, end } = nets[i], c = capsule(net, C[i]); say.textContent = "On its way."; await c.run(net.lines[0], { speed: 300 }); if (end === home) { say.textContent = "That’s the one. Going home."; await wait(calm.matches ? 300 : 900); location.href = "index.html"; } else { say.textContent = "That one ends nowhere. Try another."; buttons[i].disabled = true; c.hide(); } busy = false; }
}
tangle();
