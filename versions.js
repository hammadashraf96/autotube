// Version history, newest first.
import { $, day, get, h } from "./site.js?v=6ede6f8f";
get("versions").then((v) => { $("#vers").append(...v.versions.map((x) => h("li", { id: x.version }, h("b", {}, x.version), h("time", { datetime: x.date }, day(x.date, true)), h("p", {}, x.summary + ".")))); $("#vers-date").textContent = `Up to date on ${day(v.updated, true)}.`; }).catch(() => { $("#vers").textContent = "The list didn’t load. Please try again in a moment."; });
