import { Nn as e, Sn as t, fr as i, lr as r } from "./dist.js";
import { n } from "./mermaid-parser.core.js";
// ../../node_modules/.pnpm/mermaid@11.17.2/node_modules/mermaid/dist/chunks/mermaid.core/infoDiagram-27XIBGKW.mjs
var a = { parse: /* @__PURE__ */ i(async (e) => {
	let t = await n("info", e);
	r.debug(t);
}, "parse") }, o = { version: "11.17.2" }, s = {
	parser: a,
	db: { getVersion: /* @__PURE__ */ i(() => o.version, "getVersion") },
	renderer: { draw: /* @__PURE__ */ i((i, n, a) => {
		r.debug("rendering info diagram\n" + i);
		let o = t(n);
		e(o, 100, 400, !0), o.append("g").append("text").attr("x", 100).attr("y", 40).attr("class", "version").attr("font-size", 32).style("text-anchor", "middle").text(`v${a}`);
	}, "draw") }
};
export { s as diagram };
