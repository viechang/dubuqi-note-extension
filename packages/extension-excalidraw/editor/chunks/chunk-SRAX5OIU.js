import { r } from "./rolldown-runtime.js";
// ../../node_modules/.pnpm/@excalidraw+excalidraw@0.18_786435c9dcfb0bb011c63efea81a5de8/node_modules/@excalidraw/excalidraw/dist/prod/chunk-SRAX5OIU.js
var t = Object.defineProperty, n = ((t) => typeof r < "u" ? r : typeof Proxy < "u" ? new Proxy(t, { get: (t, n) => (typeof r < "u" ? r : t)[n] }) : t)(function(t) {
	if (typeof r < "u") return r.apply(this, arguments);
	throw Error("Dynamic require of \"" + t + "\" is not supported");
}), e = (r) => (t) => {
	var n = r[t];
	if (n) return n();
	throw Error("Module not found in bundle: " + t);
}, i = (r, n) => {
	for (var e in n) t(r, e, {
		get: n[e],
		enumerable: !0
	});
}, a = (r, n, e) => (((r, n, e) => n in r ? t(r, n, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: e
}) : r[n] = e)(r, typeof n == "symbol" ? n : n + "", e), e);
export { a as i, e as n, i as r, n as t };
