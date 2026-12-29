// Channels: one at a time, with today's numbers under each.
import { $, $$, get, many, tabs } from "./site.js?v=6ede6f8f";
tabs($("[data-tabs]"));
get("stats").then((s) => { for (const p of $$("[data-channel]")) { const c = s.channels.find((c) => c.name === p.dataset.channel); if (c) { p.textContent = `${many(c.videos, "public video")}, ${many(c.views, "view")}, ${many(c.subscribers, "subscriber")}`; p.hidden = false; } } }).catch(() => {});
