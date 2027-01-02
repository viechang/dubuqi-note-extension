import { i as e, n as t, t as n } from "./rolldown-runtime.js";
var a = {
	rect: "rectangle",
	circle: "ellipse"
}, i = {
	startOnLoad: !1,
	flowchart: { curve: "linear" },
	themeVariables: { fontSize: "20px" },
	maxEdges: 500,
	maxTextSize: 5e4
}, 
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/GraphConverter.js
r = class {
	constructor({ converter: e }) {
		this.convert = (e, t) => this.converter(e, {
			...t,
			fontSize: t.fontSize || 20
		}), this.converter = e;
	}
}, 
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/interfaces.js
o;
{
	let e = o ||= {};
	e.ROUND = "round", e.STADIUM = "stadium", e.DOUBLECIRCLE = "doublecircle", e.CIRCLE = "circle", e.DIAMOND = "diamond", e.CYLINDER = "cylinder";
}
var s;
{
	let e = s ||= {};
	e.COLOR = "color";
}
var c;
{
	let e = c ||= {};
	e.FILL = "fill", e.STROKE = "stroke", e.STROKE_WIDTH = "stroke-width", e.STROKE_DASHARRAY = "stroke-dasharray";
}
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/helpers.js
var l = (/* @__PURE__ */ n(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.removeMarkdown = void 0, e.removeMarkdown = function(e, t) {
		t === void 0 && (t = { listUnicodeChar: "" }), t ||= {}, t.listUnicodeChar = t.hasOwnProperty("listUnicodeChar") ? t.listUnicodeChar : !1, t.stripListLeaders = !t.hasOwnProperty("stripListLeaders") || t.stripListLeaders, t.gfm = !t.hasOwnProperty("gfm") || t.gfm, t.useImgAltText = !t.hasOwnProperty("useImgAltText") || t.useImgAltText, t.preserveLinks = t.hasOwnProperty("preserveLinks") ? t.preserveLinks : !1;
		var n = e || "";
		n = n.replace(/^(-\s*?|\*\s*?|_\s*?){3,}\s*$/gm, "");
		try {
			t.stripListLeaders && (n = t.listUnicodeChar ? n.replace(/^([\s\t]*)([\*\-\+]|\d+\.)\s+/gm, t.listUnicodeChar + " $1") : n.replace(/^([\s\t]*)([\*\-\+]|\d+\.)\s+/gm, "$1")), t.gfm && (n = n.replace(/\n={2,}/g, "\n").replace(/~{3}.*\n/g, "").replace(/~~/g, "").replace(/`{3}.*\n/g, "")), t.preserveLinks && (n = n.replace(/\[(.*?)\][\[\(](.*?)[\]\)]/g, "$1 ($2)")), n = n.replace(/<[^>]*>/g, "").replace(/^[=\-]{2,}\s*$/g, "").replace(/\[\^.+?\](\: .*?$)?/g, "").replace(/\s{0,2}\[.*?\]: .*?$/g, "").replace(/\!\[(.*?)\][\[\(].*?[\]\)]/g, t.useImgAltText ? "$1" : "").replace(/\[(.*?)\][\[\(].*?[\]\)]/g, "$1").replace(/^\s{0,3}>\s?/g, "").replace(/(^|\n)\s{0,3}>\s?/g, "\n\n").replace(/^\s{1,2}\[(.*?)\]: (\S+)( ".*?")?\s*$/g, "").replace(/^(\n)?\s{0,}#{1,6}\s+| {0,}(\n)?\s{0,}#{0,} {0,}(\n)?\s{0,}$/gm, "$1$2$3").replace(/([\*_]{1,3})(\S.*?\S{0,1})\1/g, "$2").replace(/([\*_]{1,3})(\S.*?\S{0,1})\1/g, "$2").replace(/(`{3,})(.*?)\1/gm, "$2").replace(/`(.+?)`/g, "$1").replace(/\n{2,}/g, "\n\n");
		} catch (t) {
			return console.error(t), e;
		}
		return n;
	};
})))(), u = {
	arrow_circle: { endArrowhead: "circle" },
	arrow_cross: { endArrowhead: "bar" },
	arrow_open: {
		endArrowhead: null,
		startArrowhead: null
	},
	double_arrow_circle: {
		endArrowhead: "circle",
		startArrowhead: "circle"
	},
	double_arrow_cross: {
		endArrowhead: "bar",
		startArrowhead: "bar"
	},
	double_arrow_point: {
		endArrowhead: "arrow",
		startArrowhead: "arrow"
	}
}, d = (e) => {
	let t = e.text;
	return e.labelType === "markdown" && (t = (0, l.removeMarkdown)(e.text)), f(t);
}, f = (e) => e.replace(/\s?(fa|fab):[a-zA-Z0-9-]+/g, ""), p = (e) => {
	let t = {};
	return Object.keys(e).forEach((n) => {
		switch (n) {
			case c.FILL:
				t.backgroundColor = e[n], t.fillStyle = "solid";
				break;
			case c.STROKE:
				t.strokeColor = e[n];
				break;
			case c.STROKE_WIDTH:
				t.strokeWidth = Number(e[n]?.split("px")[0]);
				break;
			case c.STROKE_DASHARRAY: t.strokeStyle = "dashed";
		}
	}), t;
}, m = (e) => {
	let t = {};
	return Object.keys(e).forEach((n) => {
		n === s.COLOR && (t.strokeColor = e[n]);
	}), t;
}, h = .62, g = 12, _ = 12, v = (e, t) => Math.max(20, Math.ceil(e.length * t * h)), y = (e, t, n, r) => {
	let i = r || 20;
	if (e !== o.CYLINDER || !t || t.includes("\n")) return i;
	let a = Math.max(20, n - g);
	return v(t, i) <= a ? i : Math.max(_, Math.floor(a / (t.length * h)));
}, b = (e) => {
	let t = {};
	e.subGraphs.map((n) => {
		n.nodeIds.forEach((r) => {
			t[n.id] = {
				id: n.id,
				parent: null,
				isLeaf: !1
			}, t[r] = {
				id: r,
				parent: n.id,
				isLeaf: e.vertices[r] !== void 0
			};
		});
	});
	let n = {};
	return [...Object.keys(e.vertices), ...e.subGraphs.map((e) => e.id)].forEach((e) => {
		if (!t[e]) return;
		let r = t[e], i = [];
		for (r.isLeaf || i.push(`subgraph_group_${r.id}`); r.parent;) i.push(`subgraph_group_${r.parent}`), r = t[r.parent];
		n[e] = i;
	}), {
		getGroupIds: (e) => n[e] || [],
		getParentId: (e) => t[e] ? t[e].parent : null
	};
}, x = new r({ converter: (e, t) => {
	let n = [], r = t.fontSize, { getGroupIds: i, getParentId: a } = b(e);
	return e.subGraphs.reverse().forEach((e) => {
		let t = i(e.id), a = d(e), o = v(a, r || 16) + 64, s = Math.max(e.width, o), c = e.x - (s - e.width) / 2, l = p(e.containerStyle), u = m(e.labelStyle), f = {
			id: e.id,
			type: "rectangle",
			groupIds: t,
			x: c,
			y: e.y,
			width: s,
			height: e.height,
			label: {
				groupIds: t,
				text: a,
				fontSize: r,
				verticalAlign: "top",
				...u
			},
			...l
		};
		n.push(f);
	}), Object.values(e.vertices).forEach((e) => {
		if (!e) return;
		let t = i(e.id), a = d(e), s = y(e.type, a, e.width, r), c = p(e.containerStyle), l = m(e.labelStyle), u = {
			id: e.id,
			type: "rectangle",
			groupIds: t,
			x: e.x,
			y: e.y,
			width: e.width,
			height: e.height,
			strokeWidth: 2,
			label: {
				groupIds: t,
				text: a,
				fontSize: s,
				...l
			},
			link: e.link || null,
			...c
		};
		switch (e.type) {
			case o.STADIUM:
			case o.ROUND:
				u = {
					...u,
					roundness: { type: 3 }
				};
				break;
			case o.DOUBLECIRCLE: {
				t.push(`doublecircle_${e.id}}`);
				let r = {
					type: "ellipse",
					groupIds: t,
					x: e.x + 5,
					y: e.y + 5,
					width: e.width - 10,
					height: e.height - 10,
					strokeWidth: 2,
					roundness: { type: 3 },
					label: {
						groupIds: t,
						text: a,
						fontSize: s,
						...l
					}
				};
				u = {
					...u,
					groupIds: t,
					type: "ellipse"
				}, n.push(r);
				break;
			}
			case o.CIRCLE:
				u.type = "ellipse";
				break;
			case o.DIAMOND: u.type = "diamond";
		}
		n.push(u);
	}), e.edges.forEach((e) => {
		let t = [], o = a(e.start), s = a(e.end);
		o && o === s && (t = i(o));
		let { startX: c, startY: l, reflectionPoints: f } = e, p = f.map((e) => ((e, t) => [e, t])(e.x - f[0].x, e.y - f[0].y)), m = ((e) => u[e])(e.type || "arrow_point"), h = n.find((t) => t.id === e.start), g = n.find((t) => t.id === e.end);
		if (!h || !g) return;
		let _ = {
			id: `${e.start}_${e.end}`,
			type: "arrow",
			groupIds: t,
			x: c,
			y: l,
			strokeWidth: e.stroke === "thick" ? 4 : 2,
			strokeStyle: e.stroke === "dotted" ? "dashed" : void 0,
			points: p,
			...e.text ? { label: {
				text: d(e),
				fontSize: r,
				groupIds: t
			} } : {},
			roundness: { type: 2 },
			...m,
			start: { id: h.id || "" },
			end: { id: g.id || "" }
		};
		n.push(_);
	}), { elements: n };
} }), 
// ../../node_modules/.pnpm/nanoid@4.0.2/node_modules/nanoid/index.browser.js
S = (e = 21) => crypto.getRandomValues(new Uint8Array(e)).reduce((e, t) => (t &= 63, e += t < 36 ? t.toString(36) : t < 62 ? (t - 26).toString(36).toUpperCase() : t > 62 ? "-" : "_"), ""), 
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/types/graphImage.js
C = new r({ converter: (e) => {
	let t = S(), { width: n, height: r } = e, i = {
		type: "image",
		x: 0,
		y: 0,
		width: n,
		height: r,
		status: "saved",
		fileId: t
	};
	return {
		files: { [t]: {
			id: t,
			mimeType: e.mimeType,
			dataURL: e.dataURL
		} },
		elements: [i]
	};
} }), 
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/transformToExcalidrawSkeleton.js
w = (e, t) => [e, t], T = (e) => e.replace(/\\n/g, "\n"), E = (e) => {
	let t = {
		type: "line",
		x: e.startX,
		y: e.startY,
		points: [w(0, 0), w(e.endX - e.startX, e.endY - e.startY)],
		width: e.endX - e.startX,
		height: e.endY - e.startY,
		strokeStyle: e.strokeStyle || "solid",
		strokeColor: e.strokeColor || "#000",
		strokeWidth: e.strokeWidth || 1
	};
	return e.groupId && Object.assign(t, { groupIds: [e.groupId] }), e.id && Object.assign(t, { id: e.id }), t;
}, D = (e) => {
	let t = {
		type: "text",
		x: e.x,
		y: e.y,
		width: e.width,
		height: e.height,
		text: T(e.text) || "",
		fontSize: e.fontSize,
		verticalAlign: "top",
		strokeColor: e.color
	};
	return e.groupId && Object.assign(t, { groupIds: [e.groupId] }), e.id && Object.assign(t, { id: e.id }), t;
}, O = (e) => {
	let t = {
		text: T(e?.label?.text || ""),
		fontSize: e?.label?.fontSize,
		textAlign: e.label?.textAlign,
		verticalAlign: e.label?.verticalAlign || "middle",
		strokeColor: e.label?.color || "#000",
		...e.groupId ? { groupIds: [e.groupId] } : {}
	}, n = {};
	e.type === "rectangle" && e.subtype === "activation" && (n = {
		backgroundColor: "#e9ecef",
		fillStyle: "solid"
	});
	let r = {
		id: e.id,
		type: e.type,
		x: e.x,
		y: e.y,
		width: e.width,
		height: e.height,
		label: t,
		strokeStyle: e?.strokeStyle,
		strokeWidth: e?.strokeWidth,
		strokeColor: e?.strokeColor,
		backgroundColor: e?.bgColor,
		fillStyle: "solid",
		...n
	};
	return e.groupId && Object.assign(r, { groupIds: [e.groupId] }), r;
}, k = (e) => {
	let t = {
		type: "arrow",
		x: e.startX,
		y: e.startY,
		points: e.points?.map(([e, t]) => w(e, t)) || [w(0, 0), w(e.endX - e.startX, e.endY - e.startY)],
		width: e.endX - e.startX,
		height: e.endY - e.startY,
		strokeStyle: e?.strokeStyle || "solid",
		endArrowhead: e?.endArrowhead || null,
		startArrowhead: e?.startArrowhead || null,
		label: {
			text: T(e?.label?.text || ""),
			fontSize: 16,
			textAlign: e?.label?.textAlign,
			verticalAlign: e?.label?.verticalAlign
		},
		roundness: { type: 2 },
		start: e.start,
		end: e.end
	};
	return e.groupId && Object.assign(t, { groupIds: [e.groupId] }), t;
}, 
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/types/sequence.js
ee = 10, te = 16, ne = 24, re = 4, A = (e) => {
	if (!e) return !0;
	let t = e.trim().toLowerCase();
	return t === "transparent" || t === "none" || t === "rgba(0,0,0,0)" || t === "rgba(0, 0, 0, 0)";
}, ie = (e, t, n = !0) => {
	let r = e.groupIds ?? [];
	if (r.includes(t) || (e.groupIds = [...r, t]), !n || !e.label) return;
	let i = e.label.groupIds ?? [];
	i.includes(t) || (e.label.groupIds = [...i, t]);
}, ae = new r({ converter: (e) => {
	let t = [], n = [];
	if (Object.values(e.nodes).forEach((e) => {
		e && e.length && e.forEach((e) => {
			let r;
			switch (e.type) {
				case "line":
					r = E(e);
					break;
				case "rectangle":
				case "ellipse":
					r = O(e);
					break;
				case "text":
					r = D(e);
					break;
				default: throw `unknown type ${e.type}`;
			}
			e.type === "rectangle" && e?.subtype === "activation" ? n.push(r) : t.push(r);
		});
	}), Object.values(e.lines).forEach((e) => {
		e && t.push(E(e));
	}), Object.values(e.arrows).forEach((e) => {
		e && (t.push(k(e)), e.sequenceNumber && t.push(O(e.sequenceNumber)));
	}), t.push(...n), e.loops) {
		let { lines: n, texts: r, nodes: i } = e.loops;
		n.forEach((e) => {
			t.push(E(e));
		}), r.forEach((e) => {
			t.push(D(e));
		}), i.forEach((e) => {
			t.push(O(e));
		});
	}
	return e.groups && e.groups.forEach((e) => {
		let { actorKeys: n, name: r } = e, i = 1e400, a = 1e400, o = 0, s = 0;
		if (!n.length) return;
		let c = t.filter((e) => {
			if (e.id) {
				let t = e.id.indexOf("-"), r = e.id.substring(0, t);
				return n.includes(r);
			}
			return !1;
		});
		if (!c.length || (c.forEach((e) => {
			e.x !== void 0 && e.y !== void 0 && e.width !== void 0 && e.height !== void 0 && (i = Math.min(i, e.x), a = Math.min(a, e.y), o = Math.max(o, e.x + e.width), s = Math.max(s, e.y + e.height));
		}), !Number.isFinite(i) || !Number.isFinite(a) || !Number.isFinite(o) || !Number.isFinite(s))) return;
		let l = i - ee, u = a - ee, d = o - i + 20, f = s - a + 20, p = S(), m = S(), h = O({
			type: "rectangle",
			x: l,
			y: u,
			width: d,
			height: f,
			bgColor: A(e.fill) ? void 0 : e.fill,
			strokeColor: "#1f1f1f",
			strokeWidth: 1,
			id: p,
			groupId: m
		});
		if (t.unshift(h), t.forEach((e) => {
			e.id !== p && e.x !== void 0 && e.y !== void 0 && e.width !== void 0 && e.height !== void 0 && e.x >= i && e.x + e.width <= o && e.y >= a && e.y + e.height <= s && ie(e, m);
		}), r) {
			let e = D({
				type: "text",
				id: S(),
				text: r,
				x: l + re,
				y: u - ne,
				width: ((e, t) => Math.max(20, Math.round(e.length * t * .6)))(r, te),
				height: 24,
				fontSize: te,
				color: "#1f1f1f",
				groupId: m
			});
			ie(e, m, !1), t.push(e);
		}
	}), { elements: t };
} }), 
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/types/class.js
oe = new r({ converter: (e) => {
	let t = [];
	return e.nodes.forEach((e) => {
		e && e.length && e.forEach((e) => {
			let n;
			switch (e.type) {
				case "line":
					n = E(e);
					break;
				case "rectangle":
				case "ellipse":
					n = O(e);
					break;
				case "text":
					n = D(e);
					break;
				default: throw `unknown type ${e.type}`;
			}
			t.push(n);
		});
	}), Object.values(e.lines).forEach((e) => {
		e && t.push(E(e));
	}), Object.values(e.arrows).forEach((e) => {
		if (!e) return;
		let n = k(e);
		t.push(n);
	}), Object.values(e.text).forEach((e) => {
		let n = D(e);
		t.push(n);
	}), Object.values(e.namespaces).forEach((n) => {
		let r = Object.keys(n.classes), i = [...r], a = [
			...e.lines,
			...e.arrows,
			...e.text
		];
		r.forEach((e) => {
			let t = a.filter((t) => t.metadata && t.metadata.classId === e).map((e) => e.id);
			t.length && i.push(...t);
		});
		let o = {
			type: "frame",
			id: S(),
			name: n.id,
			children: i
		};
		t.push(o);
	}), { elements: t };
} }), 
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/types/er.js
j = new r({ converter: (e) => {
	let t = [];
	return e.nodes.forEach((e) => {
		e && e.length && e.forEach((e) => {
			let n;
			switch (e.type) {
				case "line":
					n = E(e);
					break;
				case "rectangle":
				case "ellipse":
					n = O(e);
					break;
				case "text":
					n = D(e);
					break;
				default: throw `unknown type ${e.type}`;
			}
			t.push(n);
		});
	}), e.lines.forEach((e) => {
		t.push(E(e));
	}), e.arrows.forEach((e) => {
		t.push(k(e));
	}), e.text.forEach((e) => {
		t.push(D(e));
	}), { elements: t };
} }), 
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/types/state.js
se = (e, t) => [e, t], ce = 16, le = 14, ue = 1, de = "#000000", fe = 10, pe = 10, me = 1.25, he = /* @__PURE__ */ new Set([
	"choice",
	"fork",
	"join",
	"stateStart",
	"stateEnd",
	"divider"
]), ge = (e) => e.shape === "stateEnd" ? [`state_end_group_${e.id}`] : void 0, _e = (e) => e.shape === "rectWithTitle" && e.description.length ? [e.text, ...e.description].join("\n") : e.text, ve, ye = () => {
	if (ve !== void 0) return ve;
	if (typeof document > "u") return ve = null;
	try {
		ve = document.createElement("canvas").getContext("2d");
	} catch {
		ve = null;
	}
	return ve;
}, be = (e, t) => {
	let n = ye();
	return n ? (n.font = `${t}px Excalifont, sans-serif`, n.measureText(e).width) : e.length * t * .6;
}, xe = (e, t, n) => {
	if (be(e, t) <= n) return [e];
	let r = [], i = "";
	for (let a of e) {
		let e = `${i}${a}`;
		i && be(e, t) > n ? (r.push(i), i = a) : i = e;
	}
	return i && r.push(i), r;
}, Se = (e, t, n) => {
	if (!e.trim() || be(e, t) <= n) return e;
	let r = e.split(/\s+/).filter(Boolean), i = [], a = "";
	for (let e of r) {
		let r = xe(e, t, n);
		for (let [e, o] of r.entries()) {
			let r = a ? `${a}${a && e === 0 ? " " : ""}${o}` : o;
			be(r, t) <= n ? a = r : (a && i.push(a), a = o);
		}
		r.length;
	}
	return i.push(a), i.join("\n");
}, Ce = (e, t, n) => {
	let r = e.map((e) => Se(e, t, n)).join("\n").split("\n");
	return {
		width: Math.max(...r.map((e) => be(e, t))),
		height: r.length * t * me
	};
}, we = (e, t, n, r) => {
	let i = e.split("\n");
	for (let e = ce; e >= le; e -= ue) {
		let { height: r } = Ce(i, e, t);
		if (r <= n) return e;
	}
	return r;
}, Te = (e) => {
	let t = _e(e);
	if (!t || he.has(e.shape)) return ce;
	let n = Math.max(1, e.width - fe), r = Math.max(1, e.height - pe), i = t.split("\n");
	return i.length > 1 && Math.max(...i.map((e) => be(e, ce))) <= n ? ce : we(t, n, r, i.length === 1 ? ce : le);
}, Ee = (e) => {
	if (he.has(e.shape)) return;
	let t = _e(e);
	if (t) return {
		text: t,
		fontSize: Te(e),
		verticalAlign: e.shape === "rectWithTitle" || e.shape === "roundedWithTitle" ? "top" : "middle",
		...m(e.labelStyle)
	};
}, et = (e) => {
	let t = p(e.containerStyle), n = Ee(e), r = e.shape === "choice" ? "diamond" : e.shape === "stateStart" || e.shape === "stateEnd" ? "ellipse" : "rectangle", i = e.shape === "rect" || e.shape === "rectWithTitle" || e.shape === "roundedWithTitle", a = e.shape === "stateStart" || e.shape === "fork" || e.shape === "join", o = t.backgroundColor || t.strokeColor || de, s = t.strokeColor || t.backgroundColor || de;
	return {
		id: e.id,
		type: r,
		...ge(e) ? { groupIds: ge(e) } : {},
		x: e.x,
		y: e.y,
		width: e.width,
		height: e.height,
		...n ? { label: n } : {},
		...t,
		...i ? { roundness: { type: 3 } } : {},
		...a ? {
			backgroundColor: o,
			strokeColor: s,
			fillStyle: "solid"
		} : {}
	};
}, tt = (e) => {
	if (!e.dividerLine) return null;
	let t = p(e.containerStyle);
	return {
		id: `${e.id}__divider`,
		type: "line",
		x: e.dividerLine.startX,
		y: e.dividerLine.startY,
		width: e.dividerLine.endX - e.dividerLine.startX,
		height: e.dividerLine.endY - e.dividerLine.startY,
		points: [se(0, 0), se(e.dividerLine.endX - e.dividerLine.startX, e.dividerLine.endY - e.dividerLine.startY)],
		strokeColor: t.strokeColor || "#000",
		strokeWidth: t.strokeWidth || 1
	};
}, nt = (e) => {
	let t = p(e.containerStyle), n = Math.max(2, Math.min(e.width, e.height) * .32), r = e.endInnerColor || t.strokeColor || t.backgroundColor || de;
	return {
		id: `${e.id}__inner`,
		type: "ellipse",
		groupIds: ge(e),
		x: e.x + n,
		y: e.y + n,
		width: Math.max(1, e.width - n * 2),
		height: Math.max(1, e.height - n * 2),
		backgroundColor: r,
		strokeColor: r,
		fillStyle: "solid",
		strokeWidth: 1
	};
}, rt = (e) => {
	let t = e.reflectionPoints.map((e, t, n) => {
		let r = n[0];
		return t === 0 ? se(0, 0) : se(e.x - r.x, e.y - r.y);
	});
	return {
		id: e.id,
		type: "arrow",
		x: e.startX,
		y: e.startY,
		width: e.endX - e.startX,
		height: e.endY - e.startY,
		points: t,
		strokeColor: e.strokeColor || "#000",
		strokeWidth: e.strokeWidth || 2,
		strokeStyle: e.strokeStyle || "solid",
		endArrowhead: e.isNoteEdge ? null : "triangle",
		roundness: { type: 2 },
		start: { id: e.start },
		end: { id: e.end },
		...e.text ? { label: {
			text: e.text,
			fontSize: 16
		} } : {}
	};
}, it = new r({ converter: (e) => {
	let t = [];
	return e.nodes.forEach((e) => {
		if (!e.isRenderable) return;
		let n = et(e);
		t.push(n);
		let r = tt(e);
		r && t.push(r), e.shape === "stateEnd" && t.push(nt(e));
	}), e.edges.forEach((e) => {
		t.push(rt(e));
	}), { elements: t };
} }), 
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/utils.js
M = (e) => {
	e = st(e);
	let t = e.replace(/#(\d+);/g, "&#$1;").replace(/#([a-z]+);/g, "&$1;"), n = document.createElement("textarea");
	return n.innerHTML = t, n.value;
}, at = (e) => {
	let t = e.getAttribute("transform")?.match(/translate\(([ \d.-]+),\s*([\d.-]+)\)/), n = 0, r = 0;
	return t && (n = Number(t[1]), r = Number(t[2])), {
		transformX: n,
		transformY: r
	};
}, ot = (e) => {
	let t = e;
	return t = t.replace(/style.*:\S*#.*;/g, (e) => e.substring(0, e.length - 1)), t = t.replace(/classDef.*:\S*#.*;/g, (e) => e.substring(0, e.length - 1)), t = t.replace(/#\w+;/g, (e) => {
		let t = e.substring(1, e.length - 1);
		return /^\+?\d+$/.test(t) ? `ﬂ°°${t}¶ß` : `ﬂ°${t}¶ß`;
	});
}, st = function(e) {
	return e.replace(/ﬂ°°/g, "#").replace(/ﬂ°/g, "&").replace(/¶ß/g, ";");
}, ct = .5, lt = (e, t = ct) => {
	let n = [];
	return e.forEach((e) => {
		let r = n[n.length - 1];
		r && Math.hypot(e[0] - r[0], e[1] - r[1]) <= t || n.push(e);
	}), n;
}, ut = (e) => {
	let t = e.getAttribute("d");
	if (!t) return null;
	let n = Array.from(t.matchAll(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi), (e) => Number(e[0]));
	return n.length < 4 ? null : {
		startX: n[0],
		startY: n[1],
		endX: n[n.length - 2],
		endY: n[n.length - 1]
	};
}, dt = (e) => {
	let t = e.getAttribute("data-points");
	if (!t) {
		let t = ut(e);
		return t ? [{
			x: t.startX,
			y: t.startY
		}, {
			x: t.endX,
			y: t.endY
		}] : [];
	}
	try {
		let e = atob(t), n = JSON.parse(e);
		return Array.isArray(n) ? n.filter((e) => e && typeof e.x == "number" && typeof e.y == "number" && Number.isFinite(e.x) && Number.isFinite(e.y)) : [];
	} catch {
		return [];
	}
}, ft = (e, t = {
	x: 0,
	y: 0
}, n = "LM") => {
	if (e.tagName.toLowerCase() !== "path") throw Error(`Invalid input: Expected an HTMLElement of tag "path", got ${e.tagName}`);
	let r = e.getAttribute("d");
	if (!r) throw Error("Path element does not contain a \"d\" attribute");
	let i = r.split(RegExp(`(?=[${n}])`)), a = i[0].substring(1).split(",").map((e) => parseFloat(e)), o = i[i.length - 1].substring(1).split(",").map((e) => parseFloat(e)), s = i.map((e) => {
		let t = e[0], n = e.substring(1).split(",").map((e) => parseFloat(e));
		return t === "C" ? {
			x: n[4],
			y: n[5],
			command: t
		} : {
			x: n[0],
			y: n[1],
			command: t
		};
	}).filter((e, t, n) => {
		if (t === 0 || t === n.length - 1) return !0;
		if (e.x === n[t - 1].x && e.y === n[t - 1].y || t === n.length - 2 && e.command === "C") return !1;
		if (t === n.length - 2 && (n[t - 1].x === e.x || n[t - 1].y === e.y)) {
			let t = n[n.length - 1];
			return Math.hypot(t.x - e.x, t.y - e.y) > 20;
		}
		return e.x !== n[t - 1].x || e.y !== n[t - 1].y;
	}).map((e) => ({
		x: e.x + t.x,
		y: e.y + t.y
	}));
	return {
		startX: a[0] + t.x,
		startY: a[1] + t.y,
		endX: o[0] + t.x,
		endY: o[1] + t.y,
		reflectionPoints: s
	};
}, pt = (e, t = {}) => ((e) => ({
	...e,
	elements: e.elements.map((e) => {
		if (!("points" in e) || !Array.isArray(e.points)) return e;
		let t = e.points;
		if (t.length < 2) return e;
		let n = lt(t);
		return n.length === t.length ? e : {
			...e,
			points: n
		};
	})
}))((() => {
	switch (e.type) {
		case "graphImage": return C.convert(e, t);
		case "flowchart": return x.convert(e, t);
		case "sequence": return ae.convert(e, t);
		case "class": return oe.convert(e, t);
		case "erd": return j.convert(e, t);
		case "state": return it.convert(e, t);
		default: throw Error(`graphToExcalidraw: unknown graph type "${e.type}, only flowcharts are supported!"`);
	}
})()), 
// ../../node_modules/.pnpm/mermaid@11.17.2/node_modules/mermaid/dist/chunks/mermaid.core/chunk-Y2CYZVJY.mjs
mt = Object.defineProperty, N = (e, t) => mt(e, "name", {
	value: t,
	configurable: !0
}), ht = (e, t) => {
	for (var n in t) mt(e, n, {
		get: t[n],
		enumerable: !0
	});
}, 
// ../../node_modules/.pnpm/dayjs@1.11.23/node_modules/dayjs/dayjs.min.js
gt = /* @__PURE__ */ n(((e, t, n) => {
	var r;
	(function(n, i) {
		typeof e == "object" && t !== void 0 ? t.exports = i() : typeof r == "function" && r.amd ? r(i) : (n = typeof globalThis < "u" ? globalThis : n || self).dayjs = i();
	})(n, (function() {
		var e = "millisecond", t = "second", n = "minute", r = "hour", i = "week", a = "month", o = "quarter", s = "year", c = "date", l = "Invalid Date", u = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, d = /\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, f = {
			name: "en",
			weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
			months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
			ordinal: function(e) {
				var t = [
					"th",
					"st",
					"nd",
					"rd"
				], n = e % 100;
				return "[" + e + (t[(n - 20) % 10] || t[n] || t[0]) + "]";
			}
		}, p = function(e, t, n) {
			var r = String(e);
			return !r || r.length >= t ? e : "" + Array(t + 1 - r.length).join(n) + e;
		}, m = {
			s: p,
			z: function(e) {
				var t = -e.utcOffset(), n = Math.abs(t), r = Math.floor(n / 60), i = n % 60;
				return (t <= 0 ? "+" : "-") + p(r, 2, "0") + ":" + p(i, 2, "0");
			},
			m: function e(t, n) {
				if (t.date() < n.date()) return -e(n, t);
				var r = 12 * (n.year() - t.year()) + (n.month() - t.month()), i = t.clone().add(r, a), o = n - i < 0, s = t.clone().add(r + (o ? -1 : 1), a);
				return +(-(r + (n - i) / (o ? i - s : s - i)) || 0);
			},
			a: function(e) {
				return e < 0 ? Math.ceil(e) || 0 : Math.floor(e);
			},
			p: function(l) {
				return {
					M: a,
					y: s,
					w: i,
					d: "day",
					D: c,
					h: r,
					m: n,
					s: t,
					ms: e,
					Q: o
				}[l] || String(l || "").toLowerCase().replace(/s$/, "");
			},
			u: function(e) {
				return e === void 0;
			}
		}, h = "en", g = {};
		g[h] = f;
		var _ = "$isDayjsObject", v = function(e) {
			return e instanceof S || !(!e || !e[_]);
		}, y = function e(t, n, r) {
			var i;
			if (!t) return h;
			if (typeof t == "string") {
				var a = t.toLowerCase();
				g[a] && (i = a), n && (g[a] = n, i = a);
				var o = t.split("-");
				if (!i && o.length > 1) return e(o[0]);
			} else {
				var s = t.name;
				g[s] = t, i = s;
			}
			return !r && i && (h = i), i || !r && h;
		}, b = function(e, t) {
			if (v(e)) return e.clone();
			var n = typeof t == "object" ? t : {};
			return n.date = e, n.args = arguments, new S(n);
		}, x = m;
		x.l = y, x.i = v, x.w = function(e, t) {
			return b(e, {
				locale: t.$L,
				utc: t.$u,
				x: t.$x,
				$offset: t.$offset
			});
		};
		var S = function() {
			function f(e) {
				this.$L = y(e.locale, null, !0), this.parse(e), this.$x = this.$x || e.x || {}, this[_] = !0;
			}
			var p = f.prototype;
			return p.parse = function(e) {
				this.$d = function(e) {
					var t = e.date, n = e.utc;
					if (t === null) return /* @__PURE__ */ new Date(NaN);
					if (x.u(t)) return /* @__PURE__ */ new Date();
					if (t instanceof Date) return new Date(t);
					if (typeof t == "string" && !/Z$/i.test(t)) {
						var r = t.match(u);
						if (r) {
							var i = r[2] - 1 || 0, a = (r[7] || "0").substring(0, 3);
							return n ? new Date(Date.UTC(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, a)) : new Date(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, a);
						}
					}
					return new Date(t);
				}(e), this.init();
			}, p.init = function() {
				var e = this.$d;
				this.$y = e.getFullYear(), this.$M = e.getMonth(), this.$D = e.getDate(), this.$W = e.getDay(), this.$H = e.getHours(), this.$m = e.getMinutes(), this.$s = e.getSeconds(), this.$ms = e.getMilliseconds();
			}, p.$utils = function() {
				return x;
			}, p.isValid = function() {
				return this.$d.toString() !== l;
			}, p.isSame = function(e, t) {
				var n = b(e);
				return this.startOf(t) <= n && n <= this.endOf(t);
			}, p.isAfter = function(e, t) {
				return b(e) < this.startOf(t);
			}, p.isBefore = function(e, t) {
				return this.endOf(t) < b(e);
			}, p.$g = function(e, t, n) {
				return x.u(e) ? this[t] : this.set(n, e);
			}, p.unix = function() {
				return Math.floor(this.valueOf() / 1e3);
			}, p.valueOf = function() {
				return this.$d.getTime();
			}, p.startOf = function(e, o) {
				var l = this, u = !!x.u(o) || o, d = x.p(e), f = function(e, t) {
					var n = x.w(l.$u ? Date.UTC(l.$y, t, e) : new Date(l.$y, t, e), l);
					return u ? n : n.endOf("day");
				}, p = function(e, t) {
					return x.w(l.toDate()[e].apply(l.toDate("s"), (u ? [
						0,
						0,
						0,
						0
					] : [
						23,
						59,
						59,
						999
					]).slice(t)), l);
				}, m = this.$W, h = this.$M, g = this.$D, _ = "set" + (this.$u ? "UTC" : "");
				switch (d) {
					case s: return u ? f(1, 0) : f(31, 11);
					case a: return u ? f(1, h) : f(0, h + 1);
					case i:
						var v = this.$locale().weekStart || 0, y = (m < v ? m + 7 : m) - v;
						return f(u ? g - y : g + (6 - y), h);
					case "day":
					case c: return p(_ + "Hours", 0);
					case r: return p(_ + "Minutes", 1);
					case n: return p(_ + "Seconds", 2);
					case t: return p(_ + "Milliseconds", 3);
					default: return this.clone();
				}
			}, p.endOf = function(e) {
				return this.startOf(e, !1);
			}, p.$set = function(i, o) {
				var l, u = x.p(i), d = "set" + (this.$u ? "UTC" : ""), f = (l = {}, l.day = d + "Date", l[c] = d + "Date", l[a] = d + "Month", l[s] = d + "FullYear", l[r] = d + "Hours", l[n] = d + "Minutes", l[t] = d + "Seconds", l[e] = d + "Milliseconds", l)[u], p = u === "day" ? this.$D + (o - this.$W) : o;
				if (u === a || u === s) {
					var m = this.clone().set(c, 1);
					m.$d[f](p), m.init(), this.$d = m.set(c, Math.min(this.$D, m.daysInMonth())).$d;
				} else f && this.$d[f](p);
				return this.init(), this;
			}, p.set = function(e, t) {
				return this.clone().$set(e, t);
			}, p.get = function(e) {
				return this[x.p(e)]();
			}, p.add = function(e, o) {
				var c, l = this;
				e = Number(e);
				var u = x.p(o), d = function(t) {
					var n = b(l);
					return x.w(n.date(n.date() + Math.round(t * e)), l);
				};
				if (u === a) return this.set(a, this.$M + e);
				if (u === s) return this.set(s, this.$y + e);
				if (u === "day") return d(1);
				if (u === i) return d(7);
				var f = (c = {}, c[n] = 6e4, c[r] = 36e5, c[t] = 1e3, c)[u] || 1, p = this.$d.getTime() + e * f;
				return x.w(p, this);
			}, p.subtract = function(e, t) {
				return this.add(-1 * e, t);
			}, p.format = function(e) {
				var t = this, n = this.$locale();
				if (!this.isValid()) return n.invalidDate || l;
				var r = e || "YYYY-MM-DDTHH:mm:ssZ", i = x.z(this), a = this.$H, o = this.$m, s = this.$M, c = n.weekdays, u = n.months, f = n.meridiem, p = function(e, n, i, a) {
					return e && (e[n] || e(t, r)) || i[n].slice(0, a);
				}, m = function(e) {
					return x.s(a % 12 || 12, e, "0");
				}, h = f || function(e, t, n) {
					var r = e < 12 ? "AM" : "PM";
					return n ? r.toLowerCase() : r;
				};
				return r.replace(d, (function(e, r) {
					return r || function(e) {
						switch (e) {
							case "YY": return String(t.$y).slice(-2);
							case "YYYY": return x.s(t.$y, 4, "0");
							case "M": return s + 1;
							case "MM": return x.s(s + 1, 2, "0");
							case "MMM": return p(n.monthsShort, s, u, 3);
							case "MMMM": return p(u, s);
							case "D": return t.$D;
							case "DD": return x.s(t.$D, 2, "0");
							case "d": return String(t.$W);
							case "dd": return p(n.weekdaysMin, t.$W, c, 2);
							case "ddd": return p(n.weekdaysShort, t.$W, c, 3);
							case "dddd": return c[t.$W];
							case "H": return String(a);
							case "HH": return x.s(a, 2, "0");
							case "h": return m(1);
							case "hh": return m(2);
							case "a": return h(a, o, !0);
							case "A": return h(a, o, !1);
							case "m": return String(o);
							case "mm": return x.s(o, 2, "0");
							case "s": return String(t.$s);
							case "ss": return x.s(t.$s, 2, "0");
							case "SSS": return x.s(t.$ms, 3, "0");
							case "Z": return i;
						}
						return null;
					}(e) || i.replace(":", "");
				}));
			}, p.utcOffset = function() {
				return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
			}, p.diff = function(e, c, l) {
				var u, d = this, f = x.p(c), p = b(e), m = (p.utcOffset() - this.utcOffset()) * 6e4, h = this - p, g = function() {
					return x.m(d, p);
				};
				switch (f) {
					case s:
						u = g() / 12;
						break;
					case a:
						u = g();
						break;
					case o:
						u = g() / 3;
						break;
					case i:
						u = (h - m) / 6048e5;
						break;
					case "day":
						u = (h - m) / 864e5;
						break;
					case r:
						u = h / 36e5;
						break;
					case n:
						u = h / 6e4;
						break;
					case t:
						u = h / 1e3;
						break;
					default: u = h;
				}
				return l ? u : x.a(u);
			}, p.daysInMonth = function() {
				return this.endOf(a).$D;
			}, p.$locale = function() {
				return g[this.$L];
			}, p.locale = function(e, t) {
				if (!e) return this.$L;
				var n = this.clone(), r = y(e, t, !0);
				return r && (n.$L = r), n;
			}, p.clone = function() {
				return x.w(this.$d, this);
			}, p.toDate = function() {
				return new Date(this.valueOf());
			}, p.toJSON = function() {
				return this.isValid() ? this.toISOString() : null;
			}, p.toISOString = function() {
				return this.$d.toISOString();
			}, p.toString = function() {
				return this.$d.toUTCString();
			}, f;
		}(), C = S.prototype;
		return b.prototype = C, [
			["$ms", e],
			["$s", t],
			["$m", n],
			["$H", r],
			["$W", "day"],
			["$M", a],
			["$y", s],
			["$D", c]
		].forEach((function(e) {
			C[e[1]] = function(t) {
				return this.$g(t, e[0], e[1]);
			};
		})), b.extend = function(e, t) {
			return e.$i ||= (e(t, S, b), !0), b;
		}, b.locale = y, b.isDayjs = v, b.unix = function(e) {
			return b(1e3 * e);
		}, b.en = g[h], b.Ls = g, b.p = {}, b;
	}));
})), 
// ../../node_modules/.pnpm/mermaid@11.17.2/node_modules/mermaid/dist/chunks/mermaid.core/chunk-X3CZISLH.mjs
_t = /* @__PURE__ */ e(gt(), 1), vt = {
	trace: 0,
	debug: 1,
	info: 2,
	warn: 3,
	error: 4,
	fatal: 5
}, P = {
	trace: /* @__PURE__ */ N((...e) => {}, "trace"),
	debug: /* @__PURE__ */ N((...e) => {}, "debug"),
	info: /* @__PURE__ */ N((...e) => {}, "info"),
	warn: /* @__PURE__ */ N((...e) => {}, "warn"),
	error: /* @__PURE__ */ N((...e) => {}, "error"),
	fatal: /* @__PURE__ */ N((...e) => {}, "fatal")
}, yt = /* @__PURE__ */ N(function(e = "fatal") {
	let t = vt.fatal;
	typeof e == "string" ? e.toLowerCase() in vt && (t = vt[e]) : typeof e == "number" && (t = e), P.trace = () => {}, P.debug = () => {}, P.info = () => {}, P.warn = () => {}, P.error = () => {}, P.fatal = () => {}, t <= vt.fatal && (P.fatal = console.error ? console.error.bind(console, bt("FATAL"), "color: orange") : console.log.bind(console, "\x1B[35m", bt("FATAL"))), t <= vt.error && (P.error = console.error ? console.error.bind(console, bt("ERROR"), "color: orange") : console.log.bind(console, "\x1B[31m", bt("ERROR"))), t <= vt.warn && (P.warn = console.warn ? console.warn.bind(console, bt("WARN"), "color: orange") : console.log.bind(console, "\x1B[33m", bt("WARN"))), t <= vt.info && (P.info = console.info ? console.info.bind(console, bt("INFO"), "color: lightblue") : console.log.bind(console, "\x1B[34m", bt("INFO"))), t <= vt.debug && (P.debug = console.debug ? console.debug.bind(console, bt("DEBUG"), "color: lightgreen") : console.log.bind(console, "\x1B[32m", bt("DEBUG"))), t <= vt.trace && (P.trace = console.debug ? console.debug.bind(console, bt("TRACE"), "color: lightgreen") : console.log.bind(console, "\x1B[32m", bt("TRACE")));
}, "setLogLevel"), bt = /* @__PURE__ */ N((e) => `%c${(0, _t.default)().format("ss.SSS")} : ${e} : `, "format"), 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/utils/channel.js
xt = {
	min: {
		r: 0,
		g: 0,
		b: 0,
		s: 0,
		l: 0,
		a: 0
	},
	max: {
		r: 255,
		g: 255,
		b: 255,
		h: 360,
		s: 100,
		l: 100,
		a: 1
	},
	clamp: {
		r: (e) => e >= 255 ? 255 : e < 0 ? 0 : e,
		g: (e) => e >= 255 ? 255 : e < 0 ? 0 : e,
		b: (e) => e >= 255 ? 255 : e < 0 ? 0 : e,
		h: (e) => e % 360,
		s: (e) => e >= 100 ? 100 : e < 0 ? 0 : e,
		l: (e) => e >= 100 ? 100 : e < 0 ? 0 : e,
		a: (e) => e >= 1 ? 1 : e < 0 ? 0 : e
	},
	toLinear: (e) => {
		let t = e / 255;
		return e > .03928 ? ((t + .055) / 1.055) ** 2.4 : t / 12.92;
	},
	hue2rgb: (e, t, n) => (n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e),
	hsl2rgb: ({ h: e, s: t, l: n }, r) => {
		if (!t) return n * 2.55;
		e /= 360, t /= 100, n /= 100;
		let i = n < .5 ? n * (1 + t) : n + t - n * t, a = 2 * n - i;
		switch (r) {
			case "r": return xt.hue2rgb(a, i, e + 1 / 3) * 255;
			case "g": return xt.hue2rgb(a, i, e) * 255;
			case "b": return xt.hue2rgb(a, i, e - 1 / 3) * 255;
		}
	},
	rgb2hsl: ({ r: e, g: t, b: n }, r) => {
		e /= 255, t /= 255, n /= 255;
		let i = Math.max(e, t, n), a = Math.min(e, t, n), o = (i + a) / 2;
		if (r === "l") return o * 100;
		if (i === a) return 0;
		let s = i - a, c = o > .5 ? s / (2 - i - a) : s / (i + a);
		if (r === "s") return c * 100;
		switch (i) {
			case e: return ((t - n) / s + (t < n ? 6 : 0)) * 60;
			case t: return ((n - e) / s + 2) * 60;
			case n: return ((e - t) / s + 4) * 60;
			default: return -1;
		}
	}
}, 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/utils/index.js
F = {
	channel: xt,
	lang: {
		clamp: (e, t, n) => t > n ? Math.min(t, Math.max(n, e)) : Math.min(n, Math.max(t, e)),
		round: (e) => Math.round(e * 1e10) / 1e10
	},
	unit: { dec2hex: (e) => {
		let t = Math.round(e).toString(16);
		return t.length > 1 ? t : `0${t}`;
	} }
}, 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/constants.js
St = {};
for (let e = 0; e <= 255; e++) St[e] = F.unit.dec2hex(e);
var Ct = {
	ALL: 0,
	RGB: 1,
	HSL: 2
}, 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/channels/type.js
wt = class {
	constructor() {
		this.type = Ct.ALL;
	}
	get() {
		return this.type;
	}
	set(e) {
		if (this.type && this.type !== e) throw Error("Cannot change both RGB and HSL channels at the same time");
		this.type = e;
	}
	reset() {
		this.type = Ct.ALL;
	}
	is(e) {
		return this.type === e;
	}
}, 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/channels/reusable.js
Tt = new class {
	constructor(e, t) {
		this.color = t, this.changed = !1, this.data = e, this.type = new wt();
	}
	set(e, t) {
		return this.color = t, this.changed = !1, this.data = e, this.type.type = Ct.ALL, this;
	}
	_ensureHSL() {
		let e = this.data, { h: t, s: n, l: r } = e;
		t === void 0 && (e.h = F.channel.rgb2hsl(e, "h")), n === void 0 && (e.s = F.channel.rgb2hsl(e, "s")), r === void 0 && (e.l = F.channel.rgb2hsl(e, "l"));
	}
	_ensureRGB() {
		let e = this.data, { r: t, g: n, b: r } = e;
		t === void 0 && (e.r = F.channel.hsl2rgb(e, "r")), n === void 0 && (e.g = F.channel.hsl2rgb(e, "g")), r === void 0 && (e.b = F.channel.hsl2rgb(e, "b"));
	}
	get r() {
		let e = this.data, t = e.r;
		return !this.type.is(Ct.HSL) && t !== void 0 ? t : (this._ensureHSL(), F.channel.hsl2rgb(e, "r"));
	}
	get g() {
		let e = this.data, t = e.g;
		return !this.type.is(Ct.HSL) && t !== void 0 ? t : (this._ensureHSL(), F.channel.hsl2rgb(e, "g"));
	}
	get b() {
		let e = this.data, t = e.b;
		return !this.type.is(Ct.HSL) && t !== void 0 ? t : (this._ensureHSL(), F.channel.hsl2rgb(e, "b"));
	}
	get h() {
		let e = this.data, t = e.h;
		return !this.type.is(Ct.RGB) && t !== void 0 ? t : (this._ensureRGB(), F.channel.rgb2hsl(e, "h"));
	}
	get s() {
		let e = this.data, t = e.s;
		return !this.type.is(Ct.RGB) && t !== void 0 ? t : (this._ensureRGB(), F.channel.rgb2hsl(e, "s"));
	}
	get l() {
		let e = this.data, t = e.l;
		return !this.type.is(Ct.RGB) && t !== void 0 ? t : (this._ensureRGB(), F.channel.rgb2hsl(e, "l"));
	}
	get a() {
		return this.data.a;
	}
	set r(e) {
		this.type.set(Ct.RGB), this.changed = !0, this.data.r = e;
	}
	set g(e) {
		this.type.set(Ct.RGB), this.changed = !0, this.data.g = e;
	}
	set b(e) {
		this.type.set(Ct.RGB), this.changed = !0, this.data.b = e;
	}
	set h(e) {
		this.type.set(Ct.HSL), this.changed = !0, this.data.h = e;
	}
	set s(e) {
		this.type.set(Ct.HSL), this.changed = !0, this.data.s = e;
	}
	set l(e) {
		this.type.set(Ct.HSL), this.changed = !0, this.data.l = e;
	}
	set a(e) {
		this.changed = !0, this.data.a = e;
	}
}({
	r: 0,
	g: 0,
	b: 0,
	a: 0
}, "transparent"), 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/color/hex.js
Et = {
	re: /^#((?:[a-f0-9]{2}){2,4}|[a-f0-9]{3})$/i,
	parse: (e) => {
		if (e.charCodeAt(0) !== 35) return;
		let t = e.match(Et.re);
		if (!t) return;
		let n = t[1], r = parseInt(n, 16), i = n.length, a = i % 4 == 0, o = i > 4, s = o ? 1 : 17, c = o ? 8 : 4, l = a ? 0 : -1, u = o ? 255 : 15;
		return Tt.set({
			r: (r >> c * (l + 3) & u) * s,
			g: (r >> c * (l + 2) & u) * s,
			b: (r >> c * (l + 1) & u) * s,
			a: a ? (r & u) * s / 255 : 1
		}, e);
	},
	stringify: (e) => {
		let { r: t, g: n, b: r, a: i } = e;
		return i < 1 ? `#${St[Math.round(t)]}${St[Math.round(n)]}${St[Math.round(r)]}${St[Math.round(i * 255)]}` : `#${St[Math.round(t)]}${St[Math.round(n)]}${St[Math.round(r)]}`;
	}
}, 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/color/hsl.js
en = {
	re: /^hsla?\(\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?(?:deg|grad|rad|turn)?)\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?%)\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?%)(?:\s*?(?:,|\/)\s*?\+?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?(%)?))?\s*?\)$/i,
	hueRe: /^(.+?)(deg|grad|rad|turn)$/i,
	_hue2deg: (e) => {
		let t = e.match(en.hueRe);
		if (t) {
			let [, e, n] = t;
			switch (n) {
				case "grad": return F.channel.clamp.h(parseFloat(e) * .9);
				case "rad": return F.channel.clamp.h(parseFloat(e) * 180 / Math.PI);
				case "turn": return F.channel.clamp.h(parseFloat(e) * 360);
			}
		}
		return F.channel.clamp.h(parseFloat(e));
	},
	parse: (e) => {
		let t = e.charCodeAt(0);
		if (t !== 104 && t !== 72) return;
		let n = e.match(en.re);
		if (!n) return;
		let [, r, i, a, o, s] = n;
		return Tt.set({
			h: en._hue2deg(r),
			s: F.channel.clamp.s(parseFloat(i)),
			l: F.channel.clamp.l(parseFloat(a)),
			a: o ? F.channel.clamp.a(s ? parseFloat(o) / 100 : parseFloat(o)) : 1
		}, e);
	},
	stringify: (e) => {
		let { h: t, s: n, l: r, a: i } = e;
		return i < 1 ? `hsla(${F.lang.round(t)}, ${F.lang.round(n)}%, ${F.lang.round(r)}%, ${i})` : `hsl(${F.lang.round(t)}, ${F.lang.round(n)}%, ${F.lang.round(r)}%)`;
	}
}, 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/color/keyword.js
tn = {
	colors: {
		aliceblue: "#f0f8ff",
		antiquewhite: "#faebd7",
		aqua: "#00ffff",
		aquamarine: "#7fffd4",
		azure: "#f0ffff",
		beige: "#f5f5dc",
		bisque: "#ffe4c4",
		black: "#000000",
		blanchedalmond: "#ffebcd",
		blue: "#0000ff",
		blueviolet: "#8a2be2",
		brown: "#a52a2a",
		burlywood: "#deb887",
		cadetblue: "#5f9ea0",
		chartreuse: "#7fff00",
		chocolate: "#d2691e",
		coral: "#ff7f50",
		cornflowerblue: "#6495ed",
		cornsilk: "#fff8dc",
		crimson: "#dc143c",
		cyanaqua: "#00ffff",
		darkblue: "#00008b",
		darkcyan: "#008b8b",
		darkgoldenrod: "#b8860b",
		darkgray: "#a9a9a9",
		darkgreen: "#006400",
		darkgrey: "#a9a9a9",
		darkkhaki: "#bdb76b",
		darkmagenta: "#8b008b",
		darkolivegreen: "#556b2f",
		darkorange: "#ff8c00",
		darkorchid: "#9932cc",
		darkred: "#8b0000",
		darksalmon: "#e9967a",
		darkseagreen: "#8fbc8f",
		darkslateblue: "#483d8b",
		darkslategray: "#2f4f4f",
		darkslategrey: "#2f4f4f",
		darkturquoise: "#00ced1",
		darkviolet: "#9400d3",
		deeppink: "#ff1493",
		deepskyblue: "#00bfff",
		dimgray: "#696969",
		dimgrey: "#696969",
		dodgerblue: "#1e90ff",
		firebrick: "#b22222",
		floralwhite: "#fffaf0",
		forestgreen: "#228b22",
		fuchsia: "#ff00ff",
		gainsboro: "#dcdcdc",
		ghostwhite: "#f8f8ff",
		gold: "#ffd700",
		goldenrod: "#daa520",
		gray: "#808080",
		green: "#008000",
		greenyellow: "#adff2f",
		grey: "#808080",
		honeydew: "#f0fff0",
		hotpink: "#ff69b4",
		indianred: "#cd5c5c",
		indigo: "#4b0082",
		ivory: "#fffff0",
		khaki: "#f0e68c",
		lavender: "#e6e6fa",
		lavenderblush: "#fff0f5",
		lawngreen: "#7cfc00",
		lemonchiffon: "#fffacd",
		lightblue: "#add8e6",
		lightcoral: "#f08080",
		lightcyan: "#e0ffff",
		lightgoldenrodyellow: "#fafad2",
		lightgray: "#d3d3d3",
		lightgreen: "#90ee90",
		lightgrey: "#d3d3d3",
		lightpink: "#ffb6c1",
		lightsalmon: "#ffa07a",
		lightseagreen: "#20b2aa",
		lightskyblue: "#87cefa",
		lightslategray: "#778899",
		lightslategrey: "#778899",
		lightsteelblue: "#b0c4de",
		lightyellow: "#ffffe0",
		lime: "#00ff00",
		limegreen: "#32cd32",
		linen: "#faf0e6",
		magenta: "#ff00ff",
		maroon: "#800000",
		mediumaquamarine: "#66cdaa",
		mediumblue: "#0000cd",
		mediumorchid: "#ba55d3",
		mediumpurple: "#9370db",
		mediumseagreen: "#3cb371",
		mediumslateblue: "#7b68ee",
		mediumspringgreen: "#00fa9a",
		mediumturquoise: "#48d1cc",
		mediumvioletred: "#c71585",
		midnightblue: "#191970",
		mintcream: "#f5fffa",
		mistyrose: "#ffe4e1",
		moccasin: "#ffe4b5",
		navajowhite: "#ffdead",
		navy: "#000080",
		oldlace: "#fdf5e6",
		olive: "#808000",
		olivedrab: "#6b8e23",
		orange: "#ffa500",
		orangered: "#ff4500",
		orchid: "#da70d6",
		palegoldenrod: "#eee8aa",
		palegreen: "#98fb98",
		paleturquoise: "#afeeee",
		palevioletred: "#db7093",
		papayawhip: "#ffefd5",
		peachpuff: "#ffdab9",
		peru: "#cd853f",
		pink: "#ffc0cb",
		plum: "#dda0dd",
		powderblue: "#b0e0e6",
		purple: "#800080",
		rebeccapurple: "#663399",
		red: "#ff0000",
		rosybrown: "#bc8f8f",
		royalblue: "#4169e1",
		saddlebrown: "#8b4513",
		salmon: "#fa8072",
		sandybrown: "#f4a460",
		seagreen: "#2e8b57",
		seashell: "#fff5ee",
		sienna: "#a0522d",
		silver: "#c0c0c0",
		skyblue: "#87ceeb",
		slateblue: "#6a5acd",
		slategray: "#708090",
		slategrey: "#708090",
		snow: "#fffafa",
		springgreen: "#00ff7f",
		tan: "#d2b48c",
		teal: "#008080",
		thistle: "#d8bfd8",
		transparent: "#00000000",
		turquoise: "#40e0d0",
		violet: "#ee82ee",
		wheat: "#f5deb3",
		white: "#ffffff",
		whitesmoke: "#f5f5f5",
		yellow: "#ffff00",
		yellowgreen: "#9acd32"
	},
	parse: (e) => {
		e = e.toLowerCase();
		let t = tn.colors[e];
		if (t) return Et.parse(t);
	},
	stringify: (e) => {
		let t = Et.stringify(e);
		for (let e in tn.colors) if (tn.colors[e] === t) return e;
	}
}, 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/color/rgb.js
nn = {
	re: /^rgba?\(\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?))\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?))\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?))(?:\s*?(?:,|\/)\s*?\+?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?)))?\s*?\)$/i,
	parse: (e) => {
		let t = e.charCodeAt(0);
		if (t !== 114 && t !== 82) return;
		let n = e.match(nn.re);
		if (!n) return;
		let [, r, i, a, o, s, c, l, u] = n;
		return Tt.set({
			r: F.channel.clamp.r(i ? parseFloat(r) * 2.55 : parseFloat(r)),
			g: F.channel.clamp.g(o ? parseFloat(a) * 2.55 : parseFloat(a)),
			b: F.channel.clamp.b(c ? parseFloat(s) * 2.55 : parseFloat(s)),
			a: l ? F.channel.clamp.a(u ? parseFloat(l) / 100 : parseFloat(l)) : 1
		}, e);
	},
	stringify: (e) => {
		let { r: t, g: n, b: r, a: i } = e;
		return i < 1 ? `rgba(${F.lang.round(t)}, ${F.lang.round(n)}, ${F.lang.round(r)}, ${F.lang.round(i)})` : `rgb(${F.lang.round(t)}, ${F.lang.round(n)}, ${F.lang.round(r)})`;
	}
}, 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/color/index.js
rn = {
	format: {
		keyword: tn,
		hex: Et,
		rgb: nn,
		rgba: nn,
		hsl: en,
		hsla: en
	},
	parse: (e) => {
		if (typeof e != "string") return e;
		let t = Et.parse(e) || nn.parse(e) || en.parse(e) || tn.parse(e);
		if (t) return t;
		throw Error(`Unsupported color format: "${e}"`);
	},
	stringify: (e) => !e.changed && e.color ? e.color : e.type.is(Ct.HSL) || e.data.r === void 0 ? en.stringify(e) : e.a < 1 || !Number.isInteger(e.r) || !Number.isInteger(e.g) || !Number.isInteger(e.b) ? nn.stringify(e) : Et.stringify(e)
}, 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/methods/change.js
an = (e, t) => {
	let n = rn.parse(e);
	for (let e in t) n[e] = F.channel.clamp[e](t[e]);
	return rn.stringify(n);
}, 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/methods/rgba.js
on = (e, t, n = 0, r = 1) => {
	if (typeof e != "number") return an(e, { a: t });
	let i = Tt.set({
		r: F.channel.clamp.r(e),
		g: F.channel.clamp.g(t),
		b: F.channel.clamp.b(n),
		a: F.channel.clamp.a(r)
	});
	return rn.stringify(i);
}, 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/methods/luminance.js
sn = (e) => {
	let { r: t, g: n, b: r } = rn.parse(e), i = .2126 * F.channel.toLinear(t) + .7152 * F.channel.toLinear(n) + .0722 * F.channel.toLinear(r);
	return F.lang.round(i);
}, 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/methods/is_dark.js
cn = (e) => !((e) => sn(e) >= .5)(e), 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/methods/adjust_channel.js
ln = (e, t, n) => {
	let r = rn.parse(e), i = r[t], a = F.channel.clamp[t](i + n);
	return i !== a && (r[t] = a), rn.stringify(r);
}, 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/methods/lighten.js
I = (e, t) => ln(e, "l", t), 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/methods/darken.js
L = (e, t) => ln(e, "l", -t), 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/methods/adjust.js
R = (e, t) => {
	let n = rn.parse(e), r = {};
	for (let e in t) t[e] && (r[e] = n[e] + t[e]);
	return an(e, r);
}, 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/methods/mix.js
un = (e, t, n = 50) => {
	let { r, g: i, b: a, a: o } = rn.parse(e), { r: s, g: c, b: l, a: u } = rn.parse(t), d = n / 100, f = d * 2 - 1, p = o - u, m = ((f * p === -1 ? f : (f + p) / (1 + f * p)) + 1) / 2, h = 1 - m;
	return on(r * m + s * h, i * m + c * h, a * m + l * h, o * d + u * (1 - d));
}, 
// ../../node_modules/.pnpm/khroma@2.1.0/node_modules/khroma/dist/methods/invert.js
z = (e, t = 100) => {
	let n = rn.parse(e);
	return n.r = 255 - n.r, n.g = 255 - n.g, n.b = 255 - n.b, un(n, e, t);
};
// ../../node_modules/.pnpm/dompurify@3.5.3/node_modules/dompurify/dist/purify.es.mjs
function dn(e, t) {
	this.v = e, this.k = t;
}
function fn(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function pn(e, t) {
	return function(e, t) {
		var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
		if (Array.isArray(e) && (n == null || n === (typeof Symbol < "u" && [][Symbol.iterator]) || n === []["@@iterator"])) return e;
		if (n != null) {
			var r, i, a, o, s = [], c = !0, l = !1;
			try {
				if (a = (n = n.call(e)).next, t === 0) {
					if (Object(n) !== n) return;
					c = !1;
				} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
			} catch (e) {
				l = !0, i = e;
			} finally {
				try {
					if (!c && (o = n.return) != null && (o = o.call(n), Object(o) !== o)) return;
				} finally {
					if (l) throw i;
				}
			}
			return s;
		}
	}(e, t) || function(e, t) {
		if (e) {
			if (typeof e == "string") return fn(e, t);
			var n = {}.toString.call(e).slice(8, -1);
			return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? fn(e, t) : void 0;
		}
	}(e, t) || function() {
		throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	}();
}
function mn(e) {
	var t, n;
	function r(t, n) {
		try {
			var a = e[t](n), o = a.value, s = o instanceof dn;
			Promise.resolve(s ? o.v : o).then(function(n) {
				if (s) {
					var c = t === "return" && o.k ? t : "next";
					if (!o.k || n.done) return r(c, n);
					n = e[c](n).value;
				}
				i(!!a.done, n);
			}, function(e) {
				r("throw", e);
			});
		} catch (e) {
			i(2, e);
		}
	}
	function i(e, i) {
		e === 2 ? t.reject(i) : t.resolve({
			value: i,
			done: e
		}), (t = t.next) ? r(t.key, t.arg) : n = null;
	}
	this._invoke = function(e, i) {
		return new Promise(function(a, o) {
			var s = {
				key: e,
				arg: i,
				resolve: a,
				reject: o,
				next: null
			};
			n ? n = n.next = s : (t = n = s, r(e, i));
		});
	}, typeof e.return != "function" && (this.return = void 0);
}
mn.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, mn.prototype.next = function(e) {
	return this._invoke("next", e);
}, mn.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, mn.prototype.return = function(e) {
	return this._invoke("return", e);
};
var hn = Object.entries, gn = Object.keys, _n = Object.setPrototypeOf, vn = Object.getPrototypeOf, yn = Object.getOwnPropertyDescriptor, bn = Object.freeze, xn = Object.seal, Sn = Object.create, Cn = Reflect.apply, wn = Reflect.construct, Tn = ei(Array.prototype.forEach), En = ei(Array.prototype.lastIndexOf), er = ei(Array.prototype.pop), tr = ei(Array.prototype.push), nr = ei(Array.prototype.slice), rr = ei(Array.prototype.splice), ir = Array.isArray, ar = ti(Set), or = ei(Set.prototype.add), sr = ei(Set.prototype.has), cr = ei(Set.prototype.delete), lr = ti(Map), ur = ei(Map.prototype.get), dr = ei(Map.prototype.set), fr = ei(String.prototype.toLowerCase), pr = ei(String.prototype.toString), mr = ei(String.prototype.match), hr = ei(String.prototype.replace), gr = ei(String.prototype.indexOf), _r = ei(String.prototype.trim), vr = ei(Number.prototype.toString), yr = ei(Boolean.prototype.toString), br = typeof BigInt > "u" ? null : ei(BigInt.prototype.toString), xr = typeof Symbol > "u" ? null : ei(Symbol.prototype.toString), Sr = ei(Object.prototype.hasOwnProperty), Cr = ei(Object.prototype.toString), wr = RegExp.prototype.test, Tr = function(e, t) {
	return e instanceof RegExp && (e.lastIndex = 0), Cn(wr, e, [t]);
}, Er = ti(TypeError);
function ei(e) {
	return function(t) {
		return Cn(e, t, [...arguments].slice(1));
	};
}
function ti(e) {
	return function() {
		return wn(e, [...arguments]);
	};
}
function ni(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : fr;
	if (_n(e, null), !ir(t)) return e;
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		e[typeof i == "string" ? n(i) : i] = !0;
	}
	return e;
}
function ri(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) t[n] = Sr(e, n) ? e[n] : null;
	return t;
}
function ii(e) {
	let t = Sn(null);
	for (let r of hn(e)) {
		var n = pn(r, 2);
		let e = n[0], i = n[1];
		t[e] = ir(i) ? ri(i) : i && typeof i == "object" && i.constructor === Object ? ii(i) : i;
	}
	return t;
}
function ai(e) {
	let t = Sn(null), n = gn(e), r = n.length;
	for (; r--;) t[n[r]] = e[n[r]];
	return t;
}
function oi(e, t) {
	for (; e !== null;) {
		let n = yn(e, t);
		if (n) {
			if (n.get) return ei(n.get);
			if (typeof n.value == "function") return ei(n.value);
		}
		e = vn(e);
	}
	return function() {
		return null;
	};
}
var si = bn(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), ci = bn(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), li = bn([
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feDropShadow",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence"
]), ui = bn([
	"animate",
	"color-profile",
	"cursor",
	"discard",
	"font-face",
	"font-face-format",
	"font-face-name",
	"font-face-src",
	"font-face-uri",
	"foreignobject",
	"hatch",
	"hatchpath",
	"mesh",
	"meshgradient",
	"meshpatch",
	"meshrow",
	"missing-glyph",
	"script",
	"set",
	"solidcolor",
	"unknown",
	"use"
]), di = bn(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), fi = bn([
	"maction",
	"maligngroup",
	"malignmark",
	"mlongdiv",
	"mscarries",
	"mscarry",
	"msgroup",
	"mstack",
	"msline",
	"msrow",
	"semantics",
	"annotation",
	"annotation-xml",
	"none"
]), pi = bn(["#text"]), mi = bn(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns".split(".")), hi = bn(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), gi = bn(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), _i = bn([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), vi = xn(/{{[\w\W]*|^[\w\W]*}}/g), yi = xn(/<%[\w\W]*|^[\w\W]*%>/g), bi = xn(/\${[\w\W]*/g), xi = xn(/{{|}}|\${|<%|%>/), Si = xn(/[{}%$<]+$/g), Ci = xn(/[^\t\n\f\r ]/), wi = xn(/\u0000/g), Ti = xn(/^data-[\-\w.\u00B7-\uFFFF]+$/), Ei = xn(/^aria-[\-\w]+$/), ea = xn(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), ta = xn(/^(?:\w+script|data):/i), na = xn(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), ra = xn(/^html$/i), ia = xn(/^[a-z][.\w]*(-[.\w]+)+$/i), aa = xn(/<[/\w!]/g), oa = xn(/<[/\w]/g), sa = xn(/<[/\w]|^-?>|--!?>|<!-$/g), ca = xn(/<\/no(script|embed|frames)/i), la = xn(/\/>/i), ua = xn(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), da = xn(/^[\r\n\t ]+/), fa = xn(/[{}$%<]/), pa = bn(ni({}, [
	"style",
	"script",
	"xmp",
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"noscript"
])), ma = bn(ni({}, ["textarea", "title"])), ha = bn(ni({}, [
	"area",
	"base",
	"basefont",
	"bgsound",
	"br",
	"col",
	"embed",
	"frame",
	"hr",
	"img",
	"input",
	"keygen",
	"link",
	"meta",
	"param",
	"source",
	"track",
	"wbr"
])), ga = function() {
	return typeof window > "u" ? null : window;
}, _a = function(e, t) {
	if (typeof e != "object" || typeof e.createPolicy != "function") return null;
	let n = null, r = "data-tt-policy-suffix";
	t && t.hasAttribute(r) && (n = t.getAttribute(r));
	let i = "dompurify" + (n ? "#" + n : "");
	try {
		return e.createPolicy(i, {
			createHTML(e) {
				return e;
			},
			createScriptURL(e) {
				return e;
			}
		});
	} catch {
		return console.warn("TrustedTypes policy " + i + " could not be created."), null;
	}
}, va = function() {
	return {
		afterSanitizeAttributes: [],
		afterSanitizeElements: [],
		afterSanitizeShadowDOM: [],
		beforeSanitizeAttributes: [],
		beforeSanitizeElements: [],
		beforeSanitizeShadowDOM: [],
		uponSanitizeAttribute: [],
		uponSanitizeElement: [],
		uponSanitizeShadowNode: []
	};
}, ya = function(e, t, n, r) {
	let i = Sr(r, "base") ? r.base : null;
	return Sr(e, t) && ir(e[t]) ? ni(i ? ai(i) : {}, e[t], r.transform) : n;
}, ba = function(e, t, n) {
	let r = Sr(e, t) ? e[t] : void 0;
	return r && typeof r == "object" ? ii(r) : n;
};
function xa() {
	let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : ga(), t = (e) => xa(e);
	if (t.version = "3.5.3", t.removed = [], !e || !e.document || e.document.nodeType !== 9 || !e.Element) return t.isSupported = !1, t;
	let n = e.document, r = n, i = e.HTMLTemplateElement, a = e.Node, o = e.Element, s = e.NodeFilter, c = e.DOMParser, l = e.MutationObserver, u = e.trustedTypes, d = o.prototype, f = oi(d, "removeChild"), p = oi(d, "removeAttributeNode"), m = oi(d, "getAttributeNode"), h = oi(d, "nextSibling"), g = oi(d, "closest"), _ = oi(d, "childNodes"), v = oi(d, "lastChild"), y = oi(d, "previousSibling"), b = oi(d, "parentNode"), x = oi(d, "shadowRoot"), S = oi(d, "attributes"), C = oi(d, "localName"), w = a && a.prototype ? oi(a.prototype, "nodeType") : null, T = a && a.prototype ? oi(a.prototype, "nodeName") : null, E = a && a.prototype ? oi(a.prototype, "ownerDocument") : null, D = function(e) {
		return w ? w(e) : e.nodeType;
	}, O = function(e) {
		return T ? T(e) : e.nodeName;
	}, k = r.currentScript, ee = k && T && fr(T(k)) === "script" ? k : null, te = function(e, t) {
		for (; e !== null;) {
			let n = yn(e, t);
			if (n) return n.get ? ei(n.get) : null;
			e = vn(e);
		}
		return null;
	}(d, "namespaceURI"), ne = function(e) {
		return te ? te(e) : e.namespaceURI;
	}, re = function(e) {
		return D(e) === 1 ? S(e) : null;
	};
	if (typeof i == "function") {
		let e = n.createElement("template");
		e.content && e.content.ownerDocument && (n = e.content.ownerDocument);
	}
	let A, ie = "", ae, oe = !1, j = 0, se = function() {
		if (j > 0) throw Er("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	}, ce = function(e, t) {
		se(), j++;
		try {
			return A[e](t);
		} finally {
			j--;
		}
	}, le = function(e) {
		return ce("createHTML", e);
	}, ue = function(e) {
		return ce("createScriptURL", e);
	}, de = function(e) {
		return A && F ? le(e) : e;
	}, fe = function() {
		return oe ||= (ae = _a(u, ee), !0), ae;
	}, pe = n, me = pe.implementation, he = pe.createNodeIterator, ge = pe.createDocumentFragment, _e = pe.getElementsByTagName, ve = r.importNode, ye = r.createElementNS, be = va();
	t.isSupported = !!me && typeof me.createDocument == "function";
	let xe = vi, Se = yi, Ce = bi, we = Ti, Te = Ei, Ee = ta, et = na, tt = ia, nt = ea, rt = null, it = ni({}, [
		...si,
		...ci,
		...li,
		...di,
		...pi
	]), M = null, at = ni({}, [
		...mi,
		...hi,
		...gi,
		..._i
	]), ot = null, st = null, ct = null, lt = null, ut = null, dt = !0, ft = !0, pt = !1, mt = !0, N = !1, ht = !0, gt = !1, _t = !1, vt = null, P = null, yt = !1, bt = !1, xt = !1, F = !1, St = !0, Ct = !1, wt = "user-content-", Tt = !0, Et = !1, en = null, tn = !1, nn = null, rn = ni({}, /* @__PURE__ */ "annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp".split(".")), an = null, on = ni({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), sn = null, cn = ni({}, [
		"alt",
		"class",
		"for",
		"id",
		"label",
		"name",
		"pattern",
		"placeholder",
		"role",
		"summary",
		"title",
		"value",
		"style",
		"xmlns"
	]), ln = "http://www.w3.org/1998/Math/MathML", I = "http://www.w3.org/2000/svg", L = "http://www.w3.org/1999/xhtml", R = L, un = null, z = ni({}, [
		ln,
		I,
		L
	], pr), dn = bn(ni({}, [
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	])), fn = null, pn = bn(ni({}, ["annotation-xml"])), mn = null, hn = bn(Sn(null)), gn = ni({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), _n = null, Cn = ["application/xhtml+xml", "text/html"], wn = null, wr = null, ti = null, ri = n.createElement("form"), Sa = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, Ca = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		e && typeof e == "object" || (e = {}), e = ii(e), _n = Cn.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, wn = _n === "application/xhtml+xml" ? pr : fr, rt = ya(e, "ALLOWED_TAGS", it, { transform: wn }), M = ya(e, "ALLOWED_ATTR", at, { transform: wn }), un = ya(e, "ALLOWED_NAMESPACES", z, { transform: pr }), sn = ya(e, "ADD_URI_SAFE_ATTR", cn, {
			transform: wn,
			base: cn
		}), an = ya(e, "ADD_DATA_URI_TAGS", on, {
			transform: wn,
			base: on
		}), nn = ya(e, "FORBID_CONTENTS", rn, { transform: wn }), st = ya(e, "FORBID_TAGS", Sn(null), { transform: wn }), ct = ya(e, "FORBID_ATTR", Sn(null), { transform: wn }), tn = Sr(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? ii(e.USE_PROFILES) : e.USE_PROFILES : !1, dt = e.ALLOW_ARIA_ATTR !== !1, ft = e.ALLOW_DATA_ATTR !== !1, pt = e.ALLOW_UNKNOWN_PROTOCOLS || !1, mt = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, N = e.SAFE_FOR_TEMPLATES || !1, ht = e.SAFE_FOR_XML !== !1, gt = e.WHOLE_DOCUMENT || !1, bt = e.RETURN_DOM || !1, xt = e.RETURN_DOM_FRAGMENT || !1, F = e.RETURN_TRUSTED_TYPE || !1, yt = e.FORCE_BODY || !1, St = e.SANITIZE_DOM !== !1, Ct = e.SANITIZE_NAMED_PROPS || !1, Tt = e.KEEP_CONTENT !== !1, Et = e.IN_PLACE || !1, nt = function(e) {
			if (!e) return !1;
			try {
				return Tr(e, ""), !0;
			} catch {
				return !1;
			}
		}(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : ea, R = typeof e.NAMESPACE == "string" ? e.NAMESPACE : L, fn = ba(e, "MATHML_TEXT_INTEGRATION_POINTS", dn), mn = ba(e, "HTML_INTEGRATION_POINTS", pn);
		let t = ba(e, "CUSTOM_ELEMENT_HANDLING", hn);
		if (ot = Sn(null), Sr(t, "tagNameCheck") && Sa(t.tagNameCheck) && (ot.tagNameCheck = t.tagNameCheck), Sr(t, "attributeNameCheck") && Sa(t.attributeNameCheck) && (ot.attributeNameCheck = t.attributeNameCheck), Sr(t, "allowCustomizedBuiltInElements") && typeof t.allowCustomizedBuiltInElements == "boolean" && (ot.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), xn(ot), N && (ft = !1), xt && (bt = !0), tn && ((Sr(e, "ALLOWED_TAGS") || Sr(e, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), rt = ni({}, pi), M = Sn(null), tn.html === !0 && (ni(rt, si), ni(M, mi)), tn.svg === !0 && (ni(rt, ci), ni(M, hi), ni(M, _i)), tn.svgFilters === !0 && (ni(rt, li), ni(M, hi), ni(M, _i)), tn.mathMl === !0 && (ni(rt, di), ni(M, gi), ni(M, _i))), lt = null, ut = null, Sr(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? lt = e.ADD_TAGS : ir(e.ADD_TAGS) && (rt === it && (rt = ai(rt)), ni(rt, e.ADD_TAGS, wn))), Sr(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? ut = e.ADD_ATTR : ir(e.ADD_ATTR) && (M === at && (M = ai(M)), ni(M, e.ADD_ATTR, wn))), Sr(e, "ADD_FORBID_CONTENTS") && ir(e.ADD_FORBID_CONTENTS) && (nn === rn && (nn = ai(nn)), ni(nn, e.ADD_FORBID_CONTENTS, wn)), Tt && (rt["#text"] = !0), gt && ni(rt, [
			"html",
			"head",
			"body"
		]), rt.table && (rt.tbody = !0, delete st.tbody), e.TRUSTED_TYPES_POLICY) {
			if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw Er("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Er("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			let t = A;
			A = e.TRUSTED_TYPES_POLICY;
			try {
				ie = le("");
			} catch (e) {
				throw A = t, e;
			}
		} else e.TRUSTED_TYPES_POLICY === null ? (A = void 0, ie = "") : (A === void 0 && (A = fe()), A && typeof ie == "string" && (ie = le("")));
		wr = bn(e);
	}, wa = ni({}, [
		...ci,
		...li,
		...ui
	]), Ta = ni({}, [...di, ...fi]), Ea = function(e, t, n) {
		return t === L ? e === "svg" : t === ln ? e === "svg" && (n === "annotation-xml" || fn[n]) : !!wa[e];
	}, B = function(e, t, n) {
		return t === L ? e === "math" : t === I ? e === "math" && mn[n] : !!Ta[e];
	}, eo = function(e, t, n) {
		return t === I && !mn[n] || t === ln && !fn[n] ? !1 : !Ta[e] && (gn[e] || !wa[e]);
	}, to = function(e) {
		let t = C(e);
		if (typeof t != "string") return !1;
		let n = wn(t);
		return n === wn(O(e)) || !z[ne(e)] ? !1 : !!(st[n] || !rt[n] && !(lt && lt(n)));
	}, no = function(e) {
		if (to(e)) return !1;
		let t = ne(e), n = fr(O(e)), r = b(e), i = R, a = "template";
		return r && D(r) === 1 && (i = ne(r), a = fr(O(r))), un[t] ? t === I ? Ea(n, i, a) : t === ln ? B(n, i, a) : t === L ? eo(n, i, a) : _n === "application/xhtml+xml" : !1;
	}, ro = function(e) {
		tr(t.removed, { element: e }), so.unmarkVisited(e);
		let n = e ? b(e) : null;
		if (!n) throw Er("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		f(n, e);
	}, io = function(e, t, n) {
		try {
			p(e, t);
		} catch {
			try {
				e.removeAttribute(n);
			} catch {}
		}
	}, ao = function(e, n, r) {
		if (!r) try {
			r = m(n, e);
		} catch {
			r = null;
		}
		if (tr(t.removed, {
			attribute: r || null,
			from: n
		}), r) io(n, r, e);
		else try {
			n.removeAttribute(e);
		} catch {}
		if (e === "is") {
			if (bt || xt) try {
				ro(n);
			} catch {}
			else try {
				n.setAttribute(e, "");
			} catch {}
		}
	}, oo = function(e, t) {
		return ht ? e === "patchsrc" || e === "for" && t !== "label" && t !== "output" : !1;
	}, so = function(e) {
		let t = e.getAttributes, n = e.getAttributeNode, r = e.getChildNodes, i = e.getLastChild, a = e.getPreviousSibling, o = e.getParentNode, s = e.getShadowRoot, c = e.removeChild, l = e.MutationObserver, u = e.readNodeType, d = e.readNodeName, f = e.isDocumentFragment, p = e.stripAttributeNode, m = e.isPatchLinkageAttribute, h = e.transformCase, g = e.isAllowedAttribute, _ = e.isSafeForXml, v = e.getRemoved, y = e.createNodeIterator, b = e.sanitizeNode, x = e.runShadowNodeHooks, S = null, C = null, w = function() {
			return {
				visitedNodes: S,
				returnCounts: C
			};
		}, T = function() {
			S = ar(), C = lr();
		}, E = function(e) {
			S = e.visitedNodes, C = e.returnCounts;
		}, D = function(e, t) {
			let n = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r = [e];
			for (; r.length > 0;) {
				let e = r.pop();
				if (t(e) === !1) continue;
				if (n && u(e) === 1) {
					let t = s(e);
					f(t) && r.push(t);
				}
				let o = i(e);
				for (; o;) r.push(o), o = a(o);
			}
		}, O = function(e, n) {
			let r = t(e);
			if (r) for (let t = r.length - 1; t >= 0; --t) {
				let i = r[t], a = i && i.name;
				typeof a == "string" && !(n && g(a)) && p(e, i, a);
			}
		}, k = function(e) {
			D(e, (e) => {
				u(e) === 1 && O(e, !0);
			});
		}, ee = function(e) {
			let t = r(e);
			t && Tn(nr(t), (t) => {
				try {
					c(e, t);
				} catch {}
			});
		}, te = function(e) {
			if (D(e, (e) => {
				u(e) === 1 && O(e, !0);
			}, !0), ee(e), u(e) === 1) {
				O(e, !1);
				let t = s(e);
				f(t) && ee(t);
			}
		}, ne = function(e) {
			let t = [];
			return D(e, (e) => {
				t.push(e);
			}, !0), t;
		}, re = function(e) {
			let t = null;
			return l && Tn(e, (e) => {
				u(e) === 1 && h(d(e)) === "selectedcontent" && (t ||= new l(() => void 0)).observe(e, { childList: !0 });
			}), t;
		}, A = function(e) {
			Tn(e.takeRecords(), (e) => {
				Tn(e.addedNodes, k), Tn(e.removedNodes, k);
			}), e.disconnect();
		}, ie = function(e, t) {
			let n = ar();
			Tn(ne(e), (e) => {
				u(e) === 1 && or(n, e);
			}), Tn(t, (e) => {
				u(e) === 1 && !sr(n, e) && O(e, !0);
			});
		}, ae = function(e, t) {
			let n = !1;
			return Tn(v(), (t) => {
				if (Sr(t, "element")) {
					let r = t.element;
					n ||= r === e, k(r);
				}
			}), ie(e, t), n;
		}, oe = function(e, t) {
			te(e), ae(e, t);
		}, j = "the tree kept changing during in-place sanitization; refusing to return it", se = function(e) {
			if (!S) return;
			or(S, e);
			let t = ur(C, e);
			if (t !== void 0) {
				if (t >= 8) throw Er(j);
				dr(C, e, t + 1);
			}
		}, ce = function(e) {
			S && (cr(S, e), ur(C, e) === void 0 && dr(C, e, 0));
		}, le = function(e, t, n, r) {
			let i = y(e), a;
			for (; a = i.nextNode();) sr(r, a) && !sr(S, a) && (t && x(a), b(a, n));
		};
		return {
			saveTracking: w,
			startTracking: T,
			restoreTracking: E,
			markVisited: se,
			unmarkVisited: ce,
			neutralizeSubtree: k,
			neutralizePatchLinkage: function(e) {
				_() && D(e, (t) => {
					let r = u(t);
					if (r === 7 || r === 8 && Tr(oa, t.data)) {
						let n = t === e ? null : o(t);
						return n && (tr(v(), { element: t }), c(n, t)), !1;
					}
					if (r === 1) {
						let e = n(t, "patchsrc");
						e && p(t, e, "patchsrc");
						let r = n(t, "for");
						r && m("for", h(d(t))) && p(t, r, "for");
					}
					return !0;
				});
			},
			collectLiveNodes: ne,
			observeMirrorTargets: re,
			neutralizeMirrorCopies: A,
			sanitizeUnvisitedNodes: function(e, t) {
				let n = S, r = null, i = () => (r || (r = ar(), Tn(t, (e) => {
					or(r, e);
				})), r);
				for (let t = 0;; t++) {
					let r = ne(e), a = [e], o = !1;
					if (Tn(r, (e) => {
						u(e) === 11 ? tr(a, e) : !o && !sr(n, e) && (o = sr(i(), e));
					}), !o) return;
					if (t >= 8) throw Er(j);
					Tn(a, (t, n) => {
						le(t, n > 0, e, i());
					});
				}
			},
			neutralizeDiscarded: ae,
			failClosed: oe
		};
	}({
		getAttributes: S,
		getAttributeNode: m,
		getChildNodes: _,
		getLastChild: v,
		getPreviousSibling: y,
		getParentNode: b,
		getShadowRoot: x,
		removeChild: f,
		MutationObserver: l,
		readNodeType: D,
		readNodeName: O,
		isDocumentFragment: (e) => So(e),
		stripAttributeNode: io,
		isPatchLinkageAttribute: oo,
		transformCase: (e) => wn(e),
		isAllowedAttribute: (e) => !!M[wn(e)],
		isSafeForXml: () => ht,
		getRemoved: () => t.removed,
		createNodeIterator: (e) => uo(e),
		sanitizeNode(e, t) {
			ps(e, t);
		},
		runShadowNodeHooks(e) {
			wo(be.uponSanitizeShadowNode, e, null);
		}
	}), co = function(e) {
		let t = _(e)[0];
		t && fr(O(t)) === "remove" && ro(t);
	}, lo = function(e) {
		let t = null, r = null;
		if (yt) e = "<remove></remove>" + e;
		else {
			let t = mr(e, da);
			r = t && t[0];
		}
		_n === "application/xhtml+xml" && R === L && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = A ? le(e) : e;
		if (R === L) try {
			t = new c().parseFromString(i, _n);
		} catch {}
		if (!t || !t.documentElement) {
			t = me.createDocument(R, "template", null);
			try {
				t.documentElement.innerHTML = i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return yt && co(a), e && r && a.insertBefore(n.createTextNode(r), a.childNodes[0] || null), R === L ? _e.call(t, gt ? "html" : "body")[0] : gt ? t.documentElement : a;
	}, uo = function(e) {
		let t = arguments.length > 1 && arguments[1] !== void 0 && arguments[1], n = E ? E(e) : e.ownerDocument;
		return he.call(n || e, e, (t ? 0 : s.SHOW_ELEMENT) | s.SHOW_COMMENT | s.SHOW_TEXT | s.SHOW_PROCESSING_INSTRUCTION | s.SHOW_CDATA_SECTION, null);
	}, fo = function(e) {
		return e = hr(e, xe, " "), e = hr(e, Se, " "), e = hr(e, Ce, " ");
	}, po = function(e) {
		yo(e);
		let t = e.querySelectorAll?.call(e, "template");
		t && Tn(t, (e) => {
			So(e.content) && po(e.content);
		});
	}, mo = ni({}, [
		"table",
		"tbody",
		"thead",
		"tfoot",
		"tr",
		"colgroup"
	]), ho = ni({}, [
		"caption",
		"colgroup",
		"col",
		"thead",
		"tbody",
		"tfoot",
		"tr",
		"td",
		"th",
		"style",
		"script",
		"template"
	]), go = function(e) {
		if (_n === "application/xhtml+xml") return;
		let t = e.querySelectorAll?.call(e, "table,tbody,thead,tfoot,tr,colgroup");
		t && t.length !== 0 && Tn(t, (t) => {
			Tn(nr(_(t)), (n) => {
				let r = D(n);
				if (!(r === 3 ? Tr(Ci, n.data) : r === 1 && !ho[fr(O(n))])) return;
				let i = t;
				for (; i && fr(O(i)) !== "table";) i = i === e ? null : b(i);
				let a = i && i !== e ? b(i) : null;
				if (a) try {
					a.insertBefore(n, i);
				} catch {}
			});
		});
	}, _o = function(e) {
		if (_n === "application/xhtml+xml") return !1;
		if (D(e) === 1 && mo[fr(O(e))]) return !0;
		let t = e.querySelectorAll?.call(e, "caption,col,colgroup,tbody,td,tfoot,th,thead,tr"), n = !1;
		if (t && Tn(t, (e) => {
			n ||= !g(e, "table");
		}), n) return !0;
		let r = e.querySelectorAll?.call(e, "caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr");
		return !r || r.length === 0 ? !1 : (Tn(r, (e) => {
			if (n) return;
			let t = b(e), r = t && D(t) === 1 ? g(t, "table,caption,td,th") : null;
			r && fr(O(r)) !== "table" && (n = !0);
		}), n);
	}, vo = function(e, t) {
		return gr(e, "{") !== -1 && gr(t, "{") !== -1 || gr(e, "}") !== -1 && gr(t, "}") !== -1 || gr(e, "$") !== -1 && gr(t, "{") !== -1 || gr(e, "<") !== -1 && gr(t, "%") !== -1 || gr(e, "%") !== -1 && gr(t, ">") !== -1;
	}, yo = function(e) {
		go(e), e.normalize();
		let t = uo(e, !0), n = null, r = [], i = "", a = "", o = t.nextNode();
		for (; o;) {
			let e = o.data;
			if (Tr(wi, e) && (e = hr(e, wi, ""), o.data = e), Tr(xi, e) && (e = fo(e), o.data = e), e && D(o) === 3) {
				let t = e[0], s = e.slice(-1);
				if (gr("{}%$<", s) !== -1 && (i += s, tr(r, o)), gr("{}%>", t) !== -1 && (a += t), n) {
					let t = n.data;
					Tr(xi, t[t.length - 1] + e[0]) && (n.data = fo(t + e[0]));
				}
				n = o;
			}
			o = t.nextNode();
		}
		vo(i, a) && _o(e) && Tn(r, (e) => {
			e.data = hr(e.data, Si, "");
		});
	}, bo = function(e) {
		let t = T ? T(e) : null;
		return typeof t != "string" || wn(t) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== S(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== w(e) || e.childNodes !== _(e);
	}, xo = function(e) {
		if (!w || typeof e != "object" || !e) return null;
		try {
			let t = w(e);
			return typeof t == "number" ? t : null;
		} catch {
			return null;
		}
	}, So = function(e) {
		return xo(e) === 11;
	}, Co = function(e) {
		return xo(e) !== null;
	};
	function wo(e, n, r) {
		e.length !== 0 && Tn(e, (e) => {
			e.call(t, n, r, wr);
		});
	}
	let To = function(e, t) {
		let n = !!ha[t], r = !!pa[t];
		return !n && !r && !ma[t] || ne(e) !== L ? !1 : n ? e.hasChildNodes() : Co(e.firstElementChild) ? !0 : r && typeof e.textContent == "string" && Tr(aa, e.textContent);
	}, Eo = function(e) {
		let t = [], n = !1, r = !1;
		if (Tn(nr(_(e)), (e) => {
			let i = D(e);
			i === 8 ? n = !0 : i === 1 ? r = !0 : tr(t, e);
		}), !n || r) return !0;
		try {
			let n = ye.call(E(e), ne(e), C(e));
			return Tn(t, (e) => {
				n.appendChild(e.cloneNode());
			}), Tr(aa, n.innerHTML);
		} catch {
			return !0;
		}
	}, es = function(e, t, n, r) {
		return !!(ht && n === 1 && (t !== "body" || b(e) !== r) && e.hasChildNodes() && !Co(e.firstElementChild) && Tr(aa, e.textContent) && Tr(aa, e.innerHTML) && Eo(e) || ht && n === 1 && To(e, t) || n === 7 || N && n === 1 && Tr(fa, t) || ht && n === 8 && Tr(sa, e.data));
	}, ts = function(e, t) {
		return e instanceof RegExp ? Tr(e, t) : e instanceof Function && !!e(t, ...[...arguments].slice(2));
	}, ns = function(e, t, n) {
		if (!st[t] && cs(t) && ts(ot.tagNameCheck, t)) return !1;
		if (Tt && !nn[t] && !nn[fr(t)]) {
			let t = b(e), r = _(e);
			if (r && t && e !== n) {
				let n = nr(r);
				for (let r = n.length - 1; r >= 0; --r) t.insertBefore(n[r], h(e));
			}
		}
		return ro(e), !0;
	}, rs = function(e, t, n, r) {
		return e.length === 0 ? t : t === n || t === r ? ai(t) : t;
	}, is = function(e, t) {
		return e === t || b(e) !== null ? !1 : (Et && so.neutralizeSubtree(e), so.unmarkVisited(e), !0);
	}, as = function(e, n) {
		if (so.markVisited(e), wo(be.beforeSanitizeElements, e, null), is(e, n)) return !0;
		if (bo(e)) return ro(e), !0;
		let r = wn(O(e)), i = D(e);
		if (rt = rs(be.uponSanitizeElement, rt, it, vt), wo(be.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: rt
		}), is(e, n)) return !0;
		if (es(e, r, i, n)) return ro(e), !0;
		if ((st[r] || !rt[r] && !(lt && lt(r))) && ns(e, r, n)) return !0;
		if (i === 1 && !no(e) || (r === "noscript" || r === "noembed" || r === "noframes") && Tr(ca, e.innerHTML)) return ro(e), !0;
		if (N && i === 3) {
			let n = e.textContent, r = fo(n);
			n !== r && (tr(t.removed, { element: e.cloneNode() }), e.textContent = r);
		}
		return wo(be.afterSanitizeElements, e, null), is(e, n);
	}, os = function(e, t, r) {
		if (ct[t] || oo(t, e) || St && (t === "id" || t === "name") && (r in n || r in ri)) return !1;
		if (ft && Tr(we, t) || dt && Tr(Te, t)) return !0;
		if (!(M[t] || ut && ut(t, e))) return cs(e) && ts(ot.tagNameCheck, e) && ts(ot.attributeNameCheck, t, e) || t === "is" && ot.allowCustomizedBuiltInElements && ts(ot.tagNameCheck, r);
		if (sn[t]) return !0;
		let i = hr(r, et, "");
		return Tr(nt, i) || (t === "src" || t === "xlink:href" || t === "href") && e !== "script" && gr(r, "data:") === 0 && an[e] || pt && !Tr(Ee, i) ? !0 : !r;
	}, ss = ni({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]), cs = function(e) {
		return !ss[fr(e)] && Tr(tt, e);
	}, ls = function(e, t, n, r) {
		if (A && typeof u == "object" && typeof u.getAttributeType == "function" && !n) switch (u.getAttributeType(e, t)) {
			case "TrustedHTML": return le(r);
			case "TrustedScriptURL": return ue(r);
		}
		return r;
	}, us = function(e, t, n, r) {
		try {
			return n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r), !bo(e) || (ro(e), !1);
		} catch {
			return ao(t, e), !1;
		}
	}, ds = function(e, t) {
		return ht && Tr(ua, t) || N && Tr(fa, e) ? !0 : fr(e) === "attributename" && gr(t, "href") !== -1;
	}, fs = function(e, n) {
		if (wo(be.beforeSanitizeAttributes, e, null), is(e, n)) return;
		let r = re(e);
		if (!r || bo(e)) return;
		M = rs(be.uponSanitizeAttribute, M, at, P);
		let i = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: M,
			forceKeepAttr: void 0
		}, a = r.length, o = wn(O(e));
		for (; a--;) {
			let n = r[a];
			if (!n) continue;
			let s = n.name, c = n.namespaceURI, l = n.value, u = wn(s), d = s === "value" ? l : _r(l), f = !1;
			i.attrName = u, i.attrValue = d, i.keepAttr = !0, i.forceKeepAttr = void 0, wo(be.uponSanitizeAttribute, e, i), d = i.attrValue, (n.ownerElement !== null || m(e, s)) && (Ct && (u === "id" || u === "name") && gr(d, wt) !== 0 && (ao(s, e, n), d = wt + d, f = !0), ds(s, d) ? ao(s, e, n) : i.forceKeepAttr || (i.keepAttr ? !mt && Tr(la, d) ? ao(s, e, n) : (N && (d = fo(d)), os(o, u, d) ? (d = ls(o, u, c, d)) !== l && (!f && !c && m(e, s) !== n && (ao(s, e, n), f = !0), us(e, s, c, d) && f && er(t.removed)) : ao(s, e, n)) : ao(s, e, n)));
		}
		wo(be.afterSanitizeAttributes, e, null), is(e, n);
	}, ps = function(e, t) {
		as(e, t), fs(e, t), So(e.content) && gs(e.content);
	}, ms = function(e) {
		if (!rt.selectedcontent && !lt) return;
		let t = e.querySelectorAll?.call(e, "selectedcontent");
		t && t.length !== 0 && Tn(nr(t), (e) => {
			let t = uo(e), n = t.nextNode();
			for (; n = t.nextNode();) ps(n, e);
		});
	}, hs = function(e) {
		return en !== null && sr(en, e);
	}, gs = function(e) {
		en && or(en, e);
		let t = null, n = uo(e);
		for (wo(be.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) if (wo(be.uponSanitizeShadowNode, t, null), ps(t, e), D(t) === 1) {
			let e = x(t);
			So(e) && !hs(e) && (_s(e), gs(e));
		}
		ms(e), N && yo(e), wo(be.afterSanitizeShadowDOM, e, null);
	}, _s = function(e) {
		let t = [{
			node: e,
			shadow: null
		}];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e.shadow) {
				hs(e.shadow) || gs(e.shadow);
				continue;
			}
			let n = e.node, r = D(n) === 1, i = v(n);
			for (; i;) t.push({
				node: i,
				shadow: null
			}), i = y(i);
			if (r) {
				let e = T ? T(n) : null;
				if (typeof e == "string" && wn(e) === "template") {
					let e = n.content;
					So(e) && t.push({
						node: e,
						shadow: null
					});
				}
				let r = x(n);
				So(r) && t.push({
					node: null,
					shadow: r
				}, {
					node: r,
					shadow: null
				});
			}
		}
	}, vs = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = null, a = null, o = null, s = null;
		if (typeof (e ||= "") != "string" && !Co(e) && typeof (e = function(e) {
			switch (typeof e) {
				case "string": return e;
				case "number": return vr(e);
				case "boolean": return yr(e);
				case "bigint": return br ? br(e) : "0";
				case "symbol": return xr ? xr(e) : "Symbol()";
				case "undefined": return Cr(e);
				case "function":
				case "object": {
					if (e === null) return Cr(e);
					let t = oi(e, "toString");
					if (typeof t == "function") {
						let n = t(e);
						return typeof n == "string" ? n : Cr(n);
					}
					return Cr(e);
				}
				default: return Cr(e);
			}
		}(e)) != "string") throw Er("dirty is not a string, aborting");
		if (!t.isSupported) return e;
		_t ? (rt = vt, M = P) : Ca(n), ti = wr, t.removed = [];
		let c = Et && typeof e != "string" && Co(e), l = [], u = so.saveTracking();
		if (en = Co(e) ? ar() : null, c) {
			so.neutralizePatchLinkage(e), l = so.collectLiveNodes(e);
			let t = O(e);
			if (typeof t == "string") {
				let n = wn(t), r = !!rt[n] && !st[n];
				if (!r && !st[n]) try {
					r = !!(lt && lt(n)) || D(e) === 1 && ne(e) === L && cs(n) && ts(ot.tagNameCheck, n);
				} catch (t) {
					throw so.failClosed(e, l), t;
				}
				if (!r) throw so.failClosed(e, l), Er("root node is forbidden and cannot be sanitized in-place");
			}
			if (bo(e)) throw so.failClosed(e, l), Er("root node is clobbered and cannot be sanitized in-place");
			so.startTracking();
		} else if (Co(e)) {
			i = lo("<!---->");
			let t = i.ownerDocument;
			a = t.importNode(e, !0);
			let n = a.nodeType === 1 && ne(a) === L;
			n && t.body && a.nodeName === "BODY" ? (t.documentElement.replaceChild(a, t.body), i = a) : n && a.nodeName === "HTML" ? (t.replaceChild(a, t.documentElement), i = a) : i.appendChild(a), _s(i);
		} else {
			if (!bt && !N && !gt && gr(e, "<") === -1) return de(e);
			if (!(i = lo(e))) return bt ? null : F ? ie : "";
		}
		let d = c ? e : i, f = null;
		try {
			c && (f = so.observeMirrorTargets(l), _s(e));
			let t = uo(d);
			for (; o = t.nextNode();) ps(o, d);
			c ? so.sanitizeUnvisitedNodes(e, l) : ms(i);
		} catch (t) {
			throw c && so.failClosed(e, l), t;
		} finally {
			f && so.neutralizeMirrorCopies(f), so.restoreTracking(u);
		}
		if (c) {
			if (so.neutralizeDiscarded(e, l)) throw Er("a node selected for removal could not be safely returned; refusing to sanitize in place");
			return N && po(e), e;
		}
		if (bt) {
			if (N && po(i), xt) for (s = ge.call(i.ownerDocument); i.firstChild;) s.appendChild(i.firstChild);
			else s = i;
			return (M.shadowroot || M.shadowrootmode) && (s = ve.call(r, s, !0)), s;
		}
		N && yo(i);
		let p = gt ? i.outerHTML : i.innerHTML;
		return gt && rt["!doctype"] && i.ownerDocument && i.ownerDocument.doctype && i.ownerDocument.doctype.name && Tr(ra, i.ownerDocument.doctype.name) && (p = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + p), de(p);
	};
	return t.sanitize = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = ti, i = rt, a = M, o = t.removed, s = en;
		ti = null;
		try {
			return vs(e, n);
		} finally {
			ti = r, en = s, r && (_t || Ca(r), rt = i, M = a, t.removed = o);
		}
	}, t.setConfig = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		Ca(e), _t = !0, vt = rt, P = M;
	}, t.clearConfig = function() {
		wr = null, _t = !1, vt = null, P = null, A = ae, ie = "";
	}, t.isValidAttribute = function(e, t, n) {
		wr || Ca({});
		let r = wn(e), i = wn(t);
		return typeof n == "string" && (ds(t, n) || !mt && Tr(la, n)) ? !1 : os(r, i, n);
	}, t.addHook = function(e, t) {
		typeof t == "function" && Sr(be, e) && tr(be[e], t);
	}, t.removeHook = function(e, t) {
		if (Sr(be, e)) {
			if (t !== void 0) {
				let n = En(be[e], t);
				return n === -1 ? void 0 : rr(be[e], n, 1)[0];
			}
			return er(be[e]);
		}
	}, t.removeHooks = function(e) {
		Sr(be, e) && (be[e] = []);
	}, t.removeAllHooks = function() {
		be = va();
	}, t;
}
var Sa = xa(), 
// ../../node_modules/.pnpm/mermaid@11.17.2/node_modules/mermaid/dist/chunks/mermaid.core/chunk-DU6HZSFF.mjs
Ca = /* @__PURE__ */ N((e, t, { depth: n = 2 } = {}) => {
	let r = { depth: n };
	if (Array.isArray(t) && !Array.isArray(e)) return t.forEach((t) => Ca(e, t, r)), e;
	if (Array.isArray(t) && Array.isArray(e)) return t.forEach((t) => {
		e.includes(t) || e.push(t);
	}), e;
	if (e == null || n <= 0) return typeof e == "object" && e && typeof t == "object" ? Object.assign(e, t) : t;
	if (t != null && typeof e == "object" && typeof t == "object") {
		let r = e;
		Object.entries(t).forEach(([t, i]) => {
			if (typeof i == "object") {
				if (i === null) return;
				Object.hasOwn(e, t) || Object.defineProperty(e, t, {
					value: void 0,
					writable: !0,
					enumerable: !0,
					configurable: !0
				}), r[t] === void 0 && (r[t] = Array.isArray(i) ? [] : {}), typeof r[t] == "object" && (r[t] = Ca(r[t], i, { depth: n - 1 }));
			} else typeof r[t] != "object" && (Object.hasOwn(e, t) ? r[t] = i : Object.defineProperty(e, t, {
				value: i,
				writable: !0,
				enumerable: !0,
				configurable: !0
			}));
		});
	}
	return e;
}, "assignWithDepth"), wa = Ca, Ta = "#ffffff", Ea = "#f2f2f2", B = /* @__PURE__ */ N((e, t) => t ? R(e, {
	s: -40,
	l: 10
}) : R(e, {
	s: -40,
	l: -10
}), "mkBorder"), eo = class {
	static {
		N(this, "Theme");
	}
	constructor() {
		this.background = "#f4f4f4", this.primaryColor = "#fff4dd", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#333", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.fontFamily = "\"trebuchet ms\", verdana, arial, sans-serif", this.fontSize = "16px", this.useGradient = !0, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,1))";
	}
	updateColors() {
		if (this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#333"), this.secondaryColor = this.secondaryColor || R(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || R(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || B(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || B(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || B(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || B(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#333", this.secondaryTextColor = this.secondaryTextColor || z(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || z(this.tertiaryColor), this.lineColor = this.lineColor || z(this.background), this.arrowheadColor = this.arrowheadColor || z(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? L(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || L(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || z(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.sectionBkgColor = this.sectionBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || this.secondaryColor, this.sectionBkgColor2 = this.sectionBkgColor2 || this.primaryColor, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || I(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.vertLineColor = this.vertLineColor || "navy", this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.noteFontWeight = this.noteFontWeight || "normal", this.fontWeight = this.fontWeight || "normal", this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.darkMode ? (this.rowOdd = this.rowOdd || L(this.mainBkg, 5) || "#ffffff", this.rowEven = this.rowEven || L(this.mainBkg, 10)) : (this.rowOdd = this.rowOdd || I(this.mainBkg, 75) || "#ffffff", this.rowEven = this.rowEven || I(this.mainBkg, 5)), this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || this.tertiaryColor, this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || R(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || R(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || R(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || R(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || R(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || R(this.primaryColor, {
			h: 210,
			l: 150
		}), this.cScale9 = this.cScale9 || R(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || R(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || R(this.primaryColor, { h: 330 }), this.darkMode) for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = L(this["cScale" + e], 75);
		else for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = L(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || z(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || I(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || L(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		let e = this.darkMode ? -4 : -1;
		for (let t = 0; t < 5; t++) this["surface" + t] = this["surface" + t] || R(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (5 + t * 3)
		}), this["surfacePeer" + t] = this["surfacePeer" + t] || R(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (8 + t * 3)
		});
		this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || this.primaryColor, this.fillType1 = this.fillType1 || this.secondaryColor, this.fillType2 = this.fillType2 || R(this.primaryColor, { h: 64 }), this.fillType3 = this.fillType3 || R(this.secondaryColor, { h: 64 }), this.fillType4 = this.fillType4 || R(this.primaryColor, { h: -64 }), this.fillType5 = this.fillType5 || R(this.secondaryColor, { h: -64 }), this.fillType6 = this.fillType6 || R(this.primaryColor, { h: 128 }), this.fillType7 = this.fillType7 || R(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || R(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || R(this.secondaryColor, { l: -10 }), this.pie6 = this.pie6 || R(this.tertiaryColor, { l: -10 }), this.pie7 = this.pie7 || R(this.primaryColor, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || R(this.primaryColor, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || R(this.primaryColor, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || R(this.primaryColor, {
			h: 60,
			l: -20
		}), this.pie11 = this.pie11 || R(this.primaryColor, {
			h: -60,
			l: -20
		}), this.pie12 = this.pie12 || R(this.primaryColor, {
			h: 120,
			l: -10
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.venn1 = this.venn1 ?? R(this.primaryColor, { l: -30 }), this.venn2 = this.venn2 ?? R(this.secondaryColor, { l: -30 }), this.venn3 = this.venn3 ?? R(this.tertiaryColor, { l: -30 }), this.venn4 = this.venn4 ?? R(this.primaryColor, {
			h: 60,
			l: -30
		}), this.venn5 = this.venn5 ?? R(this.primaryColor, {
			h: -60,
			l: -30
		}), this.venn6 = this.venn6 ?? R(this.secondaryColor, {
			h: 60,
			l: -30
		}), this.venn7 = this.venn7 ?? R(this.primaryColor, {
			h: 120,
			l: -30
		}), this.venn8 = this.venn8 ?? R(this.secondaryColor, {
			h: 120,
			l: -30
		}), this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
			domainFontSize: this.cynefin?.domainFontSize || 16,
			itemFontSize: this.cynefin?.itemFontSize || 12,
			boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
			boundaryWidth: this.cynefin?.boundaryWidth || 2,
			cliffColor: this.cynefin?.cliffColor || "#8B0000",
			cliffWidth: this.cynefin?.cliffWidth || 4,
			arrowColor: this.cynefin?.arrowColor || this.lineColor,
			arrowWidth: this.cynefin?.arrowWidth || 2,
			complexBg: this.cynefin?.complexBg || "#E8F5E9",
			complicatedBg: this.cynefin?.complicatedBg || "#E3F2FD",
			chaoticBg: this.cynefin?.chaoticBg || "#FBE9E7",
			clearBg: this.cynefin?.clearBg || "#FFF8E1",
			confusionBg: this.cynefin?.confusionBg || "#F3E5F5",
			textColor: this.cynefin?.textColor || this.textColor,
			labelColor: this.cynefin?.labelColor || this.primaryTextColor
		}, this.radar = {
			axisColor: this.radar?.axisColor || this.lineColor,
			axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
			axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
			curveOpacity: this.radar?.curveOpacity || .5,
			curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
			graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
			graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
			graticuleOpacity: this.radar?.graticuleOpacity || .3,
			legendBoxSize: this.radar?.legendBoxSize || 12,
			legendFontSize: this.radar?.legendFontSize || 12
		}, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#dc3545", this.wardley = {
			backgroundColor: this.wardley?.backgroundColor || this.background,
			axisColor: this.wardley?.axisColor || this.lineColor,
			axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
			gridColor: this.wardley?.gridColor || this.gridColor,
			componentFill: this.wardley?.componentFill || this.background,
			componentStroke: this.wardley?.componentStroke || this.lineColor,
			componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
			linkStroke: this.wardley?.linkStroke || this.lineColor,
			evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
			annotationStroke: this.wardley?.annotationStroke || this.lineColor,
			annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
			annotationFill: this.wardley?.annotationFill || this.background
		}, this.archEdgeColor = this.archEdgeColor || "#777", this.archEdgeArrowColor = this.archEdgeArrowColor || "#777", this.archEdgeWidth = this.archEdgeWidth || "3", this.archGroupBorderColor = this.archGroupBorderColor || "#000", this.archGroupBorderWidth = this.archGroupBorderWidth || "2px", this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || R(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || R(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || R(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || R(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || R(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || R(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || cn(this.quadrant1Fill) ? I(this.quadrant1Fill) : L(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? L(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || R(this.primaryColor, { h: -30 }), this.git4 = this.git4 || R(this.primaryColor, { h: -60 }), this.git5 = this.git5 || R(this.primaryColor, { h: -90 }), this.git6 = this.git6 || R(this.primaryColor, { h: 60 }), this.git7 = this.git7 || R(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = I(this.git0, 25), this.git1 = I(this.git1, 25), this.git2 = I(this.git2, 25), this.git3 = I(this.git3, 25), this.git4 = I(this.git4, 25), this.git5 = I(this.git5, 25), this.git6 = I(this.git6, 25), this.git7 = I(this.git7, 25)) : (this.git0 = L(this.git0, 25), this.git1 = L(this.git1, 25), this.git2 = L(this.git2, 25), this.git3 = L(this.git3, 25), this.git4 = L(this.git4, 25), this.git5 = L(this.git5, 25), this.git6 = L(this.git6, 25), this.git7 = L(this.git7, 25)), this.gitInv0 = this.gitInv0 || z(this.git0), this.gitInv1 = this.gitInv1 || z(this.git1), this.gitInv2 = this.gitInv2 || z(this.git2), this.gitInv3 = this.gitInv3 || z(this.git3), this.gitInv4 = this.gitInv4 || z(this.git4), this.gitInv5 = this.gitInv5 || z(this.git5), this.gitInv6 = this.gitInv6 || z(this.git6), this.gitInv7 = this.gitInv7 || z(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Ta, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ea, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor;
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = e[t];
		});
	}
}, to = /* @__PURE__ */ N((e) => {
	let t = new eo();
	return t.calculate(e), t;
}, "getThemeVariables"), no = class {
	static {
		N(this, "Theme");
	}
	constructor() {
		this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = I(this.primaryColor, 16), this.tertiaryColor = R(this.primaryColor, { h: -160 }), this.primaryBorderColor = z(this.background), this.secondaryBorderColor = B(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = B(this.tertiaryColor, this.darkMode), this.primaryTextColor = z(this.primaryColor), this.secondaryTextColor = z(this.secondaryColor), this.tertiaryTextColor = z(this.tertiaryColor), this.lineColor = z(this.background), this.textColor = z(this.background), this.mainBkg = "#1f2020", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = I(z("#323D47"), 10), this.lineColor = "calculated", this.border1 = "#ccc", this.border2 = on(255, 255, 255, .25), this.arrowheadColor = "calculated", this.fontFamily = "\"trebuchet ms\", verdana, arial, sans-serif", this.fontSize = "16px", this.labelBackground = "#181818", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "#F9FFFE", this.edgeLabelBackground = "calculated", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "calculated", this.actorLineColor = "calculated", this.signalColor = "calculated", this.signalTextColor = "calculated", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "calculated", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "#fff5ad", this.noteTextColor = "calculated", this.activationBorderColor = "calculated", this.activationBkgColor = "calculated", this.sequenceNumberColor = "black", this.clusterBkg = "#302F3D", this.sectionBkgColor = L("#EAE8D9", 30), this.altSectionBkgColor = "calculated", this.sectionBkgColor2 = "#EAE8D9", this.excludeBkgColor = L(this.sectionBkgColor, 10), this.taskBorderColor = on(255, 255, 255, 70), this.taskBkgColor = "calculated", this.taskTextColor = "calculated", this.taskTextLightColor = "calculated", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = on(255, 255, 255, 50), this.activeTaskBkgColor = "#81B1DB", this.gridColor = "calculated", this.doneTaskBkgColor = "calculated", this.doneTaskBorderColor = "grey", this.critBorderColor = "#E83737", this.critBkgColor = "#E83737", this.taskTextDarkColor = "calculated", this.todayLineColor = "#DB5757", this.vertLineColor = "#00BFFF", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.rowOdd = this.rowOdd || I(this.mainBkg, 5) || "#ffffff", this.rowEven = this.rowEven || L(this.mainBkg, 10), this.labelColor = "calculated", this.errorBkgColor = "#a44141", this.errorTextColor = "#ddd", this.useGradient = !0, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,1))", this.noteFontWeight = this.noteFontWeight || "normal", this.fontWeight = this.fontWeight || "normal";
	}
	updateColors() {
		this.secondBkg = I(this.mainBkg, 16), this.lineColor = this.mainContrastColor, this.arrowheadColor = this.mainContrastColor, this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.edgeLabelBackground = I(this.labelBackground, 25), this.actorBorder = this.border1, this.actorBkg = this.mainBkg, this.actorTextColor = this.mainContrastColor, this.actorLineColor = this.actorBorder, this.signalColor = this.mainContrastColor, this.signalTextColor = this.mainContrastColor, this.labelBoxBkgColor = this.actorBkg, this.labelBoxBorderColor = this.actorBorder, this.labelTextColor = this.mainContrastColor, this.loopTextColor = this.mainContrastColor, this.noteBorderColor = this.secondaryBorderColor, this.noteBkgColor = this.secondBkg, this.noteTextColor = this.secondaryTextColor, this.activationBorderColor = this.border1, this.activationBkgColor = this.secondBkg, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.background, this.taskBkgColor = I(this.mainBkg, 23), this.taskTextColor = this.darkTextColor, this.taskTextLightColor = this.mainContrastColor, this.taskTextOutsideColor = this.taskTextLightColor, this.gridColor = this.mainContrastColor, this.doneTaskBkgColor = this.mainContrastColor, this.taskTextDarkColor = z(this.doneTaskBkgColor), this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#555", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.primaryBorderColor, this.specialStateColor = "#f4f4f4", this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = R(this.primaryColor, { h: 64 }), this.fillType3 = R(this.secondaryColor, { h: 64 }), this.fillType4 = R(this.primaryColor, { h: -64 }), this.fillType5 = R(this.secondaryColor, { h: -64 }), this.fillType6 = R(this.primaryColor, { h: 128 }), this.fillType7 = R(this.secondaryColor, { h: 128 }), this.cScale1 = this.cScale1 || "#0b0000", this.cScale2 = this.cScale2 || "#4d1037", this.cScale3 = this.cScale3 || "#3f5258", this.cScale4 = this.cScale4 || "#4f2f1b", this.cScale5 = this.cScale5 || "#6e0a0a", this.cScale6 = this.cScale6 || "#3b0048", this.cScale7 = this.cScale7 || "#995a01", this.cScale8 = this.cScale8 || "#154706", this.cScale9 = this.cScale9 || "#161722", this.cScale10 = this.cScale10 || "#00296f", this.cScale11 = this.cScale11 || "#01629c", this.cScale12 = this.cScale12 || "#010029", this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || R(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || R(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || R(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || R(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || R(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || R(this.primaryColor, { h: 210 }), this.cScale9 = this.cScale9 || R(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || R(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || R(this.primaryColor, { h: 330 });
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || z(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScalePeer" + e] = this["cScalePeer" + e] || I(this["cScale" + e], 10);
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || R(this.mainBkg, {
			h: 30,
			s: -30,
			l: -(-10 + e * 4)
		}), this["surfacePeer" + e] = this["surfacePeer" + e] || R(this.mainBkg, {
			h: 30,
			s: -30,
			l: -(-7 + e * 4)
		});
		this.scaleLabelColor = this.scaleLabelColor || (this.darkMode ? "black" : this.labelTextColor);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["pie" + e] = this["cScale" + e];
		this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.mainContrastColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.mainContrastColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7";
		for (let e = 0; e < 8; e++) this["venn" + (e + 1)] = this["venn" + (e + 1)] ?? I(this["cScale" + e], 30);
		this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
			domainFontSize: this.cynefin?.domainFontSize || 16,
			itemFontSize: this.cynefin?.itemFontSize || 12,
			boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
			boundaryWidth: this.cynefin?.boundaryWidth || 2,
			cliffColor: this.cynefin?.cliffColor || "#FF6B6B",
			cliffWidth: this.cynefin?.cliffWidth || 4,
			arrowColor: this.cynefin?.arrowColor || this.lineColor,
			arrowWidth: this.cynefin?.arrowWidth || 2,
			complexBg: this.cynefin?.complexBg || "#1B5E20",
			complicatedBg: this.cynefin?.complicatedBg || "#0D47A1",
			chaoticBg: this.cynefin?.chaoticBg || "#BF360C",
			clearBg: this.cynefin?.clearBg || "#F57F17",
			confusionBg: this.cynefin?.confusionBg || "#4A148C",
			textColor: this.cynefin?.textColor || this.textColor,
			labelColor: this.cynefin?.labelColor || this.primaryTextColor
		}, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || R(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || R(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || R(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || R(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || R(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || R(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || cn(this.quadrant1Fill) ? I(this.quadrant1Fill) : L(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#3498db,#2ecc71,#e74c3c,#f1c40f,#bdc3c7,#ffffff,#34495e,#9b59b6,#1abc9c,#e67e22"
		}, this.packet = {
			startByteColor: this.primaryTextColor,
			endByteColor: this.primaryTextColor,
			labelColor: this.primaryTextColor,
			titleColor: this.primaryTextColor,
			blockStrokeColor: this.primaryTextColor,
			blockFillColor: this.background
		}, this.radar = {
			axisColor: this.radar?.axisColor || this.lineColor,
			axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
			axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
			curveOpacity: this.radar?.curveOpacity || .5,
			curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
			graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
			graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
			graticuleOpacity: this.radar?.graticuleOpacity || .3,
			legendBoxSize: this.radar?.legendBoxSize || 12,
			legendFontSize: this.radar?.legendFontSize || 12
		}, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#ff6b6b", this.wardley = {
			backgroundColor: this.wardley?.backgroundColor || this.background,
			axisColor: this.wardley?.axisColor || this.lineColor,
			axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
			gridColor: this.wardley?.gridColor || this.gridColor,
			componentFill: this.wardley?.componentFill || this.mainBkg,
			componentStroke: this.wardley?.componentStroke || this.lineColor,
			componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
			linkStroke: this.wardley?.linkStroke || this.lineColor,
			evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
			annotationStroke: this.wardley?.annotationStroke || this.lineColor,
			annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
			annotationFill: this.wardley?.annotationFill || this.mainBkg
		}, this.classText = this.primaryTextColor, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? L(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = I(this.secondaryColor, 20), this.git1 = I(this.pie2 || this.secondaryColor, 20), this.git2 = I(this.pie3 || this.tertiaryColor, 20), this.git3 = I(this.pie4 || R(this.primaryColor, { h: -30 }), 20), this.git4 = I(this.pie5 || R(this.primaryColor, { h: -60 }), 20), this.git5 = I(this.pie6 || R(this.primaryColor, { h: -90 }), 10), this.git6 = I(this.pie7 || R(this.primaryColor, { h: 60 }), 10), this.git7 = I(this.pie8 || R(this.primaryColor, { h: 120 }), 20), this.gitInv0 = this.gitInv0 || z(this.git0), this.gitInv1 = this.gitInv1 || z(this.git1), this.gitInv2 = this.gitInv2 || z(this.git2), this.gitInv3 = this.gitInv3 || z(this.git3), this.gitInv4 = this.gitInv4 || z(this.git4), this.gitInv5 = this.gitInv5 || z(this.git5), this.gitInv6 = this.gitInv6 || z(this.git6), this.gitInv7 = this.gitInv7 || z(this.git7), this.gitBranchLabel0 = this.gitBranchLabel0 || z(this.labelTextColor), this.gitBranchLabel1 = this.gitBranchLabel1 || this.labelTextColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.labelTextColor, this.gitBranchLabel3 = this.gitBranchLabel3 || z(this.labelTextColor), this.gitBranchLabel4 = this.gitBranchLabel4 || this.labelTextColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.labelTextColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.labelTextColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.labelTextColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "#2d2d2d", this.emUiStroke = this.emUiStroke || "#555", this.emProcessorFill = this.emProcessorFill || I("#5a3d5c", 10), this.emProcessorStroke = this.emProcessorStroke || "#8a6d8c", this.emReadModelFill = this.emReadModelFill || I("#3d5a2d", 10), this.emReadModelStroke = this.emReadModelStroke || "#6d8c5c", this.emCommandFill = this.emCommandFill || I("#2d3d5a", 10), this.emCommandStroke = this.emCommandStroke || "#5c6d8c", this.emEventFill = this.emEventFill || I("#5a452d", 10), this.emEventStroke = this.emEventStroke || "#8c755c", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || I(this.background, 5), this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || I(this.background, 12), this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || I(this.background, 12), this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || I(this.background, 2), this.nodeBorder = this.nodeBorder || "#999";
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = e[t];
		});
	}
}, ro = /* @__PURE__ */ N((e) => {
	let t = new no();
	return t.calculate(e), t;
}, "getThemeVariables"), io = class {
	static {
		N(this, "Theme");
	}
	constructor() {
		this.background = "#f4f4f4", this.primaryColor = "#ECECFF", this.secondaryColor = R(this.primaryColor, { h: 120 }), this.secondaryColor = "#ffffde", this.tertiaryColor = R(this.primaryColor, { h: -160 }), this.primaryBorderColor = B(this.primaryColor, this.darkMode), this.secondaryBorderColor = B(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = B(this.tertiaryColor, this.darkMode), this.primaryTextColor = z(this.primaryColor), this.secondaryTextColor = z(this.secondaryColor), this.tertiaryTextColor = z(this.tertiaryColor), this.lineColor = z(this.background), this.textColor = z(this.background), this.background = "white", this.mainBkg = "#ECECFF", this.secondBkg = "#ffffde", this.lineColor = "#333333", this.border1 = "#9370DB", this.primaryBorderColor = B(this.primaryColor, this.darkMode), this.border2 = "#aaaa33", this.arrowheadColor = "#333333", this.fontFamily = "\"trebuchet ms\", verdana, arial, sans-serif", this.fontSize = "16px", this.labelBackground = "rgba(232,232,232, 0.8)", this.textColor = "#333", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "calculated", this.edgeLabelBackground = "calculated", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "black", this.actorLineColor = "calculated", this.signalColor = "calculated", this.signalTextColor = "calculated", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "calculated", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "#fff5ad", this.noteTextColor = "calculated", this.activationBorderColor = "#666", this.activationBkgColor = "#f4f4f4", this.sequenceNumberColor = "white", this.clusterBkg = "#FBFBFF", this.sectionBkgColor = "calculated", this.altSectionBkgColor = "calculated", this.sectionBkgColor2 = "calculated", this.excludeBkgColor = "#eeeeee", this.taskBorderColor = "calculated", this.taskBkgColor = "calculated", this.taskTextLightColor = "calculated", this.taskTextColor = this.taskTextLightColor, this.taskTextDarkColor = "calculated", this.taskTextOutsideColor = this.taskTextDarkColor, this.taskTextClickableColor = "calculated", this.activeTaskBorderColor = "calculated", this.activeTaskBkgColor = "calculated", this.gridColor = "calculated", this.doneTaskBkgColor = "calculated", this.doneTaskBorderColor = "calculated", this.critBorderColor = "calculated", this.critBkgColor = "calculated", this.todayLineColor = "calculated", this.vertLineColor = "calculated", this.sectionBkgColor = on(102, 102, 255, .49), this.altSectionBkgColor = "white", this.sectionBkgColor2 = "#fff400", this.taskBorderColor = "#534fbc", this.taskBkgColor = "#8a90dd", this.taskTextLightColor = "white", this.taskTextColor = "calculated", this.taskTextDarkColor = "black", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = "#534fbc", this.activeTaskBkgColor = "#bfc7ff", this.gridColor = "lightgrey", this.doneTaskBkgColor = "lightgrey", this.doneTaskBorderColor = "grey", this.critBorderColor = "#ff8888", this.critBkgColor = "red", this.todayLineColor = "red", this.vertLineColor = "navy", this.noteFontWeight = this.noteFontWeight || "normal", this.fontWeight = this.fontWeight || "normal", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.rowOdd = "calculated", this.rowEven = "calculated", this.labelColor = "black", this.errorBkgColor = "#552222", this.errorTextColor = "#552222", this.useGradient = !1, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow(1px 2px 2px rgba(185, 185, 185, 1))", this.updateColors();
	}
	updateColors() {
		this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || R(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || R(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || R(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || R(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || R(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || R(this.primaryColor, { h: 210 }), this.cScale9 = this.cScale9 || R(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || R(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || R(this.primaryColor, { h: 330 }), this.cScalePeer1 = this.cScalePeer1 || L(this.secondaryColor, 45), this.cScalePeer2 = this.cScalePeer2 || L(this.tertiaryColor, 40);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = L(this["cScale" + e], 10), this["cScalePeer" + e] = this["cScalePeer" + e] || L(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || R(this["cScale" + e], { h: 180 });
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || R(this.mainBkg, {
			h: 30,
			l: -(5 + e * 5)
		}), this["surfacePeer" + e] = this["surfacePeer" + e] || R(this.mainBkg, {
			h: 30,
			l: -(7 + e * 5)
		});
		if (this.scaleLabelColor = this.scaleLabelColor !== "calculated" && this.scaleLabelColor ? this.scaleLabelColor : this.labelTextColor, this.labelTextColor !== "calculated") {
			this.cScaleLabel0 = this.cScaleLabel0 || z(this.labelTextColor), this.cScaleLabel3 = this.cScaleLabel3 || z(this.labelTextColor);
			for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.labelTextColor;
		}
		this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.titleColor = this.textColor, this.edgeLabelBackground = this.labelBackground, this.actorBorder = this.border1, this.actorBkg = this.mainBkg, this.labelBoxBkgColor = this.actorBkg, this.signalColor = this.textColor, this.signalTextColor = this.textColor, this.labelBoxBorderColor = this.actorBorder, this.labelTextColor = this.actorTextColor, this.loopTextColor = this.actorTextColor, this.noteBorderColor = this.border2, this.noteTextColor = this.actorTextColor, this.actorLineColor = this.actorBorder, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.taskTextColor = this.taskTextLightColor, this.taskTextOutsideColor = this.taskTextDarkColor, this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.rowOdd = this.rowOdd || I(this.primaryColor, 75) || "#ffffff", this.rowEven = this.rowEven || I(this.primaryColor, 1), this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.specialStateColor = this.lineColor, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.classText = this.primaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = R(this.primaryColor, { h: 64 }), this.fillType3 = R(this.secondaryColor, { h: 64 }), this.fillType4 = R(this.primaryColor, { h: -64 }), this.fillType5 = R(this.secondaryColor, { h: -64 }), this.fillType6 = R(this.primaryColor, { h: 128 }), this.fillType7 = R(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || R(this.tertiaryColor, { l: -40 }), this.pie4 = this.pie4 || R(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || R(this.secondaryColor, { l: -30 }), this.pie6 = this.pie6 || R(this.tertiaryColor, { l: -20 }), this.pie7 = this.pie7 || R(this.primaryColor, {
			h: 60,
			l: -20
		}), this.pie8 = this.pie8 || R(this.primaryColor, {
			h: -60,
			l: -40
		}), this.pie9 = this.pie9 || R(this.primaryColor, {
			h: 120,
			l: -40
		}), this.pie10 = this.pie10 || R(this.primaryColor, {
			h: 60,
			l: -40
		}), this.pie11 = this.pie11 || R(this.primaryColor, {
			h: -90,
			l: -40
		}), this.pie12 = this.pie12 || R(this.primaryColor, {
			h: 120,
			l: -30
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.venn1 = this.venn1 ?? R(this.primaryColor, { l: -30 }), this.venn2 = this.venn2 ?? R(this.secondaryColor, { l: -30 }), this.venn3 = this.venn3 ?? R(this.tertiaryColor, { l: -40 }), this.venn4 = this.venn4 ?? R(this.primaryColor, {
			h: 60,
			l: -30
		}), this.venn5 = this.venn5 ?? R(this.primaryColor, {
			h: -60,
			l: -30
		}), this.venn6 = this.venn6 ?? R(this.secondaryColor, {
			h: 60,
			l: -30
		}), this.venn7 = this.venn7 ?? R(this.primaryColor, {
			h: 120,
			l: -30
		}), this.venn8 = this.venn8 ?? R(this.secondaryColor, {
			h: 120,
			l: -30
		}), this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
			domainFontSize: this.cynefin?.domainFontSize || 16,
			itemFontSize: this.cynefin?.itemFontSize || 12,
			boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
			boundaryWidth: this.cynefin?.boundaryWidth || 2,
			cliffColor: this.cynefin?.cliffColor || "#8B0000",
			cliffWidth: this.cynefin?.cliffWidth || 4,
			arrowColor: this.cynefin?.arrowColor || this.lineColor,
			arrowWidth: this.cynefin?.arrowWidth || 2,
			complexBg: this.cynefin?.complexBg || "#E8F5E9",
			complicatedBg: this.cynefin?.complicatedBg || "#E3F2FD",
			chaoticBg: this.cynefin?.chaoticBg || "#FBE9E7",
			clearBg: this.cynefin?.clearBg || "#FFF8E1",
			confusionBg: this.cynefin?.confusionBg || "#F3E5F5",
			textColor: this.cynefin?.textColor || this.textColor,
			labelColor: this.cynefin?.labelColor || this.primaryTextColor
		}, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || R(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || R(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || R(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || R(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || R(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || R(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || cn(this.quadrant1Fill) ? I(this.quadrant1Fill) : L(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.radar = {
			axisColor: this.radar?.axisColor || this.lineColor,
			axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
			axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
			curveOpacity: this.radar?.curveOpacity || .5,
			curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
			graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
			graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
			graticuleOpacity: this.radar?.graticuleOpacity || .3,
			legendBoxSize: this.radar?.legendBoxSize || 12,
			legendFontSize: this.radar?.legendFontSize || 12
		}, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#dc3545", this.wardley = {
			backgroundColor: this.wardley?.backgroundColor || this.background,
			axisColor: this.wardley?.axisColor || this.lineColor,
			axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
			gridColor: this.wardley?.gridColor || this.gridColor,
			componentFill: this.wardley?.componentFill || this.background,
			componentStroke: this.wardley?.componentStroke || this.lineColor,
			componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
			linkStroke: this.wardley?.linkStroke || this.lineColor,
			evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
			annotationStroke: this.wardley?.annotationStroke || this.lineColor,
			annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
			annotationFill: this.wardley?.annotationFill || this.background
		}, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#ECECFF,#8493A6,#FFC3A0,#DCDDE1,#B8E994,#D1A36F,#C3CDE6,#FFB6C1,#496078,#F8F3E3"
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || this.labelBackground, this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || R(this.primaryColor, { h: -30 }), this.git4 = this.git4 || R(this.primaryColor, { h: -60 }), this.git5 = this.git5 || R(this.primaryColor, { h: -90 }), this.git6 = this.git6 || R(this.primaryColor, { h: 60 }), this.git7 = this.git7 || R(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = I(this.git0, 25), this.git1 = I(this.git1, 25), this.git2 = I(this.git2, 25), this.git3 = I(this.git3, 25), this.git4 = I(this.git4, 25), this.git5 = I(this.git5, 25), this.git6 = I(this.git6, 25), this.git7 = I(this.git7, 25)) : (this.git0 = L(this.git0, 25), this.git1 = L(this.git1, 25), this.git2 = L(this.git2, 25), this.git3 = L(this.git3, 25), this.git4 = L(this.git4, 25), this.git5 = L(this.git5, 25), this.git6 = L(this.git6, 25), this.git7 = L(this.git7, 25)), this.gitInv0 = this.gitInv0 || L(z(this.git0), 25), this.gitInv1 = this.gitInv1 || z(this.git1), this.gitInv2 = this.gitInv2 || z(this.git2), this.gitInv3 = this.gitInv3 || z(this.git3), this.gitInv4 = this.gitInv4 || z(this.git4), this.gitInv5 = this.gitInv5 || z(this.git5), this.gitInv6 = this.gitInv6 || z(this.git6), this.gitInv7 = this.gitInv7 || z(this.git7), this.gitBranchLabel0 = this.gitBranchLabel0 || z(this.labelTextColor), this.gitBranchLabel1 = this.gitBranchLabel1 || this.labelTextColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.labelTextColor, this.gitBranchLabel3 = this.gitBranchLabel3 || z(this.labelTextColor), this.gitBranchLabel4 = this.gitBranchLabel4 || this.labelTextColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.labelTextColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.labelTextColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.labelTextColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Ta, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ea;
	}
	calculate(e) {
		if (Object.keys(this).forEach((e) => {
			this[e] === "calculated" && (this[e] = void 0);
		}), typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = e[t];
		});
	}
}, ao = /* @__PURE__ */ N((e) => {
	let t = new io();
	return t.calculate(e), t;
}, "getThemeVariables"), oo = class {
	static {
		N(this, "Theme");
	}
	constructor() {
		this.background = "#f4f4f4", this.primaryColor = "#cde498", this.secondaryColor = "#cdffb2", this.background = "white", this.mainBkg = "#cde498", this.secondBkg = "#cdffb2", this.lineColor = "green", this.border1 = "#13540c", this.border2 = "#6eaa49", this.arrowheadColor = "green", this.fontFamily = "\"trebuchet ms\", verdana, arial, sans-serif", this.fontSize = "16px", this.tertiaryColor = I("#cde498", 10), this.primaryBorderColor = B(this.primaryColor, this.darkMode), this.secondaryBorderColor = B(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = B(this.tertiaryColor, this.darkMode), this.primaryTextColor = z(this.primaryColor), this.secondaryTextColor = z(this.secondaryColor), this.tertiaryTextColor = z(this.primaryColor), this.lineColor = z(this.background), this.textColor = z(this.background), this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "#333", this.edgeLabelBackground = "#e8e8e8", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "black", this.actorLineColor = "calculated", this.signalColor = "#333", this.signalTextColor = "#333", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "#326932", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "#fff5ad", this.noteTextColor = "calculated", this.activationBorderColor = "#666", this.activationBkgColor = "#f4f4f4", this.sequenceNumberColor = "white", this.sectionBkgColor = "#6eaa49", this.altSectionBkgColor = "white", this.sectionBkgColor2 = "#6eaa49", this.excludeBkgColor = "#eeeeee", this.taskBorderColor = "calculated", this.taskBkgColor = "#487e3a", this.taskTextLightColor = "white", this.taskTextColor = "calculated", this.taskTextDarkColor = "black", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = "calculated", this.activeTaskBkgColor = "calculated", this.gridColor = "lightgrey", this.doneTaskBkgColor = "lightgrey", this.doneTaskBorderColor = "grey", this.critBorderColor = "#ff8888", this.critBkgColor = "red", this.todayLineColor = "red", this.vertLineColor = "#00BFFF", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal", this.labelColor = "black", this.errorBkgColor = "#552222", this.errorTextColor = "#552222", this.useGradient = !0, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,0.5))";
	}
	updateColors() {
		this.actorBorder = L(this.mainBkg, 20), this.actorBkg = this.mainBkg, this.labelBoxBkgColor = this.actorBkg, this.labelTextColor = this.actorTextColor, this.loopTextColor = this.actorTextColor, this.noteBorderColor = this.border2, this.noteTextColor = this.actorTextColor, this.actorLineColor = this.actorBorder, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || R(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || R(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || R(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || R(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || R(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || R(this.primaryColor, { h: 210 }), this.cScale9 = this.cScale9 || R(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || R(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || R(this.primaryColor, { h: 330 }), this.cScalePeer1 = this.cScalePeer1 || L(this.secondaryColor, 45), this.cScalePeer2 = this.cScalePeer2 || L(this.tertiaryColor, 40);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = L(this["cScale" + e], 10), this["cScalePeer" + e] = this["cScalePeer" + e] || L(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || R(this["cScale" + e], { h: 180 });
		this.scaleLabelColor = this.scaleLabelColor !== "calculated" && this.scaleLabelColor ? this.scaleLabelColor : this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || R(this.mainBkg, {
			h: 30,
			s: -30,
			l: -(5 + e * 5)
		}), this["surfacePeer" + e] = this["surfacePeer" + e] || R(this.mainBkg, {
			h: 30,
			s: -30,
			l: -(8 + e * 5)
		});
		this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.taskBorderColor = this.border1, this.taskTextColor = this.taskTextLightColor, this.taskTextOutsideColor = this.taskTextDarkColor, this.activeTaskBorderColor = this.taskBorderColor, this.activeTaskBkgColor = this.mainBkg, this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.rowOdd = this.rowOdd || I(this.mainBkg, 75) || "#ffffff", this.rowEven = this.rowEven || I(this.mainBkg, 20), this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.primaryBorderColor, this.specialStateColor = this.lineColor, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.classText = this.primaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = R(this.primaryColor, { h: 64 }), this.fillType3 = R(this.secondaryColor, { h: 64 }), this.fillType4 = R(this.primaryColor, { h: -64 }), this.fillType5 = R(this.secondaryColor, { h: -64 }), this.fillType6 = R(this.primaryColor, { h: 128 }), this.fillType7 = R(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || R(this.primaryColor, { l: -30 }), this.pie5 = this.pie5 || R(this.secondaryColor, { l: -30 }), this.pie6 = this.pie6 || R(this.tertiaryColor, {
			h: 40,
			l: -40
		}), this.pie7 = this.pie7 || R(this.primaryColor, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || R(this.primaryColor, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || R(this.primaryColor, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || R(this.primaryColor, {
			h: 60,
			l: -50
		}), this.pie11 = this.pie11 || R(this.primaryColor, {
			h: -60,
			l: -50
		}), this.pie12 = this.pie12 || R(this.primaryColor, {
			h: 120,
			l: -50
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.venn1 = this.venn1 ?? R(this.primaryColor, { l: -30 }), this.venn2 = this.venn2 ?? R(this.secondaryColor, { l: -30 }), this.venn3 = this.venn3 ?? R(this.tertiaryColor, { l: -30 }), this.venn4 = this.venn4 ?? R(this.primaryColor, {
			h: 60,
			l: -30
		}), this.venn5 = this.venn5 ?? R(this.primaryColor, {
			h: -60,
			l: -30
		}), this.venn6 = this.venn6 ?? R(this.secondaryColor, {
			h: 60,
			l: -30
		}), this.venn7 = this.venn7 ?? R(this.primaryColor, {
			h: 120,
			l: -30
		}), this.venn8 = this.venn8 ?? R(this.secondaryColor, {
			h: 120,
			l: -30
		}), this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
			domainFontSize: this.cynefin?.domainFontSize || 16,
			itemFontSize: this.cynefin?.itemFontSize || 12,
			boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
			boundaryWidth: this.cynefin?.boundaryWidth || 2,
			cliffColor: this.cynefin?.cliffColor || "#8B4513",
			cliffWidth: this.cynefin?.cliffWidth || 4,
			arrowColor: this.cynefin?.arrowColor || this.lineColor,
			arrowWidth: this.cynefin?.arrowWidth || 2,
			complexBg: this.cynefin?.complexBg || "#C8E6C9",
			complicatedBg: this.cynefin?.complicatedBg || "#DCEDC8",
			chaoticBg: this.cynefin?.chaoticBg || "#FFE0B2",
			clearBg: this.cynefin?.clearBg || "#FFF9C4",
			confusionBg: this.cynefin?.confusionBg || "#D7CCC8",
			textColor: this.cynefin?.textColor || this.textColor,
			labelColor: this.cynefin?.labelColor || this.primaryTextColor
		}, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || R(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || R(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || R(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || R(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || R(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || R(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || cn(this.quadrant1Fill) ? I(this.quadrant1Fill) : L(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.packet = {
			startByteColor: this.primaryTextColor,
			endByteColor: this.primaryTextColor,
			labelColor: this.primaryTextColor,
			titleColor: this.primaryTextColor,
			blockStrokeColor: this.primaryTextColor,
			blockFillColor: this.mainBkg
		}, this.radar = {
			axisColor: this.radar?.axisColor || this.lineColor,
			axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
			axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
			curveOpacity: this.radar?.curveOpacity || .5,
			curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
			graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
			graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
			graticuleOpacity: this.radar?.graticuleOpacity || .3,
			legendBoxSize: this.radar?.legendBoxSize || 12,
			legendFontSize: this.radar?.legendFontSize || 12
		}, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#dc3545", this.wardley = {
			backgroundColor: this.wardley?.backgroundColor || this.background,
			axisColor: this.wardley?.axisColor || this.lineColor,
			axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
			gridColor: this.wardley?.gridColor || this.gridColor,
			componentFill: this.wardley?.componentFill || this.background,
			componentStroke: this.wardley?.componentStroke || this.lineColor,
			componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
			linkStroke: this.wardley?.linkStroke || this.lineColor,
			evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
			annotationStroke: this.wardley?.annotationStroke || this.lineColor,
			annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
			annotationFill: this.wardley?.annotationFill || this.background
		}, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#CDE498,#FF6B6B,#A0D2DB,#D7BDE2,#F0F0F0,#FFC3A0,#7FD8BE,#FF9A8B,#FAF3E0,#FFF176"
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || this.edgeLabelBackground, this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || R(this.primaryColor, { h: -30 }), this.git4 = this.git4 || R(this.primaryColor, { h: -60 }), this.git5 = this.git5 || R(this.primaryColor, { h: -90 }), this.git6 = this.git6 || R(this.primaryColor, { h: 60 }), this.git7 = this.git7 || R(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = I(this.git0, 25), this.git1 = I(this.git1, 25), this.git2 = I(this.git2, 25), this.git3 = I(this.git3, 25), this.git4 = I(this.git4, 25), this.git5 = I(this.git5, 25), this.git6 = I(this.git6, 25), this.git7 = I(this.git7, 25)) : (this.git0 = L(this.git0, 25), this.git1 = L(this.git1, 25), this.git2 = L(this.git2, 25), this.git3 = L(this.git3, 25), this.git4 = L(this.git4, 25), this.git5 = L(this.git5, 25), this.git6 = L(this.git6, 25), this.git7 = L(this.git7, 25)), this.gitInv0 = this.gitInv0 || z(this.git0), this.gitInv1 = this.gitInv1 || z(this.git1), this.gitInv2 = this.gitInv2 || z(this.git2), this.gitInv3 = this.gitInv3 || z(this.git3), this.gitInv4 = this.gitInv4 || z(this.git4), this.gitInv5 = this.gitInv5 || z(this.git5), this.gitInv6 = this.gitInv6 || z(this.git6), this.gitInv7 = this.gitInv7 || z(this.git7), this.gitBranchLabel0 = this.gitBranchLabel0 || z(this.labelTextColor), this.gitBranchLabel1 = this.gitBranchLabel1 || this.labelTextColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.labelTextColor, this.gitBranchLabel3 = this.gitBranchLabel3 || z(this.labelTextColor), this.gitBranchLabel4 = this.gitBranchLabel4 || this.labelTextColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.labelTextColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.labelTextColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.labelTextColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Ta, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ea;
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = e[t];
		});
	}
}, so = /* @__PURE__ */ N((e) => {
	let t = new oo();
	return t.calculate(e), t;
}, "getThemeVariables"), co = class {
	static {
		N(this, "Theme");
	}
	constructor() {
		this.primaryColor = "#eee", this.contrast = "#707070", this.secondaryColor = I(this.contrast, 55), this.background = "#ffffff", this.tertiaryColor = R(this.primaryColor, { h: -160 }), this.primaryBorderColor = B(this.primaryColor, this.darkMode), this.secondaryBorderColor = B(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = B(this.tertiaryColor, this.darkMode), this.primaryTextColor = z(this.primaryColor), this.secondaryTextColor = z(this.secondaryColor), this.tertiaryTextColor = z(this.tertiaryColor), this.lineColor = z(this.background), this.textColor = z(this.background), this.mainBkg = "#eee", this.secondBkg = "calculated", this.lineColor = "#666", this.border1 = "#999", this.border2 = "calculated", this.note = "#ffa", this.text = "#333", this.critical = "#d42", this.done = "#bbb", this.arrowheadColor = "#333333", this.fontFamily = "\"trebuchet ms\", verdana, arial, sans-serif", this.fontSize = "16px", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "calculated", this.edgeLabelBackground = "white", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "calculated", this.actorLineColor = this.actorBorder, this.signalColor = "calculated", this.signalTextColor = "calculated", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "calculated", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "calculated", this.noteTextColor = "calculated", this.activationBorderColor = "#666", this.activationBkgColor = "#f4f4f4", this.sequenceNumberColor = "white", this.sectionBkgColor = "calculated", this.altSectionBkgColor = "white", this.sectionBkgColor2 = "calculated", this.excludeBkgColor = "#eeeeee", this.taskBorderColor = "calculated", this.taskBkgColor = "calculated", this.taskTextLightColor = "white", this.taskTextColor = "calculated", this.taskTextDarkColor = "calculated", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = "calculated", this.activeTaskBkgColor = "calculated", this.gridColor = "calculated", this.doneTaskBkgColor = "calculated", this.doneTaskBorderColor = "calculated", this.critBkgColor = "calculated", this.critBorderColor = "calculated", this.todayLineColor = "calculated", this.vertLineColor = "calculated", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal", this.rowOdd = this.rowOdd || I(this.mainBkg, 75) || "#ffffff", this.rowEven = this.rowEven || "#f4f4f4", this.labelColor = "black", this.errorBkgColor = "#552222", this.errorTextColor = "#552222", this.useGradient = !0, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,1))";
	}
	updateColors() {
		this.secondBkg = I(this.contrast, 55), this.border2 = this.contrast, this.actorBorder = I(this.border1, 23), this.actorBkg = this.mainBkg, this.actorTextColor = this.text, this.actorLineColor = this.actorBorder, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.signalColor = this.text, this.signalTextColor = this.text, this.labelBoxBkgColor = this.actorBkg, this.labelBoxBorderColor = this.actorBorder, this.labelTextColor = this.text, this.loopTextColor = this.text, this.noteBorderColor = "#999", this.noteBkgColor = "#666", this.noteTextColor = "#fff", this.cScale0 = this.cScale0 || "#555", this.cScale1 = this.cScale1 || "#F4F4F4", this.cScale2 = this.cScale2 || "#555", this.cScale3 = this.cScale3 || "#BBB", this.cScale4 = this.cScale4 || "#777", this.cScale5 = this.cScale5 || "#999", this.cScale6 = this.cScale6 || "#DDD", this.cScale7 = this.cScale7 || "#FFF", this.cScale8 = this.cScale8 || "#DDD", this.cScale9 = this.cScale9 || "#BBB", this.cScale10 = this.cScale10 || "#999", this.cScale11 = this.cScale11 || "#777";
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || z(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || I(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || L(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.cScaleLabel0 = this.cScaleLabel0 || this.cScale1, this.cScaleLabel2 = this.cScaleLabel2 || this.cScale1;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || R(this.mainBkg, { l: -(5 + e * 5) }), this["surfacePeer" + e] = this["surfacePeer" + e] || R(this.mainBkg, { l: -(8 + e * 5) });
		this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.titleColor = this.text, this.sectionBkgColor = I(this.contrast, 30), this.sectionBkgColor2 = I(this.contrast, 30), this.taskBorderColor = L(this.contrast, 10), this.taskBkgColor = this.contrast, this.taskTextColor = this.taskTextLightColor, this.taskTextDarkColor = this.text, this.taskTextOutsideColor = this.taskTextDarkColor, this.activeTaskBorderColor = this.taskBorderColor, this.activeTaskBkgColor = this.mainBkg, this.gridColor = I(this.border1, 30), this.doneTaskBkgColor = this.done, this.doneTaskBorderColor = this.lineColor, this.critBkgColor = this.critical, this.critBorderColor = L(this.critBkgColor, 10), this.todayLineColor = this.critBkgColor, this.vertLineColor = this.critBkgColor, this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.transitionColor = this.transitionColor || "#000", this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f4f4f4", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.stateBorder = this.stateBorder || "#000", this.innerEndBackground = this.primaryBorderColor, this.specialStateColor = "#222", this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.classText = this.primaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = R(this.primaryColor, { h: 64 }), this.fillType3 = R(this.secondaryColor, { h: 64 }), this.fillType4 = R(this.primaryColor, { h: -64 }), this.fillType5 = R(this.secondaryColor, { h: -64 }), this.fillType6 = R(this.primaryColor, { h: 128 }), this.fillType7 = R(this.secondaryColor, { h: 128 });
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["pie" + e] = this["cScale" + e];
		this.pie12 = this.pie0, this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7";
		for (let e = 0; e < 8; e++) this["venn" + (e + 1)] = this["venn" + (e + 1)] ?? this["cScale" + e];
		this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
			domainFontSize: this.cynefin?.domainFontSize || 16,
			itemFontSize: this.cynefin?.itemFontSize || 12,
			boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
			boundaryWidth: this.cynefin?.boundaryWidth || 2,
			cliffColor: this.cynefin?.cliffColor || "#8B0000",
			cliffWidth: this.cynefin?.cliffWidth || 4,
			arrowColor: this.cynefin?.arrowColor || this.lineColor,
			arrowWidth: this.cynefin?.arrowWidth || 2,
			complexBg: this.cynefin?.complexBg || "#E8F5E9",
			complicatedBg: this.cynefin?.complicatedBg || "#E3F2FD",
			chaoticBg: this.cynefin?.chaoticBg || "#FBE9E7",
			clearBg: this.cynefin?.clearBg || "#FFF8E1",
			confusionBg: this.cynefin?.confusionBg || "#F3E5F5",
			textColor: this.cynefin?.textColor || this.textColor,
			labelColor: this.cynefin?.labelColor || this.primaryTextColor
		}, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || R(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || R(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || R(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || R(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || R(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || R(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || cn(this.quadrant1Fill) ? I(this.quadrant1Fill) : L(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#EEE,#6BB8E4,#8ACB88,#C7ACD6,#E8DCC2,#FFB2A8,#FFF380,#7E8D91,#FFD8B1,#FAF3E0"
		}, this.radar = {
			axisColor: this.radar?.axisColor || this.lineColor,
			axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
			axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
			curveOpacity: this.radar?.curveOpacity || .5,
			curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
			graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
			graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
			graticuleOpacity: this.radar?.graticuleOpacity || .3,
			legendBoxSize: this.radar?.legendBoxSize || 12,
			legendFontSize: this.radar?.legendFontSize || 12
		}, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#dc3545", this.wardley = {
			backgroundColor: this.wardley?.backgroundColor || this.background,
			axisColor: this.wardley?.axisColor || this.lineColor,
			axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
			gridColor: this.wardley?.gridColor || this.gridColor,
			componentFill: this.wardley?.componentFill || this.background,
			componentStroke: this.wardley?.componentStroke || this.lineColor,
			componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
			linkStroke: this.wardley?.linkStroke || this.lineColor,
			evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
			annotationStroke: this.wardley?.annotationStroke || this.lineColor,
			annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
			annotationFill: this.wardley?.annotationFill || this.background
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || this.edgeLabelBackground, this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = L(this.pie1, 25) || this.primaryColor, this.git1 = this.pie2 || this.secondaryColor, this.git2 = this.pie3 || this.tertiaryColor, this.git3 = this.pie4 || R(this.primaryColor, { h: -30 }), this.git4 = this.pie5 || R(this.primaryColor, { h: -60 }), this.git5 = this.pie6 || R(this.primaryColor, { h: -90 }), this.git6 = this.pie7 || R(this.primaryColor, { h: 60 }), this.git7 = this.pie8 || R(this.primaryColor, { h: 120 }), this.gitInv0 = this.gitInv0 || z(this.git0), this.gitInv1 = this.gitInv1 || z(this.git1), this.gitInv2 = this.gitInv2 || z(this.git2), this.gitInv3 = this.gitInv3 || z(this.git3), this.gitInv4 = this.gitInv4 || z(this.git4), this.gitInv5 = this.gitInv5 || z(this.git5), this.gitInv6 = this.gitInv6 || z(this.git6), this.gitInv7 = this.gitInv7 || z(this.git7), this.branchLabelColor = this.branchLabelColor || this.labelTextColor, this.gitBranchLabel0 = this.branchLabelColor, this.gitBranchLabel1 = "white", this.gitBranchLabel2 = this.branchLabelColor, this.gitBranchLabel3 = "white", this.gitBranchLabel4 = this.branchLabelColor, this.gitBranchLabel5 = this.branchLabelColor, this.gitBranchLabel6 = this.branchLabelColor, this.gitBranchLabel7 = this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Ta, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ea;
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = e[t];
		});
	}
}, lo = /* @__PURE__ */ N((e) => {
	let t = new co();
	return t.calculate(e), t;
}, "getThemeVariables"), uo = class {
	static {
		N(this, "Theme");
	}
	constructor() {
		this.background = "#ffffff", this.primaryColor = "#cccccc", this.mainBkg = "#ffffff", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#333", this.THEME_COLOR_LIMIT = 12, this.radius = 3, this.strokeWidth = 2, this.primaryBorderColor = B(this.primaryColor, this.darkMode), this.fontFamily = "arial, sans-serif", this.fontSize = "14px", this.nodeBorder = "#000000", this.stateBorder = "#000000", this.useGradient = !0, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "drop-shadow( 0px 1px 2px rgba(0, 0, 0, 0.25));", this.tertiaryColor = "#ffffff", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal";
	}
	updateColors() {
		this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#333"), this.secondaryColor = this.secondaryColor || R(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || R(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || B(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || B(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || B(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || B(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#333", this.secondaryTextColor = this.secondaryTextColor || z(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || z(this.tertiaryColor), this.lineColor = this.lineColor || z(this.background), this.arrowheadColor = this.arrowheadColor || z(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? L(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || L(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || z(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor;
		let e = "#ECECFE", t = "#E9E9F1", n = R(e, {
			h: 180,
			l: 5
		});
		if (this.sectionBkgColor = this.sectionBkgColor || n, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || t, this.sectionBkgColor2 = this.sectionBkgColor2 || e, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || e, this.activeTaskBorderColor = this.activeTaskBorderColor || e, this.activeTaskBkgColor = this.activeTaskBkgColor || I(e, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || e, this.cScale1 = this.cScale1 || t, this.cScale2 = this.cScale2 || n, this.cScale3 = this.cScale3 || R(e, { h: 30 }), this.cScale4 = this.cScale4 || R(e, { h: 60 }), this.cScale5 = this.cScale5 || R(e, { h: 90 }), this.cScale6 = this.cScale6 || R(e, { h: 120 }), this.cScale7 = this.cScale7 || R(e, { h: 150 }), this.cScale8 = this.cScale8 || R(e, {
			h: 210,
			l: 150
		}), this.cScale9 = this.cScale9 || R(e, { h: 270 }), this.cScale10 = this.cScale10 || R(e, { h: 300 }), this.cScale11 = this.cScale11 || R(e, { h: 330 }), this.darkMode) for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = L(this["cScale" + e], 75);
		else for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = L(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || z(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || I(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || L(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		let r = this.darkMode ? -4 : -1;
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || R(this.mainBkg, {
			h: 180,
			s: -15,
			l: r * (5 + e * 3)
		}), this["surfacePeer" + e] = this["surfacePeer" + e] || R(this.mainBkg, {
			h: 180,
			s: -15,
			l: r * (8 + e * 3)
		});
		this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || e, this.fillType1 = this.fillType1 || t, this.fillType2 = this.fillType2 || R(e, { h: 64 }), this.fillType3 = this.fillType3 || R(t, { h: 64 }), this.fillType4 = this.fillType4 || R(e, { h: -64 }), this.fillType5 = this.fillType5 || R(t, { h: -64 }), this.fillType6 = this.fillType6 || R(e, { h: 128 }), this.fillType7 = this.fillType7 || R(t, { h: 128 }), this.pie1 = this.pie1 || e, this.pie2 = this.pie2 || t, this.pie3 = this.pie3 || n, this.pie4 = this.pie4 || R(e, { l: -10 }), this.pie5 = this.pie5 || R(t, { l: -10 }), this.pie6 = this.pie6 || R(n, { l: -10 }), this.pie7 = this.pie7 || R(e, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || R(e, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || R(e, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || R(e, {
			h: 60,
			l: -20
		}), this.pie11 = this.pie11 || R(e, {
			h: -60,
			l: -20
		}), this.pie12 = this.pie12 || R(e, {
			h: 120,
			l: -10
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || e, this.quadrant2Fill = this.quadrant2Fill || R(e, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || R(e, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || R(e, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || R(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || R(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || R(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || cn(this.quadrant1Fill) ? I(this.quadrant1Fill) : L(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
		}, this.requirementBackground = this.requirementBackground || e, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? L(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || e, this.git1 = this.git1 || t, this.git2 = this.git2 || n, this.git3 = this.git3 || R(e, { h: -30 }), this.git4 = this.git4 || R(e, { h: -60 }), this.git5 = this.git5 || R(e, { h: -90 }), this.git6 = this.git6 || R(e, { h: 60 }), this.git7 = this.git7 || R(e, { h: 120 }), this.darkMode ? (this.git0 = I(this.git0, 25), this.git1 = I(this.git1, 25), this.git2 = I(this.git2, 25), this.git3 = I(this.git3, 25), this.git4 = I(this.git4, 25), this.git5 = I(this.git5, 25), this.git6 = I(this.git6, 25), this.git7 = I(this.git7, 25)) : (this.git0 = L(this.git0, 25), this.git1 = L(this.git1, 25), this.git2 = L(this.git2, 25), this.git3 = L(this.git3, 25), this.git4 = L(this.git4, 25), this.git5 = L(this.git5, 25), this.git6 = L(this.git6, 25), this.git7 = L(this.git7, 25)), this.gitInv0 = this.gitInv0 || z(this.git0), this.gitInv1 = this.gitInv1 || z(this.git1), this.gitInv2 = this.gitInv2 || z(this.git2), this.gitInv3 = this.gitInv3 || z(this.git3), this.gitInv4 = this.gitInv4 || z(this.git4), this.gitInv5 = this.gitInv5 || z(this.git5), this.gitInv6 = this.gitInv6 || z(this.git6), this.gitInv7 = this.gitInv7 || z(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Ta, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ea;
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = e[t];
		});
	}
}, fo = /* @__PURE__ */ N((e) => {
	let t = new uo();
	return t.calculate(e), t;
}, "getThemeVariables"), po = class {
	static {
		N(this, "Theme");
	}
	constructor() {
		this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = I(this.primaryColor, 16), this.tertiaryColor = R(this.primaryColor, { h: -160 }), this.primaryBorderColor = z(this.background), this.secondaryBorderColor = B(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = B(this.tertiaryColor, this.darkMode), this.primaryTextColor = z(this.primaryColor), this.secondaryTextColor = z(this.secondaryColor), this.tertiaryTextColor = z(this.tertiaryColor), this.mainBkg = "#2a2020", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = I(z("#323D47"), 10), this.border1 = "#ccc", this.border2 = on(255, 255, 255, .25), this.arrowheadColor = z(this.background), this.fontFamily = "arial, sans-serif", this.fontSize = "14px", this.labelBackground = "#181818", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 3, this.strokeWidth = 1, this.noteBkgColor = "#fff5ad", this.noteTextColor = "#333", this.THEME_COLOR_LIMIT = 12, this.fontFamily = "arial, sans-serif", this.fontSize = "14px", this.useGradient = !0, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,0.2))", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal";
	}
	updateColors() {
		if (this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#333"), this.secondaryColor = this.secondaryColor || R(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || R(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || B(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || B(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || B(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || B(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#333", this.secondaryTextColor = this.secondaryTextColor || z(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || z(this.tertiaryColor), this.lineColor = this.lineColor || z(this.background), this.arrowheadColor = this.arrowheadColor || z(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.border1, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? L(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || L(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || z(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.sectionBkgColor = this.sectionBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || this.secondaryColor, this.sectionBkgColor2 = this.sectionBkgColor2 || this.primaryColor, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || I(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || R(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || R(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || R(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || R(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || R(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || R(this.primaryColor, {
			h: 210,
			l: 150
		}), this.cScale9 = this.cScale9 || R(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || R(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || R(this.primaryColor, { h: 330 }), this.darkMode) for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = L(this["cScale" + e], 75);
		else for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = L(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || z(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || I(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || L(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		let e = this.darkMode ? -4 : -1;
		for (let t = 0; t < 5; t++) this["surface" + t] = this["surface" + t] || R(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (5 + t * 3)
		}), this["surfacePeer" + t] = this["surfacePeer" + t] || R(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (8 + t * 3)
		});
		this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || this.primaryColor, this.fillType1 = this.fillType1 || this.secondaryColor, this.fillType2 = this.fillType2 || R(this.primaryColor, { h: 64 }), this.fillType3 = this.fillType3 || R(this.secondaryColor, { h: 64 }), this.fillType4 = this.fillType4 || R(this.primaryColor, { h: -64 }), this.fillType5 = this.fillType5 || R(this.secondaryColor, { h: -64 }), this.fillType6 = this.fillType6 || R(this.primaryColor, { h: 128 }), this.fillType7 = this.fillType7 || R(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || R(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || R(this.secondaryColor, { l: -10 }), this.pie6 = this.pie6 || R(this.tertiaryColor, { l: -10 }), this.pie7 = this.pie7 || R(this.primaryColor, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || R(this.primaryColor, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || R(this.primaryColor, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || R(this.primaryColor, {
			h: 60,
			l: -20
		}), this.pie11 = this.pie11 || R(this.primaryColor, {
			h: -60,
			l: -20
		}), this.pie12 = this.pie12 || R(this.primaryColor, {
			h: 120,
			l: -10
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || R(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || R(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || R(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || R(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || R(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || R(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || cn(this.quadrant1Fill) ? I(this.quadrant1Fill) : L(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? L(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || "#0b0000", this.git1 = this.git1 || "#4d1037", this.git2 = this.git2 || "#3f5258", this.git3 = this.git3 || "#4f2f1b", this.git4 = this.git4 || "#6e0a0a", this.git5 = this.git5 || "#3b0048", this.git6 = this.git6 || "#995a01", this.git7 = this.git7 || "#154706", this.gitDarkMode = !0, this.gitDarkMode ? (this.git0 = I(this.git0, 25), this.git1 = I(this.git1, 25), this.git2 = I(this.git2, 25), this.git3 = I(this.git3, 25), this.git4 = I(this.git4, 25), this.git5 = I(this.git5, 25), this.git6 = I(this.git6, 25), this.git7 = I(this.git7, 25)) : (this.git0 = L(this.git0, 25), this.git1 = L(this.git1, 25), this.git2 = L(this.git2, 25), this.git3 = L(this.git3, 25), this.git4 = L(this.git4, 25), this.git5 = L(this.git5, 25), this.git6 = L(this.git6, 25), this.git7 = L(this.git7, 25)), this.gitInv0 = this.gitInv0 || z(this.git0), this.gitInv1 = this.gitInv1 || z(this.git1), this.gitInv2 = this.gitInv2 || z(this.git2), this.gitInv3 = this.gitInv3 || z(this.git3), this.gitInv4 = this.gitInv4 || z(this.git4), this.gitInv5 = this.gitInv5 || z(this.git5), this.gitInv6 = this.gitInv6 || z(this.git6), this.gitInv7 = this.gitInv7 || z(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Ta, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ea;
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = e[t];
		});
	}
}, mo = /* @__PURE__ */ N((e) => {
	let t = new po();
	return t.calculate(e), t;
}, "getThemeVariables"), ho = class {
	static {
		N(this, "Theme");
	}
	constructor() {
		this.background = "#ffffff", this.primaryColor = "#cccccc", this.mainBkg = "#ffffff", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#28253D", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.primaryBorderColor = B("#28253D", this.darkMode), this.fontFamily = "\"Recursive Variable\", arial, sans-serif", this.fontSize = "14px", this.nodeBorder = "#28253D", this.stateBorder = "#28253D", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.tertiaryColor = "#ffffff", this.clusterBkg = "#F9F9FB", this.clusterBorder = "#BDBCCC", this.noteBorderColor = "#FACC15", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.actorBorder = "#28253D", this.filterColor = "#000000";
	}
	updateColors() {
		this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#28253D"), this.secondaryColor = this.secondaryColor || R(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || R(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || B(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || B(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || B(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || B(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#FEF9C3", this.noteTextColor = this.noteTextColor || "#28253D", this.secondaryTextColor = this.secondaryTextColor || z(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || z(this.tertiaryColor), this.lineColor = this.lineColor || z(this.background), this.arrowheadColor = this.arrowheadColor || z(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? L(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.noteFontWeight = 600, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || L(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || z(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor;
		let e = "#ECECFE", t = "#E9E9F1", n = R(e, {
			h: 180,
			l: 5
		});
		this.sectionBkgColor = this.sectionBkgColor || n, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || t, this.sectionBkgColor2 = this.sectionBkgColor2 || e, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || e, this.activeTaskBorderColor = this.activeTaskBorderColor || e, this.activeTaskBkgColor = this.activeTaskBkgColor || I(e, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.compositeTitleBackground = "#F9F9FB", this.altBackground = "#F9F9FB", this.stateEdgeLabelBackground = "#FFFFFF", this.fontWeight = 600, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = this.mainBkg;
		if (this.darkMode) for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = L(this["cScale" + e], 75);
		else for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = L(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || z(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || I(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || L(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		let r = this.darkMode ? -4 : -1;
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || R(this.mainBkg, {
			h: 180,
			s: -15,
			l: r * (5 + e * 3)
		}), this["surfacePeer" + e] = this["surfacePeer" + e] || R(this.mainBkg, {
			h: 180,
			s: -15,
			l: r * (8 + e * 3)
		});
		this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || e, this.fillType1 = this.fillType1 || t, this.fillType2 = this.fillType2 || R(e, { h: 64 }), this.fillType3 = this.fillType3 || R(t, { h: 64 }), this.fillType4 = this.fillType4 || R(e, { h: -64 }), this.fillType5 = this.fillType5 || R(t, { h: -64 }), this.fillType6 = this.fillType6 || R(e, { h: 128 }), this.fillType7 = this.fillType7 || R(t, { h: 128 }), this.pie1 = this.pie1 || e, this.pie2 = this.pie2 || t, this.pie3 = this.pie3 || n, this.pie4 = this.pie4 || R(e, { l: -10 }), this.pie5 = this.pie5 || R(t, { l: -10 }), this.pie6 = this.pie6 || R(n, { l: -10 }), this.pie7 = this.pie7 || R(e, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || R(e, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || R(e, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || R(e, {
			h: 60,
			l: -20
		}), this.pie11 = this.pie11 || R(e, {
			h: -60,
			l: -20
		}), this.pie12 = this.pie12 || R(e, {
			h: 120,
			l: -10
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || e, this.quadrant2Fill = this.quadrant2Fill || R(e, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || R(e, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || R(e, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || R(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || R(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || R(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || cn(this.quadrant1Fill) ? I(this.quadrant1Fill) : L(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
		}, this.requirementBackground = this.requirementBackground || e, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? L(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.requirementEdgeLabelBackground = "#FFFFFF", this.git0 = this.git0 || e, this.git1 = this.git1 || t, this.git2 = this.git2 || n, this.git3 = this.git3 || R(e, { h: -30 }), this.git4 = this.git4 || R(e, { h: -60 }), this.git5 = this.git5 || R(e, { h: -90 }), this.git6 = this.git6 || R(e, { h: 60 }), this.git7 = this.git7 || R(e, { h: 120 }), this.darkMode ? (this.git0 = I(this.git0, 25), this.git1 = I(this.git1, 25), this.git2 = I(this.git2, 25), this.git3 = I(this.git3, 25), this.git4 = I(this.git4, 25), this.git5 = I(this.git5, 25), this.git6 = I(this.git6, 25), this.git7 = I(this.git7, 25)) : (this.git0 = L(this.git0, 25), this.git1 = L(this.git1, 25), this.git2 = L(this.git2, 25), this.git3 = L(this.git3, 25), this.git4 = L(this.git4, 25), this.git5 = L(this.git5, 25), this.git6 = L(this.git6, 25), this.git7 = L(this.git7, 25)), this.gitInv0 = this.gitInv0 || z(this.git0), this.gitInv1 = this.gitInv1 || z(this.git1), this.gitInv2 = this.gitInv2 || z(this.git2), this.gitInv3 = this.gitInv3 || z(this.git3), this.gitInv4 = this.gitInv4 || z(this.git4), this.gitInv5 = this.gitInv5 || z(this.git5), this.gitInv6 = this.gitInv6 || z(this.git6), this.gitInv7 = this.gitInv7 || z(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.erEdgeLabelBackground = "#FFFFFF", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Ta, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ea;
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = e[t];
		});
	}
}, go = /* @__PURE__ */ N((e) => {
	let t = new ho();
	return t.calculate(e), t;
}, "getThemeVariables"), _o = class {
	static {
		N(this, "Theme");
	}
	constructor() {
		this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = I(this.primaryColor, 16), this.tertiaryColor = R(this.primaryColor, { h: -160 }), this.primaryBorderColor = z(this.background), this.secondaryBorderColor = B(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = B(this.tertiaryColor, this.darkMode), this.primaryTextColor = z(this.primaryColor), this.secondaryTextColor = z(this.secondaryColor), this.tertiaryTextColor = z(this.tertiaryColor), this.mainBkg = "#111113", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = I(z("#323D47"), 10), this.border1 = "#ccc", this.border2 = on(255, 255, 255, .25), this.arrowheadColor = z(this.background), this.fontFamily = "\"Recursive Variable\", arial, sans-serif", this.fontSize = "14px", this.labelBackground = "#111113", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.noteBkgColor = this.noteBkgColor ?? "#FEF9C3", this.noteTextColor = this.noteTextColor ?? "#28253D", this.THEME_COLOR_LIMIT = 12, this.fontFamily = "\"Recursive Variable\", arial, sans-serif", this.fontSize = "14px", this.nodeBorder = "#FFFFFF", this.stateBorder = "#FFFFFF", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.clusterBkg = "#1E1A2E", this.clusterBorder = "#BDBCCC", this.noteBorderColor = "#FACC15", this.noteFontWeight = 600, this.filterColor = "#FFFFFF";
	}
	updateColors() {
		if (this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#FFFFFF"), this.secondaryColor = this.secondaryColor || R(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || R(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || B(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || B(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || B(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || B(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#FFFFFF", this.secondaryTextColor = this.secondaryTextColor || z(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || z(this.tertiaryColor), this.lineColor = this.lineColor || z(this.background), this.arrowheadColor = this.arrowheadColor || z(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.border1, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? L(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.actorBorder = "#FFFFFF", this.signalColor = "#FFFFFF", this.labelBoxBorderColor = "#BDBCCC", this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || L(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || z(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.sectionBkgColor = this.sectionBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || this.secondaryColor, this.sectionBkgColor2 = this.sectionBkgColor2 || this.primaryColor, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || I(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.compositeBackground = "#16141F", this.altBackground = "#16141F", this.compositeTitleBackground = "#16141F", this.stateEdgeLabelBackground = "#16141F", this.fontWeight = 600, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || R(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || R(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || R(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || R(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || R(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || R(this.primaryColor, {
			h: 210,
			l: 150
		}), this.cScale9 = this.cScale9 || R(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || R(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || R(this.primaryColor, { h: 330 }), this.darkMode) for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = L(this["cScale" + e], 75);
		else for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = L(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || z(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || I(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || L(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		let e = this.darkMode ? -4 : -1;
		for (let t = 0; t < 5; t++) this["surface" + t] = this["surface" + t] || R(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (5 + t * 3)
		}), this["surfacePeer" + t] = this["surfacePeer" + t] || R(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (8 + t * 3)
		});
		this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || this.primaryColor, this.fillType1 = this.fillType1 || this.secondaryColor, this.fillType2 = this.fillType2 || R(this.primaryColor, { h: 64 }), this.fillType3 = this.fillType3 || R(this.secondaryColor, { h: 64 }), this.fillType4 = this.fillType4 || R(this.primaryColor, { h: -64 }), this.fillType5 = this.fillType5 || R(this.secondaryColor, { h: -64 }), this.fillType6 = this.fillType6 || R(this.primaryColor, { h: 128 }), this.fillType7 = this.fillType7 || R(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || R(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || R(this.secondaryColor, { l: -10 }), this.pie6 = this.pie6 || R(this.tertiaryColor, { l: -10 }), this.pie7 = this.pie7 || R(this.primaryColor, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || R(this.primaryColor, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || R(this.primaryColor, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || R(this.primaryColor, {
			h: 60,
			l: -20
		}), this.pie11 = this.pie11 || R(this.primaryColor, {
			h: -60,
			l: -20
		}), this.pie12 = this.pie12 || R(this.primaryColor, {
			h: 120,
			l: -10
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || R(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || R(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || R(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || R(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || R(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || R(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || cn(this.quadrant1Fill) ? I(this.quadrant1Fill) : L(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? L(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.requirementEdgeLabelBackground = "#16141F", this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || R(this.primaryColor, { h: -30 }), this.git4 = this.git4 || R(this.primaryColor, { h: -60 }), this.git5 = this.git5 || R(this.primaryColor, { h: -90 }), this.git6 = this.git6 || R(this.primaryColor, { h: 60 }), this.git7 = this.git7 || R(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = I(this.git0, 25), this.git1 = I(this.git1, 25), this.git2 = I(this.git2, 25), this.git3 = I(this.git3, 25), this.git4 = I(this.git4, 25), this.git5 = I(this.git5, 25), this.git6 = I(this.git6, 25), this.git7 = I(this.git7, 25)) : (this.git0 = L(this.git0, 25), this.git1 = L(this.git1, 25), this.git2 = L(this.git2, 25), this.git3 = L(this.git3, 25), this.git4 = L(this.git4, 25), this.git5 = L(this.git5, 25), this.git6 = L(this.git6, 25), this.git7 = L(this.git7, 25)), this.gitInv0 = this.gitInv0 || z(this.git0), this.gitInv1 = this.gitInv1 || z(this.git1), this.gitInv2 = this.gitInv2 || z(this.git2), this.gitInv3 = this.gitInv3 || z(this.git3), this.gitInv4 = this.gitInv4 || z(this.git4), this.gitInv5 = this.gitInv5 || z(this.git5), this.gitInv6 = this.gitInv6 || z(this.git6), this.gitInv7 = this.gitInv7 || z(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.erEdgeLabelBackground = "#16141F", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Ta, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ea;
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = e[t];
		});
	}
}, vo = /* @__PURE__ */ N((e) => {
	let t = new _o();
	return t.calculate(e), t;
}, "getThemeVariables"), yo = class {
	static {
		N(this, "Theme");
	}
	constructor() {
		this.background = "#ffffff", this.primaryColor = "#cccccc", this.mainBkg = "#ffffff", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#28253D", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.primaryBorderColor = B(this.primaryColor, this.darkMode), this.fontFamily = "\"Recursive Variable\", arial, sans-serif", this.fontSize = "14px", this.nodeBorder = "#28253D", this.stateBorder = "#28253D", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.tertiaryColor = "#ffffff", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.actorBorder = "#28253D", this.noteBorderColor = "#FACC15", this.noteFontWeight = 600, this.borderColorArray = [
			"#E879F9",
			"#2DD4BF",
			"#FB923C",
			"#22D3EE",
			"#4ADE80",
			"#A78BFA",
			"#F87171",
			"#FACC15",
			"#818CF8",
			"#A3E635 ",
			"#38BDF8",
			"#FB7185"
		], this.bkgColorArray = [
			"#FDF4FF",
			"#F0FDFA",
			"#FFF7ED",
			"#ECFEFF",
			"#F0FDF4",
			"#F5F3FF",
			"#FEF2F2",
			"#FEFCE8",
			"#EEF2FF",
			"#F7FEE7",
			"#F0F9FF",
			"#FFF1F2"
		], this.filterColor = "#000000";
	}
	updateColors() {
		this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#28253D"), this.secondaryColor = this.secondaryColor || R(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || R(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || B(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || B(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || B(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || B(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#28253D", this.secondaryTextColor = this.secondaryTextColor || z(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || z(this.tertiaryColor), this.lineColor = this.lineColor || z(this.background), this.arrowheadColor = this.arrowheadColor || z(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? L(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || L(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || z(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor;
		let e = "#ECECFE", t = "#E9E9F1", n = R(e, {
			h: 180,
			l: 5
		});
		this.sectionBkgColor = this.sectionBkgColor || n, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || t, this.sectionBkgColor2 = this.sectionBkgColor2 || e, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || e, this.activeTaskBorderColor = this.activeTaskBorderColor || e, this.activeTaskBkgColor = this.activeTaskBkgColor || I(e, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || "#f4a8ff", this.cScale1 = this.cScale1 || "#46ecd5", this.cScale2 = this.cScale2 || "#ffb86a", this.cScale3 = this.cScale3 || "#dab2ff", this.cScale4 = this.cScale4 || "#7bf1a8", this.cScale5 = this.cScale5 || "#c4b4ff", this.cScale6 = this.cScale6 || "#ffa2a2", this.cScale7 = this.cScale7 || "#ffdf20", this.cScale8 = this.cScale8 || "#a3b3ff", this.cScale9 = this.cScale9 || "#bbf451", this.cScale10 = this.cScale10 || "#74d4ff", this.cScale11 = this.cScale11 || "#ffa1ad";
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || z(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || I(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || L(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		let r = this.darkMode ? -4 : -1;
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || R(this.mainBkg, {
			h: 180,
			s: -15,
			l: r * (5 + e * 3)
		}), this["surfacePeer" + e] = this["surfacePeer" + e] || R(this.mainBkg, {
			h: 180,
			s: -15,
			l: r * (8 + e * 3)
		});
		this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || e, this.fillType1 = this.fillType1 || t, this.fillType2 = this.fillType2 || R(e, { h: 64 }), this.fillType3 = this.fillType3 || R(t, { h: 64 }), this.fillType4 = this.fillType4 || R(e, { h: -64 }), this.fillType5 = this.fillType5 || R(t, { h: -64 }), this.fillType6 = this.fillType6 || R(e, { h: 128 }), this.fillType7 = this.fillType7 || R(t, { h: 128 }), this.pie1 = this.pie1 || e, this.pie2 = this.pie2 || t, this.pie3 = this.pie3 || n, this.pie4 = this.pie4 || R(e, { l: -10 }), this.pie5 = this.pie5 || R(t, { l: -10 }), this.pie6 = this.pie6 || R(n, { l: -10 }), this.pie7 = this.pie7 || R(e, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || R(e, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || R(e, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || R(e, {
			h: 60,
			l: -20
		}), this.pie11 = this.pie11 || R(e, {
			h: -60,
			l: -20
		}), this.pie12 = this.pie12 || R(e, {
			h: 120,
			l: -10
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || e, this.quadrant2Fill = this.quadrant2Fill || R(e, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || R(e, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || R(e, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || R(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || R(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || R(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || cn(this.quadrant1Fill) ? I(this.quadrant1Fill) : L(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
		}, this.requirementBackground = this.requirementBackground || e, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? L(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || e, this.git1 = this.git1 || t, this.git2 = this.git2 || n, this.git3 = this.git3 || R(e, { h: -30 }), this.git4 = this.git4 || R(e, { h: -60 }), this.git5 = this.git5 || R(e, { h: -90 }), this.git6 = this.git6 || R(e, { h: 60 }), this.git7 = this.git7 || R(e, { h: 120 }), this.darkMode ? (this.git0 = I(this.git0, 25), this.git1 = I(this.git1, 25), this.git2 = I(this.git2, 25), this.git3 = I(this.git3, 25), this.git4 = I(this.git4, 25), this.git5 = I(this.git5, 25), this.git6 = I(this.git6, 25), this.git7 = I(this.git7, 25)) : (this.git0 = L(this.git0, 25), this.git1 = L(this.git1, 25), this.git2 = L(this.git2, 25), this.git3 = L(this.git3, 25), this.git4 = L(this.git4, 25), this.git5 = L(this.git5, 25), this.git6 = L(this.git6, 25), this.git7 = L(this.git7, 25)), this.gitInv0 = this.gitInv0 || z(this.git0), this.gitInv1 = this.gitInv1 || z(this.git1), this.gitInv2 = this.gitInv2 || z(this.git2), this.gitInv3 = this.gitInv3 || z(this.git3), this.gitInv4 = this.gitInv4 || z(this.git4), this.gitInv5 = this.gitInv5 || z(this.git5), this.gitInv6 = this.gitInv6 || z(this.git6), this.gitInv7 = this.gitInv7 || z(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.fontWeight = 600, this.erEdgeLabelBackground = "#FFFFFF", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Ta, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ea;
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = e[t];
		});
	}
}, bo = /* @__PURE__ */ N((e) => {
	let t = new yo();
	return t.calculate(e), t;
}, "getThemeVariables"), xo = class {
	static {
		N(this, "Theme");
	}
	constructor() {
		this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = I(this.primaryColor, 16), this.tertiaryColor = R(this.primaryColor, { h: -160 }), this.primaryBorderColor = z(this.background), this.secondaryBorderColor = B(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = B(this.tertiaryColor, this.darkMode), this.primaryTextColor = z(this.primaryColor), this.secondaryTextColor = z(this.secondaryColor), this.tertiaryTextColor = z(this.tertiaryColor), this.mainBkg = "#111113", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = I(z("#323D47"), 10), this.border1 = "#ccc", this.border2 = on(255, 255, 255, .25), this.arrowheadColor = z(this.background), this.fontFamily = "\"Recursive Variable\", arial, sans-serif", this.fontSize = "14px", this.labelBackground = "#111113", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.noteBkgColor = this.noteBkgColor ?? "#FEF9C3", this.noteTextColor = this.noteTextColor ?? "#28253D", this.THEME_COLOR_LIMIT = 12, this.fontFamily = "\"Recursive Variable\", arial, sans-serif", this.fontSize = "14px", this.nodeBorder = "#FFFFFF", this.stateBorder = "#FFFFFF", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.clusterBkg = "#1E1A2E", this.clusterBorder = "#BDBCCC", this.noteBorderColor = "#FACC15", this.noteFontWeight = 600, this.borderColorArray = [
			"#E879F9",
			"#2DD4BF",
			"#FB923C",
			"#22D3EE",
			"#4ADE80",
			"#A78BFA",
			"#F87171",
			"#FACC15",
			"#818CF8",
			"#A3E635 ",
			"#38BDF8",
			"#FB7185"
		], this.bkgColorArray = [], this.filterColor = "#FFFFFF";
	}
	updateColors() {
		this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#FFFFFF"), this.secondaryColor = this.secondaryColor || R(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || R(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || B(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || B(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || B(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || B(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#FFFFFF", this.secondaryTextColor = this.secondaryTextColor || z(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || z(this.tertiaryColor), this.lineColor = this.lineColor || z(this.background), this.arrowheadColor = this.arrowheadColor || z(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.border1, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? L(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.actorBorder = "#FFFFFF", this.signalColor = "#FFFFFF", this.labelBoxBorderColor = "#BDBCCC", this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || L(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || z(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.rootLabelColor = "#FFFFFF", this.sectionBkgColor = this.sectionBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || this.secondaryColor, this.sectionBkgColor2 = this.sectionBkgColor2 || this.primaryColor, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || I(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || "#f4a8ff", this.cScale1 = this.cScale1 || "#46ecd5", this.cScale2 = this.cScale2 || "#ffb86a", this.cScale3 = this.cScale3 || "#dab2ff", this.cScale4 = this.cScale4 || "#7bf1a8", this.cScale5 = this.cScale5 || "#c4b4ff", this.cScale6 = this.cScale6 || "#ffa2a2", this.cScale7 = this.cScale7 || "#ffdf20", this.cScale8 = this.cScale8 || "#a3b3ff", this.cScale9 = this.cScale9 || "#bbf451", this.cScale10 = this.cScale10 || "#74d4ff", this.cScale11 = this.cScale11 || "#ffa1ad";
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || z(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || I(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || L(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = L(this["cScale" + e], 75);
		let e = this.darkMode ? -4 : -1;
		for (let t = 0; t < 5; t++) this["surface" + t] = this["surface" + t] || R(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (5 + t * 3)
		}), this["surfacePeer" + t] = this["surfacePeer" + t] || R(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (8 + t * 3)
		});
		this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || this.primaryColor, this.fillType1 = this.fillType1 || this.secondaryColor, this.fillType2 = this.fillType2 || R(this.primaryColor, { h: 64 }), this.fillType3 = this.fillType3 || R(this.secondaryColor, { h: 64 }), this.fillType4 = this.fillType4 || R(this.primaryColor, { h: -64 }), this.fillType5 = this.fillType5 || R(this.secondaryColor, { h: -64 }), this.fillType6 = this.fillType6 || R(this.primaryColor, { h: 128 }), this.fillType7 = this.fillType7 || R(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || R(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || R(this.secondaryColor, { l: -10 }), this.pie6 = this.pie6 || R(this.tertiaryColor, { l: -10 }), this.pie7 = this.pie7 || R(this.primaryColor, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || R(this.primaryColor, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || R(this.primaryColor, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || R(this.primaryColor, {
			h: 60,
			l: -20
		}), this.pie11 = this.pie11 || R(this.primaryColor, {
			h: -60,
			l: -20
		}), this.pie12 = this.pie12 || R(this.primaryColor, {
			h: 120,
			l: -10
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || R(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || R(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || R(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || R(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || R(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || R(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || cn(this.quadrant1Fill) ? I(this.quadrant1Fill) : L(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? L(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || R(this.primaryColor, { h: -30 }), this.git4 = this.git4 || R(this.primaryColor, { h: -60 }), this.git5 = this.git5 || R(this.primaryColor, { h: -90 }), this.git6 = this.git6 || R(this.primaryColor, { h: 60 }), this.git7 = this.git7 || R(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = I(this.git0, 25), this.git1 = I(this.git1, 25), this.git2 = I(this.git2, 25), this.git3 = I(this.git3, 25), this.git4 = I(this.git4, 25), this.git5 = I(this.git5, 25), this.git6 = I(this.git6, 25), this.git7 = I(this.git7, 25)) : (this.git0 = L(this.git0, 25), this.git1 = L(this.git1, 25), this.git2 = L(this.git2, 25), this.git3 = L(this.git3, 25), this.git4 = L(this.git4, 25), this.git5 = L(this.git5, 25), this.git6 = L(this.git6, 25), this.git7 = L(this.git7, 25)), this.gitInv0 = this.gitInv0 || z(this.git0), this.gitInv1 = this.gitInv1 || z(this.git1), this.gitInv2 = this.gitInv2 || z(this.git2), this.gitInv3 = this.gitInv3 || z(this.git3), this.gitInv4 = this.gitInv4 || z(this.git4), this.gitInv5 = this.gitInv5 || z(this.git5), this.gitInv6 = this.gitInv6 || z(this.git6), this.gitInv7 = this.gitInv7 || z(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.fontWeight = 600, this.erEdgeLabelBackground = "#16141F", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Ta, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ea;
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = e[t];
		});
	}
}, So = {
	base: { getThemeVariables: to },
	dark: { getThemeVariables: ro },
	default: { getThemeVariables: ao },
	forest: { getThemeVariables: so },
	neutral: { getThemeVariables: lo },
	neo: { getThemeVariables: fo },
	"neo-dark": { getThemeVariables: mo },
	redux: { getThemeVariables: go },
	"redux-dark": { getThemeVariables: vo },
	"redux-color": { getThemeVariables: bo },
	"redux-dark-color": { getThemeVariables: /* @__PURE__ */ N((e) => {
		let t = new xo();
		return t.calculate(e), t;
	}, "getThemeVariables") }
}, Co = {
	flowchart: {
		useMaxWidth: !0,
		titleTopMargin: 25,
		subGraphTitleMargin: {
			top: 0,
			bottom: 0
		},
		diagramPadding: 8,
		htmlLabels: null,
		nodeSpacing: 50,
		rankSpacing: 50,
		curve: "basis",
		padding: 15,
		defaultRenderer: "dagre-wrapper",
		wrappingWidth: 200,
		inheritDir: !1
	},
	swimlane: {
		useMaxWidth: !0,
		lineHops: "arc",
		ignoreCrossLaneEdges: !0,
		optimizeRanksByCrossings: !0,
		automaticLaneOrdering: !1
	},
	sequence: {
		useMaxWidth: !0,
		hideUnusedParticipants: !1,
		activationWidth: 10,
		diagramMarginX: 50,
		diagramMarginY: 10,
		actorMargin: 50,
		width: 150,
		height: 65,
		boxMargin: 10,
		boxTextMargin: 5,
		noteMargin: 10,
		messageMargin: 35,
		messageAlign: "center",
		mirrorActors: !0,
		forceMenus: !1,
		bottomMarginAdj: 1,
		rightAngles: !1,
		showSequenceNumbers: !1,
		actorFontSize: 14,
		actorFontFamily: "\"Open Sans\", sans-serif",
		actorFontWeight: 400,
		noteFontSize: 14,
		noteFontFamily: "\"trebuchet ms\", verdana, arial, sans-serif",
		noteFontWeight: 400,
		noteAlign: "center",
		messageFontSize: 16,
		messageFontFamily: "\"trebuchet ms\", verdana, arial, sans-serif",
		messageFontWeight: 400,
		wrap: !1,
		wrapPadding: 10,
		labelBoxWidth: 50,
		labelBoxHeight: 20
	},
	gantt: {
		useMaxWidth: !0,
		titleTopMargin: 25,
		barHeight: 20,
		barGap: 4,
		topPadding: 50,
		rightPadding: 75,
		leftPadding: 75,
		gridLineStartPadding: 35,
		fontSize: 11,
		sectionFontSize: 11,
		numberSectionStyles: 4,
		axisFormat: "%Y-%m-%d",
		topAxis: !1,
		displayMode: "",
		weekday: "sunday"
	},
	journey: {
		useMaxWidth: !0,
		diagramMarginX: 50,
		diagramMarginY: 10,
		leftMargin: 150,
		maxLabelWidth: 360,
		width: 150,
		height: 50,
		boxMargin: 10,
		boxTextMargin: 5,
		noteMargin: 10,
		messageMargin: 35,
		messageAlign: "center",
		bottomMarginAdj: 1,
		rightAngles: !1,
		taskFontSize: 14,
		taskFontFamily: "\"Open Sans\", sans-serif",
		taskMargin: 50,
		activationWidth: 10,
		textPlacement: "fo",
		actorColours: [
			"#8FBC8F",
			"#7CFC00",
			"#00FFFF",
			"#20B2AA",
			"#B0E0E6",
			"#FFFFE0"
		],
		sectionFills: [
			"#191970",
			"#8B008B",
			"#4B0082",
			"#2F4F4F",
			"#800000",
			"#8B4513",
			"#00008B"
		],
		sectionColours: ["#fff"],
		titleColor: "",
		titleFontFamily: "\"trebuchet ms\", verdana, arial, sans-serif",
		titleFontSize: "4ex"
	},
	class: {
		useMaxWidth: !0,
		titleTopMargin: 25,
		arrowMarkerAbsolute: !1,
		dividerMargin: 10,
		padding: 5,
		textHeight: 10,
		defaultRenderer: "dagre-wrapper",
		htmlLabels: !1,
		hideEmptyMembersBox: !1,
		hierarchicalNamespaces: !0
	},
	state: {
		useMaxWidth: !0,
		titleTopMargin: 25,
		dividerMargin: 10,
		sizeUnit: 5,
		padding: 8,
		textHeight: 10,
		titleShift: -15,
		noteMargin: 10,
		forkWidth: 70,
		forkHeight: 7,
		miniPadding: 2,
		fontSizeFactor: 5.02,
		fontSize: 24,
		labelHeight: 16,
		edgeLengthFactor: "20",
		compositTitleSize: 35,
		radius: 5,
		defaultRenderer: "dagre-wrapper"
	},
	er: {
		useMaxWidth: !0,
		titleTopMargin: 25,
		diagramPadding: 20,
		layoutDirection: "TB",
		minEntityWidth: 100,
		minEntityHeight: 75,
		entityPadding: 15,
		nodeSpacing: 140,
		rankSpacing: 80,
		stroke: "gray",
		fill: "honeydew",
		fontSize: 12
	},
	pie: {
		useMaxWidth: !0,
		textPosition: .75,
		donutHole: 0,
		legendPosition: "right",
		highlightSlice: ""
	},
	quadrantChart: {
		useMaxWidth: !0,
		chartWidth: 500,
		chartHeight: 500,
		titleFontSize: 20,
		titlePadding: 10,
		quadrantPadding: 5,
		xAxisLabelPadding: 5,
		yAxisLabelPadding: 5,
		xAxisLabelFontSize: 16,
		yAxisLabelFontSize: 16,
		quadrantLabelFontSize: 16,
		quadrantTextTopPadding: 5,
		pointTextPadding: 5,
		pointLabelFontSize: 12,
		pointRadius: 5,
		xAxisPosition: "top",
		yAxisPosition: "left",
		quadrantInternalBorderStrokeWidth: 1,
		quadrantExternalBorderStrokeWidth: 2
	},
	xyChart: {
		useMaxWidth: !0,
		width: 700,
		height: 500,
		titleFontSize: 20,
		titlePadding: 10,
		showDataLabel: !1,
		showDataLabelOutsideBar: !1,
		showTitle: !0,
		showLegend: !0,
		legendFontSize: 14,
		legendPadding: 10,
		xAxis: {
			$ref: "#/$defs/XYChartAxisConfig",
			showLabel: !0,
			labelFontSize: 14,
			labelPadding: 5,
			showTitle: !0,
			titleFontSize: 16,
			titlePadding: 5,
			showTick: !0,
			tickLength: 5,
			tickWidth: 2,
			showAxisLine: !0,
			axisLineWidth: 2,
			labelRotation: 0
		},
		yAxis: {
			$ref: "#/$defs/XYChartAxisConfig",
			showLabel: !0,
			labelFontSize: 14,
			labelPadding: 5,
			showTitle: !0,
			titleFontSize: 16,
			titlePadding: 5,
			showTick: !0,
			tickLength: 5,
			tickWidth: 2,
			showAxisLine: !0,
			axisLineWidth: 2,
			labelRotation: 0
		},
		chartOrientation: "vertical",
		plotReservedSpacePercent: 50
	},
	requirement: {
		useMaxWidth: !0,
		rect_fill: "#f9f9f9",
		text_color: "#333",
		rect_border_size: "0.5px",
		rect_border_color: "#bbb",
		rect_min_width: 200,
		rect_min_height: 200,
		fontSize: 14,
		rect_padding: 10,
		line_height: 20
	},
	mindmap: {
		useMaxWidth: !0,
		padding: 10,
		maxNodeWidth: 200,
		layoutAlgorithm: "cose-bilkent"
	},
	ishikawa: {
		useMaxWidth: !0,
		diagramPadding: 20
	},
	kanban: {
		useMaxWidth: !0,
		padding: 8,
		sectionWidth: 200,
		ticketBaseUrl: ""
	},
	timeline: {
		useMaxWidth: !0,
		diagramMarginX: 50,
		diagramMarginY: 10,
		leftMargin: 150,
		width: 150,
		height: 50,
		boxMargin: 10,
		boxTextMargin: 5,
		noteMargin: 10,
		messageMargin: 35,
		messageAlign: "center",
		bottomMarginAdj: 1,
		rightAngles: !1,
		taskFontSize: 14,
		taskFontFamily: "\"Open Sans\", sans-serif",
		taskMargin: 50,
		activationWidth: 10,
		textPlacement: "fo",
		actorColours: [
			"#8FBC8F",
			"#7CFC00",
			"#00FFFF",
			"#20B2AA",
			"#B0E0E6",
			"#FFFFE0"
		],
		sectionFills: [
			"#191970",
			"#8B008B",
			"#4B0082",
			"#2F4F4F",
			"#800000",
			"#8B4513",
			"#00008B"
		],
		sectionColours: ["#fff"],
		disableMulticolor: !1
	},
	gitGraph: {
		useMaxWidth: !0,
		titleTopMargin: 25,
		diagramPadding: 8,
		nodeLabel: {
			width: 75,
			height: 100,
			x: -25,
			y: 0
		},
		mainBranchName: "main",
		mainBranchOrder: 0,
		showCommitLabel: !0,
		showBranches: !0,
		rotateCommitLabel: !0,
		parallelCommits: !1,
		arrowMarkerAbsolute: !1
	},
	c4: {
		useMaxWidth: !0,
		diagramMarginX: 50,
		diagramMarginY: 10,
		c4ShapeMargin: 50,
		c4ShapePadding: 20,
		width: 216,
		height: 60,
		boxMargin: 10,
		c4ShapeInRow: 4,
		nextLinePaddingX: 0,
		c4BoundaryInRow: 2,
		personFontSize: 14,
		personFontFamily: "\"Open Sans\", sans-serif",
		personFontWeight: "normal",
		external_personFontSize: 14,
		external_personFontFamily: "\"Open Sans\", sans-serif",
		external_personFontWeight: "normal",
		systemFontSize: 14,
		systemFontFamily: "\"Open Sans\", sans-serif",
		systemFontWeight: "normal",
		external_systemFontSize: 14,
		external_systemFontFamily: "\"Open Sans\", sans-serif",
		external_systemFontWeight: "normal",
		system_dbFontSize: 14,
		system_dbFontFamily: "\"Open Sans\", sans-serif",
		system_dbFontWeight: "normal",
		external_system_dbFontSize: 14,
		external_system_dbFontFamily: "\"Open Sans\", sans-serif",
		external_system_dbFontWeight: "normal",
		system_queueFontSize: 14,
		system_queueFontFamily: "\"Open Sans\", sans-serif",
		system_queueFontWeight: "normal",
		external_system_queueFontSize: 14,
		external_system_queueFontFamily: "\"Open Sans\", sans-serif",
		external_system_queueFontWeight: "normal",
		boundaryFontSize: 14,
		boundaryFontFamily: "\"Open Sans\", sans-serif",
		boundaryFontWeight: "normal",
		messageFontSize: 12,
		messageFontFamily: "\"Open Sans\", sans-serif",
		messageFontWeight: "normal",
		containerFontSize: 14,
		containerFontFamily: "\"Open Sans\", sans-serif",
		containerFontWeight: "normal",
		external_containerFontSize: 14,
		external_containerFontFamily: "\"Open Sans\", sans-serif",
		external_containerFontWeight: "normal",
		container_dbFontSize: 14,
		container_dbFontFamily: "\"Open Sans\", sans-serif",
		container_dbFontWeight: "normal",
		external_container_dbFontSize: 14,
		external_container_dbFontFamily: "\"Open Sans\", sans-serif",
		external_container_dbFontWeight: "normal",
		container_queueFontSize: 14,
		container_queueFontFamily: "\"Open Sans\", sans-serif",
		container_queueFontWeight: "normal",
		external_container_queueFontSize: 14,
		external_container_queueFontFamily: "\"Open Sans\", sans-serif",
		external_container_queueFontWeight: "normal",
		componentFontSize: 14,
		componentFontFamily: "\"Open Sans\", sans-serif",
		componentFontWeight: "normal",
		external_componentFontSize: 14,
		external_componentFontFamily: "\"Open Sans\", sans-serif",
		external_componentFontWeight: "normal",
		component_dbFontSize: 14,
		component_dbFontFamily: "\"Open Sans\", sans-serif",
		component_dbFontWeight: "normal",
		external_component_dbFontSize: 14,
		external_component_dbFontFamily: "\"Open Sans\", sans-serif",
		external_component_dbFontWeight: "normal",
		component_queueFontSize: 14,
		component_queueFontFamily: "\"Open Sans\", sans-serif",
		component_queueFontWeight: "normal",
		external_component_queueFontSize: 14,
		external_component_queueFontFamily: "\"Open Sans\", sans-serif",
		external_component_queueFontWeight: "normal",
		wrap: !0,
		wrapPadding: 10,
		person_bg_color: "#08427B",
		person_border_color: "#073B6F",
		external_person_bg_color: "#686868",
		external_person_border_color: "#8A8A8A",
		system_bg_color: "#1168BD",
		system_border_color: "#3C7FC0",
		system_db_bg_color: "#1168BD",
		system_db_border_color: "#3C7FC0",
		system_queue_bg_color: "#1168BD",
		system_queue_border_color: "#3C7FC0",
		external_system_bg_color: "#999999",
		external_system_border_color: "#8A8A8A",
		external_system_db_bg_color: "#999999",
		external_system_db_border_color: "#8A8A8A",
		external_system_queue_bg_color: "#999999",
		external_system_queue_border_color: "#8A8A8A",
		container_bg_color: "#438DD5",
		container_border_color: "#3C7FC0",
		container_db_bg_color: "#438DD5",
		container_db_border_color: "#3C7FC0",
		container_queue_bg_color: "#438DD5",
		container_queue_border_color: "#3C7FC0",
		external_container_bg_color: "#B3B3B3",
		external_container_border_color: "#A6A6A6",
		external_container_db_bg_color: "#B3B3B3",
		external_container_db_border_color: "#A6A6A6",
		external_container_queue_bg_color: "#B3B3B3",
		external_container_queue_border_color: "#A6A6A6",
		component_bg_color: "#85BBF0",
		component_border_color: "#78A8D8",
		component_db_bg_color: "#85BBF0",
		component_db_border_color: "#78A8D8",
		component_queue_bg_color: "#85BBF0",
		component_queue_border_color: "#78A8D8",
		external_component_bg_color: "#CCCCCC",
		external_component_border_color: "#BFBFBF",
		external_component_db_bg_color: "#CCCCCC",
		external_component_db_border_color: "#BFBFBF",
		external_component_queue_bg_color: "#CCCCCC",
		external_component_queue_border_color: "#BFBFBF"
	},
	sankey: {
		useMaxWidth: !0,
		width: 600,
		height: 400,
		linkColor: "gradient",
		nodeAlignment: "justify",
		showValues: !0,
		prefix: "",
		suffix: "",
		nodeWidth: 10,
		nodePadding: 12,
		labelStyle: "legacy"
	},
	block: {
		useMaxWidth: !0,
		padding: 8
	},
	packet: {
		useMaxWidth: !0,
		rowHeight: 32,
		bitWidth: 32,
		bitsPerRow: 32,
		showBits: !0,
		paddingX: 5,
		paddingY: 5
	},
	treeView: {
		useMaxWidth: !0,
		rowIndent: 10,
		paddingX: 5,
		paddingY: 5,
		lineThickness: 1,
		showIcons: !1,
		defaultIconPack: "",
		filenameIcons: {},
		extensionIcons: {}
	},
	architecture: {
		useMaxWidth: !0,
		padding: 40,
		iconSize: 80,
		fontSize: 16,
		randomize: !1,
		nodeSeparation: 75,
		idealEdgeLengthMultiplier: 1.5,
		edgeElasticity: .45,
		numIter: 2500,
		seed: 1
	},
	eventmodeling: {
		useMaxWidth: !0,
		padding: 30,
		rowHeight: 32
	},
	radar: {
		useMaxWidth: !0,
		width: 600,
		height: 600,
		marginTop: 50,
		marginRight: 50,
		marginBottom: 50,
		marginLeft: 50,
		axisScaleFactor: 1,
		axisLabelFactor: 1.05,
		curveTension: .17
	},
	venn: {
		useMaxWidth: !0,
		width: 800,
		height: 450,
		padding: 8,
		useDebugLayout: !1
	},
	cynefin: {
		useMaxWidth: !0,
		width: 800,
		height: 600,
		padding: 40,
		showDomainDescriptions: !0,
		boundaryAmplitude: 8,
		seed: 0
	},
	theme: "default",
	look: "classic",
	handDrawnSeed: 0,
	layout: "dagre",
	maxTextSize: 5e4,
	maxEdges: 500,
	darkMode: !1,
	fontFamily: "\"trebuchet ms\", verdana, arial, sans-serif;",
	logLevel: 5,
	securityLevel: "strict",
	startOnLoad: !0,
	arrowMarkerAbsolute: !1,
	secure: [
		"secure",
		"securityLevel",
		"startOnLoad",
		"maxTextSize",
		"suppressErrorRendering",
		"maxEdges"
	],
	legacyMathML: !1,
	forceLegacyMathML: !1,
	deterministicIds: !1,
	fontSize: 16,
	markdownAutoWrap: !0,
	suppressErrorRendering: !1
}, wo = {
	...Co,
	deterministicIDSeed: void 0,
	elk: {
		mergeEdges: !1,
		nodePlacementStrategy: "BRANDES_KOEPF",
		nodePlacementAlignment: "NONE",
		forceNodeModelOrder: !1,
		considerModelOrder: "NODES_AND_EDGES",
		keepEntryNodeOnTop: !1
	},
	themeCSS: void 0,
	themeVariables: So.default.getThemeVariables(),
	sequence: {
		...Co.sequence,
		messageFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.messageFontFamily,
				fontSize: this.messageFontSize,
				fontWeight: this.messageFontWeight
			};
		}, "messageFont"),
		noteFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.noteFontFamily,
				fontSize: this.noteFontSize,
				fontWeight: this.noteFontWeight
			};
		}, "noteFont"),
		actorFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.actorFontFamily,
				fontSize: this.actorFontSize,
				fontWeight: this.actorFontWeight
			};
		}, "actorFont")
	},
	class: {
		defaultRenderer: "dagre-wrapper",
		hideEmptyMembersBox: !1,
		hierarchicalNamespaces: !0
	},
	gantt: {
		...Co.gantt,
		tickInterval: void 0,
		useWidth: void 0
	},
	c4: {
		...Co.c4,
		useWidth: void 0,
		personFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.personFontFamily,
				fontSize: this.personFontSize,
				fontWeight: this.personFontWeight
			};
		}, "personFont"),
		flowchart: {
			...Co.flowchart,
			inheritDir: !1
		},
		external_personFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.external_personFontFamily,
				fontSize: this.external_personFontSize,
				fontWeight: this.external_personFontWeight
			};
		}, "external_personFont"),
		systemFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.systemFontFamily,
				fontSize: this.systemFontSize,
				fontWeight: this.systemFontWeight
			};
		}, "systemFont"),
		external_systemFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.external_systemFontFamily,
				fontSize: this.external_systemFontSize,
				fontWeight: this.external_systemFontWeight
			};
		}, "external_systemFont"),
		system_dbFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.system_dbFontFamily,
				fontSize: this.system_dbFontSize,
				fontWeight: this.system_dbFontWeight
			};
		}, "system_dbFont"),
		external_system_dbFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.external_system_dbFontFamily,
				fontSize: this.external_system_dbFontSize,
				fontWeight: this.external_system_dbFontWeight
			};
		}, "external_system_dbFont"),
		system_queueFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.system_queueFontFamily,
				fontSize: this.system_queueFontSize,
				fontWeight: this.system_queueFontWeight
			};
		}, "system_queueFont"),
		external_system_queueFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.external_system_queueFontFamily,
				fontSize: this.external_system_queueFontSize,
				fontWeight: this.external_system_queueFontWeight
			};
		}, "external_system_queueFont"),
		containerFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.containerFontFamily,
				fontSize: this.containerFontSize,
				fontWeight: this.containerFontWeight
			};
		}, "containerFont"),
		external_containerFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.external_containerFontFamily,
				fontSize: this.external_containerFontSize,
				fontWeight: this.external_containerFontWeight
			};
		}, "external_containerFont"),
		container_dbFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.container_dbFontFamily,
				fontSize: this.container_dbFontSize,
				fontWeight: this.container_dbFontWeight
			};
		}, "container_dbFont"),
		external_container_dbFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.external_container_dbFontFamily,
				fontSize: this.external_container_dbFontSize,
				fontWeight: this.external_container_dbFontWeight
			};
		}, "external_container_dbFont"),
		container_queueFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.container_queueFontFamily,
				fontSize: this.container_queueFontSize,
				fontWeight: this.container_queueFontWeight
			};
		}, "container_queueFont"),
		external_container_queueFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.external_container_queueFontFamily,
				fontSize: this.external_container_queueFontSize,
				fontWeight: this.external_container_queueFontWeight
			};
		}, "external_container_queueFont"),
		componentFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.componentFontFamily,
				fontSize: this.componentFontSize,
				fontWeight: this.componentFontWeight
			};
		}, "componentFont"),
		external_componentFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.external_componentFontFamily,
				fontSize: this.external_componentFontSize,
				fontWeight: this.external_componentFontWeight
			};
		}, "external_componentFont"),
		component_dbFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.component_dbFontFamily,
				fontSize: this.component_dbFontSize,
				fontWeight: this.component_dbFontWeight
			};
		}, "component_dbFont"),
		external_component_dbFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.external_component_dbFontFamily,
				fontSize: this.external_component_dbFontSize,
				fontWeight: this.external_component_dbFontWeight
			};
		}, "external_component_dbFont"),
		component_queueFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.component_queueFontFamily,
				fontSize: this.component_queueFontSize,
				fontWeight: this.component_queueFontWeight
			};
		}, "component_queueFont"),
		external_component_queueFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.external_component_queueFontFamily,
				fontSize: this.external_component_queueFontSize,
				fontWeight: this.external_component_queueFontWeight
			};
		}, "external_component_queueFont"),
		boundaryFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.boundaryFontFamily,
				fontSize: this.boundaryFontSize,
				fontWeight: this.boundaryFontWeight
			};
		}, "boundaryFont"),
		messageFont: /* @__PURE__ */ N(function() {
			return {
				fontFamily: this.messageFontFamily,
				fontSize: this.messageFontSize,
				fontWeight: this.messageFontWeight
			};
		}, "messageFont")
	},
	pie: {
		...Co.pie,
		useWidth: 984
	},
	xyChart: {
		...Co.xyChart,
		useWidth: void 0
	},
	requirement: {
		...Co.requirement,
		useWidth: void 0
	},
	packet: { ...Co.packet },
	eventmodeling: { ...Co.eventmodeling },
	treeView: {
		...Co.treeView,
		useWidth: void 0
	},
	radar: { ...Co.radar },
	railroad: {
		...Co.railroad,
		fontSize: void 0,
		fontFamily: void 0,
		terminalFill: void 0,
		terminalStroke: void 0,
		terminalTextColor: void 0,
		nonTerminalFill: void 0,
		nonTerminalStroke: void 0,
		nonTerminalTextColor: void 0,
		lineColor: void 0,
		markerFill: void 0,
		commentFill: void 0,
		commentStroke: void 0,
		commentTextColor: void 0,
		specialFill: void 0,
		specialStroke: void 0,
		ruleNameColor: void 0
	},
	ishikawa: { ...Co.ishikawa },
	sankey: {
		...Co.sankey,
		nodeColors: void 0
	},
	treemap: {
		useMaxWidth: !0,
		padding: 10,
		diagramPadding: 8,
		showValues: !0,
		nodeWidth: 100,
		nodeHeight: 40,
		borderWidth: 1,
		valueFontSize: 12,
		labelFontSize: 14,
		valueFormat: ","
	},
	venn: { ...Co.venn },
	cynefin: { ...Co.cynefin }
}, To = /* @__PURE__ */ N((e, t = "") => Object.keys(e).reduce((n, r) => Array.isArray(e[r]) ? n : typeof e[r] == "object" && e[r] !== null ? [
	...n,
	t + r,
	...To(e[r], "")
] : [...n, t + r], []), "keyify"), Eo = new Set(To(wo, "")), es = wo, ts = {
	nodeColors: /^#[\da-f]{3,8}$|^rgb\([\d\s%,.]+\)$|^hsl\([\d\s%,.]+\)$|^[a-z]+$/i,
	filenameIcons: /^[\w-]+(?::[\w-]+)?$/,
	extensionIcons: /^[\w-]+(?::[\w-]+)?$/
}, ns = /* @__PURE__ */ N((e, t) => {
	for (let n of Object.keys(e)) {
		let r = e[n];
		(n.startsWith("__") || n.includes("proto") || n.includes("constr") || typeof r != "string" || !t.test(r)) && (P.debug("sanitize deleting dictionary entry:", n, r), delete e[n]);
	}
}, "sanitizeDictionaryConfig"), rs = /* @__PURE__ */ N((e) => {
	if (P.debug("sanitizeDirective called with", e), typeof e == "object" && e) {
		if (Array.isArray(e)) e.forEach((e) => rs(e));
		else {
			for (let t of Object.keys(e)) if (P.debug("Checking key", t), t.startsWith("__") || t.includes("proto") || t.includes("constr") || !Eo.has(t) || e[t] == null) P.debug("sanitize deleting key: ", t), delete e[t];
			else if (typeof e[t] == "object") {
				let n = ts[t];
				n ? ns(e[t], n) : (P.debug("sanitizing object", t), rs(e[t]));
			} else for (let n of [
				"themeCSS",
				"fontFamily",
				"altFontFamily"
			]) t.includes(n) && (P.debug("sanitizing css option", t), e[t] = is(e[t]));
			if (e.themeVariables) for (let t of Object.keys(e.themeVariables)) {
				let n = e.themeVariables[t];
				n?.match && !n.match(/^[\d "#%(),.;A-Za-z]+$/) && (e.themeVariables[t] = "");
			}
			P.debug("After sanitization", e);
		}
	}
}, "sanitizeDirective"), is = /* @__PURE__ */ N((e) => {
	let t = 0, n = 0;
	for (let r of e) {
		if (t < n) return "{ /* ERROR: Unbalanced CSS */ }";
		r === "{" ? t++ : r === "}" && n++;
	}
	return t === n ? e : "{ /* ERROR: Unbalanced CSS */ }";
}, "sanitizeCss"), as = Object.freeze(es), os = /* @__PURE__ */ N((e) => !(e === !1 || [
	"false",
	"null",
	"0"
].includes(String(e).trim().toLowerCase())), "evaluate"), ss = wa({}, as), cs, ls = [], us = wa({}, as), ds = /* @__PURE__ */ N((e, t) => {
	let n = wa({}, e), r = {};
	for (let e of t) vs(e), r = wa(r, e);
	if (n = wa(n, r), r.theme && r.theme in So) {
		let e = wa(wa({}, cs).themeVariables || {}, r.themeVariables);
		n.theme && n.theme in So && (n.themeVariables = So[n.theme].getThemeVariables(e));
	}
	return us = n, ws(us), us;
}, "updateCurrentConfig"), fs = /* @__PURE__ */ N((e) => (ss = wa({}, as), ss = wa(ss, e), e.theme && So[e.theme] && (ss.themeVariables = So[e.theme].getThemeVariables(e.themeVariables)), ds(ss, ls), ss), "setSiteConfig"), ps = /* @__PURE__ */ N((e) => {
	cs = wa({}, e);
}, "saveConfigFromInitialize"), ms = /* @__PURE__ */ N((e) => (ss = wa(ss, e), ds(ss, ls), ss), "updateSiteConfig"), hs = /* @__PURE__ */ N(() => wa({}, ss), "getSiteConfig"), gs = /* @__PURE__ */ N((e) => (ds(us, [e]), _s()), "setConfig"), _s = /* @__PURE__ */ N(() => wa({}, us), "getConfig"), vs = /* @__PURE__ */ N((e) => {
	e && (["secure", ...ss.secure ?? []].forEach((t) => {
		Object.hasOwn(e, t) && (P.debug(`Denied attempt to modify a secure key ${t}`, e[t]), delete e[t]);
	}), Object.keys(e).forEach((t) => {
		t.startsWith("__") && delete e[t];
	}), Object.keys(e).forEach((t) => {
		typeof e[t] == "string" && (e[t].includes("<") || e[t].includes(">") || e[t].includes("url(data:")) && delete e[t], typeof e[t] == "object" && vs(e[t]);
	}));
}, "sanitize"), ys = /* @__PURE__ */ N((e) => {
	rs(e), e.fontFamily && !e.themeVariables?.fontFamily && (e.themeVariables = {
		...e.themeVariables,
		fontFamily: e.fontFamily
	}), ls.push(e), ds(ss, ls);
}, "addDirective"), bs = /* @__PURE__ */ N((e = ss) => {
	ls = [], ds(e, ls);
}, "reset"), xs = {
	LAZY_LOAD_DEPRECATED: "The configuration options lazyLoadedDiagrams and loadExternalDiagramsAtStartup are deprecated. Please use registerExternalDiagrams instead.",
	FLOWCHART_HTML_LABELS_DEPRECATED: "flowchart.htmlLabels is deprecated. Please use global htmlLabels instead."
}, Ss = {}, Cs = /* @__PURE__ */ N((e) => {
	Ss[e] || (P.warn(xs[e]), Ss[e] = !0);
}, "issueWarning"), ws = /* @__PURE__ */ N((e) => {
	e && (e.lazyLoadedDiagrams || e.loadExternalDiagramsAtStartup) && Cs("LAZY_LOAD_DEPRECATED");
}, "checkConfig"), Ts = /* @__PURE__ */ N(() => {
	let e = {};
	cs && (e = wa(e, cs));
	for (let t of ls) e = wa(e, t);
	return e;
}, "getUserDefinedConfig"), Es = /* @__PURE__ */ N((e) => (e.flowchart?.htmlLabels != null && Cs("FLOWCHART_HTML_LABELS_DEPRECATED"), os(e.htmlLabels ?? e.flowchart?.htmlLabels ?? !0)), "getEffectiveHtmlLabels"), ec = /^([^\S\n\r]*)-{3}\s*[\n\r](.*?)[\n\r]\1-{3}\s*[\n\r]+/s, tc = /%{2}{\s*(?:(\w+)\s*:|(\w+))\s*(?:(\w+)|((?:(?!}%{2}).|\r?\n)*))?\s*(?:}%{2})?/gi, nc = /\s*%%.*\n/gm, rc = class extends Error {
	static {
		N(this, "UnknownDiagramError");
	}
	constructor(e) {
		super(e), this.name = "UnknownDiagramError";
	}
}, ic = {}, ac = /* @__PURE__ */ N(function(e, t) {
	e = e.replace(ec, "").replace(tc, "").replace(nc, "\n");
	for (let [n, { detector: r }] of Object.entries(ic)) if (r(e, t)) return n;
	throw new rc(`No diagram type detected matching given configuration for text: ${e}`);
}, "detectType"), oc = /* @__PURE__ */ N((...e) => {
	for (let { id: t, detector: n, loader: r } of e) sc(t, n, r);
}, "registerLazyLoadedDiagrams"), sc = /* @__PURE__ */ N((e, t, n) => {
	ic[e] && P.warn(`Detector with key ${e} already exists. Overwriting.`), ic[e] = {
		detector: t,
		loader: n
	}, P.debug(`Detector with key ${e} added${n ? " with loader" : ""}`);
}, "addDetector"), cc = /* @__PURE__ */ N((e) => ic[e].loader, "getDiagramLoader"), lc = /<br\s*\/?>/gi, uc = /* @__PURE__ */ N((e) => e ? bc(e).replace(/\\n/g, "#br#").split("#br#") : [""], "getRows"), dc = /* @__PURE__ */ (() => {
	let e = !1;
	return () => {
		e ||= (fc(), !0);
	};
})();
function fc() {
	let e = "data-temp-href-target";
	Sa.addHook("beforeSanitizeAttributes", (t) => {
		t.tagName === "A" && t.hasAttribute("target") && t.setAttribute(e, t.getAttribute("target") ?? "");
	}), Sa.addHook("afterSanitizeAttributes", (t) => {
		t.tagName === "A" && t.hasAttribute(e) && (t.setAttribute("target", t.getAttribute(e) ?? ""), t.removeAttribute(e), t.getAttribute("target") === "_blank" && t.setAttribute("rel", "noopener"));
	});
}
N(fc, "setupDompurifyHooks");
var pc = /* @__PURE__ */ N((e) => (dc(), Sa.sanitize(e)), "removeScript"), mc = /* @__PURE__ */ N((e, t) => {
	if (Es(t)) {
		let n = t.securityLevel;
		n === "antiscript" || n === "strict" || n === "sandbox" ? e = pc(e) : n !== "loose" && (e = bc(e), e = e.replace(/</g, "&lt;").replace(/>/g, "&gt;"), e = e.replace(/=/g, "&equals;"), e = yc(e));
	}
	return e;
}, "sanitizeMore"), hc = /* @__PURE__ */ N((e, t) => e &&= t.dompurifyConfig ? Sa.sanitize(mc(e, t), t.dompurifyConfig).toString() : Sa.sanitize(mc(e, t), { FORBID_TAGS: ["style"] }).toString(), "sanitizeText"), gc = /* @__PURE__ */ N((e, t) => typeof e == "string" ? hc(e, t) : e.flat().map((e) => hc(e, t)), "sanitizeTextOrArray"), _c = /* @__PURE__ */ N((e) => lc.test(e), "hasBreaks"), vc = /* @__PURE__ */ N((e) => e.split(lc), "splitBreaks"), yc = /* @__PURE__ */ N((e) => e.replace(/#br#/g, "<br/>"), "placeholderToBreak"), bc = /* @__PURE__ */ N((e) => e.replace(lc, "#br#"), "breakToPlaceholder"), xc = /* @__PURE__ */ N((e) => {
	let t = "";
	return e && (t = window.location.protocol + "//" + window.location.host + window.location.pathname + window.location.search, t = CSS.escape(t)), t;
}, "getUrl"), Sc = /* @__PURE__ */ N(function(...e) {
	let t = e.filter((e) => !isNaN(e));
	return Math.max(...t);
}, "getMax"), Cc = /* @__PURE__ */ N(function(...e) {
	let t = e.filter((e) => !isNaN(e));
	return Math.min(...t);
}, "getMin"), wc = /* @__PURE__ */ N(function(e) {
	let t = e.split(/(,)/), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e];
		if (r === "," && e > 0 && e + 1 < t.length) {
			let i = t[e - 1], a = t[e + 1];
			Ec(i, a) && (r = i + "," + a, e++, n.pop());
		}
		n.push(el(r));
	}
	return n.join("");
}, "parseGenericTypes"), Tc = /* @__PURE__ */ N((e, t) => Math.max(0, e.split(t).length - 1), "countOccurrence"), Ec = /* @__PURE__ */ N((e, t) => {
	let n = Tc(e, "~"), r = Tc(t, "~");
	return n === 1 && r === 1;
}, "shouldCombineSets"), el = /* @__PURE__ */ N((e) => {
	let t = Tc(e, "~"), n = !1;
	if (t <= 1) return e;
	t % 2 != 0 && e.startsWith("~") && (e = e.substring(1), n = !0);
	let r = [...e], i = r.indexOf("~"), a = r.lastIndexOf("~");
	for (; i !== -1 && a !== -1 && i !== a;) r[i] = "<", r[a] = ">", i = r.indexOf("~"), a = r.lastIndexOf("~");
	return n && r.unshift("~"), r.join("");
}, "processSet"), tl = /* @__PURE__ */ N(() => window.MathMLElement !== void 0, "isMathMLSupported"), nl = /\$\$(.*?)\$\$/g, rl = /* @__PURE__ */ N((e) => (e.match(nl)?.length ?? 0) > 0, "hasKatex"), il = /* @__PURE__ */ N(async (e, t) => {
	let n = document.createElement("div");
	n.innerHTML = await ol(e, t), n.id = "katex-temp", n.style.visibility = "hidden", n.style.position = "absolute", n.style.top = "0", document.querySelector("body")?.insertAdjacentElement("beforeend", n);
	let r = {
		width: n.clientWidth,
		height: n.clientHeight
	};
	return n.remove(), r;
}, "calculateMathMLDimensions"), al = /* @__PURE__ */ N(async (e, t) => {
	if (!rl(e)) return e;
	if (!(tl() || t.legacyMathML || t.forceLegacyMathML)) return e.replace(nl, "MathML is unsupported in this environment.");
	{
		let { default: n } = await import("./katex.js"), r = t.forceLegacyMathML || !tl() && t.legacyMathML ? "htmlAndMathml" : "mathml";
		return e.split(lc).map((e) => rl(e) ? `<div style="display: flex; align-items: center; justify-content: center; white-space: nowrap;">${e}</div>` : `<div>${e}</div>`).join("").replace(nl, (e, t) => n.renderToString(t, {
			throwOnError: !0,
			displayMode: !0,
			output: r
		}).replace(/\n/g, " ").replace(/<annotation.*<\/annotation>/g, ""));
	}
}, "renderKatexUnsanitized"), ol = /* @__PURE__ */ N(async (e, t) => hc(await al(e, t), t), "renderKatexSanitized"), sl = {
	getRows: uc,
	sanitizeText: hc,
	sanitizeTextOrArray: gc,
	hasBreaks: _c,
	splitBreaks: vc,
	lineBreakRegex: lc,
	removeScript: pc,
	getUrl: xc,
	evaluate: os,
	getMax: Sc,
	getMin: Cc
}, cl = /* @__PURE__ */ N(function(e, t) {
	for (let n of t) e.attr(n[0], n[1]);
}, "d3Attrs"), ll = /* @__PURE__ */ N(function(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	return n ? (r.set("width", "100%"), r.set("style", `max-width: ${t}px;`)) : (r.set("height", e), r.set("width", t)), r;
}, "calculateSvgSizeAttrs"), ul = /* @__PURE__ */ N(function(e, t, n, r) {
	cl(e, ll(t, n, r));
}, "configureSvgSize"), dl = /* @__PURE__ */ N(function(e, t, n, r) {
	let i = t.node().getBBox(), a = i.width, o = i.height;
	P.info(`SVG bounds: ${a}x${o}`, i);
	let s = 0, c = 0;
	P.info(`Graph bounds: ${s}x${c}`, e), s = a + n * 2, c = o + n * 2, P.info(`Calculated bounds: ${s}x${c}`), ul(t, c, s, r);
	let l = `${i.x - n} ${i.y - n} ${i.width + 2 * n} ${i.height + 2 * n}`;
	t.attr("viewBox", l);
}, "setupGraphViewbox"), fl = {};
function pl(e) {
	return [...e.cssRules].map((e) => e.cssText).join("\n");
}
N(pl, "cssStyleSheetToString");
var ml = /* @__PURE__ */ N((e, t, n, r) => {
	let i = "";
	return e in fl && fl[e] ? i = fl[e]({
		...n,
		svgId: r
	}) : P.warn(`No theme found for ${e}`), `& {
    font-family: ${n.fontFamily};
    font-size: ${n.fontSize};
    fill: ${n.textColor}
  }
  @keyframes edge-animation-frame {
    from {
      stroke-dashoffset: 0;
    }
  }
  @keyframes dash {
    to {
      stroke-dashoffset: 0;
    }
  }
  & .edge-animation-slow {
    stroke-dasharray: 9,5 !important;
    stroke-dashoffset: 900;
    animation: dash 50s linear infinite;
    stroke-linecap: round;
  }
  & .edge-animation-fast {
    stroke-dasharray: 9,5 !important;
    stroke-dashoffset: 900;
    animation: dash 20s linear infinite;
    stroke-linecap: round;
  }
  /* Classes common for multiple diagrams */

  & .error-icon {
    fill: ${n.errorBkgColor};
  }
  & .error-text {
    fill: ${n.errorTextColor};
    stroke: ${n.errorTextColor};
  }

  & .edge-thickness-normal {
    stroke-width: ${n.strokeWidth ?? 1}px;
  }
  & .edge-thickness-thick {
    stroke-width: 3.5px
  }
  & .edge-pattern-solid {
    stroke-dasharray: 0;
  }
  & .edge-thickness-invisible {
    stroke-width: 0;
    fill: none;
  }
  & .edge-pattern-dashed{
    stroke-dasharray: 3;
  }
  .edge-pattern-dotted {
    stroke-dasharray: 2;
  }

  & .marker {
    fill: ${n.lineColor};
    stroke: ${n.lineColor};
  }
  & .marker.cross {
    stroke: ${n.lineColor};
  }

  & svg {
    font-family: ${n.fontFamily};
    font-size: ${n.fontSize};
  }
   & p {
    margin: 0
   }

  ${i}
  .node .neo-node {
    stroke: ${n.nodeBorder};
  }

  [data-look="neo"].node rect, [data-look="neo"].cluster rect, [data-look="neo"].node polygon {
    stroke: ${n.useGradient ? "url(" + r + "-gradient)" : n.nodeBorder};
    filter: ${n.dropShadow ? n.dropShadow.replace("url(#drop-shadow)", `url(${r}-drop-shadow)`) : "none"};
  }
  [data-look="neo"].swimlane.cluster rect {
    filter: none;
  }


  [data-look="neo"].node path {
    stroke: ${n.useGradient ? "url(" + r + "-gradient)" : n.nodeBorder};
    stroke-width: ${n.strokeWidth ?? 1}px;
  }

  [data-look="neo"].node .outer-path {
    filter: ${n.dropShadow ? n.dropShadow.replace("url(#drop-shadow)", `url(${r}-drop-shadow)`) : "none"};
  }

  [data-look="neo"].node .neo-line path {
    stroke: ${n.nodeBorder};
    filter: none;
  }

  [data-look="neo"].node circle{
    stroke: ${n.useGradient ? "url(" + r + "-gradient)" : n.nodeBorder};
    filter: ${n.dropShadow ? n.dropShadow.replace("url(#drop-shadow)", `url(${r}-drop-shadow)`) : "none"};
  }

  [data-look="neo"].node circle .state-start{
    fill: #000000;
  }

  [data-look="neo"].icon-shape .icon {
    fill: ${n.useGradient ? "url(" + r + "-gradient)" : n.nodeBorder};
    filter: ${n.dropShadow ? n.dropShadow.replace("url(#drop-shadow)", `url(${r}-drop-shadow)`) : "none"};
  }

    [data-look="neo"].icon-shape .icon-neo path {
    stroke: ${n.useGradient ? "url(" + r + "-gradient)" : n.nodeBorder};
    filter: ${n.dropShadow ? n.dropShadow.replace("url(#drop-shadow)", `url(${r}-drop-shadow)`) : "none"};
  }

  ${t}
`;
}, "getStyles"), hl = /* @__PURE__ */ N((e, t) => {
	t !== void 0 && (fl[e] = t);
}, "addStylesForDiagram"), gl = ml, _l = {};
ht(_l, {
	clear: () => Sl,
	getAccDescription: () => El,
	getAccTitle: () => wl,
	getDiagramTitle: () => tu,
	setAccDescription: () => Tl,
	setAccTitle: () => Cl,
	setDiagramTitle: () => eu
});
var vl = "", yl = "", bl = "", xl = /* @__PURE__ */ N((e) => hc(e, _s()), "sanitizeText"), Sl = /* @__PURE__ */ N(() => {
	yl = bl = vl = "";
}, "clear"), Cl = /* @__PURE__ */ N((e) => {
	vl = xl(e).replace(/^\s+/g, "");
}, "setAccTitle"), wl = /* @__PURE__ */ N(() => vl, "getAccTitle"), Tl = /* @__PURE__ */ N((e) => {
	bl = xl(e).replace(/\n\s+/g, "\n");
}, "setAccDescription"), El = /* @__PURE__ */ N(() => bl, "getAccDescription"), eu = /* @__PURE__ */ N((e) => {
	yl = xl(e);
}, "setDiagramTitle"), tu = /* @__PURE__ */ N(() => yl, "getDiagramTitle"), nu = P, ru = yt, V = _s, iu = gs, au = as, ou = /* @__PURE__ */ N((e) => hc(e, V()), "sanitizeText"), su = dl, cu = /* @__PURE__ */ N(() => _l, "getCommonDb"), lu = {}, uu = /* @__PURE__ */ N((e, t, n) => {
	lu[e] && nu.warn(`Diagram with id ${e} already registered. Overwriting.`), lu[e] = t, n && sc(e, n), hl(e, t.styles), t.injectUtils?.(nu, ru, V, ou, su, cu(), () => {});
}, "registerDiagram"), du = /* @__PURE__ */ N((e) => {
	if (e in lu) return lu[e];
	throw new fu(e);
}, "getDiagram"), fu = class extends Error {
	static {
		N(this, "DiagramNotFoundError");
	}
	constructor(e) {
		super(`Diagram ${e} not found.`);
	}
}, 
// ../../node_modules/.pnpm/d3-selection@3.0.1/node_modules/d3-selection/dist/d3-selection.mjs
pu = "http://www.w3.org/1999/xhtml", mu = {
	svg: "http://www.w3.org/2000/svg",
	xhtml: pu,
	xlink: "http://www.w3.org/1999/xlink",
	xml: "http://www.w3.org/XML/1998/namespace",
	xmlns: "http://www.w3.org/2000/xmlns/"
};
function hu(e) {
	var t = e += "", n = t.indexOf(":");
	return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), mu.hasOwnProperty(t) ? {
		space: mu[t],
		local: e
	} : e;
}
function gu(e) {
	var t = hu(e);
	return (t.local ? function(e) {
		return function() {
			return this.ownerDocument.createElementNS(e.space, e.local);
		};
	} : function(e) {
		return function() {
			var t = this.ownerDocument, n = this.namespaceURI;
			return n === pu && t.documentElement.namespaceURI === pu ? t.createElement(e) : t.createElementNS(n, e);
		};
	})(t);
}
function _u() {}
function vu(e) {
	return e == null ? _u : function() {
		return this.querySelector(e);
	};
}
function yu() {
	return [];
}
function bu(e) {
	return function(t) {
		return t.matches(e);
	};
}
var xu = Array.prototype.find;
function Su() {
	return this.firstElementChild;
}
var Cu = Array.prototype.filter;
function wu() {
	return Array.from(this.children);
}
function Tu(e) {
	return Array(e.length);
}
function Eu(e, t) {
	this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
function ed(e, t, n, r, i, a) {
	for (var o = 0, s, c = t.length, l = a.length; o < l; ++o) (s = t[o]) ? (s.__data__ = a[o], r[o] = s) : n[o] = new Eu(e, a[o]);
	for (; o < c; ++o) (s = t[o]) && (i[o] = s);
}
function td(e, t, n, r, i, a, o) {
	var s, c, l = /* @__PURE__ */ new Map(), u = t.length, d = a.length, f = Array(u), p;
	for (s = 0; s < u; ++s) (c = t[s]) && (f[s] = p = o.call(c, c.__data__, s, t) + "", l.has(p) ? i[s] = c : l.set(p, c));
	for (s = 0; s < d; ++s) p = o.call(e, a[s], s, a) + "", (c = l.get(p)) ? (r[s] = c, c.__data__ = a[s], l.delete(p)) : n[s] = new Eu(e, a[s]);
	for (s = 0; s < u; ++s) (c = t[s]) && l.get(f[s]) === c && (i[s] = c);
}
function nd(e) {
	return e.__data__;
}
function rd(e) {
	return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function id(e, t) {
	return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function ad(e) {
	return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function od(e) {
	return e.trim().split(/^|\s+/);
}
function sd(e) {
	return e.classList || new cd(e);
}
function cd(e) {
	this._node = e, this._names = od(e.getAttribute("class") || "");
}
Eu.prototype = {
	constructor: Eu,
	appendChild: function(e) {
		return this._parent.insertBefore(e, this._next);
	},
	insertBefore: function(e, t) {
		return this._parent.insertBefore(e, t);
	},
	querySelector: function(e) {
		return this._parent.querySelector(e);
	},
	querySelectorAll: function(e) {
		return this._parent.querySelectorAll(e);
	}
}, cd.prototype = {
	add: function(e) {
		this._names.indexOf(e) < 0 && (this._names.push(e), this._node.setAttribute("class", this._names.join(" ")));
	},
	remove: function(e) {
		var t = this._names.indexOf(e);
		t >= 0 && (this._names.splice(t, 1), this._node.setAttribute("class", this._names.join(" ")));
	},
	contains: function(e) {
		return this._names.indexOf(e) >= 0;
	}
};
function ld(e, t) {
	for (var n = sd(e), r = -1, i = t.length; ++r < i;) n.add(t[r]);
}
function ud(e, t) {
	for (var n = sd(e), r = -1, i = t.length; ++r < i;) n.remove(t[r]);
}
function dd() {
	this.textContent = "";
}
function fd() {
	this.innerHTML = "";
}
function pd() {
	this.nextSibling && this.parentNode.appendChild(this);
}
function md() {
	this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function hd() {
	return null;
}
function gd() {
	var e = this.parentNode;
	e && e.removeChild(this);
}
function _d() {
	var e = this.cloneNode(!1), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function vd() {
	var e = this.cloneNode(!0), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function yd(e) {
	return function() {
		var t = this.__on;
		if (t) {
			for (var n = 0, r = -1, i = t.length, a; n < i; ++n) a = t[n], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++r] = a;
			++r ? t.length = r : delete this.__on;
		}
	};
}
function bd(e, t, n) {
	return function() {
		var r = this.__on, i, a = function(e) {
			return function(t) {
				e.call(this, t, this.__data__);
			};
		}(t);
		if (r) {
			for (var o = 0, s = r.length; o < s; ++o) if ((i = r[o]).type === e.type && i.name === e.name) {
				this.removeEventListener(i.type, i.listener, i.options), this.addEventListener(i.type, i.listener = a, i.options = n), i.value = t;
				return;
			}
		}
		this.addEventListener(e.type, a, n), i = {
			type: e.type,
			name: e.name,
			value: t,
			listener: a,
			options: n
		}, r ? r.push(i) : this.__on = [i];
	};
}
function xd(e, t, n) {
	var r = ad(e), i = r.CustomEvent;
	typeof i == "function" ? i = new i(t, n) : (i = r.document.createEvent("Event"), n ? (i.initEvent(t, n.bubbles, n.cancelable), i.detail = n.detail) : i.initEvent(t, !1, !1)), e.dispatchEvent(i);
}
var Sd = [null];
function Cd(e, t) {
	this._groups = e, this._parents = t;
}
Cd.prototype = function() {
	return new Cd([[document.documentElement]], Sd);
}.prototype = {
	constructor: Cd,
	select: function(e) {
		typeof e != "function" && (e = vu(e));
		for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = Array(o), c, l, u = 0; u < o; ++u) (c = a[u]) && (l = e.call(c, c.__data__, u, a)) && ("__data__" in c && (l.__data__ = c.__data__), s[u] = l);
		return new Cd(r, this._parents);
	},
	selectAll: function(e) {
		e = typeof e == "function" ? function(e) {
			return function() {
				var t = e.apply(this, arguments);
				return t == null ? [] : Array.isArray(t) ? t : Array.from(t);
			};
		}(e) : function(e) {
			return e == null ? yu : function() {
				return this.querySelectorAll(e);
			};
		}(e);
		for (var t = this._groups, n = t.length, r = [], i = [], a = 0; a < n; ++a) for (var o = t[a], s = o.length, c, l = 0; l < s; ++l) (c = o[l]) && (r.push(e.call(c, c.__data__, l, o)), i.push(c));
		return new Cd(r, i);
	},
	selectChild: function(e) {
		return this.select(e == null ? Su : function(e) {
			return function() {
				return xu.call(this.children, e);
			};
		}(typeof e == "function" ? e : bu(e)));
	},
	selectChildren: function(e) {
		return this.selectAll(e == null ? wu : function(e) {
			return function() {
				return Cu.call(this.children, e);
			};
		}(typeof e == "function" ? e : bu(e)));
	},
	filter: function(e) {
		typeof e != "function" && (e = function(e) {
			return function() {
				return this.matches(e);
			};
		}(e));
		for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l) (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
		return new Cd(r, this._parents);
	},
	data: function(e, t) {
		if (!arguments.length) return Array.from(this, nd);
		var n = t ? td : ed, r = this._parents, i = this._groups;
		typeof e != "function" && (e = function(e) {
			return function() {
				return e;
			};
		}(e));
		for (var a = i.length, o = Array(a), s = Array(a), c = Array(a), l = 0; l < a; ++l) {
			var u = r[l], d = i[l], f = d.length, p = rd(e.call(u, u && u.__data__, l, r)), m = p.length, h = s[l] = Array(m), g = o[l] = Array(m);
			n(u, d, h, g, c[l] = Array(f), p, t);
			for (var _ = 0, v = 0, y, b; _ < m; ++_) if (y = h[_]) {
				for (_ >= v && (v = _ + 1); !(b = g[v]) && ++v < m;);
				y._next = b || null;
			}
		}
		return o = new Cd(o, r), o._enter = s, o._exit = c, o;
	},
	enter: function() {
		return new Cd(this._enter || this._groups.map(Tu), this._parents);
	},
	exit: function() {
		return new Cd(this._exit || this._groups.map(Tu), this._parents);
	},
	join: function(e, t, n) {
		var r = this.enter(), i = this, a = this.exit();
		return typeof e == "function" ? (r = e(r), r &&= r.selection()) : r = r.append(e + ""), t != null && (i = t(i), i &&= i.selection()), n == null ? a.remove() : n(a), r && i ? r.merge(i).order() : i;
	},
	merge: function(e) {
		for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, i = n.length, a = r.length, o = Math.min(i, a), s = Array(i), c = 0; c < o; ++c) for (var l = n[c], u = r[c], d = l.length, f = s[c] = Array(d), p, m = 0; m < d; ++m) (p = l[m] || u[m]) && (f[m] = p);
		for (; c < i; ++c) s[c] = n[c];
		return new Cd(s, this._parents);
	},
	selection: function() {
		return this;
	},
	order: function() {
		for (var e = this._groups, t = -1, n = e.length; ++t < n;) for (var r = e[t], i = r.length - 1, a = r[i], o; --i >= 0;) (o = r[i]) && (a && o.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(o, a), a = o);
		return this;
	},
	sort: function(e) {
		e ||= id;
		function t(t, n) {
			return t && n ? e(t.__data__, n.__data__) : !t - !n;
		}
		for (var n = this._groups, r = n.length, i = Array(r), a = 0; a < r; ++a) {
			for (var o = n[a], s = o.length, c = i[a] = Array(s), l, u = 0; u < s; ++u) (l = o[u]) && (c[u] = l);
			c.sort(t);
		}
		return new Cd(i, this._parents).order();
	},
	call: function() {
		var e = arguments[0];
		return arguments[0] = this, e.apply(null, arguments), this;
	},
	nodes: function() {
		return Array.from(this);
	},
	node: function() {
		for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length; i < a; ++i) {
			var o = r[i];
			if (o) return o;
		}
		return null;
	},
	size: function() {
		let e = 0;
		for (let t of this) ++e;
		return e;
	},
	empty: function() {
		return !this.node();
	},
	each: function(e) {
		for (var t = this._groups, n = 0, r = t.length; n < r; ++n) for (var i = t[n], a = 0, o = i.length, s; a < o; ++a) (s = i[a]) && e.call(s, s.__data__, a, i);
		return this;
	},
	attr: function(e, t) {
		var n = hu(e);
		if (arguments.length < 2) {
			var r = this.node();
			return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
		}
		return this.each((t == null ? n.local ? function(e) {
			return function() {
				this.removeAttributeNS(e.space, e.local);
			};
		} : function(e) {
			return function() {
				this.removeAttribute(e);
			};
		} : typeof t == "function" ? n.local ? function(e, t) {
			return function() {
				var n = t.apply(this, arguments);
				n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
			};
		} : function(e, t) {
			return function() {
				var n = t.apply(this, arguments);
				n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
			};
		} : n.local ? function(e, t) {
			return function() {
				this.setAttributeNS(e.space, e.local, t);
			};
		} : function(e, t) {
			return function() {
				this.setAttribute(e, t);
			};
		})(n, t));
	},
	style: function(e, t, n) {
		return arguments.length > 1 ? this.each((t == null ? function(e) {
			return function() {
				this.style.removeProperty(e);
			};
		} : typeof t == "function" ? function(e, t, n) {
			return function() {
				var r = t.apply(this, arguments);
				r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
			};
		} : function(e, t, n) {
			return function() {
				this.style.setProperty(e, t, n);
			};
		})(e, t, n ?? "")) : function(e, t) {
			return e.style.getPropertyValue(t) || ad(e).getComputedStyle(e, null).getPropertyValue(t);
		}(this.node(), e);
	},
	property: function(e, t) {
		return arguments.length > 1 ? this.each((t == null ? function(e) {
			return function() {
				delete this[e];
			};
		} : typeof t == "function" ? function(e, t) {
			return function() {
				var n = t.apply(this, arguments);
				n == null ? delete this[e] : this[e] = n;
			};
		} : function(e, t) {
			return function() {
				this[e] = t;
			};
		})(e, t)) : this.node()[e];
	},
	classed: function(e, t) {
		var n = od(e + "");
		if (arguments.length < 2) {
			for (var r = sd(this.node()), i = -1, a = n.length; ++i < a;) if (!r.contains(n[i])) return !1;
			return !0;
		}
		return this.each((typeof t == "function" ? function(e, t) {
			return function() {
				(t.apply(this, arguments) ? ld : ud)(this, e);
			};
		} : t ? function(e) {
			return function() {
				ld(this, e);
			};
		} : function(e) {
			return function() {
				ud(this, e);
			};
		})(n, t));
	},
	text: function(e) {
		return arguments.length ? this.each(e == null ? dd : (typeof e == "function" ? function(e) {
			return function() {
				var t = e.apply(this, arguments);
				this.textContent = t ?? "";
			};
		} : function(e) {
			return function() {
				this.textContent = e;
			};
		})(e)) : this.node().textContent;
	},
	html: function(e) {
		return arguments.length ? this.each(e == null ? fd : (typeof e == "function" ? function(e) {
			return function() {
				var t = e.apply(this, arguments);
				this.innerHTML = t ?? "";
			};
		} : function(e) {
			return function() {
				this.innerHTML = e;
			};
		})(e)) : this.node().innerHTML;
	},
	raise: function() {
		return this.each(pd);
	},
	lower: function() {
		return this.each(md);
	},
	append: function(e) {
		var t = typeof e == "function" ? e : gu(e);
		return this.select(function() {
			return this.appendChild(t.apply(this, arguments));
		});
	},
	insert: function(e, t) {
		var n = typeof e == "function" ? e : gu(e), r = t == null ? hd : typeof t == "function" ? t : vu(t);
		return this.select(function() {
			return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
		});
	},
	remove: function() {
		return this.each(gd);
	},
	clone: function(e) {
		return this.select(e ? vd : _d);
	},
	datum: function(e) {
		return arguments.length ? this.property("__data__", e) : this.node().__data__;
	},
	on: function(e, t, n) {
		var r = (e + "").trim().split(/^|\s+/).map(function(e) {
			var t = "", n = e.indexOf(".");
			return n >= 0 && (t = e.slice(n + 1), e = e.slice(0, n)), {
				type: e,
				name: t
			};
		}), i, a = r.length, o;
		if (arguments.length < 2) {
			var s = this.node().__on;
			if (s) {
				for (var c = 0, l = s.length, u; c < l; ++c) for (i = 0, u = s[c]; i < a; ++i) if ((o = r[i]).type === u.type && o.name === u.name) return u.value;
			}
		} else {
			for (s = t ? bd : yd, i = 0; i < a; ++i) this.each(s(r[i], t, n));
			return this;
		}
	},
	dispatch: function(e, t) {
		return this.each((typeof t == "function" ? function(e, t) {
			return function() {
				return xd(this, e, t.apply(this, arguments));
			};
		} : function(e, t) {
			return function() {
				return xd(this, e, t);
			};
		})(e, t));
	},
	[Symbol.iterator]: function* () {
		for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length, o; i < a; ++i) (o = r[i]) && (yield o);
	}
};
function H(e) {
	return typeof e == "string" ? new Cd([[document.querySelector(e)]], [document.documentElement]) : new Cd([[e]], Sd);
}
var wd = 0;
function Td() {
	this._ = "@" + (++wd).toString(36);
}
Td.prototype = function() {
	return new Td();
}.prototype = {
	constructor: Td,
	get: function(e) {
		for (var t = this._; !(t in e);) if (!(e = e.parentNode)) return;
		return e[t];
	},
	set: function(e, t) {
		return e[this._] = t;
	},
	remove: function(e) {
		return this._ in e && delete e[this._];
	},
	toString: function() {
		return this._;
	}
};
// ../../node_modules/.pnpm/d3-path@3.1.1/node_modules/d3-path/dist/d3-path.mjs
var Ed = Math.PI, ef = 2 * Ed, tf = 1e-6, nf = ef - tf;
function rf(e) {
	this._ += e[0];
	for (let t = 1, n = e.length; t < n; ++t) this._ += arguments[t] + e[t];
}
function af(e, t, n, r) {
	return e === n && t === r;
}
var of = class {
	constructor(e) {
		this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = e == null ? rf : function(e) {
			let t = Math.floor(e);
			if (!(t >= 0)) throw Error(`invalid digits: ${e}`);
			if (t > 15) return rf;
			let n = 10 ** t;
			return function(e) {
				this._ += e[0];
				for (let t = 1, r = e.length; t < r; ++t) this._ += Math.round(arguments[t] * n) / n + e[t];
			};
		}(e), this._equal = e == null ? af : function(e) {
			let t = Math.floor(e);
			if (!(t <= 15)) return af;
			let n = 10 ** t, r = function(e) {
				return Math.round(e * n);
			};
			return function(e, t, n, i) {
				return r(e) === r(n) && r(t) === r(i);
			};
		}(e);
	}
	moveTo(e, t) {
		this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +t}`;
	}
	closePath() {
		this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`);
	}
	lineTo(e, t) {
		this._append`L${this._x1 = +e},${this._y1 = +t}`;
	}
	quadraticCurveTo(e, t, n, r) {
		this._append`Q${+e},${+t},${this._x1 = +n},${this._y1 = +r}`;
	}
	bezierCurveTo(e, t, n, r, i, a) {
		this._append`C${+e},${+t},${+n},${+r},${this._x1 = +i},${this._y1 = +a}`;
	}
	arcTo(e, t, n, r, i) {
		if (e = +e, t = +t, n = +n, r = +r, (i = +i) < 0) throw Error(`negative radius: ${i}`);
		let a = this._x1, o = this._y1, s = n - e, c = r - t, l = a - e, u = o - t, d = l * l + u * u;
		if (this._x1 === null) this._append`M${this._x1 = e},${this._y1 = t}`;
		else if (d > tf) {
			if (!(Math.abs(u * s - c * l) > tf) || !i) this._append`L${this._x1 = e},${this._y1 = t}`;
			else {
				let f = n - a, p = r - o, m = s * s + c * c, h = f * f + p * p, g = Math.sqrt(m), _ = Math.sqrt(d), v = i * Math.tan((Ed - Math.acos((m + d - h) / (2 * g * _))) / 2), y = v / _, b = v / g;
				Math.abs(y - 1) > tf && this._append`L${e + y * l},${t + y * u}`, this._append`A${i},${i},0,0,${+(u * f > l * p)},${this._x1 = e + b * s},${this._y1 = t + b * c}`;
			}
		}
	}
	arc(e, t, n, r, i, a) {
		if (e = +e, t = +t, n = +n, a = !!a, n < 0) throw Error(`negative radius: ${n}`);
		let o = n * Math.cos(r), s = n * Math.sin(r), c = e + o, l = t + s, u = 1 ^ a, d = a ? r - i : i - r;
		if (this._x1 === null ? this._append`M${c},${l}` : (Math.abs(this._x1 - c) > tf || Math.abs(this._y1 - l) > tf) && this._append`L${c},${l}`, n) {
			if (d < 0 && (d = d % ef + ef), d > nf) this._append`A${n},${n},0,1,${u},${e - o},${t - s}A${n},${n},0,1,${u},${this._x1 = c},${this._y1 = l}`;
			else if (d > tf) {
				let a = e + n * Math.cos(i), o = t + n * Math.sin(i);
				if (d >= Ed && this._equal(c, l, a, o)) {
					d /= 2;
					let i = r + d;
					this._append`A${n},${n},0,${+(d >= Ed)},${u},${e + n * Math.cos(i)},${t + n * Math.sin(i)}`;
				}
				this._append`A${n},${n},0,${+(d >= Ed)},${u},${this._x1 = a},${this._y1 = o}`;
			}
		}
	}
	rect(e, t, n, r) {
		this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +t}h${n = +n}v${+r}h${-n}Z`;
	}
	toString() {
		return this._;
	}
};
of.prototype;
// ../../node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs
function sf(e) {
	return function() {
		return e;
	};
}
var cf = Math.abs, lf = Math.atan2, uf = Math.cos, df = Math.max, ff = Math.min, pf = Math.sin, mf = Math.sqrt, hf = 1e-12, gf = Math.PI, _f = gf / 2, vf = 2 * gf;
function yf(e) {
	return e >= 1 ? _f : e <= -1 ? -_f : Math.asin(e);
}
function bf(e) {
	let t = 3;
	return e.digits = function(n) {
		if (!arguments.length) return t;
		if (n == null) t = null;
		else {
			let e = Math.floor(n);
			if (!(e >= 0)) throw RangeError(`invalid digits: ${n}`);
			t = e;
		}
		return e;
	}, () => new of(t);
}
function xf(e) {
	return e.innerRadius;
}
function Sf(e) {
	return e.outerRadius;
}
function Cf(e) {
	return e.startAngle;
}
function wf(e) {
	return e.endAngle;
}
function Tf(e) {
	return e && e.padAngle;
}
function Ef(e, t, n, r, i, a, o) {
	var s = e - n, c = t - r, l = (o ? a : -a) / mf(s * s + c * c), u = l * c, d = -l * s, f = e + u, p = t + d, m = n + u, h = r + d, g = (f + m) / 2, _ = (p + h) / 2, v = m - f, y = h - p, b = v * v + y * y, x = i - a, S = f * h - m * p, C = (y < 0 ? -1 : 1) * mf(df(0, x * x * b - S * S)), w = (S * y - v * C) / b, T = (-S * v - y * C) / b, E = (S * y + v * C) / b, D = (-S * v + y * C) / b, O = w - g, k = T - _, ee = E - g, te = D - _;
	return O * O + k * k > ee * ee + te * te && (w = E, T = D), {
		cx: w,
		cy: T,
		x01: -u,
		y01: -d,
		x11: w * (i / x - 1),
		y11: T * (i / x - 1)
	};
}
function ep() {
	var e = xf, t = Sf, n = sf(0), r = null, i = Cf, a = wf, o = Tf, s = null, c = bf(l);
	function l() {
		var l, u, d = +e.apply(this, arguments), f = +t.apply(this, arguments), p = i.apply(this, arguments) - _f, m = a.apply(this, arguments) - _f, h = cf(m - p), g = m > p;
		if (s ||= l = c(), f < d && (u = f, f = d, d = u), !(f > hf)) s.moveTo(0, 0);
		else if (h > vf - hf) s.moveTo(f * uf(p), f * pf(p)), s.arc(0, 0, f, p, m, !g), d > hf && (s.moveTo(d * uf(m), d * pf(m)), s.arc(0, 0, d, m, p, g));
		else {
			var _ = p, v = m, y = p, b = m, x = h, S = h, C = o.apply(this, arguments) / 2, w = C > hf && (r ? +r.apply(this, arguments) : mf(d * d + f * f)), T = ff(cf(f - d) / 2, +n.apply(this, arguments)), E = T, D = T, O, k;
			if (w > hf) {
				var ee = yf(w / d * pf(C)), te = yf(w / f * pf(C));
				(x -= ee * 2) > hf ? (ee *= g ? 1 : -1, y += ee, b -= ee) : (x = 0, y = b = (p + m) / 2), (S -= te * 2) > hf ? (te *= g ? 1 : -1, _ += te, v -= te) : (S = 0, _ = v = (p + m) / 2);
			}
			var ne = f * uf(_), re = f * pf(_), A = d * uf(b), ie = d * pf(b);
			if (T > hf) {
				var ae = f * uf(v), oe = f * pf(v), j = d * uf(y), se = d * pf(y), ce;
				if (h < gf) {
					if (ce = function(e, t, n, r, i, a, o, s) {
						var c = n - e, l = r - t, u = o - i, d = s - a, f = d * c - u * l;
						if (!(f * f < hf)) return f = (u * (t - a) - d * (e - i)) / f, [e + f * c, t + f * l];
					}(ne, re, j, se, ae, oe, A, ie)) {
						var le = ne - ce[0], ue = re - ce[1], de = ae - ce[0], fe = oe - ce[1], pe = 1 / pf(function(e) {
							return e > 1 ? 0 : e < -1 ? gf : Math.acos(e);
						}((le * de + ue * fe) / (mf(le * le + ue * ue) * mf(de * de + fe * fe))) / 2), me = mf(ce[0] * ce[0] + ce[1] * ce[1]);
						E = ff(T, (d - me) / (pe - 1)), D = ff(T, (f - me) / (pe + 1));
					} else E = D = 0;
				}
			}
			S > hf ? D > hf ? (O = Ef(j, se, ne, re, f, D, g), k = Ef(ae, oe, A, ie, f, D, g), s.moveTo(O.cx + O.x01, O.cy + O.y01), D < T ? s.arc(O.cx, O.cy, D, lf(O.y01, O.x01), lf(k.y01, k.x01), !g) : (s.arc(O.cx, O.cy, D, lf(O.y01, O.x01), lf(O.y11, O.x11), !g), s.arc(0, 0, f, lf(O.cy + O.y11, O.cx + O.x11), lf(k.cy + k.y11, k.cx + k.x11), !g), s.arc(k.cx, k.cy, D, lf(k.y11, k.x11), lf(k.y01, k.x01), !g))) : (s.moveTo(ne, re), s.arc(0, 0, f, _, v, !g)) : s.moveTo(ne, re), !(d > hf) || !(x > hf) ? s.lineTo(A, ie) : E > hf ? (O = Ef(A, ie, ae, oe, d, -E, g), k = Ef(ne, re, j, se, d, -E, g), s.lineTo(O.cx + O.x01, O.cy + O.y01), E < T ? s.arc(O.cx, O.cy, E, lf(O.y01, O.x01), lf(k.y01, k.x01), !g) : (s.arc(O.cx, O.cy, E, lf(O.y01, O.x01), lf(O.y11, O.x11), !g), s.arc(0, 0, d, lf(O.cy + O.y11, O.cx + O.x11), lf(k.cy + k.y11, k.cx + k.x11), g), s.arc(k.cx, k.cy, E, lf(k.y11, k.x11), lf(k.y01, k.x01), !g))) : s.arc(0, 0, d, b, y, g);
		}
		if (s.closePath(), l) return s = null, l + "" || null;
	}
	return l.centroid = function() {
		var n = (+e.apply(this, arguments) + +t.apply(this, arguments)) / 2, r = (+i.apply(this, arguments) + +a.apply(this, arguments)) / 2 - gf / 2;
		return [uf(r) * n, pf(r) * n];
	}, l.innerRadius = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : sf(+t), l) : e;
	}, l.outerRadius = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : sf(+e), l) : t;
	}, l.cornerRadius = function(e) {
		return arguments.length ? (n = typeof e == "function" ? e : sf(+e), l) : n;
	}, l.padRadius = function(e) {
		return arguments.length ? (r = e == null ? null : typeof e == "function" ? e : sf(+e), l) : r;
	}, l.startAngle = function(e) {
		return arguments.length ? (i = typeof e == "function" ? e : sf(+e), l) : i;
	}, l.endAngle = function(e) {
		return arguments.length ? (a = typeof e == "function" ? e : sf(+e), l) : a;
	}, l.padAngle = function(e) {
		return arguments.length ? (o = typeof e == "function" ? e : sf(+e), l) : o;
	}, l.context = function(e) {
		return arguments.length ? (s = e ?? null, l) : s;
	}, l;
}
function tp(e) {
	return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function np(e) {
	this._context = e;
}
function rp(e) {
	return new np(e);
}
function ip(e) {
	return e[0];
}
function ap(e) {
	return e[1];
}
function op(e, t) {
	var n = sf(!0), r = null, i = rp, a = null, o = bf(s);
	function s(s) {
		var c, l = (s = tp(s)).length, u, d = !1, f;
		for (r ?? (a = i(f = o())), c = 0; c <= l; ++c) !(c < l && n(u = s[c], c, s)) === d && ((d = !d) ? a.lineStart() : a.lineEnd()), d && a.point(+e(u, c, s), +t(u, c, s));
		if (f) return a = null, f + "" || null;
	}
	return e = typeof e == "function" ? e : e === void 0 ? ip : sf(e), t = typeof t == "function" ? t : t === void 0 ? ap : sf(t), s.x = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : sf(+t), s) : e;
	}, s.y = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : sf(+e), s) : t;
	}, s.defined = function(e) {
		return arguments.length ? (n = typeof e == "function" ? e : sf(!!e), s) : n;
	}, s.curve = function(e) {
		return arguments.length ? (i = e, r != null && (a = i(r)), s) : i;
	}, s.context = function(e) {
		return arguments.length ? (e == null ? r = a = null : a = i(r = e), s) : r;
	}, s;
}
function sp(e, t) {
	return t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
}
function cp(e) {
	return e;
}
function lp() {
	var e = cp, t = sp, n = null, r = sf(0), i = sf(vf), a = sf(0);
	function o(o) {
		var s, c = (o = tp(o)).length, l, u, d = 0, f = Array(c), p = Array(c), m = +r.apply(this, arguments), h = Math.min(vf, Math.max(-vf, i.apply(this, arguments) - m)), g, _ = Math.min(Math.abs(h) / c, a.apply(this, arguments)), v = _ * (h < 0 ? -1 : 1), y;
		for (s = 0; s < c; ++s) (y = p[f[s] = s] = +e(o[s], s, o)) > 0 && (d += y);
		for (t == null ? n != null && f.sort(function(e, t) {
			return n(o[e], o[t]);
		}) : f.sort(function(e, n) {
			return t(p[e], p[n]);
		}), s = 0, u = d ? (h - c * v) / d : 0; s < c; ++s, m = g) l = f[s], y = p[l], g = m + (y > 0 ? y * u : 0) + v, p[l] = {
			data: o[l],
			index: s,
			value: y,
			startAngle: m,
			endAngle: g,
			padAngle: _
		};
		return p;
	}
	return o.value = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : sf(+t), o) : e;
	}, o.sortValues = function(e) {
		return arguments.length ? (t = e, n = null, o) : t;
	}, o.sort = function(e) {
		return arguments.length ? (n = e, t = null, o) : n;
	}, o.startAngle = function(e) {
		return arguments.length ? (r = typeof e == "function" ? e : sf(+e), o) : r;
	}, o.endAngle = function(e) {
		return arguments.length ? (i = typeof e == "function" ? e : sf(+e), o) : i;
	}, o.padAngle = function(e) {
		return arguments.length ? (a = typeof e == "function" ? e : sf(+e), o) : a;
	}, o;
}
function up(e) {
	this._curve = e;
}
np.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._point = 0;
	},
	lineEnd: function() {
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1: this._point = 2;
			default: this._context.lineTo(e, t);
		}
	}
}, function(e) {
	function t(t) {
		return new up(e(t));
	}
	return t._curve = e, t;
}(rp), up.prototype = {
	areaStart: function() {
		this._curve.areaStart();
	},
	areaEnd: function() {
		this._curve.areaEnd();
	},
	lineStart: function() {
		this._curve.lineStart();
	},
	lineEnd: function() {
		this._curve.lineEnd();
	},
	point: function(e, t) {
		this._curve.point(t * Math.sin(e), t * -Math.cos(e));
	}
};
var dp = class {
	constructor(e, t) {
		this._context = e, this._x = t;
	}
	areaStart() {
		this._line = 0;
	}
	areaEnd() {
		this._line = NaN;
	}
	lineStart() {
		this._point = 0;
	}
	lineEnd() {
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	}
	point(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1: this._point = 2;
			default: this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + e) / 2, this._y0, this._x0, t, e, t) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + t) / 2, e, this._y0, e, t);
		}
		this._x0 = e, this._y0 = t;
	}
};
function fp(e) {
	return new dp(e, !0);
}
function pp(e) {
	return new dp(e, !1);
}
mf(3), mf(1 / 3) * 2;
var mp = pf(gf / 10) / pf(7 * gf / 10);
function hp() {}
function gp(e, t, n) {
	e._context.bezierCurveTo((2 * e._x0 + e._x1) / 3, (2 * e._y0 + e._y1) / 3, (e._x0 + 2 * e._x1) / 3, (e._y0 + 2 * e._y1) / 3, (e._x0 + 4 * e._x1 + t) / 6, (e._y0 + 4 * e._y1 + n) / 6);
}
function _p(e) {
	this._context = e;
}
function vp(e) {
	return new _p(e);
}
function yp(e) {
	this._context = e;
}
function bp(e) {
	this._context = e;
}
function xp(e, t) {
	this._basis = new _p(e), this._beta = t;
}
pf(vf / 10) * mp, -uf(vf / 10) * mp, mf(3), mf(3), mf(3) / 2, (1 / mf(12) / 2 + 1) * 3, _p.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 3: gp(this, this._x1, this._y1);
			case 2: this._context.lineTo(this._x1, this._y1);
		}
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1:
				this._point = 2;
				break;
			case 2: this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
			default: gp(this, e, t);
		}
		this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
	}
}, yp.prototype = {
	areaStart: hp,
	areaEnd: hp,
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN, this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 1:
				this._context.moveTo(this._x2, this._y2), this._context.closePath();
				break;
			case 2:
				this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
				break;
			case 3: this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4);
		}
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._x2 = e, this._y2 = t;
				break;
			case 1:
				this._point = 2, this._x3 = e, this._y3 = t;
				break;
			case 2:
				this._point = 3, this._x4 = e, this._y4 = t, this._context.moveTo((this._x0 + 4 * this._x1 + e) / 6, (this._y0 + 4 * this._y1 + t) / 6);
				break;
			default: gp(this, e, t);
		}
		this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
	}
}, bp.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
	},
	lineEnd: function() {
		(this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1;
				break;
			case 1:
				this._point = 2;
				break;
			case 2:
				this._point = 3;
				var n = (this._x0 + 4 * this._x1 + e) / 6, r = (this._y0 + 4 * this._y1 + t) / 6;
				this._line ? this._context.lineTo(n, r) : this._context.moveTo(n, r);
				break;
			case 3: this._point = 4;
			default: gp(this, e, t);
		}
		this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
	}
}, xp.prototype = {
	lineStart: function() {
		this._x = [], this._y = [], this._basis.lineStart();
	},
	lineEnd: function() {
		var e = this._x, t = this._y, n = e.length - 1;
		if (n > 0) for (var r = e[0], i = t[0], a = e[n] - r, o = t[n] - i, s = -1, c; ++s <= n;) c = s / n, this._basis.point(this._beta * e[s] + (1 - this._beta) * (r + c * a), this._beta * t[s] + (1 - this._beta) * (i + c * o));
		this._x = this._y = null, this._basis.lineEnd();
	},
	point: function(e, t) {
		this._x.push(+e), this._y.push(+t);
	}
};
var Sp = (function e(t) {
	function n(e) {
		return t === 1 ? new _p(e) : new xp(e, t);
	}
	return n.beta = function(t) {
		return e(+t);
	}, n;
})(.85);
function Cp(e, t, n) {
	e._context.bezierCurveTo(e._x1 + e._k * (e._x2 - e._x0), e._y1 + e._k * (e._y2 - e._y0), e._x2 + e._k * (e._x1 - t), e._y2 + e._k * (e._y1 - n), e._x2, e._y2);
}
function wp(e, t) {
	this._context = e, this._k = (1 - t) / 6;
}
wp.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 2:
				this._context.lineTo(this._x2, this._y2);
				break;
			case 3: Cp(this, this._x1, this._y1);
		}
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1:
				this._point = 2, this._x1 = e, this._y1 = t;
				break;
			case 2: this._point = 3;
			default: Cp(this, e, t);
		}
		this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var Tp = (function e(t) {
	function n(e) {
		return new wp(e, t);
	}
	return n.tension = function(t) {
		return e(+t);
	}, n;
})(0);
function Ep(e, t) {
	this._context = e, this._k = (1 - t) / 6;
}
Ep.prototype = {
	areaStart: hp,
	areaEnd: hp,
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN, this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 1:
				this._context.moveTo(this._x3, this._y3), this._context.closePath();
				break;
			case 2:
				this._context.lineTo(this._x3, this._y3), this._context.closePath();
				break;
			case 3: this.point(this._x3, this._y3), this.point(this._x4, this._y4), this.point(this._x5, this._y5);
		}
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._x3 = e, this._y3 = t;
				break;
			case 1:
				this._point = 2, this._context.moveTo(this._x4 = e, this._y4 = t);
				break;
			case 2:
				this._point = 3, this._x5 = e, this._y5 = t;
				break;
			default: Cp(this, e, t);
		}
		this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var em = (function e(t) {
	function n(e) {
		return new Ep(e, t);
	}
	return n.tension = function(t) {
		return e(+t);
	}, n;
})(0);
function tm(e, t) {
	this._context = e, this._k = (1 - t) / 6;
}
tm.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._point = 0;
	},
	lineEnd: function() {
		(this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1;
				break;
			case 1:
				this._point = 2;
				break;
			case 2:
				this._point = 3, this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
				break;
			case 3: this._point = 4;
			default: Cp(this, e, t);
		}
		this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var nm = (function e(t) {
	function n(e) {
		return new tm(e, t);
	}
	return n.tension = function(t) {
		return e(+t);
	}, n;
})(0);
function rm(e, t, n) {
	var r = e._x1, i = e._y1, a = e._x2, o = e._y2;
	if (e._l01_a > hf) {
		var s = 2 * e._l01_2a + 3 * e._l01_a * e._l12_a + e._l12_2a, c = 3 * e._l01_a * (e._l01_a + e._l12_a);
		r = (r * s - e._x0 * e._l12_2a + e._x2 * e._l01_2a) / c, i = (i * s - e._y0 * e._l12_2a + e._y2 * e._l01_2a) / c;
	}
	if (e._l23_a > hf) {
		var l = 2 * e._l23_2a + 3 * e._l23_a * e._l12_a + e._l12_2a, u = 3 * e._l23_a * (e._l23_a + e._l12_a);
		a = (a * l + e._x1 * e._l23_2a - t * e._l12_2a) / u, o = (o * l + e._y1 * e._l23_2a - n * e._l12_2a) / u;
	}
	e._context.bezierCurveTo(r, i, a, o, e._x2, e._y2);
}
function im(e, t) {
	this._context = e, this._alpha = t;
}
im.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 2:
				this._context.lineTo(this._x2, this._y2);
				break;
			case 3: this.point(this._x2, this._y2);
		}
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		if (e = +e, t = +t, this._point) {
			var n = this._x2 - e, r = this._y2 - t;
			this._l23_a = Math.sqrt(this._l23_2a = (n * n + r * r) ** +this._alpha);
		}
		switch (this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1:
				this._point = 2;
				break;
			case 2: this._point = 3;
			default: rm(this, e, t);
		}
		this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var am = (function e(t) {
	function n(e) {
		return t ? new im(e, t) : new wp(e, 0);
	}
	return n.alpha = function(t) {
		return e(+t);
	}, n;
})(.5);
function om(e, t) {
	this._context = e, this._alpha = t;
}
om.prototype = {
	areaStart: hp,
	areaEnd: hp,
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 1:
				this._context.moveTo(this._x3, this._y3), this._context.closePath();
				break;
			case 2:
				this._context.lineTo(this._x3, this._y3), this._context.closePath();
				break;
			case 3: this.point(this._x3, this._y3), this.point(this._x4, this._y4), this.point(this._x5, this._y5);
		}
	},
	point: function(e, t) {
		if (e = +e, t = +t, this._point) {
			var n = this._x2 - e, r = this._y2 - t;
			this._l23_a = Math.sqrt(this._l23_2a = (n * n + r * r) ** +this._alpha);
		}
		switch (this._point) {
			case 0:
				this._point = 1, this._x3 = e, this._y3 = t;
				break;
			case 1:
				this._point = 2, this._context.moveTo(this._x4 = e, this._y4 = t);
				break;
			case 2:
				this._point = 3, this._x5 = e, this._y5 = t;
				break;
			default: rm(this, e, t);
		}
		this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var sm = (function e(t) {
	function n(e) {
		return t ? new om(e, t) : new Ep(e, 0);
	}
	return n.alpha = function(t) {
		return e(+t);
	}, n;
})(.5);
function cm(e, t) {
	this._context = e, this._alpha = t;
}
cm.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
	},
	lineEnd: function() {
		(this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		if (e = +e, t = +t, this._point) {
			var n = this._x2 - e, r = this._y2 - t;
			this._l23_a = Math.sqrt(this._l23_2a = (n * n + r * r) ** +this._alpha);
		}
		switch (this._point) {
			case 0:
				this._point = 1;
				break;
			case 1:
				this._point = 2;
				break;
			case 2:
				this._point = 3, this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
				break;
			case 3: this._point = 4;
			default: rm(this, e, t);
		}
		this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var lm = (function e(t) {
	function n(e) {
		return t ? new cm(e, t) : new tm(e, 0);
	}
	return n.alpha = function(t) {
		return e(+t);
	}, n;
})(.5);
function um(e) {
	this._context = e;
}
function dm(e) {
	return e < 0 ? -1 : 1;
}
function fm(e, t, n) {
	var r = e._x1 - e._x0, i = t - e._x1, a = (e._y1 - e._y0) / (r || i < 0 && -0), o = (n - e._y1) / (i || r < 0 && -0), s = (a * i + o * r) / (r + i);
	return (dm(a) + dm(o)) * Math.min(Math.abs(a), Math.abs(o), .5 * Math.abs(s)) || 0;
}
function pm(e, t) {
	var n = e._x1 - e._x0;
	return n ? (3 * (e._y1 - e._y0) / n - t) / 2 : t;
}
function mm(e, t, n) {
	var r = e._x0, i = e._y0, a = e._x1, o = e._y1, s = (a - r) / 3;
	e._context.bezierCurveTo(r + s, i + s * t, a - s, o - s * n, a, o);
}
function hm(e) {
	this._context = e;
}
function gm(e) {
	this._context = new _m(e);
}
function _m(e) {
	this._context = e;
}
function vm(e) {
	return new hm(e);
}
function ym(e) {
	return new gm(e);
}
function bm(e) {
	this._context = e;
}
function xm(e) {
	var t, n = e.length - 1, r, i = Array(n), a = Array(n), o = Array(n);
	for (i[0] = 0, a[0] = 2, o[0] = e[0] + 2 * e[1], t = 1; t < n - 1; ++t) i[t] = 1, a[t] = 4, o[t] = 4 * e[t] + 2 * e[t + 1];
	for (i[n - 1] = 2, a[n - 1] = 7, o[n - 1] = 8 * e[n - 1] + e[n], t = 1; t < n; ++t) r = i[t] / a[t - 1], a[t] -= r, o[t] -= r * o[t - 1];
	for (i[n - 1] = o[n - 1] / a[n - 1], t = n - 2; t >= 0; --t) i[t] = (o[t] - i[t + 1]) / a[t];
	for (a[n - 1] = (e[n] + i[n - 1]) / 2, t = 0; t < n - 1; ++t) a[t] = 2 * e[t + 1] - i[t + 1];
	return [i, a];
}
function Sm(e) {
	return new bm(e);
}
function Cm(e, t) {
	this._context = e, this._t = t;
}
um.prototype = {
	areaStart: hp,
	areaEnd: hp,
	lineStart: function() {
		this._point = 0;
	},
	lineEnd: function() {
		this._point && this._context.closePath();
	},
	point: function(e, t) {
		e = +e, t = +t, this._point ? this._context.lineTo(e, t) : (this._point = 1, this._context.moveTo(e, t));
	}
}, hm.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 2:
				this._context.lineTo(this._x1, this._y1);
				break;
			case 3: mm(this, this._t0, pm(this, this._t0));
		}
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		var n = NaN;
		if (e = +e, t = +t, e !== this._x1 || t !== this._y1) {
			switch (this._point) {
				case 0:
					this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
					break;
				case 1:
					this._point = 2;
					break;
				case 2:
					this._point = 3, mm(this, pm(this, n = fm(this, e, t)), n);
					break;
				default: mm(this, this._t0, n = fm(this, e, t));
			}
			this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t, this._t0 = n;
		}
	}
}, (gm.prototype = Object.create(hm.prototype)).point = function(e, t) {
	hm.prototype.point.call(this, t, e);
}, _m.prototype = {
	moveTo: function(e, t) {
		this._context.moveTo(t, e);
	},
	closePath: function() {
		this._context.closePath();
	},
	lineTo: function(e, t) {
		this._context.lineTo(t, e);
	},
	bezierCurveTo: function(e, t, n, r, i, a) {
		this._context.bezierCurveTo(t, e, r, n, a, i);
	}
}, bm.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x = [], this._y = [];
	},
	lineEnd: function() {
		var e = this._x, t = this._y, n = e.length;
		if (n) {
			if (this._line ? this._context.lineTo(e[0], t[0]) : this._context.moveTo(e[0], t[0]), n === 2) this._context.lineTo(e[1], t[1]);
			else for (var r = xm(e), i = xm(t), a = 0, o = 1; o < n; ++a, ++o) this._context.bezierCurveTo(r[0][a], i[0][a], r[1][a], i[1][a], e[o], t[o]);
		}
		(this._line || this._line !== 0 && n === 1) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null;
	},
	point: function(e, t) {
		this._x.push(+e), this._y.push(+t);
	}
}, Cm.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x = this._y = NaN, this._point = 0;
	},
	lineEnd: function() {
		0 < this._t && this._t < 1 && this._point === 2 && this._context.lineTo(this._x, this._y), (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line);
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1: this._point = 2;
			default: if (this._t <= 0) this._context.lineTo(this._x, t), this._context.lineTo(e, t);
			else {
				var n = this._x * (1 - this._t) + e * this._t;
				this._context.lineTo(n, this._y), this._context.lineTo(n, t);
			}
		}
		this._x = e, this._y = t;
	}
};
function wm(e) {
	return new Cm(e, .5);
}
function Tm(e) {
	return new Cm(e, 0);
}
function Em(e) {
	return new Cm(e, 1);
}
// ../../node_modules/.pnpm/mermaid@11.17.2/node_modules/mermaid/dist/chunks/mermaid.core/chunk-CLGD4ZFX.mjs
var eh = /* @__PURE__ */ N((e) => {
	let { securityLevel: t } = V(), n = H("body");
	return t === "sandbox" && (n = H((H(`#i${e}`).node()?.contentDocument ?? document).body)), n.select(`#${e}`);
}, "selectSvgElement"), 
// ../../node_modules/.pnpm/mermaid@11.17.2/node_modules/mermaid/dist/chunks/mermaid.core/chunk-P2QGCYS3.mjs
th = /* @__PURE__ */ N((e) => {
	let { handDrawnSeed: t } = V();
	return {
		fill: e,
		hachureAngle: 120,
		hachureGap: 4,
		fillWeight: 2,
		roughness: .7,
		stroke: e,
		seed: t
	};
}, "solidStateFill"), nh = /* @__PURE__ */ N((e) => Array.isArray(e) ? e : e ? e.split(";").map((e) => e.trim()).filter(Boolean) : [], "normalizeStyleList"), rh = /* @__PURE__ */ N((e) => {
	let t = ih([
		...e.cssCompiledStyles || [],
		...e.cssStyles || [],
		...nh(e.labelStyle)
	]);
	return {
		stylesMap: t,
		stylesArray: [...t]
	};
}, "compileStyles"), ih = /* @__PURE__ */ N((e) => {
	let t = /* @__PURE__ */ new Map();
	return e.forEach((e) => {
		let [n, r] = e.split(":");
		t.set(n.trim(), r?.trim());
	}), t;
}, "styles2Map"), ah = /* @__PURE__ */ N((e) => e === "color" || e === "font-size" || e === "font-family" || e === "font-weight" || e === "font-style" || e === "text-decoration" || e === "text-align" || e === "text-transform" || e === "line-height" || e === "letter-spacing" || e === "word-spacing" || e === "text-shadow" || e === "text-overflow" || e === "white-space" || e === "word-wrap" || e === "word-break" || e === "overflow-wrap" || e === "hyphens", "isLabelStyle"), U = /* @__PURE__ */ N((e) => {
	let { stylesArray: t } = rh(e), n = [], r = [], i = [], a = [];
	return t.forEach((e) => {
		let t = e[0];
		ah(t) ? n.push(e.join(":") + " !important") : (r.push(e.join(":") + " !important"), t.includes("stroke") && i.push(e.join(":") + " !important"), t === "fill" && a.push(e.join(":") + " !important"));
	}), {
		labelStyles: n.join(";"),
		nodeStyles: r.join(";"),
		stylesArray: t,
		borderStyles: i,
		backgroundStyles: a
	};
}, "styles2String"), W = /* @__PURE__ */ N((e, t) => {
	let { themeVariables: n, handDrawnSeed: r } = V(), { nodeBorder: i, mainBkg: a } = n, { stylesMap: o } = rh(e);
	return Object.assign({
		roughness: .7,
		fill: o.get("fill") || a,
		fillStyle: "hachure",
		fillWeight: 4,
		hachureGap: 5.2,
		stroke: o.get("stroke") || i,
		seed: r,
		strokeWidth: o.get("stroke-width")?.replace("px", "") || 1.3,
		fillLineDash: [0, 0],
		strokeLineDash: oh(o.get("stroke-dasharray"))
	}, t);
}, "userNodeOverrides"), oh = /* @__PURE__ */ N((e) => {
	if (!e) return [0, 0];
	let t = e.trim().split(/\s+/).map(Number);
	if (t.length === 1) {
		let e = isNaN(t[0]) ? 0 : t[0];
		return [e, e];
	}
	return [isNaN(t[0]) ? 0 : t[0], isNaN(t[1]) ? 0 : t[1]];
}, "getStrokeDashArray"), 
// ../../node_modules/.pnpm/@iconify+utils@3.1.8/node_modules/@iconify/utils/lib/icon/defaults.js
sh = Object.freeze({
	left: 0,
	top: 0,
	width: 16,
	height: 16
}), ch = Object.freeze({
	rotate: 0,
	vFlip: !1,
	hFlip: !1
}), lh = Object.freeze({
	...sh,
	...ch
}), uh = Object.freeze({
	...lh,
	body: "",
	hidden: !1
}), 
// ../../node_modules/.pnpm/@iconify+utils@3.1.8/node_modules/@iconify/utils/lib/customisations/defaults.js
dh = Object.freeze({
	width: null,
	height: null
}), fh = Object.freeze({
	...dh,
	...ch
}), 
// ../../node_modules/.pnpm/@iconify+utils@3.1.8/node_modules/@iconify/utils/lib/icon/name.js
ph = (e, t, n, r = "") => {
	let i = e.split(":");
	if (e.slice(0, 1) === "@") {
		if (i.length < 2 || i.length > 3) return null;
		r = i.shift().slice(1);
	}
	if (i.length > 3 || !i.length) return null;
	if (i.length > 1) {
		let e = i.pop(), n = i.pop(), a = {
			provider: i.length > 0 ? i[0] : r,
			prefix: n,
			name: e
		};
		return t && !mh(a) ? null : a;
	}
	let a = i[0], o = a.split("-");
	if (o.length > 1) {
		let e = {
			provider: r,
			prefix: o.shift(),
			name: o.join("-")
		};
		return t && !mh(e) ? null : e;
	}
	if (n && r === "") {
		let e = {
			provider: r,
			prefix: "",
			name: a
		};
		return t && !mh(e, n) ? null : e;
	}
	return null;
}, mh = (e, t) => e ? !!((t && e.prefix === "" || e.prefix) && e.name) : !1;
// ../../node_modules/.pnpm/@iconify+utils@3.1.8/node_modules/@iconify/utils/lib/icon/merge.js
function hh(e, t) {
	let n = (
	// ../../node_modules/.pnpm/@iconify+utils@3.1.8/node_modules/@iconify/utils/lib/icon/transformations.js
	function(e, t) {
		let n = {};
		!e.hFlip != !t.hFlip && (n.hFlip = !0), !e.vFlip != !t.vFlip && (n.vFlip = !0);
		let r = ((e.rotate || 0) + (t.rotate || 0)) % 4;
		return r && (n.rotate = r), n;
	})(e, t);
	for (let r in uh) r in ch ? r in e && !(r in n) && (n[r] = ch[r]) : r in t ? n[r] = t[r] : r in e && (n[r] = e[r]);
	return n;
}
// ../../node_modules/.pnpm/@iconify+utils@3.1.8/node_modules/@iconify/utils/lib/icon-set/get-icon.js
function gh(e, t, n) {
	let r = e.icons, i = e.aliases || Object.create(null), a = {};
	function o(e) {
		a = hh(r[e] || i[e], a);
	}
	return o(t), n.forEach(o), hh(e, a);
}
// ../../node_modules/.pnpm/@iconify+utils@3.1.8/node_modules/@iconify/utils/lib/svg/size.js
var _h = /(-?[0-9.]*[0-9]+[0-9.]*)/g, vh = /^-?[0-9.]*[0-9]+[0-9.]*$/g;
function yh(e, t, n) {
	if (t === 1) return e;
	if (n ||= 100, typeof e == "number") return Math.ceil(e * t * n) / n;
	if (typeof e != "string") return e;
	let r = e.split(_h);
	if (r === null || !r.length) return e;
	let i = [], a = r.shift(), o = vh.test(a);
	for (;;) {
		if (o) {
			let e = parseFloat(a);
			isNaN(e) ? i.push(a) : i.push(Math.ceil(e * t * n) / n);
		} else i.push(a);
		if ((a = r.shift()) === void 0) return i.join("");
		o = !o;
	}
}
// ../../node_modules/.pnpm/@iconify+utils@3.1.8/node_modules/@iconify/utils/lib/svg/defs.js
function bh(e, t = "defs") {
	let n = "", r = e.indexOf("<" + t);
	for (; r >= 0;) {
		let i = e.indexOf(">", r), a = e.indexOf("</" + t);
		if (i === -1 || a === -1) break;
		let o = e.indexOf(">", a);
		if (o === -1) break;
		n += e.slice(i + 1, a).trim(), e = e.slice(0, r).trim() + e.slice(o + 1);
	}
	return {
		defs: n,
		content: e
	};
}
// ../../node_modules/.pnpm/@iconify+utils@3.1.8/node_modules/@iconify/utils/lib/svg/build.js
var xh = (e) => e === "unset" || e === "undefined" || e === "none", 
// ../../node_modules/.pnpm/@iconify+utils@3.1.8/node_modules/@iconify/utils/lib/svg/id.js
Sh = /\sid="(\S+)"/g, Ch = /* @__PURE__ */ new Map(), 
// ../../node_modules/.pnpm/mermaid@11.17.2/node_modules/mermaid/dist/chunks/mermaid.core/chunk-PWAF6VOD.mjs
wh = {
	body: "<g><rect width=\"80\" height=\"80\" style=\"fill: #087ebf; stroke-width: 0px;\"/><text transform=\"translate(21.16 64.67)\" style=\"fill: #fff; font-family: ArialMT, Arial; font-size: 67.75px;\"><tspan x=\"0\" y=\"0\">?</tspan></text></g>",
	height: 80,
	width: 80
}, Th = /* @__PURE__ */ new Map(), Eh = /* @__PURE__ */ new Map(), eg = /* @__PURE__ */ N((e) => {
	for (let t of e) {
		if (!t.name) throw Error("Invalid icon loader. Must have a \"name\" property with non-empty string value.");
		if (P.debug("Registering icon pack:", t.name), "loader" in t) Eh.set(t.name, t.loader);
		else if ("icons" in t) Th.set(t.name, t.icons);
		else throw P.error("Invalid icon loader:", t), Error("Invalid icon loader. Must have either \"icons\" or \"loader\" property.");
	}
}, "registerIconPacks"), tg = /* @__PURE__ */ N(async (e, t) => {
	let n = ph(e, !0, t !== void 0);
	if (!n) throw Error(`Invalid icon name: ${e}`);
	let r = n.prefix || t;
	if (!r) throw Error(`Icon name must contain a prefix: ${e}`);
	let i = Th.get(r);
	if (!i) {
		let e = Eh.get(r);
		if (!e) throw Error(`Icon set not found: ${n.prefix}`);
		try {
			i = {
				...await e(),
				prefix: r
			}, Th.set(r, i);
		} catch (e) {
			throw P.error(e), Error(`Failed to load icon set: ${n.prefix}`);
		}
	}
	let a = function(e, t) {
		if (e.icons[t]) return gh(e, t, []);
		let n = (
		// ../../node_modules/.pnpm/@iconify+utils@3.1.8/node_modules/@iconify/utils/lib/icon-set/tree.js
		function(e, t) {
			let n = e.icons, r = e.aliases || Object.create(null), i = Object.create(null);
			function a(e) {
				if (n[e]) return i[e] = [];
				if (!(e in i)) {
					i[e] = null;
					let t = r[e] && r[e].parent, n = t && a(t);
					n && (i[e] = [t].concat(n));
				}
				return i[e];
			}
			return (t || Object.keys(n).concat(Object.keys(r))).forEach(a), i;
		})(e, [t])[t];
		return n ? gh(e, t, n) : null;
	}(i, n.name);
	if (!a) throw Error(`Icon not found: ${e}`);
	return a;
}, "getRegisteredIconData"), ng = /* @__PURE__ */ N(async (e) => {
	try {
		return await tg(e), !0;
	} catch {
		return !1;
	}
}, "isIconAvailable"), rg = /* @__PURE__ */ N(async (e, t, n) => {
	let r;
	try {
		r = await tg(e, t?.fallbackPrefix);
	} catch (e) {
		P.error(e), r = wh;
	}
	let i = function(e, t) {
		let n = {
			...lh,
			...e
		}, r = {
			...fh,
			...t
		}, i = {
			left: n.left,
			top: n.top,
			width: n.width,
			height: n.height
		}, a = n.body;
		[n, r].forEach((e) => {
			let t = [], n = e.hFlip, r = e.vFlip, o = e.rotate, s;
			switch (n ? r ? o += 2 : (t.push("translate(" + (i.width + i.left).toString() + " " + (0 - i.top).toString() + ")"), t.push("scale(-1 1)"), i.top = i.left = 0) : r && (t.push("translate(" + (0 - i.left).toString() + " " + (i.height + i.top).toString() + ")"), t.push("scale(1 -1)"), i.top = i.left = 0), o < 0 && (o -= Math.floor(o / 4) * 4), o %= 4) {
				case 1:
					s = i.height / 2 + i.top, t.unshift("rotate(90 " + s.toString() + " " + s.toString() + ")");
					break;
				case 2:
					t.unshift("rotate(180 " + (i.width / 2 + i.left).toString() + " " + (i.height / 2 + i.top).toString() + ")");
					break;
				case 3: s = i.width / 2 + i.left, t.unshift("rotate(-90 " + s.toString() + " " + s.toString() + ")");
			}
			o % 2 == 1 && (i.left !== i.top && (s = i.left, i.left = i.top, i.top = s), i.width !== i.height && (s = i.width, i.width = i.height, i.height = s)), t.length && (a = function(e, t, n) {
				let r = bh(e);
				return function(e, t) {
					return e ? "<defs>" + e + "</defs>" + t : t;
				}(r.defs, t + r.content + n);
			}(a, "<g transform=\"" + t.join(" ") + "\">", "</g>"));
		});
		let o = r.width, s = r.height, c = i.width, l = i.height, u, d;
		o === null ? (d = s === null ? "1em" : s === "auto" ? l : s, u = yh(d, c / l)) : (u = o === "auto" ? c : o, d = s === null ? yh(u, l / c) : s === "auto" ? l : s);
		let f = {}, p = (e, t) => {
			xh(t) || (f[e] = t.toString());
		};
		p("width", u), p("height", d);
		let m = [
			i.left,
			i.top,
			c,
			l
		];
		return f.viewBox = m.join(" "), {
			attributes: f,
			viewBox: m,
			body: a
		};
	}(r, t);
	return hc((
	// ../../node_modules/.pnpm/@iconify+utils@3.1.8/node_modules/@iconify/utils/lib/svg/html.js
	function(e, t) {
		let n = e.indexOf("xlink:") === -1 ? "" : " xmlns:xlink=\"http://www.w3.org/1999/xlink\"";
		for (let e in t) n += " " + e + "=\"" + t[e] + "\"";
		return "<svg xmlns=\"http://www.w3.org/2000/svg\"" + n + ">" + e + "</svg>";
	})(function(e) {
		let t = [], n;
		for (; n = Sh.exec(e);) t.push(n[1]);
		if (!t.length) return e;
		let r = "suffix" + (Math.random() * 16777216 | Date.now()).toString(16);
		return t.forEach((t) => {
			let n = function(e) {
				e = e.replace(/[0-9]+$/, "") || "a";
				let t = Ch.get(e) || 0;
				return Ch.set(e, t + 1), t ? `${e}${t}` : e;
			}(t), i = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
			e = e.replace(RegExp("([#;\"])(" + i + ")([\")]|\\.[a-z])", "g"), "$1" + n + r + "$3");
		}), e = e.replace(new RegExp(r, "g"), "");
	}(i.body), {
		...i.attributes,
		...n
	}), _s());
}, "getIconSVG"), 
// ../../node_modules/.pnpm/@braintree+sanitize-url@7.1.2/node_modules/@braintree/sanitize-url/dist/constants.js
ig = /* @__PURE__ */ n(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.BLANK_URL = e.relativeFirstCharacters = e.whitespaceEscapeCharsRegex = e.urlSchemeRegex = e.ctrlCharactersRegex = e.htmlCtrlEntityRegex = e.htmlEntitiesRegex = e.invalidProtocolRegex = void 0, e.invalidProtocolRegex = /^([^\w]*)(javascript|data|vbscript)/im, e.htmlEntitiesRegex = /&#(\w+)(^\w|;)?/g, e.htmlCtrlEntityRegex = /&(newline|tab);/gi, e.ctrlCharactersRegex = /[\u0000-\u001F\u007F-\u009F\u2000-\u200D\uFEFF]/gim, e.urlSchemeRegex = /^.+(:|&colon;)/gim, e.whitespaceEscapeCharsRegex = /(\\|%5[cC])((%(6[eE]|72|74))|[nrt])/g, e.relativeFirstCharacters = [".", "/"], e.BLANK_URL = "about:blank";
})), 
// ../../node_modules/.pnpm/@braintree+sanitize-url@7.1.2/node_modules/@braintree/sanitize-url/dist/index.js
ag = /* @__PURE__ */ n(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.sanitizeUrl = function(e) {
		if (!e) return t.BLANK_URL;
		var i, a = r(e.trim());
		do
			a = n(a).replace(t.htmlCtrlEntityRegex, "").replace(t.ctrlCharactersRegex, "").replace(t.whitespaceEscapeCharsRegex, "").trim(), a = r(a), i = a.match(t.ctrlCharactersRegex) || a.match(t.htmlEntitiesRegex) || a.match(t.htmlCtrlEntityRegex) || a.match(t.whitespaceEscapeCharsRegex);
		while (i && i.length > 0);
		var o = a;
		if (!o) return t.BLANK_URL;
		if (function(e) {
			return t.relativeFirstCharacters.indexOf(e[0]) > -1;
		}(o)) return o;
		var s = o.trimStart(), c = s.match(t.urlSchemeRegex);
		if (!c) return o;
		var l = c[0].toLowerCase().trim();
		if (t.invalidProtocolRegex.test(l)) return t.BLANK_URL;
		var u = s.replace(/\\/g, "/");
		if (l === "mailto:" || l.includes("://")) return u;
		if (l === "http:" || l === "https:") {
			if (!function(e) {
				return URL.canParse(e);
			}(u)) return t.BLANK_URL;
			var d = new URL(u);
			return d.protocol = d.protocol.toLowerCase(), d.hostname = d.hostname.toLowerCase(), d.toString();
		}
		return u;
	};
	var t = ig();
	function n(e) {
		return e.replace(t.ctrlCharactersRegex, "").replace(t.htmlEntitiesRegex, function(e, t) {
			return String.fromCharCode(t);
		});
	}
	function r(e) {
		try {
			return decodeURIComponent(e);
		} catch {
			return e;
		}
	}
}));
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/compat/predicate/isPlainObject.mjs
function og(e) {
	if (typeof e != "object" || !e) return !1;
	if (Object.getPrototypeOf(e) === null) return !0;
	if (Object.prototype.toString.call(e) !== "[object Object]") {
		let t = e[Symbol.toStringTag];
		return t == null || !Object.getOwnPropertyDescriptor(e, Symbol.toStringTag)?.writable ? !1 : e.toString() === `[object ${t}]`;
	}
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/compat/predicate/isArrayLike.mjs
function sg(e) {
	var t;
	return e != null && typeof e != "function" && (t = e.length, Number.isSafeInteger(t) && t >= 0);
}
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/_internal/isUnsafeProperty.mjs
function cg(e) {
	return e === "__proto__";
}
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/compat/_internal/hasOwn.mjs
var lg = Object.prototype.hasOwnProperty;
function ug(e, t) {
	return lg.call(e, t);
}
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/predicate/isPrimitive.mjs
function dg(e) {
	return e == null || typeof e != "object" && typeof e != "function";
}
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/compat/_internal/getTag.mjs
function fg(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/compat/_internal/tags.mjs
var pg = "[object RegExp]", mg = "[object String]", hg = "[object Number]", gg = "[object Boolean]", _g = "[object Arguments]", vg = "[object Symbol]", yg = "[object Date]", bg = "[object Map]", xg = "[object Set]", Sg = "[object Array]", Cg = "[object ArrayBuffer]", wg = "[object Object]", Tg = "[object DataView]", Eg = "[object Uint8Array]", e_ = "[object Uint8ClampedArray]", t_ = "[object Uint16Array]", n_ = "[object Uint32Array]", r_ = "[object Int8Array]", i_ = "[object Int16Array]", a_ = "[object Int32Array]", o_ = "[object Float32Array]", s_ = "[object Float64Array]", 
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/_internal/globalThis.mjs
c_ = typeof globalThis == "object" && globalThis || typeof window == "object" && window || typeof self == "object" && self || typeof global == "object" && global || (function() {
	return this;
})();
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/predicate/isBuffer.mjs
function l_(e) {
	return c_.Buffer !== void 0 && c_.Buffer.isBuffer(e);
}
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/predicate/isTypedArray.mjs
function u_(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/compat/predicate/isTypedArray.mjs
function d_(e) {
	return u_(e);
}
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/compat/_internal/getSymbols.mjs
function f_(e) {
	return Object.getOwnPropertySymbols(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
}
function p_(e, t, n, r, i) {
	if (i != null) {
		let a = i(e, t, n, r);
		if (a !== void 0) return a;
	}
	if (dg(e)) return e;
	if (r.has(e)) return r.get(e);
	if (Array.isArray(e)) {
		let t = Array(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = p_(e[a], a, n, r, i);
		return ug(e, "index") && (t.index = e.index), ug(e, "input") && (t.input = e.input), t;
	}
	if (e instanceof Date) return new Date(e.getTime());
	if (e instanceof RegExp) {
		let t = new RegExp(e.source, e.flags);
		return t.lastIndex = e.lastIndex, t;
	}
	if (e instanceof Map) {
		let t = /* @__PURE__ */ new Map();
		return r.set(e, t), e.forEach((e, a) => {
			t.set(a, p_(e, a, n, r, i));
		}), t;
	}
	if (e instanceof Set) {
		let t = /* @__PURE__ */ new Set();
		return r.set(e, t), e.forEach((e) => {
			t.add(p_(e, void 0, n, r, i));
		}), t;
	}
	if ((
	// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/compat/predicate/isBuffer.mjs
	function(e) {
		return l_(e);
	})(e)) return e.subarray();
	if (d_(e)) {
		let t = new (Object.getPrototypeOf(e)).constructor(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = p_(e[a], a, n, r, i);
		return t;
	}
	if (e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
	if (e instanceof DataView) {
		let t = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
		return r.set(e, t), m_(t, e, n, r, i), t;
	}
	if (typeof File < "u" && e instanceof File) {
		let t = new File([e], e.name, { type: e.type });
		return r.set(e, t), m_(t, e, n, r, i), t;
	}
	if (typeof Blob < "u" && e instanceof Blob) {
		let t = new Blob([e], { type: e.type });
		return r.set(e, t), m_(t, e, n, r, i), t;
	}
	let a = fg(e);
	if (a === "[object Error]") return e === n ? {} : e;
	switch (a) {
		case hg:
		case mg:
		case gg: {
			let t = new e.constructor(e.valueOf());
			return r.set(e, t), m_(t, e, n, r, i), t;
		}
		case _g: {
			let t = {};
			return r.set(e, t), m_(t, e, n, r, i), t.length = e.length, t[Symbol.iterator] = e[Symbol.iterator], t;
		}
	}
	if (typeof e == "object" && function(e) {
		switch (e) {
			case _g:
			case Sg:
			case Cg:
			case Tg:
			case gg:
			case yg:
			case o_:
			case s_:
			case r_:
			case i_:
			case a_:
			case bg:
			case hg:
			case wg:
			case pg:
			case xg:
			case mg:
			case vg:
			case Eg:
			case e_:
			case t_:
			case n_: return !0;
			default: return !1;
		}
	}(a)) {
		let t = a === "[object Object]" && typeof e.constructor != "function" ? {} : Object.create(Object.getPrototypeOf(e));
		return r.set(e, t), m_(t, e, n, r, i), t;
	}
	return e;
}
function m_(e, t, n, r, i) {
	let a = [...Object.keys(t), ...f_(t)];
	for (let o = 0; o < a.length; o++) {
		let s = a[o], c = Object.getOwnPropertyDescriptor(e, s);
		(c == null || c.writable) && (e[s] = p_(t[s], s, n, r, i));
	}
}
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/compat/object/cloneDeep.mjs
function h_(e) {
	return p_(e, void 0, e, /* @__PURE__ */ new Map(), void 0);
}
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/compat/predicate/isArguments.mjs
function g_(e) {
	return typeof e == "object" && !!e && fg(e) === "[object Arguments]";
}
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/compat/predicate/isObjectLike.mjs
function __(e) {
	return typeof e == "object" && !!e;
}
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/compat/predicate/isArrayLikeObject.mjs
function v_(e) {
	return __(e) && sg(e);
}
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/compat/function/memoize.mjs
function y_(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError("Expected a function");
	let n = function(...r) {
		let i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		let o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (y_.Cache || Map)(), n;
}
y_.Cache = Map;
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/compat/object/mergeWith.mjs
function b_(e, ...t) {
	let n = t.slice(0, -1), r = t[t.length - 1], i = e;
	for (let e = 0; e < n.length; e++) {
		let t = n[e];
		i = x_(i, t, r, /* @__PURE__ */ new Map());
	}
	return i;
}
function x_(e, t, n, r) {
	if (dg(e) && (e = Object(e)), typeof t != "object" || !t) return e;
	if (r.has(t)) return (
	// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/compat/_internal/baseClone.mjs
	function(e) {
		if (dg(e)) return e;
		if (Array.isArray(e) || u_(e) || e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
		let t = Object.getPrototypeOf(e);
		if (t == null) return Object.assign(Object.create(t), e);
		let n = t.constructor;
		if (e instanceof Date || e instanceof Map || e instanceof Set) return new n(e);
		if (e instanceof RegExp) {
			let t = new n(e);
			return t.lastIndex = e.lastIndex, t;
		}
		if (e instanceof DataView) return new n(e.buffer.slice(0));
		if (e instanceof Error) {
			let t;
			return t = typeof AggregateError < "u" && e instanceof AggregateError ? new n(e.errors, e.message, { cause: e.cause }) : new n(e.message, { cause: e.cause }), t.stack = e.stack, Object.assign(t, e), t;
		}
		if (typeof File < "u" && e instanceof File) return new n([e], e.name, {
			type: e.type,
			lastModified: e.lastModified
		});
		if (typeof e == "object") {
			let n = Object.create(t);
			return Object.assign(n, e);
		}
		return e;
	})(r.get(t));
	if (r.set(t, e), Array.isArray(t)) {
		t = t.slice();
		for (let e = 0; e < t.length; e++) e in t || (t[e] = void 0);
	}
	let i = [...Object.keys(t), ...f_(t)];
	for (let a = 0; a < i.length; a++) {
		let o = i[a];
		if (cg(o)) continue;
		let s = t[o], c = e[o];
		if (g_(s) && (s = Object.assign({}, s)), g_(c) && (c = Object.assign({}, c)), l_(s) && (s = h_(s)), Array.isArray(s)) {
			if (Array.isArray(c)) {
				let e = [], t = Reflect.ownKeys(c);
				for (let n = 0; n < t.length; n++) {
					let r = t[n];
					e[r] = c[r];
				}
				c = e;
			} else if (v_(c)) {
				let e = [];
				for (let t = 0; t < c.length; t++) e[t] = c[t];
				c = e;
			} else c = [];
		}
		let l = n(c, s, o, e, t, r);
		l === void 0 ? Array.isArray(s) || __(c) && __(s) && (og(c) || og(s) || d_(c) || d_(s)) ? e[o] = x_(c, s, n, r) : c == null && og(s) ? e[o] = x_({}, s, n, r) : c == null && d_(s) ? e[o] = h_(s) : (c === void 0 || s !== void 0) && (e[o] = s) : e[o] = l;
	}
	return e;
}
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/function/noop.mjs
function S_() {}
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/compat/object/merge.mjs
function C_(e, ...t) {
	return b_(e, ...t, S_);
}
// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/compat/predicate/isEmpty.mjs
function w_(e) {
	if (e == null) return !0;
	if (sg(e)) return typeof e.splice != "function" && typeof e != "string" && !l_(e) && !d_(e) && !g_(e) ? !1 : e.length === 0;
	if (typeof e == "object" || typeof e == "function") {
		if (e instanceof Map || e instanceof Set) return e.size === 0;
		let t = Object.keys(e);
		return (
		// ../../node_modules/.pnpm/es-toolkit@1.54.0/node_modules/es-toolkit/dist/compat/_internal/isPrototype.mjs
		function(e) {
			let t = e?.constructor;
			return e === (typeof t == "function" ? t.prototype : Object.prototype);
		})(e) ? t.filter((e) => e !== "constructor").length === 0 : t.length === 0;
	}
	return !0;
}
// ../../node_modules/.pnpm/mermaid@11.17.2/node_modules/mermaid/dist/chunks/mermaid.core/chunk-75Z2AOVW.mjs
var T_ = ag(), E_ = {
	curveBasis: vp,
	curveBasisClosed: function(e) {
		return new yp(e);
	},
	curveBasisOpen: function(e) {
		return new bp(e);
	},
	curveBumpX: fp,
	curveBumpY: pp,
	curveBundle: Sp,
	curveCardinalClosed: em,
	curveCardinalOpen: nm,
	curveCardinal: Tp,
	curveCatmullRomClosed: sm,
	curveCatmullRomOpen: lm,
	curveCatmullRom: am,
	curveLinear: rp,
	curveLinearClosed: function(e) {
		return new um(e);
	},
	curveMonotoneX: vm,
	curveMonotoneY: ym,
	curveNatural: Sm,
	curveStep: wm,
	curveStepAfter: Em,
	curveStepBefore: Tm
}, e1 = /\s*(?:(\w+)(?=:):|(\w+))\s*(?:(\w+)|((?:(?!}%{2}).|\r?\n)*))?\s*(?:}%{2})?/gi, t1 = /* @__PURE__ */ N(function(e, t) {
	let n = n1(e, /(?:init\b)|(?:initialize\b)/), r = {};
	if (Array.isArray(n)) {
		let e = n.map((e) => e.args);
		rs(e), r = wa(r, [...e]);
	} else r = n.args;
	if (!r) return;
	let i = ac(e, t), a = "config";
	return r[a] !== void 0 && (i === "flowchart-v2" && (i = "flowchart"), r[i] = r[a], delete r[a]), r;
}, "detectInit"), n1 = /* @__PURE__ */ N(function(e, t = null) {
	try {
		let n = RegExp(`[%]{2}(?![{]${e1.source})(?=[}][%]{2}).*
`, "ig");
		e = e.trim().replace(n, "").replace(/'/gm, "\""), P.debug(`Detecting diagram directive${t === null ? "" : " type:" + t} based on the text:${e}`);
		let r, i = [];
		for (; (r = tc.exec(e)) !== null;) if (r.index === tc.lastIndex && tc.lastIndex++, r && !t || t && r[1]?.match(t) || t && r[2]?.match(t)) {
			let e = r[1] ? r[1] : r[2], t = r[3] ? r[3].trim() : r[4] ? JSON.parse(r[4].trim()) : null;
			i.push({
				type: e,
				args: t
			});
		}
		return i.length === 0 ? {
			type: e,
			args: null
		} : i.length === 1 ? i[0] : i;
	} catch (n) {
		return P.error(`ERROR: ${n.message} - Unable to parse directive type: '${t}' based on the text: '${e}'`), {
			type: void 0,
			args: null
		};
	}
}, "detectDirective"), r1 = /* @__PURE__ */ N(function(e) {
	return e.replace(tc, "");
}, "removeDirectives"), i1 = /* @__PURE__ */ N(function(e, t) {
	for (let [n, r] of t.entries()) if (r.match(e)) return n;
	return -1;
}, "isSubstringInArray");
function a1(e, t) {
	return e ? E_[`curve${e.charAt(0).toUpperCase() + e.slice(1)}`] ?? t : t;
}
function o1(e, t) {
	let n = e.trim();
	if (n) return t.securityLevel === "loose" ? n : T_.sanitizeUrl(n);
}
N(a1, "interpolateToCurve"), N(o1, "formatUrl");
var s1 = /* @__PURE__ */ N((e, ...t) => {
	let n = e.split("."), r = n.length - 1, i = n[r], a = window;
	for (let t = 0; t < r; t++) if (!(a = a[n[t]])) {
		P.error(`Function name: ${e} not found in window`);
		return;
	}
	a[i](...t);
}, "runFunc");
function c1(e, t) {
	return !e || !t ? 0 : Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function l1(e) {
	let t, n = 0;
	return e.forEach((e) => {
		n += c1(e, t), t = e;
	}), f1(e, n / 2);
}
function u1(e) {
	return e.length === 1 ? e[0] : l1(e);
}
N(c1, "distance"), N(l1, "traverseEdge"), N(u1, "calcLabelPosition");
var d1 = /* @__PURE__ */ N((e, t = 2) => {
	let n = 10 ** t;
	return Math.round(e * n) / n;
}, "roundNumber"), f1 = /* @__PURE__ */ N((e, t) => {
	let n, r = t;
	for (let t of e) {
		if (n) {
			let e = c1(t, n);
			if (e === 0) return n;
			if (e < r) r -= e;
			else {
				let i = r / e;
				if (i <= 0) return n;
				if (i >= 1) return {
					x: t.x,
					y: t.y
				};
				if (i > 0 && i < 1) return {
					x: d1((1 - i) * n.x + i * t.x, 5),
					y: d1((1 - i) * n.y + i * t.y, 5)
				};
			}
		}
		n = t;
	}
	throw Error("Could not find a suitable point for the given distance");
}, "calculatePoint"), p1 = /* @__PURE__ */ N((e, t, n) => {
	P.info(`our points ${JSON.stringify(t)}`), t[0] !== n && (t = t.reverse());
	let r = f1(t, 25), i = e ? 10 : 5, a = Math.atan2(t[0].y - r.y, t[0].x - r.x), o = {
		x: 0,
		y: 0
	};
	return o.x = Math.sin(a) * i + (t[0].x + r.x) / 2, o.y = -Math.cos(a) * i + (t[0].y + r.y) / 2, o;
}, "calcCardinalityPosition");
function m1(e, t, n) {
	let r = structuredClone(n);
	P.info("our points", r), t !== "start_left" && t !== "start_right" && r.reverse();
	let i = f1(r, 25 + e), a = 10 + e * .5, o = Math.atan2(r[0].y - i.y, r[0].x - i.x), s = {
		x: 0,
		y: 0
	};
	return t === "start_left" ? (s.x = Math.sin(o + Math.PI) * a + (r[0].x + i.x) / 2, s.y = -Math.cos(o + Math.PI) * a + (r[0].y + i.y) / 2) : t === "end_right" ? (s.x = Math.sin(o - Math.PI) * a + (r[0].x + i.x) / 2 - 5, s.y = -Math.cos(o - Math.PI) * a + (r[0].y + i.y) / 2 - 5) : t === "end_left" ? (s.x = Math.sin(o) * a + (r[0].x + i.x) / 2 - 5, s.y = -Math.cos(o) * a + (r[0].y + i.y) / 2 - 5) : (s.x = Math.sin(o) * a + (r[0].x + i.x) / 2, s.y = -Math.cos(o) * a + (r[0].y + i.y) / 2), s;
}
function h1(e) {
	let t = "", n = "";
	for (let r of e) r !== void 0 && (r.startsWith("color:") || r.startsWith("text-align:") ? n = n + r + ";" : t = t + r + ";");
	return {
		style: t,
		labelStyle: n
	};
}
N(m1, "calcTerminalLabelPosition"), N(h1, "getStylesFromArray");
var g1 = 0, _1 = /* @__PURE__ */ N(() => (g1++, "id-" + Math.random().toString(36).substr(2, 12) + "-" + g1), "generateId");
function v1(e) {
	let t = "";
	for (let n = 0; n < e; n++) t += "0123456789abcdef".charAt(Math.floor(Math.random() * 16));
	return t;
}
N(v1, "makeRandomHex");
var y1 = /* @__PURE__ */ N((e) => v1(e.length), "random"), b1 = /* @__PURE__ */ N(function() {
	return {
		x: 0,
		y: 0,
		fill: void 0,
		anchor: "start",
		style: "#666",
		width: 100,
		height: 100,
		textMargin: 0,
		rx: 0,
		ry: 0,
		valign: void 0,
		text: ""
	};
}, "getTextObj"), x1 = /* @__PURE__ */ N(function(e, t) {
	let n = t.text.replace(sl.lineBreakRegex, " "), [, r] = a0(t.fontSize), i = e.append("text");
	i.attr("x", t.x), i.attr("y", t.y), i.style("text-anchor", t.anchor), i.style("font-family", t.fontFamily), i.style("font-size", r), i.style("font-weight", t.fontWeight), i.attr("fill", t.fill), t.class !== void 0 && i.attr("class", t.class);
	let a = i.append("tspan");
	return a.attr("x", t.x + t.textMargin * 2), a.attr("fill", t.fill), a.text(n), i;
}, "drawSimpleText"), S1 = y_((e, t, n) => {
	if (!e || (n = Object.assign({
		fontSize: 12,
		fontWeight: 400,
		fontFamily: "Arial",
		joinWith: "<br/>"
	}, n), sl.lineBreakRegex.test(e))) return e;
	let r = e.split(" ").filter(Boolean), i = [], a = "";
	return r.forEach((e, o) => {
		let s = T1(`${e} `, n), c = T1(a, n);
		if (s > t) {
			let { hyphenatedStrings: r, remainingWord: o } = C1(e, t, "-", n);
			i.push(a, ...r), a = o;
		} else c + s >= t ? (i.push(a), a = e) : a = [a, e].filter(Boolean).join(" ");
		o + 1 === r.length && i.push(a);
	}), i.filter((e) => e !== "").join(n.joinWith);
}, (e, t, n) => `${e}${t}${n.fontSize}${n.fontWeight}${n.fontFamily}${n.joinWith}`), C1 = y_((e, t, n = "-", r) => {
	r = Object.assign({
		fontSize: 12,
		fontWeight: 400,
		fontFamily: "Arial",
		margin: 0
	}, r);
	let i = [...e], a = [], o = "";
	return i.forEach((e, s) => {
		let c = `${o}${e}`;
		if (T1(c, r) >= t) {
			let e = s + 1, t = i.length === e, r = `${c}${n}`;
			a.push(t ? c : r), o = "";
		} else o = c;
	}), {
		hyphenatedStrings: a,
		remainingWord: o
	};
}, (e, t, n = "-", r) => `${e}${t}${n}${r.fontSize}${r.fontWeight}${r.fontFamily}`);
function w1(e, t) {
	return E1(e, t).height;
}
function T1(e, t) {
	return E1(e, t).width;
}
N(w1, "calculateTextHeight"), N(T1, "calculateTextWidth");
var E1 = y_((e, t) => {
	let { fontSize: n = 12, fontFamily: r = "Arial", fontWeight: i = 400 } = t;
	if (!e) return {
		width: 0,
		height: 0
	};
	let [, a] = a0(n), o = ["sans-serif", r], s = e.split(sl.lineBreakRegex), c = [], l = H("body");
	if (!l.remove) return {
		width: 0,
		height: 0,
		lineHeight: 0
	};
	let u = l.append("svg");
	for (let e of o) {
		let t = 0, n = {
			width: 0,
			height: 0,
			lineHeight: 0
		};
		for (let r of s) {
			let o = b1();
			o.text = r || "​";
			let s = x1(u, o).style("font-size", a).style("font-weight", i).style("font-family", e), c = (s._groups || s)[0][0].getBBox();
			if (c.width === 0 && c.height === 0) throw Error("svg element not in render tree");
			n.width = Math.round(Math.max(n.width, c.width)), t = Math.round(c.height), n.height += t, n.lineHeight = Math.round(Math.max(n.lineHeight, t));
		}
		c.push(n);
	}
	return u.remove(), c[isNaN(c[1].height) || isNaN(c[1].width) || isNaN(c[1].lineHeight) || c[0].height > c[1].height && c[0].width > c[1].width && c[0].lineHeight > c[1].lineHeight ? 0 : 1];
}, (e, t) => `${e}${t.fontSize}${t.fontWeight}${t.fontFamily}`), e0 = class {
	constructor(e = !1, t) {
		this.count = 0, this.count = t ? t.length : 0, this.next = e ? () => this.count++ : () => Date.now();
	}
	static {
		N(this, "InitIDGenerator");
	}
}, t0, n0 = /* @__PURE__ */ N(function(e) {
	return t0 ||= document.createElement("div"), e = escape(e).replace(/%26/g, "&").replace(/%23/g, "#").replace(/%3B/g, ";"), t0.innerHTML = e, unescape(t0.textContent);
}, "entityDecode");
function r0(e) {
	return "str" in e;
}
N(r0, "isDetailedError");
var i0 = /* @__PURE__ */ N((e, t, n, r) => {
	if (!r) return;
	let i = e.node()?.getBBox();
	i && e.append("text").text(r).attr("text-anchor", "middle").attr("x", i.x + i.width / 2).attr("y", -n).attr("class", t);
}, "insertTitle"), a0 = /* @__PURE__ */ N((e) => {
	if (typeof e == "number") return [e, e + "px"];
	let t = parseInt(e ?? "", 10);
	return Number.isNaN(t) ? [void 0, void 0] : e === String(t) ? [t, e + "px"] : [t, e];
}, "parseFontSize");
function o0(e, t) {
	return C_({}, e, t);
}
N(o0, "cleanAndMerge");
var s0 = {
	assignWithDepth: wa,
	wrapLabel: S1,
	calculateTextHeight: w1,
	calculateTextWidth: T1,
	calculateTextDimensions: E1,
	cleanAndMerge: o0,
	detectInit: t1,
	detectDirective: n1,
	isSubstringInArray: i1,
	interpolateToCurve: a1,
	calcLabelPosition: u1,
	calcCardinalityPosition: p1,
	calcTerminalLabelPosition: m1,
	formatUrl: o1,
	getStylesFromArray: h1,
	generateId: _1,
	random: y1,
	runFunc: s1,
	entityDecode: n0,
	insertTitle: i0,
	isLabelCoordinateInPath: f0,
	parseFontSize: a0,
	InitIDGenerator: e0
}, c0 = /* @__PURE__ */ N(function(e) {
	let t = e;
	return t = t.replace(/style.*:\S*#.*;/g, function(e) {
		return e.substring(0, e.length - 1);
	}), t = t.replace(/classDef.*:\S*#.*;/g, function(e) {
		return e.substring(0, e.length - 1);
	}), t = t.replace(/#\w+;/g, function(e) {
		let t = e.substring(1, e.length - 1);
		return /^\+?\d+$/.test(t) ? "ﬂ°°" + t + "¶ß" : "ﬂ°" + t + "¶ß";
	});
}, "encodeEntities"), l0 = /* @__PURE__ */ N(function(e) {
	return e.replace(/ﬂ°°/g, "&#").replace(/ﬂ°/g, "&").replace(/¶ß/g, ";");
}, "decodeEntities"), u0 = /* @__PURE__ */ N((e, t, { counter: n = 0, prefix: r, suffix: i }, a) => a || `${r ? `${r}_` : ""}${e}_${t}_${n}${i ? `_${i}` : ""}`, "getEdgeId");
function d0(e) {
	return e ?? null;
}
function f0(e, t) {
	let n = Math.round(e.x), r = Math.round(e.y), i = t.replace(/(\d+\.\d+)/g, (e) => Math.round(parseFloat(e)).toString());
	return i.includes(n.toString()) || i.includes(r.toString());
}
N(d0, "handleUndefinedAttr"), N(f0, "isLabelCoordinateInPath");
// ../../node_modules/.pnpm/fastdom@1.0.12/node_modules/fastdom/fastdom.js
var p0 = /* @__PURE__ */ n(((e, t, n) => {
	var r;
	(function(e) {
		var n = e.requestAnimationFrame || e.webkitRequestAnimationFrame || e.mozRequestAnimationFrame || e.msRequestAnimationFrame || function(e) {
			return setTimeout(e, 16);
		};
		function i() {
			var t = this;
			t.reads = [], t.writes = [], t.raf = n.bind(e);
		}
		i.prototype = {
			constructor: i,
			runTasks: function(e) {
				for (var t; t = e.shift();) t();
			},
			measure: function(e, t) {
				var n = t ? e.bind(t) : e;
				return this.reads.push(n), a(this), n;
			},
			mutate: function(e, t) {
				var n = t ? e.bind(t) : e;
				return this.writes.push(n), a(this), n;
			},
			clear: function(e) {
				return s(this.reads, e) || s(this.writes, e);
			},
			extend: function(e) {
				if (typeof e != "object") throw Error("expected object");
				var t = Object.create(this);
				return function(e, t) {
					for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
				}(t, e), t.fastdom = this, t.initialize && t.initialize(), t;
			},
			catch: null
		};
		function a(e) {
			e.scheduled || (e.scheduled = !0, e.raf(o.bind(null, e)));
		}
		function o(e) {
			var t = e.writes, n = e.reads, r;
			try {
				n.length, e.runTasks(n), t.length, e.runTasks(t);
			} catch (e) {
				r = e;
			}
			if (e.scheduled = !1, (n.length || t.length) && a(e), r) {
				if (r.message, e.catch) e.catch(r);
				else throw r;
			}
		}
		function s(e, t) {
			var n = e.indexOf(t);
			return !!~n && !!e.splice(n, 1);
		}
		var c = e.fastdom = e.fastdom || new i();
		typeof r == "function" ? r(function() {
			return c;
		}) : typeof t == "object" && (t.exports = c);
	})(typeof window < "u" ? window : n === void 0 ? globalThis : n);
})), 
// ../../node_modules/.pnpm/fastdom@1.0.12/node_modules/fastdom/extensions/fastdom-promised.js
m0 = /* @__PURE__ */ n(((e, t) => {
	var n;
	(function() {
		var e = {
			initialize: function() {
				this._tasks = /* @__PURE__ */ new Map();
			},
			mutate: function(e, t) {
				return r(this, "mutate", e, t);
			},
			measure: function(e, t) {
				return r(this, "measure", e, t);
			},
			clear: function(e) {
				var t = this._tasks, n = t.get(e);
				this.fastdom.clear(n), t.delete(e);
			}
		};
		function r(e, t, n, r) {
			var i = e._tasks, a = e.fastdom, o, s = new Promise(function(e, c) {
				o = a[t](function() {
					i.delete(s);
					try {
						e(r ? n.call(r) : n());
					} catch (e) {
						c(e);
					}
				}, r);
			});
			return i.set(s, o), s;
		}
		(typeof n)[0] == "f" ? n(function() {
			return e;
		}) : (typeof t)[0] == "o" ? t.exports = e : window.fastdomPromised = e;
	})();
})), 
// ../../node_modules/.pnpm/marked@16.4.2/node_modules/marked/lib/marked.esm.js
h0 = /* @__PURE__ */ e(p0(), 1), g0 = /* @__PURE__ */ e(m0(), 1);
function _0() {
	return {
		async: !1,
		breaks: !1,
		extensions: null,
		gfm: !0,
		hooks: null,
		pedantic: !1,
		renderer: null,
		silent: !1,
		tokenizer: null,
		walkTokens: null
	};
}
var v0 = _0();
function y0(e) {
	v0 = e;
}
var b0 = { exec: () => null };
function x0(e, t = "") {
	let n = typeof e == "string" ? e : e.source, r = {
		replace: (e, t) => {
			let i = typeof t == "string" ? t : t.source;
			return i = i.replace(C0.caret, "$1"), n = n.replace(e, i), r;
		},
		getRegex: () => new RegExp(n, t)
	};
	return r;
}
var S0 = (() => {
	try {
		return !0;
	} catch {
		return !1;
	}
})(), C0 = {
	codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm,
	outputLinkReplace: /\\([\[\]])/g,
	indentCodeCompensation: /^(\s+)(?:```)/,
	beginningSpace: /^\s+/,
	endingHash: /#$/,
	startingSpaceChar: /^ /,
	endingSpaceChar: / $/,
	nonSpaceChar: /[^ ]/,
	newLineCharGlobal: /\n/g,
	tabCharGlobal: /\t/g,
	multipleSpaceGlobal: /\s+/g,
	blankLine: /^[ \t]*$/,
	doubleBlankLine: /\n[ \t]*\n[ \t]*$/,
	blockquoteStart: /^ {0,3}>/,
	blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g,
	blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm,
	listReplaceTabs: /^\t+/,
	listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g,
	listIsTask: /^\[[ xX]\] /,
	listReplaceTask: /^\[[ xX]\] +/,
	anyLine: /\n.*\n/,
	hrefBrackets: /^<(.*)>$/,
	tableDelimiter: /[:|]/,
	tableAlignChars: /^\||\| *$/g,
	tableRowBlankLine: /\n[ \t]*$/,
	tableAlignRight: /^ *-+: *$/,
	tableAlignCenter: /^ *:-+: *$/,
	tableAlignLeft: /^ *:-+ *$/,
	startATag: /^<a /i,
	endATag: /^<\/a>/i,
	startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i,
	endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i,
	startAngleBracket: /^</,
	endAngleBracket: />$/,
	pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/,
	unicodeAlphaNumeric: /[\p{L}\p{N}]/u,
	escapeTest: /[&<>"']/,
	escapeReplace: /[&<>"']/g,
	escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
	escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
	unescapeTest: /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/gi,
	caret: /(^|[^\[])\^/g,
	percentDecode: /%25/g,
	findPipe: /\|/g,
	splitPipe: / \|/,
	slashPipe: /\\\|/g,
	carriageReturn: /\r\n|\r/g,
	spaceLine: /^ +$/gm,
	notSpaceStart: /^\S*/,
	endingNewline: /\n$/,
	listItemRegex: (e) => RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),
	nextBulletRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
	hrRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
	fencesBeginRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}(?:\`\`\`|~~~)`),
	headingBeginRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}#`),
	htmlBeginRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}<(?:[a-z].*>|!--)`, "i")
}, w0 = /^(?:[ \t]*(?:\n|$))+/, T0 = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, E0 = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, ev = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, tv = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, nv = /(?:[*+-]|\d{1,9}[.)])/, rv = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, iv = x0(rv).replace(/bull/g, nv).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), av = x0(rv).replace(/bull/g, nv).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), ov = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, sv = /^[^\n]+/, cv = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/, lv = x0(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", cv).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), uv = x0(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, nv).getRegex(), dv = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", fv = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, pv = x0("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", fv).replace("tag", dv).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), mv = x0(ov).replace("hr", ev).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", dv).getRegex(), hv = {
	blockquote: x0(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", mv).getRegex(),
	code: T0,
	def: lv,
	fences: E0,
	heading: tv,
	hr: ev,
	html: pv,
	lheading: iv,
	list: uv,
	newline: w0,
	paragraph: mv,
	table: b0,
	text: sv
}, gv = x0("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", ev).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", dv).getRegex(), _v = {
	...hv,
	lheading: av,
	table: gv,
	paragraph: x0(ov).replace("hr", ev).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", gv).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", dv).getRegex()
}, vv = {
	...hv,
	html: x0("^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:\"[^\"]*\"|'[^']*'|\\s[^'\"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))").replace("comment", fv).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
	def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
	heading: /^(#{1,6})(.*)(?:\n+|$)/,
	fences: b0,
	lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
	paragraph: x0(ov).replace("hr", ev).replace("heading", " *#{1,6} *[^\n]").replace("lheading", iv).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, yv = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, bv = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, xv = /^( {2,}|\\)\n(?!\s*$)/, Sv = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, Cv = /[\p{P}\p{S}]/u, wv = /[\s\p{P}\p{S}]/u, Tv = /[^\s\p{P}\p{S}]/u, Ev = x0(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, wv).getRegex(), ey = /(?!~)[\p{P}\p{S}]/u, ty = /(?!~)[\s\p{P}\p{S}]/u, ny = /(?:[^\s\p{P}\p{S}]|~)/u, ry = x0(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", S0 ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex(), iy = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, ay = x0(iy, "u").replace(/punct/g, Cv).getRegex(), oy = x0(iy, "u").replace(/punct/g, ey).getRegex(), sy = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", cy = x0(sy, "gu").replace(/notPunctSpace/g, Tv).replace(/punctSpace/g, wv).replace(/punct/g, Cv).getRegex(), ly = x0(sy, "gu").replace(/notPunctSpace/g, ny).replace(/punctSpace/g, ty).replace(/punct/g, ey).getRegex(), uy = x0("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, Tv).replace(/punctSpace/g, wv).replace(/punct/g, Cv).getRegex(), dy = x0(/\\(punct)/, "gu").replace(/punct/g, Cv).getRegex(), fy = x0(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), py = x0(fv).replace("(?:-->|$)", "-->").getRegex(), my = x0("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", py).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), hy = /(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+[^`]*?`+(?!`)|[^\[\]\\`])*?/, gy = x0(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", hy).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), _y = x0(/^!?\[(label)\]\[(ref)\]/).replace("label", hy).replace("ref", cv).getRegex(), vy = x0(/^!?\[(ref)\](?:\[\])?/).replace("ref", cv).getRegex(), yy = x0("reflink|nolink(?!\\()", "g").replace("reflink", _y).replace("nolink", vy).getRegex(), by = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/, xy = {
	_backpedal: b0,
	anyPunctuation: dy,
	autolink: fy,
	blockSkip: ry,
	br: xv,
	code: bv,
	del: b0,
	emStrongLDelim: ay,
	emStrongRDelimAst: cy,
	emStrongRDelimUnd: uy,
	escape: yv,
	link: gy,
	nolink: vy,
	punctuation: Ev,
	reflink: _y,
	reflinkSearch: yy,
	tag: my,
	text: Sv,
	url: b0
}, Sy = {
	...xy,
	link: x0(/^!?\[(label)\]\((.*?)\)/).replace("label", hy).getRegex(),
	reflink: x0(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", hy).getRegex()
}, Cy = {
	...xy,
	emStrongRDelimAst: ly,
	emStrongLDelim: oy,
	url: x0(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol", by).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
	_backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
	del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,
	text: x0(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol", by).getRegex()
}, wy = {
	...Cy,
	br: x0(xv).replace("{2,}", "*").getRegex(),
	text: x0(Cy.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, Ty = {
	normal: hv,
	gfm: _v,
	pedantic: vv
}, Ey = {
	normal: xy,
	gfm: Cy,
	breaks: wy,
	pedantic: Sy
}, e2 = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}, t2 = (e) => e2[e];
function n2(e, t) {
	if (t) {
		if (C0.escapeTest.test(e)) return e.replace(C0.escapeReplace, t2);
	} else if (C0.escapeTestNoEncode.test(e)) return e.replace(C0.escapeReplaceNoEncode, t2);
	return e;
}
function r2(e) {
	try {
		e = encodeURI(e).replace(C0.percentDecode, "%");
	} catch {
		return null;
	}
	return e;
}
function i2(e, t) {
	let n = e.replace(C0.findPipe, (e, t, n) => {
		let r = !1, i = t;
		for (; --i >= 0 && n[i] === "\\";) r = !r;
		return r ? "|" : " |";
	}).split(C0.splitPipe), r = 0;
	if (n[0].trim() || n.shift(), n.length > 0 && !n.at(-1)?.trim() && n.pop(), t) {
		if (n.length > t) n.splice(t);
		else for (; n.length < t;) n.push("");
	}
	for (; r < n.length; r++) n[r] = n[r].trim().replace(C0.slashPipe, "|");
	return n;
}
function a2(e, t, n) {
	let r = e.length;
	if (r === 0) return "";
	let i = 0;
	for (; i < r;) {
		let a = e.charAt(r - i - 1);
		if (a === t && !n) i++;
		else if (a !== t && n) i++;
		else break;
	}
	return e.slice(0, r - i);
}
function o2(e, t, n, r, i) {
	let a = t.href, o = t.title || null, s = e[1].replace(i.other.outputLinkReplace, "$1");
	r.state.inLink = !0;
	let c = {
		type: e[0].charAt(0) === "!" ? "image" : "link",
		raw: n,
		href: a,
		title: o,
		text: s,
		tokens: r.inlineTokens(s)
	};
	return r.state.inLink = !1, c;
}
var s2 = class {
	options;
	rules;
	lexer;
	constructor(e) {
		this.options = e || v0;
	}
	space(e) {
		let t = this.rules.block.newline.exec(e);
		if (t && t[0].length > 0) return {
			type: "space",
			raw: t[0]
		};
	}
	code(e) {
		let t = this.rules.block.code.exec(e);
		if (t) {
			let e = t[0].replace(this.rules.other.codeRemoveIndent, "");
			return {
				type: "code",
				raw: t[0],
				codeBlockStyle: "indented",
				text: this.options.pedantic ? e : a2(e, "\n")
			};
		}
	}
	fences(e) {
		let t = this.rules.block.fences.exec(e);
		if (t) {
			let e = t[0], n = function(e, t, n) {
				let r = e.match(n.other.indentCodeCompensation);
				if (r === null) return t;
				let i = r[1];
				return t.split("\n").map((e) => {
					let t = e.match(n.other.beginningSpace);
					if (t === null) return e;
					let [r] = t;
					return r.length >= i.length ? e.slice(i.length) : e;
				}).join("\n");
			}(e, t[3] || "", this.rules);
			return {
				type: "code",
				raw: e,
				lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2],
				text: n
			};
		}
	}
	heading(e) {
		let t = this.rules.block.heading.exec(e);
		if (t) {
			let e = t[2].trim();
			if (this.rules.other.endingHash.test(e)) {
				let t = a2(e, "#");
				(this.options.pedantic || !t || this.rules.other.endingSpaceChar.test(t)) && (e = t.trim());
			}
			return {
				type: "heading",
				raw: t[0],
				depth: t[1].length,
				text: e,
				tokens: this.lexer.inline(e)
			};
		}
	}
	hr(e) {
		let t = this.rules.block.hr.exec(e);
		if (t) return {
			type: "hr",
			raw: a2(t[0], "\n")
		};
	}
	blockquote(e) {
		let t = this.rules.block.blockquote.exec(e);
		if (t) {
			let e = a2(t[0], "\n").split("\n"), n = "", r = "", i = [];
			for (; e.length > 0;) {
				let t = !1, a = [], o = 0;
				for (; o < e.length; o++) if (this.rules.other.blockquoteStart.test(e[o])) a.push(e[o]), t = !0;
				else if (!t) a.push(e[o]);
				else break;
				e = e.slice(o);
				let s = a.join("\n"), c = s.replace(this.rules.other.blockquoteSetextReplace, "\n    $1").replace(this.rules.other.blockquoteSetextReplace2, "");
				n = n ? `${n}
${s}` : s, r = r ? `${r}
${c}` : c;
				let l = this.lexer.state.top;
				if (this.lexer.state.top = !0, this.lexer.blockTokens(c, i, !0), this.lexer.state.top = l, e.length === 0) break;
				let u = i.at(-1);
				if (u?.type === "code") break;
				if (u?.type === "blockquote") {
					let t = u.raw + "\n" + e.join("\n"), a = this.blockquote(t);
					i[i.length - 1] = a, n = n.substring(0, n.length - u.raw.length) + a.raw, r = r.substring(0, r.length - u.text.length) + a.text;
					break;
				}
				if (u?.type === "list") {
					let t = u.raw + "\n" + e.join("\n"), a = this.list(t);
					i[i.length - 1] = a, n = n.substring(0, n.length - u.raw.length) + a.raw, r = r.substring(0, r.length - u.raw.length) + a.raw, e = t.substring(i.at(-1).raw.length).split("\n");
				}
			}
			return {
				type: "blockquote",
				raw: n,
				tokens: i,
				text: r
			};
		}
	}
	list(e) {
		let t = this.rules.block.list.exec(e);
		if (t) {
			let n = t[1].trim(), r = n.length > 1, i = {
				type: "list",
				raw: "",
				ordered: r,
				start: r ? +n.slice(0, -1) : "",
				loose: !1,
				items: []
			};
			n = r ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = r ? n : "[*+-]");
			let a = this.rules.other.listItemRegex(n), o = !1;
			for (; e;) {
				let n = !1, r = "", s = "";
				if (!(t = a.exec(e)) || this.rules.block.hr.test(e)) break;
				r = t[0], e = e.substring(r.length);
				let c = t[2].split("\n", 1)[0].replace(this.rules.other.listReplaceTabs, (e) => " ".repeat(3 * e.length)), l = e.split("\n", 1)[0], u = !c.trim(), d = 0;
				if (this.options.pedantic ? (d = 2, s = c.trimStart()) : u ? d = t[1].length + 1 : (d = t[2].search(this.rules.other.nonSpaceChar), d = d > 4 ? 1 : d, s = c.slice(d), d += t[1].length), u && this.rules.other.blankLine.test(l) && (r += l + "\n", e = e.substring(l.length + 1), n = !0), !n) {
					let t = this.rules.other.nextBulletRegex(d), n = this.rules.other.hrRegex(d), i = this.rules.other.fencesBeginRegex(d), a = this.rules.other.headingBeginRegex(d), o = this.rules.other.htmlBeginRegex(d);
					for (; e;) {
						let f = e.split("\n", 1)[0], p;
						if (l = f, this.options.pedantic ? (l = l.replace(this.rules.other.listReplaceNesting, "  "), p = l) : p = l.replace(this.rules.other.tabCharGlobal, "    "), i.test(l) || a.test(l) || o.test(l) || t.test(l) || n.test(l)) break;
						if (p.search(this.rules.other.nonSpaceChar) >= d || !l.trim()) s += "\n" + p.slice(d);
						else {
							if (u || c.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || i.test(c) || a.test(c) || n.test(c)) break;
							s += "\n" + l;
						}
						!u && !l.trim() && (u = !0), r += f + "\n", e = e.substring(f.length + 1), c = p.slice(d);
					}
				}
				i.loose || (o ? i.loose = !0 : this.rules.other.doubleBlankLine.test(r) && (o = !0));
				let f = null, p;
				this.options.gfm && (f = this.rules.other.listIsTask.exec(s)) && (p = f[0] !== "[ ] ", s = s.replace(this.rules.other.listReplaceTask, "")), i.items.push({
					type: "list_item",
					raw: r,
					task: !!f,
					checked: p,
					loose: !1,
					text: s,
					tokens: []
				}), i.raw += r;
			}
			let s = i.items.at(-1);
			if (s) s.raw = s.raw.trimEnd(), s.text = s.text.trimEnd();
			else return;
			i.raw = i.raw.trimEnd();
			for (let e = 0; e < i.items.length; e++) if (this.lexer.state.top = !1, i.items[e].tokens = this.lexer.blockTokens(i.items[e].text, []), !i.loose) {
				let t = i.items[e].tokens.filter((e) => e.type === "space");
				i.loose = t.length > 0 && t.some((e) => this.rules.other.anyLine.test(e.raw));
			}
			if (i.loose) for (let e = 0; e < i.items.length; e++) i.items[e].loose = !0;
			return i;
		}
	}
	html(e) {
		let t = this.rules.block.html.exec(e);
		if (t) return {
			type: "html",
			block: !0,
			raw: t[0],
			pre: t[1] === "pre" || t[1] === "script" || t[1] === "style",
			text: t[0]
		};
	}
	def(e) {
		let t = this.rules.block.def.exec(e);
		if (t) {
			let e = t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), n = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", r = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
			return {
				type: "def",
				tag: e,
				raw: t[0],
				href: n,
				title: r
			};
		}
	}
	table(e) {
		let t = this.rules.block.table.exec(e);
		if (!t || !this.rules.other.tableDelimiter.test(t[2])) return;
		let n = i2(t[1]), r = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), i = t[3]?.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split("\n") : [], a = {
			type: "table",
			raw: t[0],
			header: [],
			align: [],
			rows: []
		};
		if (n.length === r.length) {
			for (let e of r) this.rules.other.tableAlignRight.test(e) ? a.align.push("right") : this.rules.other.tableAlignCenter.test(e) ? a.align.push("center") : this.rules.other.tableAlignLeft.test(e) ? a.align.push("left") : a.align.push(null);
			for (let e = 0; e < n.length; e++) a.header.push({
				text: n[e],
				tokens: this.lexer.inline(n[e]),
				header: !0,
				align: a.align[e]
			});
			for (let e of i) a.rows.push(i2(e, a.header.length).map((e, t) => ({
				text: e,
				tokens: this.lexer.inline(e),
				header: !1,
				align: a.align[t]
			})));
			return a;
		}
	}
	lheading(e) {
		let t = this.rules.block.lheading.exec(e);
		if (t) return {
			type: "heading",
			raw: t[0],
			depth: t[2].charAt(0) === "=" ? 1 : 2,
			text: t[1],
			tokens: this.lexer.inline(t[1])
		};
	}
	paragraph(e) {
		let t = this.rules.block.paragraph.exec(e);
		if (t) {
			let e = t[1].charAt(t[1].length - 1) === "\n" ? t[1].slice(0, -1) : t[1];
			return {
				type: "paragraph",
				raw: t[0],
				text: e,
				tokens: this.lexer.inline(e)
			};
		}
	}
	text(e) {
		let t = this.rules.block.text.exec(e);
		if (t) return {
			type: "text",
			raw: t[0],
			text: t[0],
			tokens: this.lexer.inline(t[0])
		};
	}
	escape(e) {
		let t = this.rules.inline.escape.exec(e);
		if (t) return {
			type: "escape",
			raw: t[0],
			text: t[1]
		};
	}
	tag(e) {
		let t = this.rules.inline.tag.exec(e);
		if (t) return !this.lexer.state.inLink && this.rules.other.startATag.test(t[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(t[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t[0]) && (this.lexer.state.inRawBlock = !1), {
			type: "html",
			raw: t[0],
			inLink: this.lexer.state.inLink,
			inRawBlock: this.lexer.state.inRawBlock,
			block: !1,
			text: t[0]
		};
	}
	link(e) {
		let t = this.rules.inline.link.exec(e);
		if (t) {
			let e = t[2].trim();
			if (!this.options.pedantic && this.rules.other.startAngleBracket.test(e)) {
				if (!this.rules.other.endAngleBracket.test(e)) return;
				let t = a2(e.slice(0, -1), "\\");
				if ((e.length - t.length) % 2 == 0) return;
			} else {
				let e = function(e, t) {
					if (e.indexOf(t[1]) === -1) return -1;
					let n = 0;
					for (let r = 0; r < e.length; r++) if (e[r] === "\\") r++;
					else if (e[r] === t[0]) n++;
					else if (e[r] === t[1] && --n < 0) return r;
					return n > 0 ? -2 : -1;
				}(t[2], "()");
				if (e === -2) return;
				if (e > -1) {
					let n = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + e;
					t[2] = t[2].substring(0, e), t[0] = t[0].substring(0, n).trim(), t[3] = "";
				}
			}
			let n = t[2], r = "";
			if (this.options.pedantic) {
				let e = this.rules.other.pedanticHrefTitle.exec(n);
				e && (n = e[1], r = e[3]);
			} else r = t[3] ? t[3].slice(1, -1) : "";
			return n = n.trim(), this.rules.other.startAngleBracket.test(n) && (n = this.options.pedantic && !this.rules.other.endAngleBracket.test(e) ? n.slice(1) : n.slice(1, -1)), o2(t, {
				href: n && n.replace(this.rules.inline.anyPunctuation, "$1"),
				title: r && r.replace(this.rules.inline.anyPunctuation, "$1")
			}, t[0], this.lexer, this.rules);
		}
	}
	reflink(e, t) {
		let n;
		if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
			let e = t[(n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " ").toLowerCase()];
			if (!e) {
				let e = n[0].charAt(0);
				return {
					type: "text",
					raw: e,
					text: e
				};
			}
			return o2(n, e, n[0], this.lexer, this.rules);
		}
	}
	emStrong(e, t, n = "") {
		let r = this.rules.inline.emStrongLDelim.exec(e);
		if (!(!r || r[3] && n.match(this.rules.other.unicodeAlphaNumeric)) && (!(r[1] || r[2]) || !n || this.rules.inline.punctuation.exec(n))) {
			let n = [...r[0]].length - 1, i, a, o = n, s = 0, c = r[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
			for (c.lastIndex = 0, t = t.slice(-1 * e.length + n); (r = c.exec(t)) != null;) {
				if (!(i = r[1] || r[2] || r[3] || r[4] || r[5] || r[6])) continue;
				if (a = [...i].length, r[3] || r[4]) {
					o += a;
					continue;
				}
				if ((r[5] || r[6]) && n % 3 && !((n + a) % 3)) {
					s += a;
					continue;
				}
				if ((o -= a) > 0) continue;
				a = Math.min(a, a + o + s);
				let t = [...r[0]][0].length, c = e.slice(0, n + r.index + t + a);
				if (Math.min(n, a) % 2) {
					let e = c.slice(1, -1);
					return {
						type: "em",
						raw: c,
						text: e,
						tokens: this.lexer.inlineTokens(e)
					};
				}
				let l = c.slice(2, -2);
				return {
					type: "strong",
					raw: c,
					text: l,
					tokens: this.lexer.inlineTokens(l)
				};
			}
		}
	}
	codespan(e) {
		let t = this.rules.inline.code.exec(e);
		if (t) {
			let e = t[2].replace(this.rules.other.newLineCharGlobal, " "), n = this.rules.other.nonSpaceChar.test(e), r = this.rules.other.startingSpaceChar.test(e) && this.rules.other.endingSpaceChar.test(e);
			return n && r && (e = e.substring(1, e.length - 1)), {
				type: "codespan",
				raw: t[0],
				text: e
			};
		}
	}
	br(e) {
		let t = this.rules.inline.br.exec(e);
		if (t) return {
			type: "br",
			raw: t[0]
		};
	}
	del(e) {
		let t = this.rules.inline.del.exec(e);
		if (t) return {
			type: "del",
			raw: t[0],
			text: t[2],
			tokens: this.lexer.inlineTokens(t[2])
		};
	}
	autolink(e) {
		let t = this.rules.inline.autolink.exec(e);
		if (t) {
			let e, n;
			return t[2] === "@" ? (e = t[1], n = "mailto:" + e) : (e = t[1], n = e), {
				type: "link",
				raw: t[0],
				text: e,
				href: n,
				tokens: [{
					type: "text",
					raw: e,
					text: e
				}]
			};
		}
	}
	url(e) {
		let t;
		if (t = this.rules.inline.url.exec(e)) {
			let e, n;
			if (t[2] === "@") e = t[0], n = "mailto:" + e;
			else {
				let r;
				do
					r = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
				while (r !== t[0]);
				e = t[0], n = t[1] === "www." ? "http://" + t[0] : t[0];
			}
			return {
				type: "link",
				raw: t[0],
				text: e,
				href: n,
				tokens: [{
					type: "text",
					raw: e,
					text: e
				}]
			};
		}
	}
	inlineText(e) {
		let t = this.rules.inline.text.exec(e);
		if (t) {
			let e = this.lexer.state.inRawBlock;
			return {
				type: "text",
				raw: t[0],
				text: t[0],
				escaped: e
			};
		}
	}
}, c2 = class e {
	tokens;
	options;
	state;
	tokenizer;
	inlineQueue;
	constructor(e) {
		this.tokens = [], this.tokens.links = Object.create(null), this.options = e || v0, this.options.tokenizer = this.options.tokenizer || new s2(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
			inLink: !1,
			inRawBlock: !1,
			top: !0
		};
		let t = {
			other: C0,
			block: Ty.normal,
			inline: Ey.normal
		};
		this.options.pedantic ? (t.block = Ty.pedantic, t.inline = Ey.pedantic) : this.options.gfm && (t.block = Ty.gfm, t.inline = this.options.breaks ? Ey.breaks : Ey.gfm), this.tokenizer.rules = t;
	}
	static get rules() {
		return {
			block: Ty,
			inline: Ey
		};
	}
	static lex(t, n) {
		return new e(n).lex(t);
	}
	static lexInline(t, n) {
		return new e(n).inlineTokens(t);
	}
	lex(e) {
		e = e.replace(C0.carriageReturn, "\n"), this.blockTokens(e, this.tokens);
		for (let e = 0; e < this.inlineQueue.length; e++) {
			let t = this.inlineQueue[e];
			this.inlineTokens(t.src, t.tokens);
		}
		return this.inlineQueue = [], this.tokens;
	}
	blockTokens(e, t = [], n = !1) {
		for (this.options.pedantic && (e = e.replace(C0.tabCharGlobal, "    ").replace(C0.spaceLine, "")); e;) {
			let r;
			if (this.options.extensions?.block?.some((n) => (r = n.call({ lexer: this }, e, t)) ? (e = e.substring(r.raw.length), t.push(r), !0) : !1)) continue;
			if (r = this.tokenizer.space(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				r.raw.length === 1 && n !== void 0 ? n.raw += "\n" : t.push(r);
				continue;
			}
			if (r = this.tokenizer.code(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				n?.type === "paragraph" || n?.type === "text" ? (n.raw += (n.raw.endsWith("\n") ? "" : "\n") + r.raw, n.text += "\n" + r.text, this.inlineQueue.at(-1).src = n.text) : t.push(r);
				continue;
			}
			if ((r = this.tokenizer.fences(e)) || (r = this.tokenizer.heading(e)) || (r = this.tokenizer.hr(e)) || (r = this.tokenizer.blockquote(e)) || (r = this.tokenizer.list(e)) || (r = this.tokenizer.html(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			if (r = this.tokenizer.def(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				n?.type === "paragraph" || n?.type === "text" ? (n.raw += (n.raw.endsWith("\n") ? "" : "\n") + r.raw, n.text += "\n" + r.raw, this.inlineQueue.at(-1).src = n.text) : this.tokens.links[r.tag] || (this.tokens.links[r.tag] = {
					href: r.href,
					title: r.title
				}, t.push(r));
				continue;
			}
			if ((r = this.tokenizer.table(e)) || (r = this.tokenizer.lheading(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			let i = e;
			if (this.options.extensions?.startBlock) {
				let t = 1 / 0, n = e.slice(1), r;
				this.options.extensions.startBlock.forEach((e) => {
					typeof (r = e.call({ lexer: this }, n)) == "number" && r >= 0 && (t = Math.min(t, r));
				}), t < 1 / 0 && t >= 0 && (i = e.substring(0, t + 1));
			}
			if (this.state.top && (r = this.tokenizer.paragraph(i))) {
				let a = t.at(-1);
				n && a?.type === "paragraph" ? (a.raw += (a.raw.endsWith("\n") ? "" : "\n") + r.raw, a.text += "\n" + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = a.text) : t.push(r), n = i.length !== e.length, e = e.substring(r.raw.length);
			} else if (r = this.tokenizer.text(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				n?.type === "text" ? (n.raw += (n.raw.endsWith("\n") ? "" : "\n") + r.raw, n.text += "\n" + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = n.text) : t.push(r);
			} else if (e) {
				let t = "Infinite loop on byte: " + e.charCodeAt(0);
				if (this.options.silent) {
					console.error(t);
					break;
				}
				throw Error(t);
			}
		}
		return this.state.top = !0, t;
	}
	inline(e, t = []) {
		return this.inlineQueue.push({
			src: e,
			tokens: t
		}), t;
	}
	inlineTokens(e, t = []) {
		let n = e, r = null, i;
		if (this.tokens.links) {
			let e = Object.keys(this.tokens.links);
			if (e.length > 0) for (; (r = this.tokenizer.rules.inline.reflinkSearch.exec(n)) != null;) e.includes(r[0].slice(r[0].lastIndexOf("[") + 1, -1)) && (n = n.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + n.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
		}
		for (; (r = this.tokenizer.rules.inline.anyPunctuation.exec(n)) != null;) n = n.slice(0, r.index) + "++" + n.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
		for (; (r = this.tokenizer.rules.inline.blockSkip.exec(n)) != null;) i = r[2] ? r[2].length : 0, n = n.slice(0, r.index + i) + "[" + "a".repeat(r[0].length - i - 2) + "]" + n.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
		n = this.options.hooks?.emStrongMask?.call({ lexer: this }, n) ?? n;
		let a = !1, o = "";
		for (; e;) {
			a || (o = ""), a = !1;
			let r;
			if (this.options.extensions?.inline?.some((n) => (r = n.call({ lexer: this }, e, t)) ? (e = e.substring(r.raw.length), t.push(r), !0) : !1)) continue;
			if ((r = this.tokenizer.escape(e)) || (r = this.tokenizer.tag(e)) || (r = this.tokenizer.link(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			if (r = this.tokenizer.reflink(e, this.tokens.links)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				r.type === "text" && n?.type === "text" ? (n.raw += r.raw, n.text += r.text) : t.push(r);
				continue;
			}
			if ((r = this.tokenizer.emStrong(e, n, o)) || (r = this.tokenizer.codespan(e)) || (r = this.tokenizer.br(e)) || (r = this.tokenizer.del(e)) || (r = this.tokenizer.autolink(e)) || !this.state.inLink && (r = this.tokenizer.url(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			let i = e;
			if (this.options.extensions?.startInline) {
				let t = 1 / 0, n = e.slice(1), r;
				this.options.extensions.startInline.forEach((e) => {
					typeof (r = e.call({ lexer: this }, n)) == "number" && r >= 0 && (t = Math.min(t, r));
				}), t < 1 / 0 && t >= 0 && (i = e.substring(0, t + 1));
			}
			if (r = this.tokenizer.inlineText(i)) {
				e = e.substring(r.raw.length), r.raw.slice(-1) !== "_" && (o = r.raw.slice(-1)), a = !0;
				let n = t.at(-1);
				n?.type === "text" ? (n.raw += r.raw, n.text += r.text) : t.push(r);
			} else if (e) {
				let t = "Infinite loop on byte: " + e.charCodeAt(0);
				if (this.options.silent) {
					console.error(t);
					break;
				}
				throw Error(t);
			}
		}
		return t;
	}
}, l2 = class {
	options;
	parser;
	constructor(e) {
		this.options = e || v0;
	}
	space(e) {
		return "";
	}
	code({ text: e, lang: t, escaped: n }) {
		let r = (t || "").match(C0.notSpaceStart)?.[0], i = e.replace(C0.endingNewline, "") + "\n";
		return r ? "<pre><code class=\"language-" + n2(r) + "\">" + (n ? i : n2(i, !0)) + "</code></pre>\n" : "<pre><code>" + (n ? i : n2(i, !0)) + "</code></pre>\n";
	}
	blockquote({ tokens: e }) {
		return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
	}
	html({ text: e }) {
		return e;
	}
	def(e) {
		return "";
	}
	heading({ tokens: e, depth: t }) {
		return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
	}
	hr(e) {
		return "<hr>\n";
	}
	list(e) {
		let t = e.ordered, n = e.start, r = "";
		for (let t = 0; t < e.items.length; t++) {
			let n = e.items[t];
			r += this.listitem(n);
		}
		let i = t ? "ol" : "ul", a = t && n !== 1 ? " start=\"" + n + "\"" : "";
		return "<" + i + a + ">\n" + r + "</" + i + ">\n";
	}
	listitem(e) {
		let t = "";
		if (e.task) {
			let n = this.checkbox({ checked: !!e.checked });
			e.loose ? e.tokens[0]?.type === "paragraph" ? (e.tokens[0].text = n + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = n + " " + n2(e.tokens[0].tokens[0].text), e.tokens[0].tokens[0].escaped = !0)) : e.tokens.unshift({
				type: "text",
				raw: n + " ",
				text: n + " ",
				escaped: !0
			}) : t += n + " ";
		}
		return t += this.parser.parse(e.tokens, !!e.loose), `<li>${t}</li>
`;
	}
	checkbox({ checked: e }) {
		return "<input " + (e ? "checked=\"\" " : "") + "disabled=\"\" type=\"checkbox\">";
	}
	paragraph({ tokens: e }) {
		return `<p>${this.parser.parseInline(e)}</p>
`;
	}
	table(e) {
		let t = "", n = "";
		for (let t = 0; t < e.header.length; t++) n += this.tablecell(e.header[t]);
		t += this.tablerow({ text: n });
		let r = "";
		for (let t = 0; t < e.rows.length; t++) {
			let i = e.rows[t];
			n = "";
			for (let e = 0; e < i.length; e++) n += this.tablecell(i[e]);
			r += this.tablerow({ text: n });
		}
		return r &&= `<tbody>${r}</tbody>`, "<table>\n<thead>\n" + t + "</thead>\n" + r + "</table>\n";
	}
	tablerow({ text: e }) {
		return `<tr>
${e}</tr>
`;
	}
	tablecell(e) {
		let t = this.parser.parseInline(e.tokens), n = e.header ? "th" : "td";
		return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
`;
	}
	strong({ tokens: e }) {
		return `<strong>${this.parser.parseInline(e)}</strong>`;
	}
	em({ tokens: e }) {
		return `<em>${this.parser.parseInline(e)}</em>`;
	}
	codespan({ text: e }) {
		return `<code>${n2(e, !0)}</code>`;
	}
	br(e) {
		return "<br>";
	}
	del({ tokens: e }) {
		return `<del>${this.parser.parseInline(e)}</del>`;
	}
	link({ href: e, title: t, tokens: n }) {
		let r = this.parser.parseInline(n), i = r2(e);
		if (i === null) return r;
		e = i;
		let a = "<a href=\"" + e + "\"";
		return t && (a += " title=\"" + n2(t) + "\""), a += ">" + r + "</a>";
	}
	image({ href: e, title: t, text: n, tokens: r }) {
		r && (n = this.parser.parseInline(r, this.parser.textRenderer));
		let i = r2(e);
		if (i === null) return n2(n);
		e = i;
		let a = `<img src="${e}" alt="${n}"`;
		return t && (a += ` title="${n2(t)}"`), a += ">";
	}
	text(e) {
		return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : n2(e.text);
	}
}, u2 = class {
	strong({ text: e }) {
		return e;
	}
	em({ text: e }) {
		return e;
	}
	codespan({ text: e }) {
		return e;
	}
	del({ text: e }) {
		return e;
	}
	html({ text: e }) {
		return e;
	}
	text({ text: e }) {
		return e;
	}
	link({ text: e }) {
		return "" + e;
	}
	image({ text: e }) {
		return "" + e;
	}
	br() {
		return "";
	}
}, d2 = class e {
	options;
	renderer;
	textRenderer;
	constructor(e) {
		this.options = e || v0, this.options.renderer = this.options.renderer || new l2(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new u2();
	}
	static parse(t, n) {
		return new e(n).parse(t);
	}
	static parseInline(t, n) {
		return new e(n).parseInline(t);
	}
	parse(e, t = !0) {
		let n = "";
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (this.options.extensions?.renderers?.[i.type]) {
				let e = this.options.extensions.renderers[i.type].call({ parser: this }, i);
				if (e !== !1 || ![
					"space",
					"hr",
					"heading",
					"code",
					"table",
					"blockquote",
					"list",
					"html",
					"def",
					"paragraph",
					"text"
				].includes(i.type)) {
					n += e || "";
					continue;
				}
			}
			switch (i.type) {
				case "space":
					n += this.renderer.space(i);
					continue;
				case "hr":
					n += this.renderer.hr(i);
					continue;
				case "heading":
					n += this.renderer.heading(i);
					continue;
				case "code":
					n += this.renderer.code(i);
					continue;
				case "table":
					n += this.renderer.table(i);
					continue;
				case "blockquote":
					n += this.renderer.blockquote(i);
					continue;
				case "list":
					n += this.renderer.list(i);
					continue;
				case "html":
					n += this.renderer.html(i);
					continue;
				case "def":
					n += this.renderer.def(i);
					continue;
				case "paragraph":
					n += this.renderer.paragraph(i);
					continue;
				case "text": {
					let a = i, o = this.renderer.text(a);
					for (; r + 1 < e.length && e[r + 1].type === "text";) a = e[++r], o += "\n" + this.renderer.text(a);
					n += t ? this.renderer.paragraph({
						type: "paragraph",
						raw: o,
						text: o,
						tokens: [{
							type: "text",
							raw: o,
							text: o,
							escaped: !0
						}]
					}) : o;
					continue;
				}
				default: {
					let e = "Token with \"" + i.type + "\" type was not found.";
					if (this.options.silent) return console.error(e), "";
					throw Error(e);
				}
			}
		}
		return n;
	}
	parseInline(e, t = this.renderer) {
		let n = "";
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (this.options.extensions?.renderers?.[i.type]) {
				let e = this.options.extensions.renderers[i.type].call({ parser: this }, i);
				if (e !== !1 || ![
					"escape",
					"html",
					"link",
					"image",
					"strong",
					"em",
					"codespan",
					"br",
					"del",
					"text"
				].includes(i.type)) {
					n += e || "";
					continue;
				}
			}
			switch (i.type) {
				case "escape":
					n += t.text(i);
					break;
				case "html":
					n += t.html(i);
					break;
				case "link":
					n += t.link(i);
					break;
				case "image":
					n += t.image(i);
					break;
				case "strong":
					n += t.strong(i);
					break;
				case "em":
					n += t.em(i);
					break;
				case "codespan":
					n += t.codespan(i);
					break;
				case "br":
					n += t.br(i);
					break;
				case "del":
					n += t.del(i);
					break;
				case "text":
					n += t.text(i);
					break;
				default: {
					let e = "Token with \"" + i.type + "\" type was not found.";
					if (this.options.silent) return console.error(e), "";
					throw Error(e);
				}
			}
		}
		return n;
	}
}, f2 = class {
	options;
	block;
	constructor(e) {
		this.options = e || v0;
	}
	static passThroughHooks = /* @__PURE__ */ new Set([
		"preprocess",
		"postprocess",
		"processAllTokens",
		"emStrongMask"
	]);
	static passThroughHooksRespectAsync = /* @__PURE__ */ new Set([
		"preprocess",
		"postprocess",
		"processAllTokens"
	]);
	preprocess(e) {
		return e;
	}
	postprocess(e) {
		return e;
	}
	processAllTokens(e) {
		return e;
	}
	emStrongMask(e) {
		return e;
	}
	provideLexer() {
		return this.block ? c2.lex : c2.lexInline;
	}
	provideParser() {
		return this.block ? d2.parse : d2.parseInline;
	}
}, p2 = new class {
	defaults = _0();
	options = this.setOptions;
	parse = this.parseMarkdown(!0);
	parseInline = this.parseMarkdown(!1);
	Parser = d2;
	Renderer = l2;
	TextRenderer = u2;
	Lexer = c2;
	Tokenizer = s2;
	Hooks = f2;
	constructor(...e) {
		this.use(...e);
	}
	walkTokens(e, t) {
		let n = [];
		for (let r of e) switch (n = n.concat(t.call(this, r)), r.type) {
			case "table": {
				let e = r;
				for (let r of e.header) n = n.concat(this.walkTokens(r.tokens, t));
				for (let r of e.rows) for (let e of r) n = n.concat(this.walkTokens(e.tokens, t));
				break;
			}
			case "list": {
				let e = r;
				n = n.concat(this.walkTokens(e.items, t));
				break;
			}
			default: {
				let e = r;
				this.defaults.extensions?.childTokens?.[e.type] ? this.defaults.extensions.childTokens[e.type].forEach((r) => {
					let i = e[r].flat(1 / 0);
					n = n.concat(this.walkTokens(i, t));
				}) : e.tokens && (n = n.concat(this.walkTokens(e.tokens, t)));
			}
		}
		return n;
	}
	use(...e) {
		let t = this.defaults.extensions || {
			renderers: {},
			childTokens: {}
		};
		return e.forEach((e) => {
			let n = { ...e };
			if (n.async = this.defaults.async || n.async || !1, e.extensions && (e.extensions.forEach((e) => {
				if (!e.name) throw Error("extension name required");
				if ("renderer" in e) {
					let n = t.renderers[e.name];
					n ? t.renderers[e.name] = function(...t) {
						let r = e.renderer.apply(this, t);
						return r === !1 && (r = n.apply(this, t)), r;
					} : t.renderers[e.name] = e.renderer;
				}
				if ("tokenizer" in e) {
					if (!e.level || e.level !== "block" && e.level !== "inline") throw Error("extension level must be 'block' or 'inline'");
					let n = t[e.level];
					n ? n.unshift(e.tokenizer) : t[e.level] = [e.tokenizer], e.start && (e.level === "block" ? t.startBlock ? t.startBlock.push(e.start) : t.startBlock = [e.start] : e.level === "inline" && (t.startInline ? t.startInline.push(e.start) : t.startInline = [e.start]));
				}
				"childTokens" in e && e.childTokens && (t.childTokens[e.name] = e.childTokens);
			}), n.extensions = t), e.renderer) {
				let t = this.defaults.renderer || new l2(this.defaults);
				for (let n in e.renderer) {
					if (!(n in t)) throw Error(`renderer '${n}' does not exist`);
					if (["options", "parser"].includes(n)) continue;
					let r = n, i = e.renderer[r], a = t[r];
					t[r] = (...e) => {
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n || "";
					};
				}
				n.renderer = t;
			}
			if (e.tokenizer) {
				let t = this.defaults.tokenizer || new s2(this.defaults);
				for (let n in e.tokenizer) {
					if (!(n in t)) throw Error(`tokenizer '${n}' does not exist`);
					if ([
						"options",
						"rules",
						"lexer"
					].includes(n)) continue;
					let r = n, i = e.tokenizer[r], a = t[r];
					t[r] = (...e) => {
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n;
					};
				}
				n.tokenizer = t;
			}
			if (e.hooks) {
				let t = this.defaults.hooks || new f2();
				for (let n in e.hooks) {
					if (!(n in t)) throw Error(`hook '${n}' does not exist`);
					if (["options", "block"].includes(n)) continue;
					let r = n, i = e.hooks[r], a = t[r];
					t[r] = f2.passThroughHooks.has(n) ? (e) => {
						if (this.defaults.async && f2.passThroughHooksRespectAsync.has(n)) return (async () => {
							let n = await i.call(t, e);
							return a.call(t, n);
						})();
						let r = i.call(t, e);
						return a.call(t, r);
					} : (...e) => {
						if (this.defaults.async) return (async () => {
							let n = await i.apply(t, e);
							return n === !1 && (n = await a.apply(t, e)), n;
						})();
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n;
					};
				}
				n.hooks = t;
			}
			if (e.walkTokens) {
				let t = this.defaults.walkTokens, r = e.walkTokens;
				n.walkTokens = function(e) {
					let n = [];
					return n.push(r.call(this, e)), t && (n = n.concat(t.call(this, e))), n;
				};
			}
			this.defaults = {
				...this.defaults,
				...n
			};
		}), this;
	}
	setOptions(e) {
		return this.defaults = {
			...this.defaults,
			...e
		}, this;
	}
	lexer(e, t) {
		return c2.lex(e, t ?? this.defaults);
	}
	parser(e, t) {
		return d2.parse(e, t ?? this.defaults);
	}
	parseMarkdown(e) {
		return (t, n) => {
			let r = { ...n }, i = {
				...this.defaults,
				...r
			}, a = this.onError(!!i.silent, !!i.async);
			if (this.defaults.async === !0 && r.async === !1) return a(/* @__PURE__ */ Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
			if (typeof t > "u" || t === null) return a(/* @__PURE__ */ Error("marked(): input parameter is undefined or null"));
			if (typeof t != "string") return a(/* @__PURE__ */ Error("marked(): input parameter is of type " + Object.prototype.toString.call(t) + ", string expected"));
			if (i.hooks && (i.hooks.options = i, i.hooks.block = e), i.async) return (async () => {
				let n = i.hooks ? await i.hooks.preprocess(t) : t, r = await (i.hooks ? await i.hooks.provideLexer() : e ? c2.lex : c2.lexInline)(n, i), a = i.hooks ? await i.hooks.processAllTokens(r) : r;
				i.walkTokens && await Promise.all(this.walkTokens(a, i.walkTokens));
				let o = await (i.hooks ? await i.hooks.provideParser() : e ? d2.parse : d2.parseInline)(a, i);
				return i.hooks ? await i.hooks.postprocess(o) : o;
			})().catch(a);
			try {
				i.hooks && (t = i.hooks.preprocess(t));
				let n = (i.hooks ? i.hooks.provideLexer() : e ? c2.lex : c2.lexInline)(t, i);
				i.hooks && (n = i.hooks.processAllTokens(n)), i.walkTokens && this.walkTokens(n, i.walkTokens);
				let r = (i.hooks ? i.hooks.provideParser() : e ? d2.parse : d2.parseInline)(n, i);
				return i.hooks && (r = i.hooks.postprocess(r)), r;
			} catch (e) {
				return a(e);
			}
		};
	}
	onError(e, t) {
		return (n) => {
			if (n.message += "\nPlease report this to https://github.com/markedjs/marked.", e) {
				let e = "<p>An error occurred:</p><pre>" + n2(n.message + "", !0) + "</pre>";
				return t ? Promise.resolve(e) : e;
			}
			if (t) return Promise.reject(n);
			throw n;
		};
	}
}();
function m2(e, t) {
	return p2.parse(e, t);
}
m2.options = m2.setOptions = function(e) {
	return p2.setOptions(e), m2.defaults = p2.defaults, y0(m2.defaults), m2;
}, m2.getDefaults = _0, m2.defaults = v0, m2.use = function(...e) {
	return p2.use(...e), m2.defaults = p2.defaults, y0(m2.defaults), m2;
}, m2.walkTokens = function(e, t) {
	return p2.walkTokens(e, t);
}, m2.parseInline = p2.parseInline, m2.Parser = d2, m2.parser = d2.parse, m2.Renderer = l2, m2.TextRenderer = u2, m2.Lexer = c2, m2.lexer = c2.lex, m2.Tokenizer = s2, m2.Hooks = f2, m2.parse = m2, m2.options, m2.setOptions, m2.use, m2.walkTokens, m2.parseInline, d2.parse, c2.lex;
// ../../node_modules/.pnpm/ts-dedent@2.3.0/node_modules/ts-dedent/esm/index.js
function h2(e) {
	var t = [...arguments].slice(1), n = Array.from(typeof e == "string" ? [e] : e);
	n[n.length - 1] = n[n.length - 1].replace(/\r?\n([\t ]*)$/, "");
	var r = n.reduce(function(e, t) {
		var n = t.match(/\n([\t ]+|(?!\s).)/g);
		return n ? e.concat(n.map(function(e) {
			return e.match(/[\t ]/g)?.length ?? 0;
		})) : e;
	}, []);
	if (r.length) {
		var i = RegExp(`
[	 ]{${Math.min.apply(Math, r)}}`, "g");
		n = n.map(function(e) {
			return e.replace(i, "\n");
		});
	}
	n[0] = n[0].replace(/^\r?\n/, "");
	var a = n[0];
	return t.forEach(function(e, t) {
		var r = a.match(/(?:^|\n)( *)$/), i = r ? r[1] : "", o = e;
		typeof e == "string" && e.includes("\n") && (o = String(e).split("\n").map(function(e, t) {
			return t === 0 ? e : `${i}${e}`;
		}).join("\n")), a += o + n[t + 1];
	}), a;
}
// ../../node_modules/.pnpm/mermaid@11.17.2/node_modules/mermaid/dist/chunks/mermaid.core/chunk-GMAD6QVW.mjs
var g2 = typeof performance < "u" && typeof performance.now == "function", _2 = /* @__PURE__ */ N(() => g2 ? performance.now() : 0, "now"), v2 = "🧜 ", y2 = "Mermaid render", b2 = "Mermaid", x2 = {
	parse: "tertiary",
	prepare: "secondary",
	measure: "primary",
	layout: "primary-dark",
	layoutCore: "error",
	draw: "primary-light",
	paint: "secondary-dark",
	serialize: "tertiary-dark",
	render: "primary-light"
};
(class {
	constructor() {
		this.enabled = !1, this.autoPrint = !0, this.records = [], this.maxRecords = 200, this.roots = [], this.stack = [], this.buckets = {};
	}
	static {
		N(this, "Profiler");
	}
	enable() {
		return this.enabled = !0, this;
	}
	disable() {
		return this.enabled = !1, this;
	}
	start(e) {
		this.enabled && (this.roots = [], this.stack = [], this.buckets = {}, this.begin(e));
	}
	tickSync(e, t) {
		if (!this.enabled) return t();
		let n = _2();
		try {
			return t();
		} finally {
			this.buckets[e] = (this.buckets[e] ?? 0) + (_2() - n);
		}
	}
	async tick(e, t) {
		if (!this.enabled) return t();
		let n = _2();
		try {
			return await t();
		} finally {
			this.buckets[e] = (this.buckets[e] ?? 0) + (_2() - n);
		}
	}
	stop() {
		if (!this.enabled) return;
		for (; this.stack.length > 0;) this.end();
		let e = this.roots.at(-1), t = this.runLabel ?? e?.name;
		return e && (this.records.push({
			label: t ?? e.name,
			tree: e,
			buckets: { ...this.buckets }
		}), this.records.length > this.maxRecords && this.records.splice(0, this.records.length - this.maxRecords), this.autoPrint && this.printSummary(e, t)), this.runLabel = void 0, e;
	}
	begin(e) {
		if (!this.enabled) return;
		let t = {
			name: e,
			start: _2(),
			duration: -1,
			children: []
		}, n = this.stack.at(-1);
		if (n ? n.children.push(t) : this.roots.push(t), this.stack.push(t), g2 && typeof performance.mark == "function") try {
			performance.mark(`${v2}${e} ▶`);
		} catch {}
	}
	end() {
		if (!this.enabled) return;
		let e = this.stack.pop();
		if (!e) return;
		let t = _2();
		if (e.duration = t - e.start, g2 && typeof performance.measure == "function") try {
			performance.measure(`${v2}${e.name}`, {
				start: e.start,
				end: t,
				detail: { devtools: {
					dataType: "track-entry",
					track: y2,
					trackGroup: b2,
					color: x2[e.name] ?? "primary",
					tooltipText: `${e.name} — ${e.duration.toFixed(1)} ms`
				} }
			});
		} catch {}
	}
	async span(e, t) {
		if (!this.enabled) return t();
		this.begin(e);
		try {
			return await t();
		} finally {
			this.end();
		}
	}
	report() {
		return this.records.at(-1)?.tree ?? this.roots.at(-1);
	}
	clear() {
		this.records.length = 0, this.roots = [], this.stack = [], this.runLabel = void 0;
	}
	reset() {
		this.roots = [], this.stack = [];
	}
	printSummary(e = this.report(), t) {
		if (!e) return;
		let n = e.duration, r = t && t !== e.name ? `${e.name} [${t}]` : e.name, i = ["ms        %    phase"], a = /* @__PURE__ */ N((e, t) => {
			let r = "  ".repeat(t), o = e.duration.toFixed(1).padStart(8), s = n > 0 ? `${(e.duration / n * 100).toFixed(0).padStart(3)}%` : "   -";
			i.push(`${o}  ${s}  ${r}${e.name}`);
			for (let n of e.children) a(n, t + 1);
			if (e.children.length > 0) {
				let t = e.children.reduce((e, t) => e + t.duration, 0), n = e.duration - t;
				if (n > .5) {
					let e = n.toFixed(1).padStart(8);
					i.push(`${e}       ${r}  (self)`);
				}
			}
		}, "walk");
		a(e, 0);
		let o = Object.keys(this.buckets);
		if (o.length > 0) {
			i.push("—— buckets (summed) ——");
			for (let e of o) i.push(`${this.buckets[e].toFixed(1).padStart(8)}       ${e}`);
		}
		console.log(`${v2}mermaid render profile · ${r}
${i.join("\n")}`);
	}
}), globalThis.injected ??= {
	includeLargeFeatures: !0,
	profiling: !1,
	version: "0.0.0"
};
var S2 = h0.default.extend({ raf(e) {
	typeof queueMicrotask == "function" ? queueMicrotask(e) : setTimeout(e, 0);
} }).extend(g0.default);
function C2(e, { markdownAutoWrap: t }) {
	return h2(e.replace(/<br\/>/g, "\n").replace(/\n{2,}/g, "\n"));
}
function w2(e) {
	return e.split(/\\n|\n|<br\s*\/?>/gi).map((e) => e.trim().match(/<[^>]+>|[^\s<>]+/g)?.map((e) => ({
		content: e,
		type: "normal"
	})) ?? []);
}
function T2(e, t = {}) {
	let n = C2(e, t), r = m2.lexer(n), i = [[]], a = 0;
	function o(e, t = "normal") {
		e.type === "text" ? e.text.split("\n").forEach((e, n) => {
			n !== 0 && (a++, i.push([])), e.split(" ").forEach((e) => {
				(e = e.replace(/&#39;/g, "'")) && i[a].push({
					content: e,
					type: t
				});
			});
		}) : e.type === "strong" || e.type === "em" ? e.tokens.forEach((t) => {
			o(t, e.type);
		}) : e.type === "html" && i[a].push({
			content: e.text,
			type: "normal"
		});
	}
	return N(o, "processNode"), r.forEach((e) => {
		e.type === "paragraph" ? e.tokens?.forEach((e) => {
			o(e);
		}) : e.type === "html" ? i[a].push({
			content: e.text,
			type: "normal"
		}) : i[a].push({
			content: e.raw,
			type: "normal"
		});
	}), i;
}
function E2(e) {
	return e ? `<p>${e.replace(/\\n|\n/g, "<br />")}</p>` : "";
}
function e4(e, { markdownAutoWrap: t } = {}) {
	let n = m2.lexer(e);
	function r(e) {
		return e.type === "text" ? t === !1 ? e.text.replace(/\n */g, "<br/>").replace(/ /g, "&nbsp;") : e.text.replace(/\n */g, "<br/>") : e.type === "strong" ? `<strong>${e.tokens?.map(r).join("")}</strong>` : e.type === "em" ? `<em>${e.tokens?.map(r).join("")}</em>` : e.type === "paragraph" ? `<p>${e.tokens?.map(r).join("")}</p>` : e.type === "space" ? "" : e.type === "html" ? `${e.text}` : e.type === "escape" ? e.text : (P.warn(`Unsupported markdown: ${e.type}`), e.raw);
	}
	return N(r, "output"), n.map(r).join("");
}
function t4(e) {
	return Intl.Segmenter ? [...new Intl.Segmenter().segment(e)].map((e) => e.segment) : [...e];
}
function n4(e, t) {
	return r4(e, [], t4(t.content), t.type);
}
function r4(e, t, n, r) {
	if (n.length === 0) return [{
		content: t.join(""),
		type: r
	}, {
		content: "",
		type: r
	}];
	let [i, ...a] = n, o = [...t, i];
	return e([{
		content: o.join(""),
		type: r
	}]) ? r4(e, o, a, r) : (t.length === 0 && i && (t.push(i), n.shift()), [{
		content: t.join(""),
		type: r
	}, {
		content: n.join(""),
		type: r
	}]);
}
function i4(e, t) {
	if (e.some(({ content: e }) => e.includes("\n"))) throw Error("splitLineToFitWidth does not support newlines in the line");
	return a4(e, t);
}
function a4(e, t, n = [], r = []) {
	if (e.length === 0) return r.length > 0 && n.push(r), n.length > 0 ? n : [];
	let i = "";
	e[0].content === " " && (i = " ", e.shift());
	let a = e.shift() ?? {
		content: " ",
		type: "normal"
	}, o = [...r];
	if (i !== "" && o.push({
		content: i,
		type: "normal"
	}), o.push(a), t(o)) return a4(e, t, n, o);
	if (r.length > 0) n.push(r), e.unshift(a);
	else if (a.content) {
		let [r, i] = n4(t, a);
		n.push([r]), i.content && e.unshift(i);
	}
	return a4(e, t, n);
}
function o4(e, t) {
	t && e.attr("style", t);
}
N(C2, "preprocessMarkdown"), N(w2, "nonMarkdownToLines"), N(T2, "markdownToLines"), N(E2, "nonMarkdownToHTML"), N(e4, "markdownToHTML"), N(t4, "splitTextToChars"), N(n4, "splitWordToFitWidth"), N(r4, "splitWordToFitWidthRecursion"), N(i4, "splitLineToFitWidth"), N(a4, "splitLineToFitWidthRecursion"), N(o4, "applyStyle");
var s4 = 16384;
async function c4(e, t, n, r, i = !1, a = _s()) {
	let o = e.append("foreignObject");
	o.attr("width", `${Math.min(10 * n, s4)}px`), o.attr("height", `${Math.min(10 * n, s4)}px`);
	let s = o.append("xhtml:div"), c = rl(t.label) ? await ol(t.label.replace(sl.lineBreakRegex, "\n"), a) : hc(t.label, a), l = t.isNode ? "nodeLabel" : "edgeLabel", u = s.append("span");
	return u.html(c), o4(u, t.labelStyle), u.attr("class", `${l} ${r}`), o4(s, t.labelStyle), s.style("display", "table-cell"), s.style("white-space", "nowrap"), s.style("line-height", "1.5"), n !== 1e400 && (s.style("max-width", n + "px"), s.style("text-align", "center")), s.attr("xmlns", "http://www.w3.org/1999/xhtml"), i && s.attr("class", "labelBkg"), (await S2.measure(() => s.node().getBoundingClientRect())).width === n && (s.style("display", "table"), s.style("white-space", "break-spaces"), s.style("width", n + "px")), o.node();
}
function l4(e, t, n, r = !1) {
	let i = e.append("tspan").attr("class", "text-outer-tspan").attr("x", 0).attr("y", t * n - .1 + "em").attr("dy", n + "em");
	return r && i.attr("text-anchor", "middle"), i;
}
function u4(e, t, n) {
	let r = e.append("text"), i = l4(r, 1, t);
	m4(i, n);
	let a = i.node().getComputedTextLength();
	return r.remove(), a;
}
function d4(e, t, n) {
	let r = e.append("text"), i = l4(r, 1, t);
	m4(i, [{
		content: n,
		type: "normal"
	}]);
	let a = i.node()?.getBoundingClientRect();
	return a && r.remove(), a;
}
function f4(e, t, n, r = !1, i = !1) {
	let a = t.append("g"), o = a.insert("rect").attr("class", "background").attr("style", "stroke: none"), s = a.append("text").attr("y", "-10.1");
	i && s.attr("text-anchor", "middle");
	let c = 0;
	for (let t of n) {
		let n = /* @__PURE__ */ N((t) => u4(a, 1.1, t) <= e, "checkWidth"), r = n(t) ? [t] : i4(t, n);
		for (let e of r) m4(l4(s, c, 1.1, i), e), c++;
	}
	if (r) {
		let e = s.node().getBBox();
		return o.attr("x", e.x - 2).attr("y", e.y - 2).attr("width", e.width + 4).attr("height", e.height + 4), a.node();
	}
	return s.node();
}
function p4(e) {
	return e.replace(/&(amp|lt|gt);/g, (e, t) => {
		switch (t) {
			case "amp": return "&";
			case "lt": return "<";
			case "gt": return ">";
			default: return e;
		}
	});
}
function m4(e, t) {
	e.text(""), t.forEach((t, n) => {
		let r = e.append("tspan").attr("font-style", t.type === "em" ? "italic" : "normal").attr("class", "text-inner-tspan").attr("font-weight", t.type === "strong" ? "bold" : "normal");
		n === 0 ? r.text(p4(t.content)) : r.text(" " + p4(t.content));
	});
}
async function h4(e, t = {}) {
	let n = [];
	e.replace(/(fa[bklrs]?):fa-([\w-]+)/g, (e, r, i) => (n.push((async () => {
		let n = `${r}:${i}`;
		return await ng(n) ? await rg(n, void 0, { class: "label-icon" }) : `<i class='${hc(e, t).replace(":", " ")}'></i>`;
	})()), e));
	let r = await Promise.all(n);
	return e.replace(/(fa[bklrs]?):fa-([\w-]+)/g, () => r.shift() ?? "");
}
N(c4, "addHtmlSpan"), N(l4, "createTspan"), N(u4, "computeWidthOfText"), N(d4, "computeDimensionOfText"), N(f4, "createFormattedText"), N(p4, "decodeHTMLEntities"), N(m4, "updateTextContentAndStyles"), N(h4, "replaceIconSubstring");
var g4 = /* @__PURE__ */ N(async (e, t = "", { style: n = "", isTitle: r = !1, classes: i = "", useHtmlLabels: a = !0, markdown: o = !0, isNode: s = !0, width: c = 200, addSvgBackground: l = !1 } = {}, u) => {
	if (P.debug("XYZ createText", t, n, r, i, a, s, "addSvgBackground: ", l), a) {
		let r = await h4(l0(o ? e4(t, u) : E2(t)), u), a = t.replace(/\\\\/g, "\\");
		return await c4(e, {
			isNode: s,
			label: rl(t) ? a : r,
			labelStyle: n.replace("fill:", "color:")
		}, c, i, l, u);
	}
	{
		let i = l0(t.replace(/<br\s*\/?>/g, "<br/>")), a = f4(c, e, o ? T2(i.replace("<br>", "<br/>"), u) : w2(i), t ? l : !1, !s);
		if (s) {
			/stroke:/.exec(n) && (n = n.replace("stroke:", "lineColor:"));
			let e = n.replace(/stroke:[^;]+;?/g, "").replace(/stroke-width:[^;]+;?/g, "").replace(/fill:[^;]+;?/g, "").replace(/color:/g, "fill:");
			H(a).attr("style", e);
		} else {
			let e = n.replace(/stroke:[^;]+;?/g, "").replace(/stroke-width:[^;]+;?/g, "").replace(/fill:[^;]+;?/g, "").replace(/background:/g, "fill:");
			H(a).select("rect").attr("style", e.replace(/background:/g, "fill:"));
			let t = n.replace(/stroke:[^;]+;?/g, "").replace(/stroke-width:[^;]+;?/g, "").replace(/fill:[^;]+;?/g, "").replace(/color:/g, "fill:");
			H(a).select("text").attr("style", t);
		}
		return r ? H(a).selectAll("tspan.text-outer-tspan").classed("title-row", !0) : H(a).selectAll("tspan.text-outer-tspan").classed("row", !0), a;
	}
}, "createText");
// ../../node_modules/.pnpm/roughjs@4.6.6/node_modules/roughjs/bundled/rough.esm.js
function _4(e, t, n) {
	if (e && e.length) {
		let [r, i] = t, a = Math.PI / 180 * n, o = Math.cos(a), s = Math.sin(a);
		for (let t of e) {
			let [e, n] = t;
			t[0] = (e - r) * o - (n - i) * s + r, t[1] = (e - r) * s + (n - i) * o + i;
		}
	}
}
function v4(e, t) {
	return e[0] === t[0] && e[1] === t[1];
}
function y4(e, t, n, r = 1) {
	let i = Math.max(t, .1), a = e[0] && e[0][0] && typeof e[0][0] == "number" ? [e] : e, o = [0, 0];
	if (n) for (let e of a) _4(e, o, n);
	let s = function(e, t, n) {
		let r = [];
		for (let t of e) {
			let e = [...t];
			v4(e[0], e[e.length - 1]) || e.push([e[0][0], e[0][1]]), e.length > 2 && r.push(e);
		}
		let i = [];
		t = Math.max(t, .1);
		let a = [];
		for (let e of r) for (let t = 0; t < e.length - 1; t++) {
			let n = e[t], r = e[t + 1];
			if (n[1] !== r[1]) {
				let e = Math.min(n[1], r[1]);
				a.push({
					ymin: e,
					ymax: Math.max(n[1], r[1]),
					x: e === n[1] ? n[0] : r[0],
					islope: (r[0] - n[0]) / (r[1] - n[1])
				});
			}
		}
		if (a.sort(((e, t) => e.ymin < t.ymin ? -1 : e.ymin > t.ymin ? 1 : e.x < t.x ? -1 : e.x > t.x ? 1 : e.ymax === t.ymax ? 0 : (e.ymax - t.ymax) / Math.abs(e.ymax - t.ymax))), !a.length) return i;
		let o = [], s = a[0].ymin, c = 0;
		for (; o.length || a.length;) {
			if (a.length) {
				let e = -1;
				for (let t = 0; t < a.length && !(a[t].ymin > s); t++) e = t;
				a.splice(0, e + 1).forEach(((e) => {
					o.push({
						s,
						edge: e
					});
				}));
			}
			if ((o = o.filter(((e) => !(e.edge.ymax <= s)))).sort(((e, t) => e.edge.x === t.edge.x ? 0 : (e.edge.x - t.edge.x) / Math.abs(e.edge.x - t.edge.x))), (n !== 1 || c % t == 0) && o.length > 1) for (let e = 0; e < o.length; e += 2) {
				let t = e + 1;
				if (t >= o.length) break;
				let n = o[e].edge, r = o[t].edge;
				i.push([[Math.round(n.x), s], [Math.round(r.x), s]]);
			}
			s += n, o.forEach(((e) => {
				e.edge.x = e.edge.x + n * e.edge.islope;
			})), c++;
		}
		return i;
	}(a, i, r);
	if (n) {
		for (let e of a) _4(e, o, -n);
		{
			let e = -n;
			{
				let t = [];
				s.forEach(((e) => t.push(...e))), _4(t, o, e);
			}
		}
	}
	return s;
}
function b4(e, t) {
	let n = t.hachureAngle + 90, r = t.hachureGap;
	r < 0 && (r = 4 * t.strokeWidth), r = Math.round(Math.max(r, .1));
	let i = 1;
	return t.roughness >= 1 && (t.randomizer?.next() || Math.random()) > .7 && (i = r), y4(e, r, n, i || 1);
}
var x4 = class {
	constructor(e) {
		this.helper = e;
	}
	fillPolygons(e, t) {
		return this._fillPolygons(e, t);
	}
	_fillPolygons(e, t) {
		let n = b4(e, t);
		return {
			type: "fillSketch",
			ops: this.renderLines(n, t)
		};
	}
	renderLines(e, t) {
		let n = [];
		for (let r of e) n.push(...this.helper.doubleLineOps(r[0][0], r[0][1], r[1][0], r[1][1], t));
		return n;
	}
};
function S4(e) {
	let t = e[0], n = e[1];
	return Math.sqrt((t[0] - n[0]) ** 2 + (t[1] - n[1]) ** 2);
}
var C4 = class extends x4 {
	fillPolygons(e, t) {
		let n = t.hachureGap;
		n < 0 && (n = 4 * t.strokeWidth), n = Math.max(n, .1);
		let r = b4(e, Object.assign({}, t, { hachureGap: n })), i = Math.PI / 180 * t.hachureAngle, a = [], o = .5 * n * Math.cos(i), s = .5 * n * Math.sin(i);
		for (let [e, t] of r) S4([e, t]) && a.push([[e[0] - o, e[1] + s], [...t]], [[e[0] + o, e[1] - s], [...t]]);
		return {
			type: "fillSketch",
			ops: this.renderLines(a, t)
		};
	}
}, w4 = class extends x4 {
	fillPolygons(e, t) {
		let n = this._fillPolygons(e, t), r = Object.assign({}, t, { hachureAngle: t.hachureAngle + 90 }), i = this._fillPolygons(e, r);
		return n.ops = n.ops.concat(i.ops), n;
	}
}, T4 = class {
	constructor(e) {
		this.helper = e;
	}
	fillPolygons(e, t) {
		let n = b4(e, t = Object.assign({}, t, { hachureAngle: 0 }));
		return this.dotsOnLines(n, t);
	}
	dotsOnLines(e, t) {
		let n = [], r = t.hachureGap;
		r < 0 && (r = 4 * t.strokeWidth), r = Math.max(r, .1);
		let i = t.fillWeight;
		i < 0 && (i = t.strokeWidth / 2);
		let a = r / 4;
		for (let o of e) {
			let e = S4(o), s = e / r, c = Math.ceil(s) - 1, l = e - c * r, u = (o[0][0] + o[1][0]) / 2 - r / 4, d = Math.min(o[0][1], o[1][1]);
			for (let e = 0; e < c; e++) {
				let o = d + l + e * r, s = u - a + 2 * Math.random() * a, c = o - a + 2 * Math.random() * a, f = this.helper.ellipse(s, c, i, i, t);
				n.push(...f.ops);
			}
		}
		return {
			type: "fillSketch",
			ops: n
		};
	}
}, E4 = class {
	constructor(e) {
		this.helper = e;
	}
	fillPolygons(e, t) {
		let n = b4(e, t);
		return {
			type: "fillSketch",
			ops: this.dashedLine(n, t)
		};
	}
	dashedLine(e, t) {
		let n = t.dashOffset < 0 ? t.hachureGap < 0 ? 4 * t.strokeWidth : t.hachureGap : t.dashOffset, r = t.dashGap < 0 ? t.hachureGap < 0 ? 4 * t.strokeWidth : t.hachureGap : t.dashGap, i = [];
		return e.forEach(((e) => {
			let a = S4(e), o = Math.floor(a / (n + r)), s = (a + r - o * (n + r)) / 2, c = e[0], l = e[1];
			c[0] > l[0] && (c = e[1], l = e[0]);
			let u = Math.atan((l[1] - c[1]) / (l[0] - c[0]));
			for (let e = 0; e < o; e++) {
				let a = e * (n + r), o = a + n, l = [c[0] + a * Math.cos(u) + s * Math.cos(u), c[1] + a * Math.sin(u) + s * Math.sin(u)], d = [c[0] + o * Math.cos(u) + s * Math.cos(u), c[1] + o * Math.sin(u) + s * Math.sin(u)];
				i.push(...this.helper.doubleLineOps(l[0], l[1], d[0], d[1], t));
			}
		})), i;
	}
}, e3 = class {
	constructor(e) {
		this.helper = e;
	}
	fillPolygons(e, t) {
		let n = t.hachureGap < 0 ? 4 * t.strokeWidth : t.hachureGap, r = t.zigzagOffset < 0 ? n : t.zigzagOffset, i = b4(e, t = Object.assign({}, t, { hachureGap: n + r }));
		return {
			type: "fillSketch",
			ops: this.zigzagLines(i, r, t)
		};
	}
	zigzagLines(e, t, n) {
		let r = [];
		return e.forEach(((e) => {
			let i = S4(e), a = Math.round(i / (2 * t)), o = e[0], s = e[1];
			o[0] > s[0] && (o = e[1], s = e[0]);
			let c = Math.atan((s[1] - o[1]) / (s[0] - o[0]));
			for (let e = 0; e < a; e++) {
				let i = 2 * e * t, a = 2 * (e + 1) * t, s = Math.sqrt(2 * t ** 2), l = [o[0] + i * Math.cos(c), o[1] + i * Math.sin(c)], u = [o[0] + a * Math.cos(c), o[1] + a * Math.sin(c)], d = [l[0] + s * Math.cos(c + Math.PI / 4), l[1] + s * Math.sin(c + Math.PI / 4)];
				r.push(...this.helper.doubleLineOps(l[0], l[1], d[0], d[1], n), ...this.helper.doubleLineOps(d[0], d[1], u[0], u[1], n));
			}
		})), r;
	}
}, t3 = {}, n3 = class {
	constructor(e) {
		this.seed = e;
	}
	next() {
		return this.seed ? (2 ** 31 - 1 & (this.seed = Math.imul(48271, this.seed))) / 2 ** 31 : Math.random();
	}
}, r3 = 0, i3 = 1, a3 = 2, o3 = {
	A: 7,
	a: 7,
	C: 6,
	c: 6,
	H: 1,
	h: 1,
	L: 2,
	l: 2,
	M: 2,
	m: 2,
	Q: 4,
	q: 4,
	S: 4,
	s: 4,
	T: 2,
	t: 2,
	V: 1,
	v: 1,
	Z: 0,
	z: 0
};
function s3(e, t) {
	return e.type === t;
}
function c3(e) {
	let t = [], n = function(e) {
		let t = [];
		for (; e !== "";) if (e.match(/^([ \t\r\n,]+)/)) e = e.substr(RegExp.$1.length);
		else if (e.match(/^([aAcChHlLmMqQsStTvVzZ])/)) t[t.length] = {
			type: r3,
			text: RegExp.$1
		}, e = e.substr(RegExp.$1.length);
		else {
			if (!e.match(/^(([-+]?[0-9]+(\.[0-9]*)?|[-+]?\.[0-9]+)([eE][-+]?[0-9]+)?)/)) return [];
			t[t.length] = {
				type: i3,
				text: `${parseFloat(RegExp.$1)}`
			}, e = e.substr(RegExp.$1.length);
		}
		return t[t.length] = {
			type: a3,
			text: ""
		}, t;
	}(e), r = "BOD", i = 0, a = n[i];
	for (; !s3(a, a3);) {
		let o = 0, s = [];
		if (r === "BOD") {
			if (a.text !== "M" && a.text !== "m") return c3("M0,0" + e);
			i++, o = o3[a.text], r = a.text;
		} else s3(a, i3) ? o = o3[r] : (i++, o = o3[a.text], r = a.text);
		if (!(i + o < n.length)) throw Error("Path data ended short");
		for (let e = i; e < i + o; e++) {
			let t = n[e];
			if (!s3(t, i3)) throw Error("Param not a number: " + r + "," + t.text);
			s[s.length] = +t.text;
		}
		if (typeof o3[r] != "number") throw Error("Bad segment: " + r);
		{
			let e = {
				key: r,
				data: s
			};
			t.push(e), i += o, a = n[i], r === "M" && (r = "L"), r === "m" && (r = "l");
		}
	}
	return t;
}
function l3(e) {
	let t = 0, n = 0, r = 0, i = 0, a = [];
	for (let { key: o, data: s } of e) switch (o) {
		case "M":
			a.push({
				key: "M",
				data: [...s]
			}), [t, n] = s, [r, i] = s;
			break;
		case "m":
			t += s[0], n += s[1], a.push({
				key: "M",
				data: [t, n]
			}), r = t, i = n;
			break;
		case "L":
			a.push({
				key: "L",
				data: [...s]
			}), [t, n] = s;
			break;
		case "l":
			t += s[0], n += s[1], a.push({
				key: "L",
				data: [t, n]
			});
			break;
		case "C":
			a.push({
				key: "C",
				data: [...s]
			}), t = s[4], n = s[5];
			break;
		case "c": {
			let e = s.map(((e, r) => r % 2 ? e + n : e + t));
			a.push({
				key: "C",
				data: e
			}), t = e[4], n = e[5];
			break;
		}
		case "Q":
			a.push({
				key: "Q",
				data: [...s]
			}), t = s[2], n = s[3];
			break;
		case "q": {
			let e = s.map(((e, r) => r % 2 ? e + n : e + t));
			a.push({
				key: "Q",
				data: e
			}), t = e[2], n = e[3];
			break;
		}
		case "A":
			a.push({
				key: "A",
				data: [...s]
			}), t = s[5], n = s[6];
			break;
		case "a":
			t += s[5], n += s[6], a.push({
				key: "A",
				data: [
					s[0],
					s[1],
					s[2],
					s[3],
					s[4],
					t,
					n
				]
			});
			break;
		case "H":
			a.push({
				key: "H",
				data: [...s]
			}), t = s[0];
			break;
		case "h":
			t += s[0], a.push({
				key: "H",
				data: [t]
			});
			break;
		case "V":
			a.push({
				key: "V",
				data: [...s]
			}), n = s[0];
			break;
		case "v":
			n += s[0], a.push({
				key: "V",
				data: [n]
			});
			break;
		case "S":
			a.push({
				key: "S",
				data: [...s]
			}), t = s[2], n = s[3];
			break;
		case "s": {
			let e = s.map(((e, r) => r % 2 ? e + n : e + t));
			a.push({
				key: "S",
				data: e
			}), t = e[2], n = e[3];
			break;
		}
		case "T":
			a.push({
				key: "T",
				data: [...s]
			}), t = s[0], n = s[1];
			break;
		case "t":
			t += s[0], n += s[1], a.push({
				key: "T",
				data: [t, n]
			});
			break;
		case "Z":
		case "z": a.push({
			key: "Z",
			data: []
		}), t = r, n = i;
	}
	return a;
}
function u3(e) {
	let t = [], n = "", r = 0, i = 0, a = 0, o = 0, s = 0, c = 0;
	for (let { key: l, data: u } of e) {
		switch (l) {
			case "M":
				t.push({
					key: "M",
					data: [...u]
				}), [r, i] = u, [a, o] = u;
				break;
			case "C":
				t.push({
					key: "C",
					data: [...u]
				}), r = u[4], i = u[5], s = u[2], c = u[3];
				break;
			case "L":
				t.push({
					key: "L",
					data: [...u]
				}), [r, i] = u;
				break;
			case "H":
				r = u[0], t.push({
					key: "L",
					data: [r, i]
				});
				break;
			case "V":
				i = u[0], t.push({
					key: "L",
					data: [r, i]
				});
				break;
			case "S": {
				let e = 0, a = 0;
				n === "C" || n === "S" ? (e = r + (r - s), a = i + (i - c)) : (e = r, a = i), t.push({
					key: "C",
					data: [
						e,
						a,
						...u
					]
				}), s = u[0], c = u[1], r = u[2], i = u[3];
				break;
			}
			case "T": {
				let [e, a] = u, o = 0, l = 0;
				n === "Q" || n === "T" ? (o = r + (r - s), l = i + (i - c)) : (o = r, l = i);
				let d = r + 2 * (o - r) / 3, f = i + 2 * (l - i) / 3, p = e + 2 * (o - e) / 3, m = a + 2 * (l - a) / 3;
				t.push({
					key: "C",
					data: [
						d,
						f,
						p,
						m,
						e,
						a
					]
				}), s = o, c = l, r = e, i = a;
				break;
			}
			case "Q": {
				let [e, n, a, o] = u, l = r + 2 * (e - r) / 3, d = i + 2 * (n - i) / 3, f = a + 2 * (e - a) / 3, p = o + 2 * (n - o) / 3;
				t.push({
					key: "C",
					data: [
						l,
						d,
						f,
						p,
						a,
						o
					]
				}), s = e, c = n, r = a, i = o;
				break;
			}
			case "A": {
				let e = Math.abs(u[0]), n = Math.abs(u[1]), a = u[2], o = u[3], s = u[4], c = u[5], l = u[6];
				e === 0 || n === 0 ? (t.push({
					key: "C",
					data: [
						r,
						i,
						c,
						l,
						c,
						l
					]
				}), r = c, i = l) : (r !== c || i !== l) && (f3(r, i, c, l, e, n, a, o, s).forEach((function(e) {
					t.push({
						key: "C",
						data: e
					});
				})), r = c, i = l);
				break;
			}
			case "Z": t.push({
				key: "Z",
				data: []
			}), r = a, i = o;
		}
		n = l;
	}
	return t;
}
function d3(e, t, n) {
	return [e * Math.cos(n) - t * Math.sin(n), e * Math.sin(n) + t * Math.cos(n)];
}
function f3(e, t, n, r, i, a, o, s, c, l) {
	let u = (d = o, Math.PI * d / 180);
	var d;
	let f = [], p = 0, m = 0, h = 0, g = 0;
	if (l) [p, m, h, g] = l;
	else {
		[e, t] = d3(e, t, -u), [n, r] = d3(n, r, -u);
		let o = (e - n) / 2, l = (t - r) / 2, d = o * o / (i * i) + l * l / (a * a);
		d > 1 && (d = Math.sqrt(d), i *= d, a *= d);
		let f = i * i, _ = a * a, v = f * _ - f * l * l - _ * o * o, y = f * l * l + _ * o * o, b = (s === c ? -1 : 1) * Math.sqrt(Math.abs(v / y));
		h = b * i * l / a + (e + n) / 2, g = b * -a * o / i + (t + r) / 2, p = Math.asin(parseFloat(((t - g) / a).toFixed(9))), m = Math.asin(parseFloat(((r - g) / a).toFixed(9))), e < h && (p = Math.PI - p), n < h && (m = Math.PI - m), p < 0 && (p = 2 * Math.PI + p), m < 0 && (m = 2 * Math.PI + m), c && p > m && (p -= 2 * Math.PI), !c && m > p && (m -= 2 * Math.PI);
	}
	let _ = m - p;
	if (Math.abs(_) > 120 * Math.PI / 180) {
		let e = m, t = n, s = r;
		m = c && m > p ? p + 120 * Math.PI / 180 : p + 120 * Math.PI / 180 * -1, f = f3(n = h + i * Math.cos(m), r = g + a * Math.sin(m), t, s, i, a, o, 0, c, [
			m,
			e,
			h,
			g
		]);
	}
	_ = m - p;
	let v = Math.cos(p), y = Math.sin(p), b = Math.cos(m), x = Math.sin(m), S = Math.tan(_ / 4), C = 4 / 3 * i * S, w = 4 / 3 * a * S, T = [e, t], E = [e + C * y, t - w * v], D = [n + C * x, r - w * b], O = [n, r];
	if (E[0] = 2 * T[0] - E[0], E[1] = 2 * T[1] - E[1], l) return [
		E,
		D,
		O
	].concat(f);
	{
		f = [
			E,
			D,
			O
		].concat(f);
		let e = [];
		for (let t = 0; t < f.length; t += 3) {
			let n = d3(f[t][0], f[t][1], u), r = d3(f[t + 1][0], f[t + 1][1], u), i = d3(f[t + 2][0], f[t + 2][1], u);
			e.push([
				n[0],
				n[1],
				r[0],
				r[1],
				i[0],
				i[1]
			]);
		}
		return e;
	}
}
var p3 = {
	randOffset: function(e, t) {
		return G(e, t);
	},
	randOffsetWithRange: function(e, t, n) {
		return T3(e, t, n);
	},
	ellipse: function(e, t, n, r, i) {
		return v3(e, t, i, _3(n, r, i)).opset;
	},
	doubleLineOps: function(e, t, n, r, i) {
		return E3(e, t, n, r, i, !0);
	}
};
function m3(e, t, n, r, i) {
	return {
		type: "path",
		ops: E3(e, t, n, r, i)
	};
}
function h3(e, t, n) {
	let r = (e || []).length;
	if (r > 2) {
		let i = [];
		for (let t = 0; t < r - 1; t++) i.push(...E3(e[t][0], e[t][1], e[t + 1][0], e[t + 1][1], n));
		return t && i.push(...E3(e[r - 1][0], e[r - 1][1], e[0][0], e[0][1], n)), {
			type: "path",
			ops: i
		};
	}
	return r === 2 ? m3(e[0][0], e[0][1], e[1][0], e[1][1], n) : {
		type: "path",
		ops: []
	};
}
function g3(e, t) {
	if (e.length) {
		let n = typeof e[0][0] == "number" ? [e] : e, r = t6(n[0], 1 + .2 * t.roughness, t), i = t.disableMultiStroke ? [] : t6(n[0], 1.5 * (1 + .22 * t.roughness), C3(t));
		for (let e = 1; e < n.length; e++) {
			let a = n[e];
			if (a.length) {
				let e = t6(a, 1 + .2 * t.roughness, t), n = t.disableMultiStroke ? [] : t6(a, 1.5 * (1 + .22 * t.roughness), C3(t));
				for (let t of e) t.op !== "move" && r.push(t);
				for (let e of n) e.op !== "move" && i.push(e);
			}
		}
		return {
			type: "path",
			ops: r.concat(i)
		};
	}
	return {
		type: "path",
		ops: []
	};
}
function _3(e, t, n) {
	let r = Math.sqrt(2 * Math.PI * Math.sqrt(((e / 2) ** 2 + (t / 2) ** 2) / 2)), i = Math.ceil(Math.max(n.curveStepCount, n.curveStepCount / Math.sqrt(200) * r)), a = 2 * Math.PI / i, o = Math.abs(e / 2), s = Math.abs(t / 2), c = 1 - n.curveFitting;
	return o += G(o * c, n), s += G(s * c, n), {
		increment: a,
		rx: o,
		ry: s
	};
}
function v3(e, t, n, r) {
	let [i, a] = r6(r.increment, e, t, r.rx, r.ry, 1, r.increment * T3(.1, T3(.4, 1, n), n), n), o = n6(i, null, n);
	if (!n.disableMultiStroke && n.roughness !== 0) {
		let [i] = r6(r.increment, e, t, r.rx, r.ry, 1.5, 0, n), a = n6(i, null, n);
		o = o.concat(a);
	}
	return {
		estimatedPoints: a,
		opset: {
			type: "path",
			ops: o
		}
	};
}
function y3(e, t, n, r, i, a, o, s, c) {
	let l = e, u = Math.abs(n / 2), d = Math.abs(r / 2);
	u += G(.01 * u, c), d += G(.01 * d, c);
	let f = i, p = a;
	for (; f < 0;) f += 2 * Math.PI, p += 2 * Math.PI;
	p - f > 2 * Math.PI && (f = 0, p = 2 * Math.PI);
	let m = 2 * Math.PI / c.curveStepCount, h = Math.min(m / 2, (p - f) / 2), g = i6(h, l, t, u, d, f, p, 1, c);
	if (!c.disableMultiStroke) {
		let e = i6(h, l, t, u, d, f, p, 1.5, c);
		g.push(...e);
	}
	return o && (s ? g.push(...E3(l, t, l + u * Math.cos(f), t + d * Math.sin(f), c), ...E3(l, t, l + u * Math.cos(p), t + d * Math.sin(p), c)) : g.push({
		op: "lineTo",
		data: [l, t]
	}, {
		op: "lineTo",
		data: [l + u * Math.cos(f), t + d * Math.sin(f)]
	})), {
		type: "path",
		ops: g
	};
}
function b3(e, t) {
	let n = u3(l3(c3(e))), r = [], i = [0, 0], a = [0, 0];
	for (let { key: e, data: o } of n) switch (e) {
		case "M":
			a = [o[0], o[1]], i = [o[0], o[1]];
			break;
		case "L":
			r.push(...E3(a[0], a[1], o[0], o[1], t)), a = [o[0], o[1]];
			break;
		case "C": {
			let [e, n, i, s, c, l] = o;
			r.push(...a6(e, n, i, s, c, l, a, t)), a = [c, l];
			break;
		}
		case "Z": r.push(...E3(a[0], a[1], i[0], i[1], t)), a = [i[0], i[1]];
	}
	return {
		type: "path",
		ops: r
	};
}
function x3(e, t) {
	let n = [];
	for (let r of e) if (r.length) {
		let e = t.maxRandomnessOffset || 0, i = r.length;
		if (i > 2) {
			n.push({
				op: "move",
				data: [r[0][0] + G(e, t), r[0][1] + G(e, t)]
			});
			for (let a = 1; a < i; a++) n.push({
				op: "lineTo",
				data: [r[a][0] + G(e, t), r[a][1] + G(e, t)]
			});
		}
	}
	return {
		type: "fillPath",
		ops: n
	};
}
function S3(e, t) {
	return function(e, t) {
		let n = e.fillStyle || "hachure";
		if (!t3[n]) switch (n) {
			case "zigzag":
				t3[n] || (t3[n] = new C4(t));
				break;
			case "cross-hatch":
				t3[n] || (t3[n] = new w4(t));
				break;
			case "dots":
				t3[n] || (t3[n] = new T4(t));
				break;
			case "dashed":
				t3[n] || (t3[n] = new E4(t));
				break;
			case "zigzag-line":
				t3[n] || (t3[n] = new e3(t));
				break;
			default: n = "hachure", t3[n] || (t3[n] = new x4(t));
		}
		return t3[n];
	}(t, p3).fillPolygons(e, t);
}
function C3(e) {
	let t = Object.assign({}, e);
	return t.randomizer = void 0, e.seed && (t.seed = e.seed + 1), t;
}
function w3(e) {
	return e.randomizer ||= new n3(e.seed || 0), e.randomizer.next();
}
function T3(e, t, n, r = 1) {
	return n.roughness * r * (w3(n) * (t - e) + e);
}
function G(e, t, n = 1) {
	return T3(-e, e, t, n);
}
function E3(e, t, n, r, i, a = !1) {
	let o = a ? i.disableMultiStrokeFill : i.disableMultiStroke, s = e6(e, t, n, r, i, !0, !1);
	if (o) return s;
	let c = e6(e, t, n, r, i, !0, !0);
	return s.concat(c);
}
function e6(e, t, n, r, i, a, o) {
	let s = (e - n) ** 2 + (t - r) ** 2, c = Math.sqrt(s), l = 1;
	l = c < 200 ? 1 : c > 500 ? .4 : -.0016668 * c + 1.233334;
	let u = i.maxRandomnessOffset || 0;
	u * u * 100 > s && (u = c / 10);
	let d = u / 2, f = .2 + .2 * w3(i), p = i.bowing * i.maxRandomnessOffset * (r - t) / 200, m = i.bowing * i.maxRandomnessOffset * (e - n) / 200;
	p = G(p, i, l), m = G(m, i, l);
	let h = [], g = () => G(d, i, l), _ = () => G(u, i, l), v = i.preserveVertices;
	return a && (o ? h.push({
		op: "move",
		data: [e + (v ? 0 : g()), t + (v ? 0 : g())]
	}) : h.push({
		op: "move",
		data: [e + (v ? 0 : G(u, i, l)), t + (v ? 0 : G(u, i, l))]
	})), o ? h.push({
		op: "bcurveTo",
		data: [
			p + e + (n - e) * f + g(),
			m + t + (r - t) * f + g(),
			p + e + 2 * (n - e) * f + g(),
			m + t + 2 * (r - t) * f + g(),
			n + (v ? 0 : g()),
			r + (v ? 0 : g())
		]
	}) : h.push({
		op: "bcurveTo",
		data: [
			p + e + (n - e) * f + _(),
			m + t + (r - t) * f + _(),
			p + e + 2 * (n - e) * f + _(),
			m + t + 2 * (r - t) * f + _(),
			n + (v ? 0 : _()),
			r + (v ? 0 : _())
		]
	}), h;
}
function t6(e, t, n) {
	if (!e.length) return [];
	let r = [];
	r.push([e[0][0] + G(t, n), e[0][1] + G(t, n)]), r.push([e[0][0] + G(t, n), e[0][1] + G(t, n)]);
	for (let i = 1; i < e.length; i++) r.push([e[i][0] + G(t, n), e[i][1] + G(t, n)]), i === e.length - 1 && r.push([e[i][0] + G(t, n), e[i][1] + G(t, n)]);
	return n6(r, null, n);
}
function n6(e, t, n) {
	let r = e.length, i = [];
	if (r > 3) {
		let a = [], o = 1 - n.curveTightness;
		i.push({
			op: "move",
			data: [e[1][0], e[1][1]]
		});
		for (let t = 1; t + 2 < r; t++) {
			let n = e[t];
			a[0] = [n[0], n[1]], a[1] = [n[0] + (o * e[t + 1][0] - o * e[t - 1][0]) / 6, n[1] + (o * e[t + 1][1] - o * e[t - 1][1]) / 6], a[2] = [e[t + 1][0] + (o * e[t][0] - o * e[t + 2][0]) / 6, e[t + 1][1] + (o * e[t][1] - o * e[t + 2][1]) / 6], a[3] = [e[t + 1][0], e[t + 1][1]], i.push({
				op: "bcurveTo",
				data: [
					a[1][0],
					a[1][1],
					a[2][0],
					a[2][1],
					a[3][0],
					a[3][1]
				]
			});
		}
		if (t && t.length === 2) {
			let e = n.maxRandomnessOffset;
			i.push({
				op: "lineTo",
				data: [t[0] + G(e, n), t[1] + G(e, n)]
			});
		}
	} else r === 3 ? (i.push({
		op: "move",
		data: [e[1][0], e[1][1]]
	}), i.push({
		op: "bcurveTo",
		data: [
			e[1][0],
			e[1][1],
			e[2][0],
			e[2][1],
			e[2][0],
			e[2][1]
		]
	})) : r === 2 && i.push(...e6(e[0][0], e[0][1], e[1][0], e[1][1], n, !0, !0));
	return i;
}
function r6(e, t, n, r, i, a, o, s) {
	let c = [], l = [];
	if (s.roughness === 0) {
		e /= 4, l.push([t + r * Math.cos(-e), n + i * Math.sin(-e)]);
		for (let a = 0; a <= 2 * Math.PI; a += e) {
			let e = [t + r * Math.cos(a), n + i * Math.sin(a)];
			c.push(e), l.push(e);
		}
		l.push([t + r * Math.cos(0), n + i * Math.sin(0)]), l.push([t + r * Math.cos(e), n + i * Math.sin(e)]);
	} else {
		let u = G(.5, s) - Math.PI / 2;
		l.push([G(a, s) + t + .9 * r * Math.cos(u - e), G(a, s) + n + .9 * i * Math.sin(u - e)]);
		let d = 2 * Math.PI + u - .01;
		for (let o = u; o < d; o += e) {
			let e = [G(a, s) + t + r * Math.cos(o), G(a, s) + n + i * Math.sin(o)];
			c.push(e), l.push(e);
		}
		l.push([G(a, s) + t + r * Math.cos(u + 2 * Math.PI + .5 * o), G(a, s) + n + i * Math.sin(u + 2 * Math.PI + .5 * o)]), l.push([G(a, s) + t + .98 * r * Math.cos(u + o), G(a, s) + n + .98 * i * Math.sin(u + o)]), l.push([G(a, s) + t + .9 * r * Math.cos(u + .5 * o), G(a, s) + n + .9 * i * Math.sin(u + .5 * o)]);
	}
	return [l, c];
}
function i6(e, t, n, r, i, a, o, s, c) {
	let l = a + G(.1, c), u = [];
	u.push([G(s, c) + t + .9 * r * Math.cos(l - e), G(s, c) + n + .9 * i * Math.sin(l - e)]);
	for (let a = l; a <= o; a += e) u.push([G(s, c) + t + r * Math.cos(a), G(s, c) + n + i * Math.sin(a)]);
	return u.push([t + r * Math.cos(o), n + i * Math.sin(o)]), u.push([t + r * Math.cos(o), n + i * Math.sin(o)]), n6(u, null, c);
}
function a6(e, t, n, r, i, a, o, s) {
	let c = [], l = [s.maxRandomnessOffset || 1, (s.maxRandomnessOffset || 1) + .3], u = [0, 0], d = s.disableMultiStroke ? 1 : 2, f = s.preserveVertices;
	for (let p = 0; p < d; p++) p === 0 ? c.push({
		op: "move",
		data: [o[0], o[1]]
	}) : c.push({
		op: "move",
		data: [o[0] + (f ? 0 : G(l[0], s)), o[1] + (f ? 0 : G(l[0], s))]
	}), u = f ? [i, a] : [i + G(l[p], s), a + G(l[p], s)], c.push({
		op: "bcurveTo",
		data: [
			e + G(l[p], s),
			t + G(l[p], s),
			n + G(l[p], s),
			r + G(l[p], s),
			u[0],
			u[1]
		]
	});
	return c;
}
function o6(e) {
	return [...e];
}
function s6(e, t = 0) {
	let n = e.length;
	if (n < 3) throw Error("A curve must have at least three points.");
	let r = [];
	if (n === 3) r.push(o6(e[0]), o6(e[1]), o6(e[2]), o6(e[2]));
	else {
		let n = [];
		n.push(e[0], e[0]);
		for (let t = 1; t < e.length; t++) n.push(e[t]), t === e.length - 1 && n.push(e[t]);
		let i = [], a = 1 - t;
		r.push(o6(n[0]));
		for (let e = 1; e + 2 < n.length; e++) {
			let t = n[e];
			i[0] = [t[0], t[1]], i[1] = [t[0] + (a * n[e + 1][0] - a * n[e - 1][0]) / 6, t[1] + (a * n[e + 1][1] - a * n[e - 1][1]) / 6], i[2] = [n[e + 1][0] + (a * n[e][0] - a * n[e + 2][0]) / 6, n[e + 1][1] + (a * n[e][1] - a * n[e + 2][1]) / 6], i[3] = [n[e + 1][0], n[e + 1][1]], r.push(i[1], i[2], i[3]);
		}
	}
	return r;
}
function c6(e, t) {
	return (e[0] - t[0]) ** 2 + (e[1] - t[1]) ** 2;
}
function l6(e, t, n) {
	let r = c6(t, n);
	if (r === 0) return c6(e, t);
	let i = ((e[0] - t[0]) * (n[0] - t[0]) + (e[1] - t[1]) * (n[1] - t[1])) / r;
	return i = Math.max(0, Math.min(1, i)), c6(e, u6(t, n, i));
}
function u6(e, t, n) {
	return [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n];
}
function d6(e, t, n, r) {
	let i = r || [];
	if (function(e, t) {
		let n = e[t + 0], r = e[t + 1], i = e[t + 2], a = e[t + 3], o = 3 * r[0] - 2 * n[0] - a[0];
		o *= o;
		let s = 3 * r[1] - 2 * n[1] - a[1];
		s *= s;
		let c = 3 * i[0] - 2 * a[0] - n[0];
		c *= c;
		let l = 3 * i[1] - 2 * a[1] - n[1];
		return l *= l, o < c && (o = c), s < l && (s = l), o + s;
	}(e, t) < n) {
		let n = e[t + 0];
		i.length ? (a = i[i.length - 1], o = n, Math.sqrt(c6(a, o)) > 1 && i.push(n)) : i.push(n), i.push(e[t + 3]);
	} else {
		let r = e[t + 0], a = e[t + 1], o = e[t + 2], s = e[t + 3], c = u6(r, a, .5), l = u6(a, o, .5), u = u6(o, s, .5), d = u6(c, l, .5), f = u6(l, u, .5), p = u6(d, f, .5);
		d6([
			r,
			c,
			d,
			p
		], 0, n, i), d6([
			p,
			f,
			u,
			s
		], 0, n, i);
	}
	var a, o;
	return i;
}
function f6(e, t) {
	return p6(e, 0, e.length, t);
}
function p6(e, t, n, r, i) {
	let a = i || [], o = e[t], s = e[n - 1], c = 0, l = 1;
	for (let r = t + 1; r < n - 1; ++r) {
		let t = l6(e[r], o, s);
		t > c && (c = t, l = r);
	}
	return Math.sqrt(c) > r ? (p6(e, t, l + 1, r, a), p6(e, l, n, r, a)) : (a.length || a.push(o), a.push(s)), a;
}
function m6(e, t = .15, n) {
	let r = [], i = (e.length - 1) / 3;
	for (let n = 0; n < i; n++) d6(e, 3 * n, t, r);
	return n && n > 0 ? p6(r, 0, r.length, n) : r;
}
var h6 = "none", g6 = class {
	constructor(e) {
		this.defaultOptions = {
			maxRandomnessOffset: 2,
			roughness: 1,
			bowing: 1,
			stroke: "#000",
			strokeWidth: 1,
			curveTightness: 0,
			curveFitting: .95,
			curveStepCount: 9,
			fillStyle: "hachure",
			fillWeight: -1,
			hachureAngle: -41,
			hachureGap: -1,
			dashOffset: -1,
			dashGap: -1,
			zigzagOffset: -1,
			seed: 0,
			disableMultiStroke: !1,
			disableMultiStrokeFill: !1,
			preserveVertices: !1,
			fillShapeRoughnessGain: .8
		}, this.config = e || {}, this.config.options && (this.defaultOptions = this._o(this.config.options));
	}
	static newSeed() {
		return Math.floor(Math.random() * 2 ** 31);
	}
	_o(e) {
		return e ? Object.assign({}, this.defaultOptions, e) : this.defaultOptions;
	}
	_d(e, t, n) {
		return {
			shape: e,
			sets: t || [],
			options: n || this.defaultOptions
		};
	}
	line(e, t, n, r, i) {
		let a = this._o(i);
		return this._d("line", [m3(e, t, n, r, a)], a);
	}
	rectangle(e, t, n, r, i) {
		let a = this._o(i), o = [], s = function(e, t) {
			return h3(e, !0, t);
		}([
			[e, t],
			[e + n, t],
			[e + n, t + r],
			[e, t + r]
		], a);
		if (a.fill) {
			let i = [
				[e, t],
				[e + n, t],
				[e + n, t + r],
				[e, t + r]
			];
			a.fillStyle === "solid" ? o.push(x3([i], a)) : o.push(S3([i], a));
		}
		return a.stroke !== h6 && o.push(s), this._d("rectangle", o, a);
	}
	ellipse(e, t, n, r, i) {
		let a = this._o(i), o = [], s = _3(n, r, a), c = v3(e, t, a, s);
		if (a.fill) {
			if (a.fillStyle === "solid") {
				let n = v3(e, t, a, s).opset;
				n.type = "fillPath", o.push(n);
			} else o.push(S3([c.estimatedPoints], a));
		}
		return a.stroke !== h6 && o.push(c.opset), this._d("ellipse", o, a);
	}
	circle(e, t, n, r) {
		let i = this.ellipse(e, t, n, n, r);
		return i.shape = "circle", i;
	}
	linearPath(e, t) {
		let n = this._o(t);
		return this._d("linearPath", [h3(e, !1, n)], n);
	}
	arc(e, t, n, r, i, a, o = !1, s) {
		let c = this._o(s), l = [], u = y3(e, t, n, r, i, a, o, !0, c);
		if (o && c.fill) {
			if (c.fillStyle === "solid") {
				let o = Object.assign({}, c);
				o.disableMultiStroke = !0;
				let s = y3(e, t, n, r, i, a, !0, !1, o);
				s.type = "fillPath", l.push(s);
			} else l.push(function(e, t, n, r, i, a, o) {
				let s = e, c = Math.abs(n / 2), l = Math.abs(r / 2);
				c += G(.01 * c, o), l += G(.01 * l, o);
				let u = i, d = a;
				for (; u < 0;) u += 2 * Math.PI, d += 2 * Math.PI;
				d - u > 2 * Math.PI && (u = 0, d = 2 * Math.PI);
				let f = (d - u) / o.curveStepCount, p = [];
				for (let e = u; e <= d; e += f) p.push([s + c * Math.cos(e), t + l * Math.sin(e)]);
				return p.push([s + c * Math.cos(d), t + l * Math.sin(d)]), p.push([s, t]), S3([p], o);
			}(e, t, n, r, i, a, c));
		}
		return c.stroke !== h6 && l.push(u), this._d("arc", l, c);
	}
	curve(e, t) {
		let n = this._o(t), r = [], i = g3(e, n);
		if (n.fill && n.fill !== h6) {
			if (n.fillStyle === "solid") {
				let t = g3(e, Object.assign(Object.assign({}, n), {
					disableMultiStroke: !0,
					roughness: n.roughness ? n.roughness + n.fillShapeRoughnessGain : 0
				}));
				r.push({
					type: "fillPath",
					ops: this._mergedShape(t.ops)
				});
			} else {
				let t = [], i = e;
				if (i.length) {
					let e = typeof i[0][0] == "number" ? [i] : i;
					for (let r of e) r.length < 3 ? t.push(...r) : r.length === 3 ? t.push(...m6(s6([
						r[0],
						r[0],
						r[1],
						r[2]
					]), 10, (1 + n.roughness) / 2)) : t.push(...m6(s6(r), 10, (1 + n.roughness) / 2));
				}
				t.length && r.push(S3([t], n));
			}
		}
		return n.stroke !== h6 && r.push(i), this._d("curve", r, n);
	}
	polygon(e, t) {
		let n = this._o(t), r = [], i = h3(e, !0, n);
		return n.fill && (n.fillStyle === "solid" ? r.push(x3([e], n)) : r.push(S3([e], n))), n.stroke !== h6 && r.push(i), this._d("polygon", r, n);
	}
	path(e, t) {
		let n = this._o(t), r = [];
		if (!e) return this._d("path", r, n);
		e = (e || "").replace(/\n/g, " ").replace(/(-\s)/g, "-").replace("/(ss)/g", " ");
		let i = n.fill && n.fill !== "transparent" && n.fill !== h6, a = n.stroke !== h6, o = !!(n.simplification && n.simplification < 1), s = function(e, t, n) {
			let r = u3(l3(c3(e))), i = [], a = [], o = [0, 0], s = [], c = () => {
				s.length >= 4 && a.push(...m6(s, t)), s = [];
			}, l = () => {
				c(), a.length && (i.push(a), a = []);
			};
			for (let { key: e, data: t } of r) switch (e) {
				case "M":
					l(), o = [t[0], t[1]], a.push(o);
					break;
				case "L":
					c(), a.push([t[0], t[1]]);
					break;
				case "C":
					if (!s.length) {
						let e = a.length ? a[a.length - 1] : o;
						s.push([e[0], e[1]]);
					}
					s.push([t[0], t[1]]), s.push([t[2], t[3]]), s.push([t[4], t[5]]);
					break;
				case "Z": c(), a.push([o[0], o[1]]);
			}
			if (l(), !n) return i;
			let u = [];
			for (let e of i) {
				let t = f6(e, n);
				t.length && u.push(t);
			}
			return u;
		}(e, 1, o ? 4 - 4 * (n.simplification || 1) : (1 + n.roughness) / 2), c = b3(e, n);
		if (i) {
			if (n.fillStyle === "solid") {
				if (s.length === 1) {
					let t = b3(e, Object.assign(Object.assign({}, n), {
						disableMultiStroke: !0,
						roughness: n.roughness ? n.roughness + n.fillShapeRoughnessGain : 0
					}));
					r.push({
						type: "fillPath",
						ops: this._mergedShape(t.ops)
					});
				} else r.push(x3(s, n));
			} else r.push(S3(s, n));
		}
		return a && (o ? s.forEach(((e) => {
			r.push(h3(e, !1, n));
		})) : r.push(c)), this._d("path", r, n);
	}
	opsToPath(e, t) {
		let n = "";
		for (let r of e.ops) {
			let e = typeof t == "number" && t >= 0 ? r.data.map(((e) => +e.toFixed(t))) : r.data;
			switch (r.op) {
				case "move":
					n += `M${e[0]} ${e[1]} `;
					break;
				case "bcurveTo":
					n += `C${e[0]} ${e[1]}, ${e[2]} ${e[3]}, ${e[4]} ${e[5]} `;
					break;
				case "lineTo": n += `L${e[0]} ${e[1]} `;
			}
		}
		return n.trim();
	}
	toPaths(e) {
		let t = e.sets || [], n = e.options || this.defaultOptions, r = [];
		for (let e of t) {
			let t = null;
			switch (e.type) {
				case "path":
					t = {
						d: this.opsToPath(e),
						stroke: n.stroke,
						strokeWidth: n.strokeWidth,
						fill: h6
					};
					break;
				case "fillPath":
					t = {
						d: this.opsToPath(e),
						stroke: h6,
						strokeWidth: 0,
						fill: n.fill || h6
					};
					break;
				case "fillSketch": t = this.fillSketch(e, n);
			}
			t && r.push(t);
		}
		return r;
	}
	fillSketch(e, t) {
		let n = t.fillWeight;
		return n < 0 && (n = t.strokeWidth / 2), {
			d: this.opsToPath(e),
			stroke: t.fill || h6,
			strokeWidth: n,
			fill: h6
		};
	}
	_mergedShape(e) {
		return e.filter(((e, t) => t === 0 || e.op !== "move"));
	}
}, _6 = class {
	constructor(e, t) {
		this.canvas = e, this.ctx = this.canvas.getContext("2d"), this.gen = new g6(t);
	}
	draw(e) {
		let t = e.sets || [], n = e.options || this.getDefaultOptions(), r = this.ctx, i = e.options.fixedDecimalPlaceDigits;
		for (let a of t) switch (a.type) {
			case "path":
				r.save(), r.strokeStyle = n.stroke === "none" ? "transparent" : n.stroke, r.lineWidth = n.strokeWidth, n.strokeLineDash && r.setLineDash(n.strokeLineDash), n.strokeLineDashOffset && (r.lineDashOffset = n.strokeLineDashOffset), this._drawToContext(r, a, i), r.restore();
				break;
			case "fillPath": {
				r.save(), r.fillStyle = n.fill || "";
				let t = e.shape === "curve" || e.shape === "polygon" || e.shape === "path" ? "evenodd" : "nonzero";
				this._drawToContext(r, a, i, t), r.restore();
				break;
			}
			case "fillSketch": this.fillSketch(r, a, n);
		}
	}
	fillSketch(e, t, n) {
		let r = n.fillWeight;
		r < 0 && (r = n.strokeWidth / 2), e.save(), n.fillLineDash && e.setLineDash(n.fillLineDash), n.fillLineDashOffset && (e.lineDashOffset = n.fillLineDashOffset), e.strokeStyle = n.fill || "", e.lineWidth = r, this._drawToContext(e, t, n.fixedDecimalPlaceDigits), e.restore();
	}
	_drawToContext(e, t, n, r = "nonzero") {
		e.beginPath();
		for (let r of t.ops) {
			let t = typeof n == "number" && n >= 0 ? r.data.map(((e) => +e.toFixed(n))) : r.data;
			switch (r.op) {
				case "move":
					e.moveTo(t[0], t[1]);
					break;
				case "bcurveTo":
					e.bezierCurveTo(t[0], t[1], t[2], t[3], t[4], t[5]);
					break;
				case "lineTo": e.lineTo(t[0], t[1]);
			}
		}
		t.type === "fillPath" ? e.fill(r) : e.stroke();
	}
	get generator() {
		return this.gen;
	}
	getDefaultOptions() {
		return this.gen.defaultOptions;
	}
	line(e, t, n, r, i) {
		let a = this.gen.line(e, t, n, r, i);
		return this.draw(a), a;
	}
	rectangle(e, t, n, r, i) {
		let a = this.gen.rectangle(e, t, n, r, i);
		return this.draw(a), a;
	}
	ellipse(e, t, n, r, i) {
		let a = this.gen.ellipse(e, t, n, r, i);
		return this.draw(a), a;
	}
	circle(e, t, n, r) {
		let i = this.gen.circle(e, t, n, r);
		return this.draw(i), i;
	}
	linearPath(e, t) {
		let n = this.gen.linearPath(e, t);
		return this.draw(n), n;
	}
	polygon(e, t) {
		let n = this.gen.polygon(e, t);
		return this.draw(n), n;
	}
	arc(e, t, n, r, i, a, o = !1, s) {
		let c = this.gen.arc(e, t, n, r, i, a, o, s);
		return this.draw(c), c;
	}
	curve(e, t) {
		let n = this.gen.curve(e, t);
		return this.draw(n), n;
	}
	path(e, t) {
		let n = this.gen.path(e, t);
		return this.draw(n), n;
	}
}, v6 = "http://www.w3.org/2000/svg", y6 = class {
	constructor(e, t) {
		this.svg = e, this.gen = new g6(t);
	}
	draw(e) {
		let t = e.sets || [], n = e.options || this.getDefaultOptions(), r = this.svg.ownerDocument || window.document, i = r.createElementNS(v6, "g"), a = e.options.fixedDecimalPlaceDigits;
		for (let o of t) {
			let t = null;
			switch (o.type) {
				case "path":
					t = r.createElementNS(v6, "path"), t.setAttribute("d", this.opsToPath(o, a)), t.setAttribute("stroke", n.stroke), t.setAttribute("stroke-width", n.strokeWidth + ""), t.setAttribute("fill", "none"), n.strokeLineDash && t.setAttribute("stroke-dasharray", n.strokeLineDash.join(" ").trim()), n.strokeLineDashOffset && t.setAttribute("stroke-dashoffset", `${n.strokeLineDashOffset}`);
					break;
				case "fillPath":
					t = r.createElementNS(v6, "path"), t.setAttribute("d", this.opsToPath(o, a)), t.setAttribute("stroke", "none"), t.setAttribute("stroke-width", "0"), t.setAttribute("fill", n.fill || ""), e.shape !== "curve" && e.shape !== "polygon" || t.setAttribute("fill-rule", "evenodd");
					break;
				case "fillSketch": t = this.fillSketch(r, o, n);
			}
			t && i.appendChild(t);
		}
		return i;
	}
	fillSketch(e, t, n) {
		let r = n.fillWeight;
		r < 0 && (r = n.strokeWidth / 2);
		let i = e.createElementNS(v6, "path");
		return i.setAttribute("d", this.opsToPath(t, n.fixedDecimalPlaceDigits)), i.setAttribute("stroke", n.fill || ""), i.setAttribute("stroke-width", r + ""), i.setAttribute("fill", "none"), n.fillLineDash && i.setAttribute("stroke-dasharray", n.fillLineDash.join(" ").trim()), n.fillLineDashOffset && i.setAttribute("stroke-dashoffset", `${n.fillLineDashOffset}`), i;
	}
	get generator() {
		return this.gen;
	}
	getDefaultOptions() {
		return this.gen.defaultOptions;
	}
	opsToPath(e, t) {
		return this.gen.opsToPath(e, t);
	}
	line(e, t, n, r, i) {
		let a = this.gen.line(e, t, n, r, i);
		return this.draw(a);
	}
	rectangle(e, t, n, r, i) {
		let a = this.gen.rectangle(e, t, n, r, i);
		return this.draw(a);
	}
	ellipse(e, t, n, r, i) {
		let a = this.gen.ellipse(e, t, n, r, i);
		return this.draw(a);
	}
	circle(e, t, n, r) {
		let i = this.gen.circle(e, t, n, r);
		return this.draw(i);
	}
	linearPath(e, t) {
		let n = this.gen.linearPath(e, t);
		return this.draw(n);
	}
	polygon(e, t) {
		let n = this.gen.polygon(e, t);
		return this.draw(n);
	}
	arc(e, t, n, r, i, a, o = !1, s) {
		let c = this.gen.arc(e, t, n, r, i, a, o, s);
		return this.draw(c);
	}
	curve(e, t) {
		let n = this.gen.curve(e, t);
		return this.draw(n);
	}
	path(e, t) {
		let n = this.gen.path(e, t);
		return this.draw(n);
	}
}, K = {
	canvas: (e, t) => new _6(e, t),
	svg: (e, t) => new y6(e, t),
	generator: (e) => new g6(e),
	newSeed: () => g6.newSeed()
}, 
// ../../node_modules/.pnpm/mermaid@11.17.2/node_modules/mermaid/dist/chunks/mermaid.core/chunk-4HAMMTFA.mjs
b6 = 1, x6 = 3;
async function S6(e) {
	let t = e.getElementsByTagName("img");
	if (!t || t.length === 0) return;
	let n = !C6(e);
	await Promise.all([...t].map((e) => new Promise((t) => {
		function r() {
			if (e.style.display = "flex", e.style.flexDirection = "column", n) {
				let [t = es.fontSize] = a0(V().fontSize ? V().fontSize : window.getComputedStyle(document.body).fontSize), n = t * 5 + "px";
				e.style.minWidth = n, e.style.maxWidth = n;
			} else e.style.width = "100%";
			t(e);
		}
		N(r, "setupImage"), setTimeout(() => {
			e.complete && r();
		}), e.addEventListener("error", r), e.addEventListener("load", r);
	})));
}
function C6(e) {
	return e.nodeType === x6 ? e.textContent?.trim() !== "" : e.nodeType !== b6 || e.tagName.toLowerCase() === "img" ? !1 : [...e.childNodes].some(C6);
}
N(S6, "configureLabelImages"), N(C6, "hasTextBesidesImages");
var w6 = 3, T6 = 32, E6 = /* @__PURE__ */ N(async (e, t, n) => {
	let r = V(), i = e.insert("g").attr("class", n ?? "node default").attr("id", t.domId || t.id), a = i.insert("g").attr("class", "label").attr("style", d0(t.labelStyle)), o = [
		{
			text: typeof t.label == "string" ? t.label : t.label?.[0] ?? "",
			cssClass: "c4-name"
		},
		{
			text: t.stereotype,
			cssClass: "c4-type"
		},
		...(t.description ?? []).map((e) => ({
			text: e,
			cssClass: "c4-descr"
		}))
	].filter((e) => e.text), s = t.width ? Math.max(t.width - 2 * (t.padding ?? 0), T6) : V().flowchart?.wrappingWidth ?? 200, c = r.c4?.wrap ?? !0 ? s : 1e400, l = await Promise.all(o.map(async (e) => {
		let n = a.append("g").attr("class", e.cssClass), i = await g4(n, hc(l0(e.text ?? ""), r), {
			useHtmlLabels: !1,
			markdown: !1,
			isNode: !0,
			width: c,
			style: t.labelStyle
		}, r);
		return H(i).selectAll("tspan.text-outer-tspan").attr("text-anchor", "middle"), H(i).selectAll("tspan.text-inner-tspan").attr("font-weight", null).attr("font-style", null), {
			el: n,
			box: n.node().getBBox()
		};
	})), u = Math.max(...l.map(({ box: e }) => e.width), 0), d = 0;
	for (let { el: e, box: t } of l) e.attr("transform", `translate(${u / 2 - t.x - t.width / 2}, ${d - t.y})`), d += t.height + w6;
	let f = l.length > 0 ? d - w6 : 0;
	return a.insert("rect", ":first-child"), a.attr("transform", `translate(${-u / 2}, ${-f / 2})`), {
		shapeSvg: i,
		bbox: a.node().getBBox(),
		halfPadding: (t.padding ?? 0) / 2,
		label: a
	};
}, "c4LabelHelper"), q = /* @__PURE__ */ N(async (e, t, n) => {
	if (t.stereotype !== void 0) return E6(e, t, n);
	let r, i = t.useHtmlLabels || os(V()?.htmlLabels);
	r = n || "node default";
	let a = e.insert("g").attr("class", r).attr("id", t.domId || t.id), o = a.insert("g").attr("class", "label").attr("style", d0(t.labelStyle)), s;
	s = t.label === void 0 ? "" : typeof t.label == "string" ? t.label : t.label[0];
	let c = !!t.icon || !!t.img, l = t.labelType === "markdown", u = await g4(o, hc(l0(s), V()), {
		useHtmlLabels: i,
		width: t.width || t.wrappingWidth || V().flowchart?.wrappingWidth,
		classes: l ? "markdown-node-label" : "",
		style: t.labelStyle,
		addSvgBackground: c,
		markdown: l
	}, V()), d = (t?.padding ?? 0) / 2, f;
	if (i) {
		let e = u.children[0], t = H(u);
		await S6(e), f = await S2.measure(() => e.getBoundingClientRect()), t.attr("width", f.width), t.attr("height", f.height);
	} else f = await S2.measure(() => u.getBBox());
	return i ? o.attr("transform", "translate(" + -f.width / 2 + ", " + -f.height / 2 + ")") : o.attr("transform", "translate(0, " + -f.height / 2 + ")"), t.centerLabel && o.attr("transform", "translate(" + -f.width / 2 + ", " + -f.height / 2 + ")"), o.insert("rect", ":first-child"), {
		shapeSvg: a,
		bbox: f,
		halfPadding: d,
		label: o
	};
}, "labelHelper"), eb = /* @__PURE__ */ N(async (e, t, n) => {
	let r = n.useHtmlLabels ?? Es(V()), i = e.insert("g").attr("class", "label").attr("style", n.labelStyle || ""), a = await g4(i, hc(l0(t), V()), {
		useHtmlLabels: r,
		width: n.width || V()?.flowchart?.wrappingWidth,
		style: n.labelStyle,
		addSvgBackground: !!n.icon || !!n.img
	}), o = n.padding / 2, s;
	if (Es(V())) {
		let e = a.children[0], t = H(a);
		s = await S2.measure(() => e.getBoundingClientRect()), t.attr("width", s.width), t.attr("height", s.height);
	} else s = await S2.measure(() => a.getBBox());
	return r ? i.attr("transform", "translate(" + -s.width / 2 + ", " + -s.height / 2 + ")") : i.attr("transform", "translate(0, " + -s.height / 2 + ")"), n.centerLabel && i.attr("transform", "translate(" + -s.width / 2 + ", " + -s.height / 2 + ")"), i.insert("rect", ":first-child"), {
		shapeSvg: e,
		bbox: s,
		halfPadding: o,
		label: i
	};
}, "insertLabel"), J = /* @__PURE__ */ N((e, t, n) => {
	if (n) {
		e.width = n.width, e.height = n.height;
		return;
	}
	let r = t.node().getBBox();
	e.width = r.width, e.height = r.height;
}, "updateNodeBounds"), Y = /* @__PURE__ */ N((e, t) => (e.look === "handDrawn" ? "rough-node" : "node") + " " + e.cssClasses + " " + (t || ""), "getNodeClasses");
function X(e) {
	let t = e.map((e, t) => `${t === 0 ? "M" : "L"}${e.x},${e.y}`);
	return t.push("Z"), t.join(" ");
}
function tb(e, t, n, r, i, a) {
	let o = [], s = n - e, c = r - t, l = s / a, u = 2 * Math.PI / l, d = t + c / 2;
	for (let t = 0; t <= 50; t++) {
		let n = e + t / 50 * s, r = d + i * Math.sin(u * (n - e));
		o.push({
			x: n,
			y: r
		});
	}
	return o;
}
function nb(e, t, n, r, i, a) {
	let o = [], s = i * Math.PI / 180, c = (a * Math.PI / 180 - s) / (r - 1);
	for (let i = 0; i < r; i++) {
		let r = s + i * c, a = e + n * Math.cos(r), l = t + n * Math.sin(r);
		o.push({
			x: -a,
			y: -l
		});
	}
	return o;
}
function rb(e) {
	let t = Array.from(e.childNodes).filter((e) => e.tagName === "path"), n = document.createElementNS("http://www.w3.org/2000/svg", "path"), r = t.map((e) => e.getAttribute("d")).filter((e) => e !== null).join(" ");
	n.setAttribute("d", r);
	let i = t.find((e) => e.getAttribute("fill") !== "none"), a = t.find((e) => e.getAttribute("stroke") !== "none"), o = /* @__PURE__ */ N((e, t) => e?.getAttribute(t) ?? void 0, "getAttr");
	if (i) {
		let e = {
			fill: o(i, "fill"),
			"fill-opacity": o(i, "fill-opacity") ?? "1"
		};
		Object.entries(e).forEach(([e, t]) => {
			t && n.setAttribute(e, t);
		});
	}
	if (a) {
		let e = {
			stroke: o(a, "stroke"),
			"stroke-width": o(a, "stroke-width") ?? "1",
			"stroke-opacity": o(a, "stroke-opacity") ?? "1"
		};
		Object.entries(e).forEach(([e, t]) => {
			t && n.setAttribute(e, t);
		});
	}
	let s = document.createElementNS("http://www.w3.org/2000/svg", "g");
	return s.appendChild(n), s;
}
N(X, "createPathFromPoints"), N(tb, "generateFullSineWavePoints"), N(nb, "generateCirclePoints"), N(rb, "mergePaths");
var ib = /* @__PURE__ */ N((e, t) => {
	var n = e.x, r = e.y, i = t.x - n, a = t.y - r, o = e.width / 2, s = e.height / 2, c, l;
	return Math.abs(a) * o > Math.abs(i) * s ? (a < 0 && (s = -s), c = a === 0 ? 0 : s * i / a, l = s) : (i < 0 && (o = -o), c = o, l = i === 0 ? 0 : o * a / i), {
		x: n + c,
		y: r + l
	};
}, "intersectRect"), ab = /* @__PURE__ */ N((e, t, n, r, i) => [
	"M",
	e + i,
	t,
	"H",
	e + n - i,
	"A",
	i,
	i,
	0,
	0,
	1,
	e + n,
	t + i,
	"V",
	t + r - i,
	"A",
	i,
	i,
	0,
	0,
	1,
	e + n - i,
	t + r,
	"H",
	e + i,
	"A",
	i,
	i,
	0,
	0,
	1,
	e,
	t + r - i,
	"V",
	t + i,
	"A",
	i,
	i,
	0,
	0,
	1,
	e + i,
	t,
	"Z"
].join(" "), "createRoundedRectPathD"), ob = /* @__PURE__ */ N(async (e, t, n, r = !1, i = !1) => {
	let a = t || "";
	typeof a == "object" && (a = a[0]);
	let o = V(), s = Es(o);
	return await g4(e, a, {
		style: n,
		isTitle: r,
		useHtmlLabels: s,
		markdown: !1,
		isNode: i,
		width: 1e400
	}, o);
}, "createLabel");
function sb(e, t) {
	return e.intersect(t);
}
function cb(e, t, n, r) {
	var i = e.x, a = e.y, o = i - r.x, s = a - r.y, c = Math.sqrt(t * t * s * s + n * n * o * o), l = Math.abs(t * n * o / c);
	r.x < i && (l = -l);
	var u = Math.abs(t * n * s / c);
	return r.y < a && (u = -u), {
		x: i + l,
		y: a + u
	};
}
N(sb, "intersectNode"), N(cb, "intersectEllipse");
var lb = cb;
function ub(e, t, n) {
	return lb(e, t, t, n);
}
function db(e, t, n, r) {
	{
		let i = t.y - e.y, a = e.x - t.x, o = t.x * e.y - e.x * t.y, s = i * n.x + a * n.y + o, c = i * r.x + a * r.y + o;
		if (s !== 0 && c !== 0 && fb(s, c)) return;
		let l = r.y - n.y, u = n.x - r.x, d = r.x * n.y - n.x * r.y, f = l * e.x + u * e.y + d, p = l * t.x + u * t.y + d;
		if (Math.abs(f) < 1e-6 && Math.abs(p) < 1e-6 && fb(f, p)) return;
		let m = i * u - l * a;
		if (m === 0) return;
		let h = Math.abs(m / 2), g = a * d - u * o, _ = g < 0 ? (g - h) / m : (g + h) / m;
		return g = l * o - i * d, {
			x: _,
			y: g < 0 ? (g - h) / m : (g + h) / m
		};
	}
}
function fb(e, t) {
	return e * t > 0;
}
N(ub, "intersectCircle"), N(db, "intersectLine"), N(fb, "sameSign");
var pb = db;
function mb(e, t, n) {
	let r = e.x, i = e.y, a = [], o = 1e400, s = 1e400;
	typeof t.forEach == "function" ? t.forEach(function(e) {
		o = Math.min(o, e.x), s = Math.min(s, e.y);
	}) : (o = Math.min(o, t.x), s = Math.min(s, t.y));
	let c = r - e.width / 2 - o, l = i - e.height / 2 - s;
	for (let r = 0; r < t.length; r++) {
		let i = t[r], o = t[r < t.length - 1 ? r + 1 : 0], s = pb(e, n, {
			x: c + i.x,
			y: l + i.y
		}, {
			x: c + o.x,
			y: l + o.y
		});
		s && a.push(s);
	}
	return a.length ? (a.length > 1 && a.sort(function(e, t) {
		let r = e.x - n.x, i = e.y - n.y, a = Math.sqrt(r * r + i * i), o = t.x - n.x, s = t.y - n.y, c = Math.sqrt(o * o + s * s);
		return a < c ? -1 : a === c ? 0 : 1;
	}), a[0]) : e;
}
N(mb, "intersectPolygon");
var Z = {
	node: sb,
	circle: ub,
	ellipse: lb,
	polygon: mb,
	rect: ib
};
function hb(e, t) {
	let { labelStyles: n } = U(t);
	t.labelStyle = n;
	let r = Y(t), i = r;
	r || (i = "anchor");
	let a = e.insert("g").attr("class", i).attr("id", t.domId || t.id), { cssStyles: o } = t, s = K.svg(a), c = W(t, {
		fill: "black",
		stroke: "none",
		fillStyle: "solid"
	});
	t.look !== "handDrawn" && (c.roughness = 0);
	let l = s.circle(0, 0, 2, c), u = a.insert(() => l, ":first-child");
	return u.attr("class", "anchor").attr("style", d0(o)), J(t, u), t.intersect = function(e) {
		return P.info("Circle intersect", t, 1, e), Z.circle(t, 1, e);
	}, a;
}
function gb(e, t, n, r, i, a, o) {
	let s = (e + n) / 2, c = (t + r) / 2, l = Math.atan2(r - t, n - e), u = (n - e) / 2, d = (r - t) / 2, f = u / i, p = d / a, m = Math.sqrt(f ** 2 + p ** 2);
	if (m > 1) throw Error("The given radii are too small to create an arc between the points.");
	let h = Math.sqrt(1 - m ** 2), g = s + h * a * Math.sin(l) * (o ? -1 : 1), _ = c - h * i * Math.cos(l) * (o ? -1 : 1), v = Math.atan2((t - _) / a, (e - g) / i), y = Math.atan2((r - _) / a, (n - g) / i) - v;
	o && y < 0 && (y += 2 * Math.PI), !o && y > 0 && (y -= 2 * Math.PI);
	let b = [];
	for (let e = 0; e < 20; e++) {
		let t = v + e / 19 * y, n = g + i * Math.cos(t), r = _ + a * Math.sin(t);
		b.push({
			x: n,
			y: r
		});
	}
	return b;
}
function _b(e, t, n) {
	let [r, i] = [t, n].sort((e, t) => t - e);
	return i * (1 - Math.sqrt(1 - (e / r / 2) ** 2));
}
async function vb(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i, s = /* @__PURE__ */ N((e) => e + o, "calcTotalHeight"), c = /* @__PURE__ */ N((e) => {
		let t = e / 2;
		return [t / (2.5 + e / 50), t];
	}, "calcEllipseRadius"), { shapeSvg: l, bbox: u } = await q(e, t, Y(t)), d = s(t?.height ? t?.height : u.height), [f, p] = c(d), m = _b(d, f, p), h = (t?.width ? t?.width : u.width) + a * 2 + m - m, { cssStyles: g } = t, _ = [
		{
			x: h / 2,
			y: -d / 2
		},
		{
			x: -h / 2,
			y: -d / 2
		},
		...gb(-h / 2, -d / 2, -h / 2, d / 2, f, p, !1),
		{
			x: h / 2,
			y: d / 2
		},
		...gb(h / 2, d / 2, h / 2, -d / 2, f, p, !0)
	], v = K.svg(l), y = W(t, {});
	t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid");
	let b = X(_), x = v.path(b, y), S = l.insert(() => x, ":first-child");
	return S.attr("class", "basic label-container outer-path"), g && t.look !== "handDrawn" && S.selectAll("path").attr("style", g), r && t.look !== "handDrawn" && S.selectAll("path").attr("style", r), S.attr("transform", `translate(${f / 2}, 0)`), J(t, S), t.intersect = function(e) {
		return Z.polygon(t, _, e);
	}, l;
}
async function yb(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: i } = U(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o, label: s } = await q(e, t, Y(t)), c = n?.nodeBorder ?? n?.lineColor ?? "currentColor", l = t.padding ?? 12, u = Math.max(o.width + l * 2, t.width ?? 0, 80), d = Math.max(Math.min(u * .08, 12), 5), f = Math.max(o.height + l * 2 + d, t.height ?? 0), p = -f / 2 + d, m = f / 2, h = u * .72, g = [
		`M${-u / 2},${p}`,
		`L${-h / 2},${m}`,
		`A${h / 2},${d} 0 0 0 ${h / 2},${m}`,
		`L${u / 2},${p}`,
		`A${u / 2},${d} 0 0 0 ${-u / 2},${p}`,
		"Z"
	].join(" "), { cssStyles: _ } = t, v = a.insert("g", ":first-child").attr("class", "basic label-container");
	if (t.look === "handDrawn") {
		let e = K.svg(a).path(g, W(t, {}));
		v.node()?.appendChild(e), _ && v.attr("style", _);
	} else v.append("path").attr("d", g).attr("style", i);
	v.append("ellipse").attr("cx", 0).attr("cy", p).attr("rx", u / 2).attr("ry", d).attr("style", `fill:none;stroke:${c};stroke-width:1px`), J(t, v);
	let y = p + (m - p) / 2;
	s.attr("transform", `translate(${-(o.width / 2) - (o.x - (o.left ?? 0))}, ${y - o.height / 2 - (o.y - (o.top ?? 0))})`);
	let b = /* @__PURE__ */ N((e, t, n) => Array.from({ length: 13 }, (r, i) => {
		let a = Math.PI - i * Math.PI / 12;
		return {
			x: e * Math.cos(a),
			y: t + n * d * Math.sin(a)
		};
	}), "arc"), x = [...b(u / 2, p, -1), ...b(h / 2, m, 1).reverse()];
	return t.intersect = function(e) {
		return Z.polygon(t, x, e);
	}, a;
}
N(hb, "anchor"), N(gb, "generateArcPoints"), N(_b, "calculateArcSagitta"), N(vb, "bowTieRect"), N(yb, "bucket");
var bb = 20, xb = 8, Sb = 80, Cb = 8;
async function wb(e, t) {
	let { themeVariables: n } = V(), r = n.clusterBkg, i = n.clusterBorder, { nodeStyles: a } = U(t), { shapeSvg: o, bbox: s } = await q(e, t, Y(t)), c = t.padding ?? 8, l = s.height, u = Math.max(s.width + c * 2, Sb, t?.width ?? 0), d = Math.max(l + xb + bb + c * 2, t?.height ?? 0), f = -u / 2, p = -d / 2, m = -(xb + bb) / 2, h = o.select(".label"), g;
	if (h && (t.useHtmlLabels ?? Es(V()) ? h.attr("transform", `translate(${-s.width / 2}, ${-s.height / 2 + m})`) : h.attr("transform", `translate(0, ${-s.height / 2 + m})`)), t.look === "handDrawn") {
		let e = K.svg(o), n = W(t, {
			fill: r,
			stroke: i,
			fillStyle: "solid"
		}), a = e.path(ab(f, p, u, d, Cb), n);
		(g = o.insert(() => a, ":first-child")).attr("class", "basic label-container collapsed-group").attr("style", d0(t.cssStyles));
	} else (g = o.insert("rect", ":first-child")).attr("class", "basic label-container collapsed-group").attr("style", a).attr("rx", Cb).attr("ry", Cb).attr("x", f).attr("y", p).attr("width", u).attr("height", d).attr("fill", r).attr("stroke", i);
	let _ = p + c + l + xb;
	o.append("line").attr("class", "collapsed-separator").attr("x1", f + 8).attr("y1", _).attr("x2", f + u - 8).attr("y2", _).attr("stroke", i).attr("stroke-dasharray", "3, 3");
	let v = _ + bb / 2;
	for (let e = -1; e <= 1; e++) o.append("circle").attr("class", "collapsed-indicator").attr("cx", e * 10).attr("cy", v).attr("r", 2.5).attr("fill", i);
	return J(t, g), t.calcIntersect = function(e, t) {
		return Z.rect(e, t);
	}, t.intersect = function(e) {
		return Z.rect(t, e);
	}, o;
}
function Tb(e, t, n, r) {
	return e.insert("polygon", ":first-child").attr("points", r.map(function(e) {
		return e.x + "," + e.y;
	}).join(" ")).attr("class", "label-container").attr("transform", "translate(" + -t / 2 + "," + n / 2 + ")");
}
N(wb, "collapsedGroup"), N(Tb, "insertPolygonShape");
var Eb = [
	"right",
	"left",
	"up",
	"down"
], e8 = "point", t8 = /* @__PURE__ */ N((e) => {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) switch (n) {
		case "x":
			t.add("right"), t.add("left");
			break;
		case "y":
			t.add("up"), t.add("down");
			break;
		default: t.add(n);
	}
	return t;
}, "expandAndDeduplicateDirections"), n8 = /* @__PURE__ */ N((e) => Eb.filter((t) => e.has(t)).join("|") || e8, "getDirectionKey"), r8 = {
	"right|left|up|down": /* @__PURE__ */ N(({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: 0,
			y: 0
		},
		{
			x: t,
			y: 0
		},
		{
			x: r / 2,
			y: 2 * n
		},
		{
			x: r - t,
			y: 0
		},
		{
			x: r,
			y: 0
		},
		{
			x: r,
			y: -e / 3
		},
		{
			x: r + 2 * n,
			y: -e / 2
		},
		{
			x: r,
			y: -2 * e / 3
		},
		{
			x: r,
			y: -e
		},
		{
			x: r - t,
			y: -e
		},
		{
			x: r / 2,
			y: -e - 2 * n
		},
		{
			x: t,
			y: -e
		},
		{
			x: 0,
			y: -e
		},
		{
			x: 0,
			y: -2 * e / 3
		},
		{
			x: -2 * n,
			y: -e / 2
		},
		{
			x: 0,
			y: -e / 3
		}
	], "right|left|up|down"),
	"right|left|up": /* @__PURE__ */ N(({ height: e, midpoint: t, width: n }) => [
		{
			x: t,
			y: 0
		},
		{
			x: n - t,
			y: 0
		},
		{
			x: n,
			y: -e / 2
		},
		{
			x: n - t,
			y: -e
		},
		{
			x: t,
			y: -e
		},
		{
			x: 0,
			y: -e / 2
		}
	], "right|left|up"),
	"right|left|down": /* @__PURE__ */ N(({ height: e, midpoint: t, width: n }) => [
		{
			x: 0,
			y: 0
		},
		{
			x: t,
			y: -e
		},
		{
			x: n - t,
			y: -e
		},
		{
			x: n,
			y: 0
		}
	], "right|left|down"),
	"right|up|down": /* @__PURE__ */ N(({ height: e, midpoint: t, width: n }) => [
		{
			x: 0,
			y: 0
		},
		{
			x: n,
			y: -t
		},
		{
			x: n,
			y: -e + t
		},
		{
			x: 0,
			y: -e
		}
	], "right|up|down"),
	"left|up|down": /* @__PURE__ */ N(({ height: e, midpoint: t, width: n }) => [
		{
			x: n,
			y: 0
		},
		{
			x: 0,
			y: -t
		},
		{
			x: 0,
			y: -e + t
		},
		{
			x: n,
			y: -e
		}
	], "left|up|down"),
	"right|left": /* @__PURE__ */ N(({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: t,
			y: 0
		},
		{
			x: t,
			y: -n
		},
		{
			x: r - t,
			y: -n
		},
		{
			x: r - t,
			y: 0
		},
		{
			x: r,
			y: -e / 2
		},
		{
			x: r - t,
			y: -e
		},
		{
			x: r - t,
			y: -e + n
		},
		{
			x: t,
			y: -e + n
		},
		{
			x: t,
			y: -e
		},
		{
			x: 0,
			y: -e / 2
		}
	], "right|left"),
	"up|down": /* @__PURE__ */ N(({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: r / 2,
			y: 0
		},
		{
			x: 0,
			y: -n
		},
		{
			x: t,
			y: -n
		},
		{
			x: t,
			y: -e + n
		},
		{
			x: 0,
			y: -e + n
		},
		{
			x: r / 2,
			y: -e
		},
		{
			x: r,
			y: -e + n
		},
		{
			x: r - t,
			y: -e + n
		},
		{
			x: r - t,
			y: -n
		},
		{
			x: r,
			y: -n
		}
	], "up|down"),
	"right|up": /* @__PURE__ */ N(({ height: e, midpoint: t, width: n }) => [
		{
			x: 0,
			y: 0
		},
		{
			x: n,
			y: -t
		},
		{
			x: 0,
			y: -e
		}
	], "right|up"),
	"right|down": /* @__PURE__ */ N(({ height: e, width: t }) => [
		{
			x: 0,
			y: 0
		},
		{
			x: t,
			y: 0
		},
		{
			x: 0,
			y: -e
		}
	], "right|down"),
	"left|up": /* @__PURE__ */ N(({ height: e, midpoint: t, width: n }) => [
		{
			x: n,
			y: 0
		},
		{
			x: 0,
			y: -t
		},
		{
			x: n,
			y: -e
		}
	], "left|up"),
	"left|down": /* @__PURE__ */ N(({ height: e, width: t }) => [
		{
			x: t,
			y: 0
		},
		{
			x: 0,
			y: 0
		},
		{
			x: t,
			y: -e
		}
	], "left|down"),
	right: /* @__PURE__ */ N(({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: t,
			y: -n
		},
		{
			x: t,
			y: -n
		},
		{
			x: r - t,
			y: -n
		},
		{
			x: r - t,
			y: 0
		},
		{
			x: r,
			y: -e / 2
		},
		{
			x: r - t,
			y: -e
		},
		{
			x: r - t,
			y: -e + n
		},
		{
			x: t,
			y: -e + n
		},
		{
			x: t,
			y: -e + n
		}
	], "right"),
	left: /* @__PURE__ */ N(({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: t,
			y: 0
		},
		{
			x: t,
			y: -n
		},
		{
			x: r - t,
			y: -n
		},
		{
			x: r - t,
			y: -e + n
		},
		{
			x: t,
			y: -e + n
		},
		{
			x: t,
			y: -e
		},
		{
			x: 0,
			y: -e / 2
		}
	], "left"),
	up: /* @__PURE__ */ N(({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: t,
			y: -n
		},
		{
			x: t,
			y: -e + n
		},
		{
			x: 0,
			y: -e + n
		},
		{
			x: r / 2,
			y: -e
		},
		{
			x: r,
			y: -e + n
		},
		{
			x: r - t,
			y: -e + n
		},
		{
			x: r - t,
			y: -n
		}
	], "up"),
	down: /* @__PURE__ */ N(({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: r / 2,
			y: 0
		},
		{
			x: 0,
			y: -n
		},
		{
			x: t,
			y: -n
		},
		{
			x: t,
			y: -e + n
		},
		{
			x: r - t,
			y: -e + n
		},
		{
			x: r - t,
			y: -n
		},
		{
			x: r,
			y: -n
		}
	], "down"),
	[e8]: () => [{
		x: 0,
		y: 0
	}]
}, i8 = /* @__PURE__ */ N((e, t, n, r) => {
	let i = t8(e), a = (n.padding ?? 0) / 2, o = t.height + 4 * a, s = o / 2, c = r ?? t.width + 2 * s + 2 * a;
	return (r8[n8(i)] ?? r8[e8])({
		height: o,
		midpoint: s,
		padding: a,
		width: c
	});
}, "getArrowPoints");
async function a8(e, t) {
	let n = t, { shapeSvg: r, bbox: i } = await q(e, n, Y(n)), a = n.padding ?? 0, o = i.height + 2 * a, s = o / 2, c = i.width + 2 * s + a, l = n.width ?? 0, u = n.positioned && (n.widthInColumns ?? 1) > 1 && l > c ? l : c, d = i8(n.directions ?? [], i, n, u), f = Tb(r, u, o, d);
	return f.attr("style", n.style ?? null), J(n, f), n.intersect = function(e) {
		return Z.polygon(n, d, e);
	}, r;
}
async function o8(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: i } = U(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o, label: s } = await q(e, t, Y(t)), c = n?.nodeBorder ?? n?.lineColor ?? "currentColor", l = t.padding ?? 12, u = Math.max(o.width + l * 2, t.width ?? 0, 90), d = Math.max(o.height + l * 2 + 18, t.height ?? 0), f = -d / 2, { cssStyles: p } = t, m = a.insert("g", ":first-child").attr("class", "basic label-container");
	if (t.look === "handDrawn") {
		let e = K.svg(a).path(ab(-u / 2, f, u, d, 12), W(t, {}));
		m.node()?.appendChild(e), p && m.attr("style", p);
	} else m.append("rect").attr("x", -u / 2).attr("y", f).attr("width", u).attr("height", d).attr("rx", 12).attr("ry", 12).attr("style", i);
	m.append("line").attr("x1", -u / 2).attr("y1", f + 18).attr("x2", u / 2).attr("y2", f + 18).attr("style", `stroke:${c};stroke-width:1px`);
	for (let e = 0; e < 3; e++) m.append("circle").attr("cx", -u / 2 + 12 + e * 9).attr("cy", f + 9).attr("r", 2.5).attr("style", `fill:${c};stroke:none`);
	m.append("rect").attr("class", "browser-address-bar").attr("x", -u / 2 + 44).attr("y", f + 4).attr("width", Math.max(u - 56, 10)).attr("height", 10).attr("rx", 3).attr("ry", 3).attr("style", `fill:none;stroke:${c};stroke-width:1px;opacity:0.6`), J(t, m);
	let h = f + 18 + (d - 18) / 2;
	return s.attr("transform", `translate(${-(o.width / 2) - (o.x - (o.left ?? 0))}, ${h - o.height / 2 - (o.y - (o.top ?? 0))})`), t.intersect = function(e) {
		return Z.rect(t, e);
	}, a;
}
async function s8(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 28 : i, o = t.look === "neo" ? 24 : i, { shapeSvg: s, bbox: c } = await q(e, t, Y(t)), l = (t?.width ?? c.width) + (t.look === "neo" ? a * 2 : a + 12), u = (t?.height ?? c.height) + (t.look === "neo" ? o * 2 : o), d = -u, f = [
		{
			x: 12,
			y: d
		},
		{
			x: l,
			y: d
		},
		{
			x: l,
			y: 0
		},
		{
			x: 0,
			y: 0
		},
		{
			x: 0,
			y: d + 12
		},
		{
			x: 12,
			y: d
		}
	], p, { cssStyles: m } = t;
	if (t.look === "handDrawn") {
		let e = K.svg(s), n = W(t, {}), r = X(f), i = e.path(r, n);
		p = s.insert(() => i, ":first-child").attr("transform", `translate(${-l / 2}, ${u / 2})`), m && p.attr("style", m);
	} else p = Tb(s, l, u, f);
	return r && p.attr("style", r), J(t, p), t.intersect = function(e) {
		return Z.polygon(t, f, e);
	}, s;
}
function c8(e, t) {
	let { nodeStyles: n } = U(t);
	t.label = "";
	let r = e.insert("g").attr("class", Y(t)).attr("id", t.domId ?? t.id), { cssStyles: i } = t, a = Math.max(28, t.width ?? 0), o = [
		{
			x: 0,
			y: a / 2
		},
		{
			x: a / 2,
			y: 0
		},
		{
			x: 0,
			y: -a / 2
		},
		{
			x: -a / 2,
			y: 0
		}
	], s = K.svg(r), c = W(t, {});
	t.look !== "handDrawn" && (c.roughness = 0, c.fillStyle = "solid");
	let l = X(o), u = s.path(l, c), d = r.insert(() => u, ":first-child");
	return i && t.look !== "handDrawn" && d.selectAll("path").attr("style", i), n && t.look !== "handDrawn" && d.selectAll("path").attr("style", n), t.width = 28, t.height = 28, t.intersect = function(e) {
		return Z.polygon(t, o, e);
	}, r;
}
async function l8(e, t, n) {
	let { labelStyles: r, nodeStyles: i } = U(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o, halfPadding: s } = await q(e, t, Y(t)), c = n?.padding ?? s, l = t.look === "neo" ? o.width / 2 + 32 : o.width / 2 + c, u, { cssStyles: d } = t;
	if (t.look === "handDrawn") {
		let e = K.svg(a), n = W(t, {}), r = e.circle(0, 0, l * 2, n);
		(u = a.insert(() => r, ":first-child")).attr("class", "basic label-container").attr("style", d0(d));
	} else u = a.insert("circle", ":first-child").attr("class", "basic label-container").attr("style", i).attr("r", l).attr("cx", 0).attr("cy", 0);
	return J(t, u), t.calcIntersect = function(e, t) {
		let n = e.width / 2;
		return Z.circle(e, n, t);
	}, t.intersect = function(e) {
		return P.info("Circle intersect", t, l, e), Z.circle(t, l, e);
	}, a;
}
async function u8(e, t) {
	let n = t, { shapeSvg: r, bbox: i, halfPadding: a } = await q(e, n, [
		"node",
		n.cssClasses,
		n.class
	].filter(Boolean).join(" ")), o = r.insert("rect", ":first-child"), s = n.padding ?? 0, c = n.positioned ? n.width ?? 0 : i.width + s, l = n.positioned ? n.height ?? 0 : i.height + s, u = n.positioned ? -c / 2 : -i.width / 2 - a, d = n.positioned ? -l / 2 : -i.height / 2 - a;
	return o.attr("class", "basic cluster composite label-container").attr("style", n.style ?? null).attr("rx", n.rx ?? null).attr("ry", n.ry ?? null).attr("x", u).attr("y", d).attr("width", c).attr("height", l), J(n, o), n.intersect = function(e) {
		return Z.rect(n, e);
	}, r;
}
async function d8(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: i } = U(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o, label: s } = await q(e, t, Y(t)), c = n?.nodeBorder ?? n?.lineColor ?? "currentColor", l = t.padding ?? 12, u = Math.max(o.width + l * 2, t.width ?? 0, 90), d = Math.max(o.height + l * 2 + 20, t.height ?? 0), f = -d / 2, { cssStyles: p } = t, m = a.insert("g", ":first-child").attr("class", "basic label-container");
	if (t.look === "handDrawn") {
		let e = K.svg(a).path(ab(-u / 2, f, u, d, 12), W(t, {}));
		m.node()?.appendChild(e), p && m.attr("style", p);
	} else m.append("rect").attr("x", -u / 2).attr("y", f).attr("width", u).attr("height", d).attr("rx", 12).attr("ry", 12).attr("style", i);
	m.append("text").attr("x", -u / 2 + 12).attr("y", f + 16).attr("class", "console-glyph").attr("style", `font-family:monospace;font-weight:bold;font-size:14px;fill:${c}`).text(">_"), J(t, m);
	let h = f + 20 + (d - 20) / 2;
	return s.attr("transform", `translate(${-(o.width / 2) - (o.x - (o.left ?? 0))}, ${h - o.height / 2 - (o.y - (o.top ?? 0))})`), t.intersect = function(e) {
		return Z.rect(t, e);
	}, a;
}
function f8(e) {
	let t = Math.cos(Math.PI / 4), n = Math.sin(Math.PI / 4), r = e * 2, i = {
		x: r / 2 * t,
		y: r / 2 * n
	}, a = {
		x: -(r / 2) * t,
		y: r / 2 * n
	}, o = {
		x: -(r / 2) * t,
		y: -(r / 2) * n
	}, s = {
		x: r / 2 * t,
		y: -(r / 2) * n
	};
	return `M ${a.x},${a.y} L ${s.x},${s.y}
                   M ${i.x},${i.y} L ${o.x},${o.y}`;
}
function p8(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n, t.label = "";
	let i = e.insert("g").attr("class", Y(t)).attr("id", t.domId ?? t.id), a = Math.max(30, t?.width ?? 0), { cssStyles: o } = t, s = K.svg(i), c = W(t, {});
	t.look !== "handDrawn" && (c.roughness = 0, c.fillStyle = "solid");
	let l = s.circle(0, 0, a * 2, c), u = f8(a), d = s.path(u, c), f = i.insert(() => l, ":first-child");
	return f.insert(() => d), f.attr("class", "outer-path"), o && t.look !== "handDrawn" && f.selectAll("path").attr("style", o), r && t.look !== "handDrawn" && f.selectAll("path").attr("style", r), J(t, f), t.intersect = function(e) {
		return P.info("crossedCircle intersect", t, {
			radius: a,
			point: e
		}), Z.circle(t, a, e);
	}, i;
}
function m8(e, t, n, r = 100, i = 0, a = 180) {
	let o = [], s = i * Math.PI / 180, c = (a * Math.PI / 180 - s) / (r - 1);
	for (let i = 0; i < r; i++) {
		let r = s + i * c, a = e + n * Math.cos(r), l = t + n * Math.sin(r);
		o.push({
			x: -a,
			y: -l
		});
	}
	return o;
}
async function h8(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await q(e, t, Y(t)), s = t.look === "neo" ? 18 : t.padding ?? 0, c = t.look === "neo" ? 12 : t.padding ?? 0, l = a.width + s, u = a.height + c, d = Math.max(5, u * .1), { cssStyles: f } = t, p = [
		...m8(l / 2, -u / 2, d, 30, -90, 0),
		{
			x: -l / 2 - d,
			y: d
		},
		...m8(l / 2 + d * 2, -d, d, 20, -180, -270),
		...m8(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: -l / 2 - d,
			y: -u / 2
		},
		...m8(l / 2, u / 2, d, 20, 0, 90)
	], m = [
		{
			x: l / 2,
			y: -u / 2 - d
		},
		{
			x: -l / 2,
			y: -u / 2 - d
		},
		...m8(l / 2, -u / 2, d, 20, -90, 0),
		{
			x: -l / 2 - d,
			y: -d
		},
		...m8(l / 2 + l * .1, -d, d, 20, -180, -270),
		...m8(l / 2 + l * .1, d, d, 20, -90, -180),
		{
			x: -l / 2 - d,
			y: u / 2
		},
		...m8(l / 2, u / 2, d, 20, 0, 90),
		{
			x: -l / 2,
			y: u / 2 + d
		},
		{
			x: l / 2,
			y: u / 2 + d
		}
	], h = K.svg(i), g = W(t, { fill: "none" });
	t.look !== "handDrawn" && (g.roughness = 0, g.fillStyle = "solid");
	let _ = X(p).replace("Z", ""), v = h.path(_, g), y = X(m), b = h.path(y, { ...g }), x = i.insert("g", ":first-child");
	return x.insert(() => b, ":first-child").attr("stroke-opacity", 0), x.insert(() => v, ":first-child"), x.attr("class", "text"), f && t.look !== "handDrawn" && x.selectAll("path").attr("style", f), r && t.look !== "handDrawn" && x.selectAll("path").attr("style", r), x.attr("transform", `translate(${d}, 0)`), o.attr("transform", `translate(${-l / 2 + d - (a.x - (a.left ?? 0))},${-u / 2 + (t.padding ?? 0) / 2 - (a.y - (a.top ?? 0))})`), J(t, x), t.intersect = function(e) {
		return Z.polygon(t, m, e);
	}, i;
}
function g8(e, t, n, r = 100, i = 0, a = 180) {
	let o = [], s = i * Math.PI / 180, c = (a * Math.PI / 180 - s) / (r - 1);
	for (let i = 0; i < r; i++) {
		let r = s + i * c, a = e + n * Math.cos(r), l = t + n * Math.sin(r);
		o.push({
			x: a,
			y: l
		});
	}
	return o;
}
async function _8(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await q(e, t, Y(t)), s = t.look === "neo" ? 18 : t.padding ?? 0, c = t.look === "neo" ? 12 : t.padding ?? 0, l = a.width + (t.look === "neo" ? s * 2 : s), u = a.height + (t.look === "neo" ? c * 2 : c), d = Math.max(5, u * .1), { cssStyles: f } = t, p = [
		...g8(l / 2, -u / 2, d, 20, -90, 0),
		{
			x: l / 2 + d,
			y: -d
		},
		...g8(l / 2 + d * 2, -d, d, 20, -180, -270),
		...g8(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: l / 2 + d,
			y: u / 2
		},
		...g8(l / 2, u / 2, d, 20, 0, 90)
	], m = [
		{
			x: -l / 2,
			y: -u / 2 - d
		},
		{
			x: l / 2,
			y: -u / 2 - d
		},
		...g8(l / 2, -u / 2, d, 20, -90, 0),
		{
			x: l / 2 + d,
			y: -d
		},
		...g8(l / 2 + d * 2, -d, d, 20, -180, -270),
		...g8(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: l / 2 + d,
			y: u / 2
		},
		...g8(l / 2, u / 2, d, 20, 0, 90),
		{
			x: l / 2,
			y: u / 2 + d
		},
		{
			x: -l / 2,
			y: u / 2 + d
		}
	], h = K.svg(i), g = W(t, { fill: "none" });
	t.look !== "handDrawn" && (g.roughness = 0, g.fillStyle = "solid");
	let _ = X(p).replace("Z", ""), v = h.path(_, g), y = X(m), b = h.path(y, { ...g }), x = i.insert("g", ":first-child");
	return x.insert(() => b, ":first-child").attr("stroke-opacity", 0), x.insert(() => v, ":first-child"), x.attr("class", "text"), f && t.look !== "handDrawn" && x.selectAll("path").attr("style", f), r && t.look !== "handDrawn" && x.selectAll("path").attr("style", r), x.attr("transform", `translate(${-d}, 0)`), o.attr("transform", `translate(${-l / 2 + (t.padding ?? 0) / 2 - (a.x - (a.left ?? 0))},${-u / 2 + (t.padding ?? 0) / 2 - (a.y - (a.top ?? 0))})`), J(t, x), t.intersect = function(e) {
		return Z.polygon(t, m, e);
	}, i;
}
function v8(e, t, n, r = 100, i = 0, a = 180) {
	let o = [], s = i * Math.PI / 180, c = (a * Math.PI / 180 - s) / (r - 1);
	for (let i = 0; i < r; i++) {
		let r = s + i * c, a = e + n * Math.cos(r), l = t + n * Math.sin(r);
		o.push({
			x: -a,
			y: -l
		});
	}
	return o;
}
async function y8(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await q(e, t, Y(t)), s = t.look === "neo" ? 18 : t.padding ?? 0, c = t.look === "neo" ? 12 : t.padding ?? 0, l = a.width + (t.look === "neo" ? s * 2 : s), u = a.height + (t.look === "neo" ? c * 2 : c), d = Math.max(5, u * .1), { cssStyles: f } = t, p = [
		...v8(l / 2, -u / 2, d, 30, -90, 0),
		{
			x: -l / 2 - d,
			y: d
		},
		...v8(l / 2 + d * 2, -d, d, 20, -180, -270),
		...v8(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: -l / 2 - d,
			y: -u / 2
		},
		...v8(l / 2, u / 2, d, 20, 0, 90)
	], m = [
		...v8(-l / 2 + d + d / 2, -u / 2, d, 20, -90, -180),
		{
			x: l / 2 - d / 2,
			y: d
		},
		...v8(-l / 2 - d / 2, -d, d, 20, 0, 90),
		...v8(-l / 2 - d / 2, d, d, 20, -90, 0),
		{
			x: l / 2 - d / 2,
			y: -d
		},
		...v8(-l / 2 + d + d / 2, u / 2, d, 30, -180, -270)
	], h = [
		{
			x: l / 2,
			y: -u / 2 - d
		},
		{
			x: -l / 2,
			y: -u / 2 - d
		},
		...v8(l / 2, -u / 2, d, 20, -90, 0),
		{
			x: -l / 2 - d,
			y: -d
		},
		...v8(l / 2 + d * 2, -d, d, 20, -180, -270),
		...v8(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: -l / 2 - d,
			y: u / 2
		},
		...v8(l / 2, u / 2, d, 20, 0, 90),
		{
			x: -l / 2,
			y: u / 2 + d
		},
		{
			x: l / 2 - d - d / 2,
			y: u / 2 + d
		},
		...v8(-l / 2 + d + d / 2, -u / 2, d, 20, -90, -180),
		{
			x: l / 2 - d / 2,
			y: d
		},
		...v8(-l / 2 - d / 2, -d, d, 20, 0, 90),
		...v8(-l / 2 - d / 2, d, d, 20, -90, 0),
		{
			x: l / 2 - d / 2,
			y: -d
		},
		...v8(-l / 2 + d + d / 2, u / 2, d, 30, -180, -270)
	], g = K.svg(i), _ = W(t, { fill: "none" });
	t.look !== "handDrawn" && (_.roughness = 0, _.fillStyle = "solid");
	let v = X(p).replace("Z", ""), y = g.path(v, _), b = X(m).replace("Z", ""), x = g.path(b, _), S = X(h), C = g.path(S, { ..._ }), w = i.insert("g", ":first-child");
	return w.insert(() => C, ":first-child").attr("stroke-opacity", 0), w.insert(() => y, ":first-child"), w.insert(() => x, ":first-child"), w.attr("class", "text"), f && t.look !== "handDrawn" && w.selectAll("path").attr("style", f), r && t.look !== "handDrawn" && w.selectAll("path").attr("style", r), w.attr("transform", `translate(${d - d / 4}, 0)`), o.attr("transform", `translate(${-l / 2 + (t.padding ?? 0) / 2 - (a.x - (a.left ?? 0))},${-u / 2 + (t.padding ?? 0) / 2 - (a.y - (a.top ?? 0))})`), J(t, w), t.intersect = function(e) {
		return Z.polygon(t, h, e);
	}, i;
}
async function b8(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i, { shapeSvg: s, bbox: c } = await q(e, t, Y(t)), l = Math.max(20, (c.width + a * 2) * 1.25, t?.width ?? 0), u = Math.max(5, c.height + o * 2, t?.height ?? 0), d = u / 2, { cssStyles: f } = t, p = K.svg(s), m = W(t, {});
	t.look !== "handDrawn" && (m.roughness = 0, m.fillStyle = "solid");
	let h = l - d, g = u / 4, _ = [
		{
			x: h,
			y: 0
		},
		{
			x: g,
			y: 0
		},
		{
			x: 0,
			y: u / 2
		},
		{
			x: g,
			y: u
		},
		{
			x: h,
			y: u
		},
		...nb(-h, -u / 2, d, 50, 270, 90)
	], v = X(_), y = p.path(v, m), b = s.insert(() => y, ":first-child");
	return b.attr("class", "basic label-container outer-path"), f && t.look !== "handDrawn" && b.selectChildren("path").attr("style", f), r && t.look !== "handDrawn" && b.selectChildren("path").attr("style", r), b.attr("transform", `translate(${-l / 2}, ${-u / 2})`), J(t, b), t.intersect = function(e) {
		return Z.polygon(t, _, e);
	}, s;
}
async function x8(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await q(e, t, Y(t)), s = t.padding ?? 20, c = Math.max(a.width + s * 2, t.width ?? 0, 100), l = Math.min(Math.max(c * .23, 16), 56), u = l * .27, d = Math.max(a.height + s * 2, t.height ? t.height - (2 * l - u) : 0), f = Math.min(c * .177, d * .45), p = d + 2 * l - u, m = -p / 2, h = m + 2 * l - u, g = i.insert("g", ":first-child").attr("class", "basic label-container"), { cssStyles: _ } = t;
	if (t.look === "handDrawn") {
		let e = K.svg(i), n = W(t, {}), r = e.path(ab(-c / 2, h, c, d, f), n), a = e.circle(0, m + l, l * 2, n);
		g.insert(() => a, ":first-child"), g.insert(() => r, ":first-child"), _ && g.attr("style", _);
	} else g.append("rect").attr("x", -c / 2).attr("y", h).attr("width", c).attr("height", d).attr("rx", f).attr("ry", f).attr("style", r), g.append("circle").attr("cx", 0).attr("cy", m + l).attr("r", l).attr("style", r);
	J(t, g);
	let v = h + d / 2;
	o.attr("transform", `translate(${-(a.width / 2) - (a.x - (a.left ?? 0))}, ${v - a.height / 2 - (a.y - (a.top ?? 0))})`);
	let y = m + l, b = Math.asin(Math.min(1, (h - y) / l)) * 180 / Math.PI, x = [
		...nb(0, -y, l, 24, 180 + b, -b),
		...nb(-(-c / 2 + f), -(h + f), f, 12, 90, 0),
		...nb(-(-c / 2 + f), -(p / 2 - f), f, 12, 360, 270),
		...nb(-(c / 2 - f), -(p / 2 - f), f, 12, 270, 180),
		...nb(-(c / 2 - f), -(h + f), f, 12, 180, 90)
	];
	return t.intersect = function(e) {
		return Z.polygon(t, x, e);
	}, i;
}
N(a8, "block_arrow"), N(o8, "browser"), N(s8, "card"), N(c8, "choice"), N(l8, "circle"), N(u8, "composite"), N(d8, "consoleWindow"), N(f8, "createLine"), N(p8, "crossedCircle"), N(m8, "generateCirclePoints"), N(h8, "curlyBraceLeft"), N(g8, "generateCirclePoints"), N(_8, "curlyBraceRight"), N(v8, "generateCirclePoints"), N(y8, "curlyBraces"), N(b8, "curvedTrapezoid"), N(x8, "person");
var S8 = /* @__PURE__ */ N((e, t, n, r, i, a) => [
	`M${e},${t + a}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`a${i},${a} 0,0,0 ${-n},0`,
	`l0,${r}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`l0,${-r}`
].join(" "), "createCylinderPathD"), C8 = /* @__PURE__ */ N((e, t, n, r, i, a) => [
	`M${e},${t + a}`,
	`M${e + n},${t + a}`,
	`a${i},${a} 0,0,0 ${-n},0`,
	`l0,${r}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`l0,${-r}`
].join(" "), "createOuterCylinderPathD"), w8 = /* @__PURE__ */ N((e, t, n, r, i, a) => [`M${e - n / 2},${-r / 2}`, `a${i},${a} 0,0,0 ${n},0`].join(" "), "createInnerCylinderPathD");
async function T8(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 24 : i, o = t.look === "neo" ? 24 : i, s = t.width ?? 0;
	if (t.width && (t.width -= o, t.width < 8 && (t.width = 8)), t.height) {
		let e = s / 2 / (2.5 + s / 50);
		t.height = t.height - a - e * 3, t.height < 8 && (t.height = 8);
	}
	let { shapeSvg: c, bbox: l, label: u } = await q(e, t, Y(t)), d = Math.max(t.width ?? 0, l.width) + o, f = d / 2, p = f / (2.5 + d / 50), m = Math.max(t.height ?? 0, l.height) + a + p, h, { cssStyles: g } = t;
	if (t.look === "handDrawn") {
		let e = K.svg(c), n = C8(0, 0, d, m, f, p), r = w8(0, p, d, m, f, p), i = W(t, {}), a = e.path(n, i), o = e.path(r, W(t, { fill: "none" }));
		h = c.insert(() => o, ":first-child"), (h = c.insert(() => a, ":first-child")).attr("class", "basic label-container"), g && h.attr("style", g);
	} else {
		let e = S8(0, 0, d, m, f, p);
		h = c.insert("path", ":first-child").attr("d", e).attr("class", "basic label-container outer-path").attr("style", d0(g)).attr("style", r);
	}
	return h.attr("label-offset-y", p), h.attr("transform", `translate(${-d / 2}, ${-(m / 2 + p)})`), J(t, h), u.attr("transform", `translate(${-(l.width / 2) - (l.x - (l.left ?? 0))}, ${-(l.height / 2) + (t.padding ?? 0) / 1.5 - (l.y - (l.top ?? 0))})`), t.intersect = function(e) {
		let n = Z.rect(t, e), r = n.x - (t.x ?? 0);
		if (f != 0 && (Math.abs(r) < (t.width ?? 0) / 2 || Math.abs(r) == (t.width ?? 0) / 2 && Math.abs(n.y - (t.y ?? 0)) > (t.height ?? 0) / 2 - p)) {
			let i = p * p * (1 - r * r / (f * f));
			i > 0 && (i = Math.sqrt(i)), i = p - i, e.y - (t.y ?? 0) > 0 && (i = -i), n.y += i;
		}
		return n;
	}, c;
}
async function E8(e, t, n) {
	let { labelStyles: r, nodeStyles: i } = U(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o } = await q(e, t, Y(t)), s = Math.max(o.width + n.labelPaddingX * 2, t?.width || 0), c = Math.max(o.height + n.labelPaddingY * 2, t?.height || 0), l = -s / 2, u = -c / 2, d, { rx: f, ry: p } = t, { cssStyles: m } = t;
	if (n?.rx && n.ry && (f = n.rx, p = n.ry), t.look === "handDrawn") {
		let e = K.svg(a), n = W(t, {}), r = f || p ? e.path(ab(l, u, s, c, f || 0), n) : e.rectangle(l, u, s, c, n);
		(d = a.insert(() => r, ":first-child")).attr("class", "basic label-container").attr("style", d0(m));
	} else (d = a.insert("rect", ":first-child")).attr("class", "basic label-container").attr("style", i).attr("rx", d0(f)).attr("ry", d0(p)).attr("x", l).attr("y", u).attr("width", s).attr("height", c);
	return J(t, d, t.look === "handDrawn" ? void 0 : {
		width: s,
		height: c
	}), t.calcIntersect = function(e, t) {
		return Z.rect(e, t);
	}, t.intersect = function(e) {
		return Z.rect(t, e);
	}, a;
}
async function ex(e, t) {
	let { cssClasses: n, labelPaddingX: r, labelPaddingY: i, padding: a, width: o, height: s } = t, c = await E8(e, t, {
		rx: 0,
		ry: 0,
		classes: n ?? "",
		labelPaddingX: r ?? (a ?? 0) * 2,
		labelPaddingY: i ?? a ?? 0
	});
	if (t.look === "handDrawn") {
		let e = K.svg(c), n = W(t, {}), r = c.select(".basic.label-container > path:nth-child(2)"), i = r.node();
		if (!i) return c;
		let a = null;
		if (i instanceof SVGGraphicsElement) a = i.getBBox();
		else return c;
		return c.insert(() => e.line(a.x, a.y, a.x + a.width, a.y, n), ".basic.label-container g.label"), c.insert(() => e.line(a.x, a.y + a.height, a.x + a.width, a.y + a.height, n), ".basic.label-container g.label"), r.remove(), c;
	}
	let l = c.select(".basic.label-container"), u = (Number(l.attr("width")) || o) ?? 0, d = (Number(l.attr("height")) || s) ?? 0;
	return u > 0 && d > 0 && l.attr("stroke-dasharray", `${u} ${d}`), c;
}
async function tx(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.look === "neo" ? 16 : t.padding ?? 0, a = t.look === "neo" ? 16 : t.padding ?? 0, { shapeSvg: o, bbox: s, label: c } = await q(e, t, Y(t)), l = s.width + i, u = s.height + a, d = u * .2, f = -l / 2, p = -u / 2 - d / 2, { cssStyles: m } = t, h = K.svg(o), g = W(t, {});
	t.look !== "handDrawn" && (g.roughness = 0, g.fillStyle = "solid");
	let _ = [
		{
			x: f,
			y: p + d
		},
		{
			x: -f,
			y: p + d
		},
		{
			x: -f,
			y: -p
		},
		{
			x: f,
			y: -p
		},
		{
			x: f,
			y: p
		},
		{
			x: -f,
			y: p
		},
		{
			x: -f,
			y: p + d
		}
	], v = h.polygon(_.map((e) => [e.x, e.y]), g), y = o.insert(() => v, ":first-child");
	return y.attr("class", "basic label-container outer-path"), m && t.look !== "handDrawn" && y.selectAll("path").attr("style", m), r && t.look !== "handDrawn" && y.selectAll("path").attr("style", r), c.attr("transform", `translate(${f + (t.padding ?? 0) / 2 - (s.x - (s.left ?? 0))}, ${p + d + (t.padding ?? 0) / 2 - (s.y - (s.top ?? 0))})`), J(t, y), t.intersect = function(e) {
		return Z.rect(t, e);
	}, o;
}
async function nx(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t), i = t.look === "neo" ? 12 : 5;
	t.labelStyle = n;
	let a = t.padding ?? 0, o = t.look === "neo" ? 16 : a, { shapeSvg: s, bbox: c } = await q(e, t, Y(t)), l = (t?.width ? t?.width / 2 : c.width / 2) + (o ?? 0), u = l - i, d, { cssStyles: f } = t;
	if (t.look === "handDrawn") {
		let e = K.svg(s), n = W(t, {
			roughness: .2,
			strokeWidth: 2.5
		}), r = W(t, {
			roughness: .2,
			strokeWidth: 1.5
		}), i = e.circle(0, 0, l * 2, n), a = e.circle(0, 0, u * 2, r);
		(d = s.insert("g", ":first-child")).attr("class", d0(t.cssClasses)).attr("style", d0(f)), d.node()?.appendChild(i), d.node()?.appendChild(a);
	} else {
		d = s.insert("g", ":first-child");
		let e = d.insert("circle", ":first-child"), t = d.insert("circle");
		d.attr("class", "basic label-container").attr("style", r), e.attr("class", "outer-circle").attr("style", r).attr("r", l).attr("cx", 0).attr("cy", 0), t.attr("class", "inner-circle").attr("style", r).attr("r", u).attr("cx", 0).attr("cy", 0);
	}
	return J(t, d), t.intersect = function(e) {
		return P.info("DoubleCircle intersect", t, l, e), Z.circle(t, l, e);
	}, s;
}
function rx(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: i } = U(t);
	t.label = "", t.labelStyle = r;
	let a = e.insert("g").attr("class", Y(t)).attr("id", t.domId ?? t.id), { cssStyles: o } = t, s = K.svg(a), { nodeBorder: c } = n, l = W(t, { fillStyle: "solid" });
	t.look !== "handDrawn" && (l.roughness = 0);
	let u = s.circle(0, 0, 14, l), d = a.insert(() => u, ":first-child");
	return d.selectAll("path").attr("style", `fill: ${c} !important;`), o && o.length > 0 && t.look !== "handDrawn" && d.selectAll("path").attr("style", o), i && t.look !== "handDrawn" && d.selectAll("path").attr("style", i), J(t, d), t.intersect = function(e) {
		return P.info("filledCircle intersect", t, {
			radius: 7,
			point: e
		}), Z.circle(t, 7, e);
	}, a;
}
async function ix(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? i * 2 : i;
	(t.width || t.height) && (t.height = t?.height ?? 0, t.height < 10 && (t.height = 10), t.width = (t?.width ?? 0) - a - a / 2, t.width < 10 && (t.width = 10));
	let { shapeSvg: o, bbox: s, label: c } = await q(e, t, Y(t)), l = (t?.width ? t?.width : s.width) + (a ?? 0), u = t?.height ? t?.height : l + s.height, d = [
		{
			x: 0,
			y: -u
		},
		{
			x: u,
			y: -u
		},
		{
			x: u / 2,
			y: 0
		}
	], { cssStyles: f } = t, p = K.svg(o), m = W(t, {});
	t.look !== "handDrawn" && (m.roughness = 0, m.fillStyle = "solid");
	let h = X(d), g = p.path(h, m), _ = o.insert(() => g, ":first-child").attr("transform", `translate(${-u / 2}, ${u / 2})`).attr("class", "outer-path");
	return f && t.look !== "handDrawn" && _.selectChildren("path").attr("style", f), r && t.look !== "handDrawn" && _.selectChildren("path").attr("style", r), t.width = l, t.height = u, J(t, _), c.attr("transform", `translate(${-s.width / 2 - (s.x - (s.left ?? 0))}, ${-u / 2 + (t.padding ?? 0) / 2 + (s.y - (s.top ?? 0))})`), t.intersect = function(e) {
		return P.info("Triangle intersect", t, d, e), Z.polygon(t, d, e);
	}, o;
}
async function ax(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await q(e, t, Y(t)), s = t.padding ?? 12, c = Math.max(a.width + s * 2, t.width ?? 0, 90), l = a.height + s * 2, u = Math.max(Math.min(l * .16, 14), 8), d = Math.max(l + u, t.height ?? 0), f = d - u, p = Math.max(c * .38, 28), m = -d / 2, h = [
		{
			x: -c / 2,
			y: m
		},
		{
			x: -c / 2 + p,
			y: m
		},
		{
			x: -c / 2 + p,
			y: m + u
		},
		{
			x: c / 2,
			y: m + u
		},
		{
			x: c / 2,
			y: d / 2
		},
		{
			x: -c / 2,
			y: d / 2
		}
	], g = [
		`M${h[0].x},${h[0].y}`,
		...h.slice(1).map((e) => `L${e.x},${e.y}`),
		"Z"
	].join(" "), { cssStyles: _ } = t, v;
	if (t.look === "handDrawn") {
		let e = K.svg(i).path(g, W(t, {}));
		v = i.insert(() => e, ":first-child").attr("class", "basic label-container"), _ && v.attr("style", _);
	} else v = i.insert("path", ":first-child").attr("d", g).attr("class", "basic label-container").attr("style", r);
	t.look === "handDrawn" ? J(t, v) : J(t, v, {
		width: c,
		height: d
	});
	let y = m + u + f / 2;
	return o.attr("transform", `translate(${-(a.width / 2) - (a.x - (a.left ?? 0))}, ${y - a.height / 2 - (a.y - (a.top ?? 0))})`), t.intersect = function(e) {
		return Z.polygon(t, h, e);
	}, i;
}
function ox(e, t, { dir: n, config: { state: r, themeVariables: i } }) {
	let { nodeStyles: a } = U(t);
	t.label = "";
	let o = e.insert("g").attr("class", Y(t)).attr("id", t.domId ?? t.id), { cssStyles: s } = t, c = Math.max(70, t?.width ?? 0), l = Math.max(10, t?.height ?? 0);
	n === "LR" && (c = Math.max(10, t?.width ?? 0), l = Math.max(70, t?.height ?? 0));
	let u = -1 * c / 2, d = -1 * l / 2, f = K.svg(o), p = W(t, {
		stroke: i.lineColor,
		fill: i.lineColor
	});
	t.look !== "handDrawn" && (p.roughness = 0, p.fillStyle = "solid");
	let m = f.rectangle(u, d, c, l, p), h = o.insert(() => m, ":first-child");
	s && t.look !== "handDrawn" && h.selectAll("path").attr("style", s), a && t.look !== "handDrawn" && h.selectAll("path").attr("style", a), J(t, h);
	let g = r?.padding ?? 0;
	return t.width && t.height && (t.width += g / 2 || 0, t.height += g / 2 || 0), t.intersect = function(e) {
		return Z.rect(t, e);
	}, o;
}
async function sx(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.look === "neo" ? 16 : t.padding ?? 0, a = t.look === "neo" ? 12 : t.padding ?? 0;
	(t.width || t.height) && (t.height = (t?.height ?? 0) - a * 2, t.height < 10 && (t.height = 10), t.width = (t?.width ?? 0) - i * 2, t.width < 15 && (t.width = 15));
	let { shapeSvg: o, bbox: s } = await q(e, t, Y(t)), c = (t?.width ? t?.width : Math.max(15, s.width)) + i * 2, l = (t?.height ? t?.height : Math.max(10, s.height)) + a * 2, u = l / 2, { cssStyles: d } = t, f = K.svg(o), p = W(t, {});
	t.look !== "handDrawn" && (p.roughness = 0, p.fillStyle = "solid");
	let m = [
		{
			x: -c / 2,
			y: -l / 2
		},
		{
			x: c / 2 - u,
			y: -l / 2
		},
		...nb(-c / 2 + u, 0, u, 50, 90, 270),
		{
			x: c / 2 - u,
			y: l / 2
		},
		{
			x: -c / 2,
			y: l / 2
		}
	], h = X(m), g = f.path(h, p), _ = o.insert(() => g, ":first-child");
	return _.attr("class", "basic label-container outer-path"), d && t.look !== "handDrawn" && _.selectChildren("path").attr("style", d), r && t.look !== "handDrawn" && _.selectChildren("path").attr("style", r), J(t, _), t.intersect = function(e) {
		return P.info("Pill intersect", t, {
			radius: u,
			point: e
		}), Z.polygon(t, m, e);
	}, o;
}
N(T8, "cylinder"), N(E8, "drawRect"), N(ex, "datastore"), N(tx, "dividedRectangle"), N(nx, "doublecircle"), N(rx, "filledCircle"), N(ix, "flippedTriangle"), N(ax, "folder"), N(ox, "forkJoin"), N(sx, "halfRoundedRectangle");
var cx = /* @__PURE__ */ N((e, t, n, r, i) => [
	`M${e + i},${t}`,
	`L${e + n - i},${t}`,
	`L${e + n},${t - r / 2}`,
	`L${e + n - i},${t - r}`,
	`L${e + i},${t - r}`,
	`L${e},${t - r / 2}`,
	"Z"
].join(" "), "createHexagonPathD");
async function lx(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t), i = t.look === "neo" ? 3.5 : 4;
	t.labelStyle = n;
	let a = t.padding ?? 0, o = t.look === "neo" ? 70 : a, s = t.look === "neo" ? 32 : a;
	if (t.width || t.height) {
		let e = (t.height ?? 0) / i;
		t.width = (t?.width ?? 0) - 2 * e - s, t.height = (t.height ?? 0) - o;
	}
	let { shapeSvg: c, bbox: l } = await q(e, t, Y(t)), u = (t?.height ? t?.height : l.height) + o, d = u / i, f = (t?.width ? t?.width : l.width) + 2 * d + s, p = [
		{
			x: d,
			y: 0
		},
		{
			x: f - d,
			y: 0
		},
		{
			x: f,
			y: -u / 2
		},
		{
			x: f - d,
			y: -u
		},
		{
			x: d,
			y: -u
		},
		{
			x: 0,
			y: -u / 2
		}
	], m, { cssStyles: h } = t;
	if (t.look === "handDrawn") {
		let e = K.svg(c), n = W(t, {}), r = cx(0, 0, f, u, d), i = e.path(r, n);
		m = c.insert(() => i, ":first-child").attr("transform", `translate(${-f / 2}, ${u / 2})`), h && m.attr("style", h);
	} else m = Tb(c, f, u, p);
	return r && m.attr("style", r), t.width = f, t.height = u, J(t, m), t.intersect = function(e) {
		return Z.polygon(t, p, e);
	}, c;
}
async function ux(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.label = "", t.labelStyle = n;
	let { shapeSvg: i } = await q(e, t, Y(t)), a = Math.max(30, t?.width ?? 0), o = Math.max(30, t?.height ?? 0), { cssStyles: s } = t, c = K.svg(i), l = W(t, {});
	t.look !== "handDrawn" && (l.roughness = 0, l.fillStyle = "solid");
	let u = [
		{
			x: 0,
			y: 0
		},
		{
			x: a,
			y: 0
		},
		{
			x: 0,
			y: o
		},
		{
			x: a,
			y: o
		}
	], d = X(u), f = c.path(d, l), p = i.insert(() => f, ":first-child");
	return p.attr("class", "basic label-container outer-path"), s && t.look !== "handDrawn" && p.selectChildren("path").attr("style", s), r && t.look !== "handDrawn" && p.selectChildren("path").attr("style", r), p.attr("transform", `translate(${-a / 2}, ${-o / 2})`), J(t, p), t.intersect = function(e) {
		return P.info("Pill intersect", t, { points: u }), Z.polygon(t, u, e);
	}, i;
}
async function dx(e, t, { config: { themeVariables: n, flowchart: r } }) {
	let { labelStyles: i } = U(t);
	t.labelStyle = i;
	let a = t.assetHeight ?? 48, o = t.assetWidth ?? 48, s = Math.max(a, o), c = r?.wrappingWidth;
	t.width = Math.max(s, c ?? 0);
	let { shapeSvg: l, bbox: u, label: d } = await q(e, t, "icon-shape default"), f = t.pos === "t", p = s, m = s, { nodeBorder: h } = n, { stylesMap: g } = rh(t), _ = -m / 2, v = -p / 2, y = t.label ? 8 : 0, b = K.svg(l), x = W(t, {
		stroke: "none",
		fill: "none"
	});
	t.look !== "handDrawn" && (x.roughness = 0, x.fillStyle = "solid");
	let S = b.rectangle(_, v, m, p, x), C = Math.max(m, u.width), w = p + u.height + y, T = b.rectangle(-C / 2, -w / 2, C, w, {
		...x,
		fill: "transparent",
		stroke: "none"
	}), E = l.insert(() => S, ":first-child"), D = l.insert(() => T);
	if (t.icon) {
		let e = l.append("g");
		e.html(`<g>${await rg(t.icon, {
			height: s,
			width: s,
			fallbackPrefix: ""
		})}</g>`);
		let n = e.node().getBBox(), r = n.width, i = n.height, a = n.x, o = n.y;
		e.attr("transform", `translate(${-r / 2 - a},${f ? u.height / 2 + y / 2 - i / 2 - o : -u.height / 2 - y / 2 - i / 2 - o})`), e.attr("style", `color: ${g.get("stroke") ?? h};`);
	}
	return d.attr("transform", `translate(${-u.width / 2 - (u.x - (u.left ?? 0))},${f ? -w / 2 : w / 2 - u.height})`), E.attr("transform", `translate(0,${f ? u.height / 2 + y / 2 : -u.height / 2 - y / 2})`), J(t, D), t.intersect = function(e) {
		if (P.info("iconSquare intersect", t, e), !t.label) return Z.rect(t, e);
		let n = t.x ?? 0, r = t.y ?? 0, i = t.height ?? 0, a = [];
		return a = f ? [
			{
				x: n - u.width / 2,
				y: r - i / 2
			},
			{
				x: n + u.width / 2,
				y: r - i / 2
			},
			{
				x: n + u.width / 2,
				y: r - i / 2 + u.height + y
			},
			{
				x: n + m / 2,
				y: r - i / 2 + u.height + y
			},
			{
				x: n + m / 2,
				y: r + i / 2
			},
			{
				x: n - m / 2,
				y: r + i / 2
			},
			{
				x: n - m / 2,
				y: r - i / 2 + u.height + y
			},
			{
				x: n - u.width / 2,
				y: r - i / 2 + u.height + y
			}
		] : [
			{
				x: n - m / 2,
				y: r - i / 2
			},
			{
				x: n + m / 2,
				y: r - i / 2
			},
			{
				x: n + m / 2,
				y: r - i / 2 + p
			},
			{
				x: n + u.width / 2,
				y: r - i / 2 + p
			},
			{
				x: n + u.width / 2 / 2,
				y: r + i / 2
			},
			{
				x: n - u.width / 2,
				y: r + i / 2
			},
			{
				x: n - u.width / 2,
				y: r - i / 2 + p
			},
			{
				x: n - m / 2,
				y: r - i / 2 + p
			}
		], Z.polygon(t, a, e);
	}, l;
}
async function fx(e, t, { config: { themeVariables: n, flowchart: r } }) {
	let { labelStyles: i } = U(t);
	t.labelStyle = i;
	let a = t.assetHeight ?? 48, o = t.assetWidth ?? 48, s = Math.max(a, o), c = r?.wrappingWidth;
	t.width = Math.max(s, c ?? 0);
	let { shapeSvg: l, bbox: u, label: d } = await q(e, t, "icon-shape default"), f = t.label ? 8 : 0, p = t.pos === "t", { nodeBorder: m, mainBkg: h } = n, { stylesMap: g } = rh(t), _ = K.svg(l), v = W(t, {});
	t.look !== "handDrawn" && (v.roughness = 0, v.fillStyle = "solid"), v.stroke = g.get("fill") ?? h;
	let y = l.append("g");
	t.icon && y.html(`<g>${await rg(t.icon, {
		height: s,
		width: s,
		fallbackPrefix: ""
	})}</g>`);
	let b = y.node().getBBox(), x = b.width, S = b.height, C = b.x, w = b.y, T = Math.max(x, S) * Math.SQRT2 + 40, E = _.circle(0, 0, T, v), D = Math.max(T, u.width), O = T + u.height + f, k = _.rectangle(-D / 2, -O / 2, D, O, {
		...v,
		fill: "transparent",
		stroke: "none"
	}), ee = l.insert(() => E, ":first-child"), te = l.insert(() => k);
	return y.attr("transform", `translate(${-x / 2 - C},${p ? u.height / 2 + f / 2 - S / 2 - w : -u.height / 2 - f / 2 - S / 2 - w})`), y.attr("style", `color: ${g.get("stroke") ?? m};`), d.attr("transform", `translate(${-u.width / 2 - (u.x - (u.left ?? 0))},${p ? -O / 2 : O / 2 - u.height})`), ee.attr("transform", `translate(0,${p ? u.height / 2 + f / 2 : -u.height / 2 - f / 2})`), J(t, te), t.intersect = function(e) {
		return P.info("iconSquare intersect", t, e), Z.rect(t, e);
	}, l;
}
async function px(e, t, { config: { themeVariables: n, flowchart: r } }) {
	let { labelStyles: i } = U(t);
	t.labelStyle = i;
	let a = t.assetHeight ?? 48, o = t.assetWidth ?? 48, s = Math.max(a, o), c = r?.wrappingWidth;
	t.width = Math.max(s, c ?? 0);
	let { shapeSvg: l, bbox: u, halfPadding: d, label: f } = await q(e, t, "icon-shape default"), p = t.pos === "t", m = s + d * 2, h = s + d * 2, { nodeBorder: g, mainBkg: _ } = n, { stylesMap: v } = rh(t), y = -h / 2, b = -m / 2, x = t.label ? 8 : 0, S = K.svg(l), C = W(t, {});
	t.look !== "handDrawn" && (C.roughness = 0, C.fillStyle = "solid"), C.stroke = v.get("fill") ?? _;
	let w = S.path(ab(y, b, h, m, 5), C), T = Math.max(h, u.width), E = m + u.height + x, D = S.rectangle(-T / 2, -E / 2, T, E, {
		...C,
		fill: "transparent",
		stroke: "none"
	}), O = l.insert(() => w, ":first-child").attr("class", "icon-shape2"), k = l.insert(() => D);
	if (t.icon) {
		let e = l.append("g");
		e.html(`<g>${await rg(t.icon, {
			height: s,
			width: s,
			fallbackPrefix: ""
		})}</g>`);
		let n = e.node().getBBox(), r = n.width, i = n.height, a = n.x, o = n.y;
		e.attr("transform", `translate(${-r / 2 - a},${p ? u.height / 2 + x / 2 - i / 2 - o : -u.height / 2 - x / 2 - i / 2 - o})`), e.attr("style", `color: ${v.get("stroke") ?? g};`);
	}
	return f.attr("transform", `translate(${-u.width / 2 - (u.x - (u.left ?? 0))},${p ? -E / 2 : E / 2 - u.height})`), O.attr("transform", `translate(0,${p ? u.height / 2 + x / 2 : -u.height / 2 - x / 2})`), J(t, k), t.intersect = function(e) {
		if (P.info("iconSquare intersect", t, e), !t.label) return Z.rect(t, e);
		let n = t.x ?? 0, r = t.y ?? 0, i = t.height ?? 0, a = [];
		return a = p ? [
			{
				x: n - u.width / 2,
				y: r - i / 2
			},
			{
				x: n + u.width / 2,
				y: r - i / 2
			},
			{
				x: n + u.width / 2,
				y: r - i / 2 + u.height + x
			},
			{
				x: n + h / 2,
				y: r - i / 2 + u.height + x
			},
			{
				x: n + h / 2,
				y: r + i / 2
			},
			{
				x: n - h / 2,
				y: r + i / 2
			},
			{
				x: n - h / 2,
				y: r - i / 2 + u.height + x
			},
			{
				x: n - u.width / 2,
				y: r - i / 2 + u.height + x
			}
		] : [
			{
				x: n - h / 2,
				y: r - i / 2
			},
			{
				x: n + h / 2,
				y: r - i / 2
			},
			{
				x: n + h / 2,
				y: r - i / 2 + m
			},
			{
				x: n + u.width / 2,
				y: r - i / 2 + m
			},
			{
				x: n + u.width / 2 / 2,
				y: r + i / 2
			},
			{
				x: n - u.width / 2,
				y: r + i / 2
			},
			{
				x: n - u.width / 2,
				y: r - i / 2 + m
			},
			{
				x: n - h / 2,
				y: r - i / 2 + m
			}
		], Z.polygon(t, a, e);
	}, l;
}
async function mx(e, t, { config: { themeVariables: n, flowchart: r } }) {
	let { labelStyles: i } = U(t);
	t.labelStyle = i;
	let a = t.assetHeight ?? 48, o = t.assetWidth ?? 48, s = Math.max(a, o), c = r?.wrappingWidth;
	t.width = Math.max(s, c ?? 0);
	let { shapeSvg: l, bbox: u, halfPadding: d, label: f } = await q(e, t, "icon-shape default"), p = t.pos === "t", m = s + d * 2, h = s + d * 2, { nodeBorder: g, mainBkg: _ } = n, { stylesMap: v } = rh(t), y = -h / 2, b = -m / 2, x = t.label ? 8 : 0, S = K.svg(l), C = W(t, {});
	t.look !== "handDrawn" && (C.roughness = 0, C.fillStyle = "solid"), C.stroke = v.get("fill") ?? _;
	let w = S.path(ab(y, b, h, m, .1), C), T = Math.max(h, u.width), E = m + u.height + x, D = S.rectangle(-T / 2, -E / 2, T, E, {
		...C,
		fill: "transparent",
		stroke: "none"
	}), O = l.insert(() => w, ":first-child"), k = l.insert(() => D);
	if (t.icon) {
		let e = l.append("g");
		e.html(`<g>${await rg(t.icon, {
			height: s,
			width: s,
			fallbackPrefix: ""
		})}</g>`);
		let n = e.node().getBBox(), r = n.width, i = n.height, a = n.x, o = n.y;
		e.attr("transform", `translate(${-r / 2 - a},${p ? u.height / 2 + x / 2 - i / 2 - o : -u.height / 2 - x / 2 - i / 2 - o})`), e.attr("style", `color: ${v.get("stroke") ?? g};`);
	}
	return f.attr("transform", `translate(${-u.width / 2 - (u.x - (u.left ?? 0))},${p ? -E / 2 : E / 2 - u.height})`), O.attr("transform", `translate(0,${p ? u.height / 2 + x / 2 : -u.height / 2 - x / 2})`), J(t, k), t.intersect = function(e) {
		if (P.info("iconSquare intersect", t, e), !t.label) return Z.rect(t, e);
		let n = t.x ?? 0, r = t.y ?? 0, i = t.height ?? 0, a = [];
		return a = p ? [
			{
				x: n - u.width / 2,
				y: r - i / 2
			},
			{
				x: n + u.width / 2,
				y: r - i / 2
			},
			{
				x: n + u.width / 2,
				y: r - i / 2 + u.height + x
			},
			{
				x: n + h / 2,
				y: r - i / 2 + u.height + x
			},
			{
				x: n + h / 2,
				y: r + i / 2
			},
			{
				x: n - h / 2,
				y: r + i / 2
			},
			{
				x: n - h / 2,
				y: r - i / 2 + u.height + x
			},
			{
				x: n - u.width / 2,
				y: r - i / 2 + u.height + x
			}
		] : [
			{
				x: n - h / 2,
				y: r - i / 2
			},
			{
				x: n + h / 2,
				y: r - i / 2
			},
			{
				x: n + h / 2,
				y: r - i / 2 + m
			},
			{
				x: n + u.width / 2,
				y: r - i / 2 + m
			},
			{
				x: n + u.width / 2 / 2,
				y: r + i / 2
			},
			{
				x: n - u.width / 2,
				y: r + i / 2
			},
			{
				x: n - u.width / 2,
				y: r - i / 2 + m
			},
			{
				x: n - h / 2,
				y: r - i / 2 + m
			}
		], Z.polygon(t, a, e);
	}, l;
}
async function hx(e, t, { config: { flowchart: n } }) {
	let r = new Image();
	r.src = t?.img ?? "", await r.decode();
	let i = Number(r.naturalWidth.toString().replace("px", "")), a = Number(r.naturalHeight.toString().replace("px", ""));
	t.imageAspectRatio = i / a;
	let { labelStyles: o } = U(t);
	t.labelStyle = o;
	let s = n?.wrappingWidth;
	t.defaultWidth = n?.wrappingWidth;
	let c = Math.max(t.label ? s ?? 0 : 0, t?.assetWidth ?? i), l = t.constraint === "on" && t?.assetHeight ? t.assetHeight * t.imageAspectRatio : c, u = t.constraint === "on" ? l / t.imageAspectRatio : t?.assetHeight ?? a;
	t.width = Math.max(l, s ?? 0);
	let { shapeSvg: d, bbox: f, label: p } = await q(e, t, "image-shape default"), m = t.pos === "t", h = -l / 2, g = -u / 2, _ = t.label ? 8 : 0, v = K.svg(d), y = W(t, {});
	t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid");
	let b = v.rectangle(h, g, l, u, y), x = Math.max(l, f.width), S = u + f.height + _, C = v.rectangle(-x / 2, -S / 2, x, S, {
		...y,
		fill: "none",
		stroke: "none"
	}), w = d.insert(() => b, ":first-child"), T = d.insert(() => C);
	if (t.img) {
		let e = d.append("image");
		e.attr("href", t.img), e.attr("width", l), e.attr("height", u), e.attr("preserveAspectRatio", "none"), e.attr("transform", `translate(${-l / 2},${m ? S / 2 - u : -S / 2})`);
	}
	return p.attr("transform", `translate(${-f.width / 2 - (f.x - (f.left ?? 0))},${m ? -u / 2 - f.height / 2 - _ / 2 : u / 2 - f.height / 2 + _ / 2})`), w.attr("transform", `translate(0,${m ? f.height / 2 + _ / 2 : -f.height / 2 - _ / 2})`), J(t, T), t.intersect = function(e) {
		if (P.info("iconSquare intersect", t, e), !t.label) return Z.rect(t, e);
		let n = t.x ?? 0, r = t.y ?? 0, i = t.height ?? 0, a = [];
		return a = m ? [
			{
				x: n - f.width / 2,
				y: r - i / 2
			},
			{
				x: n + f.width / 2,
				y: r - i / 2
			},
			{
				x: n + f.width / 2,
				y: r - i / 2 + f.height + _
			},
			{
				x: n + l / 2,
				y: r - i / 2 + f.height + _
			},
			{
				x: n + l / 2,
				y: r + i / 2
			},
			{
				x: n - l / 2,
				y: r + i / 2
			},
			{
				x: n - l / 2,
				y: r - i / 2 + f.height + _
			},
			{
				x: n - f.width / 2,
				y: r - i / 2 + f.height + _
			}
		] : [
			{
				x: n - l / 2,
				y: r - i / 2
			},
			{
				x: n + l / 2,
				y: r - i / 2
			},
			{
				x: n + l / 2,
				y: r - i / 2 + u
			},
			{
				x: n + f.width / 2,
				y: r - i / 2 + u
			},
			{
				x: n + f.width / 2 / 2,
				y: r + i / 2
			},
			{
				x: n - f.width / 2,
				y: r + i / 2
			},
			{
				x: n - f.width / 2,
				y: r - i / 2 + u
			},
			{
				x: n - l / 2,
				y: r - i / 2 + u
			}
		], Z.polygon(t, a, e);
	}, d;
}
async function gx(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? i * 2 : i, { shapeSvg: o, bbox: s } = await q(e, t, Y(t)), c = Math.max(s.height + i * 2, t.height ?? 0), l = Math.max(s.width + a * 2, (t.width ?? 0) - c), u = [
		{
			x: 0,
			y: 0
		},
		{
			x: l,
			y: 0
		},
		{
			x: l + 3 * c / 6,
			y: -c
		},
		{
			x: -3 * c / 6,
			y: -c
		}
	], d, { cssStyles: f } = t;
	if (t.look === "handDrawn") {
		let e = K.svg(o), n = W(t, {}), r = X(u), i = e.path(r, n);
		d = o.insert(() => i, ":first-child").attr("transform", `translate(${-l / 2}, ${c / 2})`), f && d.attr("style", f);
	} else d = Tb(o, l, c, u);
	return r && d.attr("style", r), t.width = l, t.height = c, J(t, d), t.intersect = function(e) {
		return Z.polygon(t, u, e);
	}, o;
}
async function _x(e, t) {
	let { shapeSvg: n, bbox: r, label: i } = await q(e, t, "label"), a = n.insert("rect", ":first-child");
	return a.attr("width", .1).attr("height", .1), n.attr("class", "label edgeLabel"), i.attr("transform", `translate(${-(r.width / 2) - (r.x - (r.left ?? 0))}, ${-(r.height / 2) - (r.y - (r.top ?? 0))})`), J(t, a), t.intersect = function(e) {
		return Z.rect(t, e);
	}, n;
}
async function vx(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? i * 2 : i, { shapeSvg: o, bbox: s } = await q(e, t, Y(t)), c = Math.max(s.height + i, t.height ?? 0), l = Math.max(s.width + a, (t.width ?? 0) - c), u = [
		{
			x: 0,
			y: 0
		},
		{
			x: l + 3 * c / 6,
			y: 0
		},
		{
			x: l,
			y: -c
		},
		{
			x: -(3 * c) / 6,
			y: -c
		}
	], d, { cssStyles: f } = t;
	if (t.look === "handDrawn") {
		let e = K.svg(o), n = W(t, {}), r = X(u), i = e.path(r, n);
		d = o.insert(() => i, ":first-child").attr("transform", `translate(${-l / 2}, ${c / 2})`), f && d.attr("style", f);
	} else d = Tb(o, l, c, u);
	return r && d.attr("style", r), t.width = l, t.height = c, J(t, d), t.intersect = function(e) {
		return Z.polygon(t, u, e);
	}, o;
}
async function yx(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? i * 2 : i, { shapeSvg: o, bbox: s } = await q(e, t, Y(t)), c = Math.max(s.height + i, t.height ?? 0), l = Math.max(s.width + a, (t.width ?? 0) - c), u = [
		{
			x: -3 * c / 6,
			y: 0
		},
		{
			x: l,
			y: 0
		},
		{
			x: l + 3 * c / 6,
			y: -c
		},
		{
			x: 0,
			y: -c
		}
	], d, { cssStyles: f } = t;
	if (t.look === "handDrawn") {
		let e = K.svg(o), n = W(t, {}), r = X(u), i = e.path(r, n);
		d = o.insert(() => i, ":first-child").attr("transform", `translate(${-l / 2}, ${c / 2})`), f && d.attr("style", f);
	} else d = Tb(o, l, c, u);
	return r && d.attr("style", r), t.width = l, t.height = c, J(t, d), t.intersect = function(e) {
		return Z.polygon(t, u, e);
	}, o;
}
function bx(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.label = "", t.labelStyle = n;
	let i = e.insert("g").attr("class", Y(t)).attr("id", t.domId ?? t.id), { cssStyles: a } = t, o = Math.max(35, t?.width ?? 0), s = Math.max(35, t?.height ?? 0), c = [
		{
			x: o,
			y: 0
		},
		{
			x: 0,
			y: s + 3.5
		},
		{
			x: o - 14,
			y: s + 3.5
		},
		{
			x: 0,
			y: 2 * s
		},
		{
			x: o,
			y: s - 3.5
		},
		{
			x: 14,
			y: s - 3.5
		}
	], l = K.svg(i), u = W(t, {});
	t.look !== "handDrawn" && (u.roughness = 0, u.fillStyle = "solid");
	let d = X(c), f = l.path(d, u), p = i.insert(() => f, ":first-child");
	return p.attr("class", "outer-path"), a && t.look !== "handDrawn" && p.selectAll("path").attr("style", a), r && t.look !== "handDrawn" && p.selectAll("path").attr("style", r), p.attr("transform", `translate(-${o / 2},${-s})`), J(t, p), t.intersect = function(e) {
		return P.info("lightningBolt intersect", t, e), Z.polygon(t, c, e);
	}, i;
}
N(lx, "hexagon"), N(ux, "hourglass"), N(dx, "icon"), N(fx, "iconCircle"), N(px, "iconRounded"), N(mx, "iconSquare"), N(hx, "imageSquare"), N(gx, "inv_trapezoid"), N(_x, "labelRect"), N(vx, "lean_left"), N(yx, "lean_right"), N(bx, "lightningBolt");
var xx = /* @__PURE__ */ N((e, t, n, r, i, a, o) => [
	`M${e},${t + a}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`a${i},${a} 0,0,0 ${-n},0`,
	`l0,${r}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`l0,${-r}`,
	`M${e},${t + a + o}`,
	`a${i},${a} 0,0,0 ${n},0`
].join(" "), "createCylinderPathD"), Sx = /* @__PURE__ */ N((e, t, n, r, i, a, o) => [
	`M${e},${t + a}`,
	`M${e + n},${t + a}`,
	`a${i},${a} 0,0,0 ${-n},0`,
	`l0,${r}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`l0,${-r}`,
	`M${e},${t + a + o}`,
	`a${i},${a} 0,0,0 ${n},0`
].join(" "), "createOuterCylinderPathD"), Cx = /* @__PURE__ */ N((e, t, n, r, i, a) => [`M${e - n / 2},${-r / 2}`, `a${i},${a} 0,0,0 ${n},0`].join(" "), "createInnerCylinderPathD");
async function wx(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 24 : i;
	if (t.width || t.height) {
		let e = t.width ?? 0;
		t.width = (t.width ?? 0) - a, t.width < 10 && (t.width = 10);
		let n = e / 2 / (2.5 + e / 50);
		t.height = (t.height ?? 0) - o - n * 3, t.height < 10 && (t.height = 10);
	}
	let { shapeSvg: s, bbox: c, label: l } = await q(e, t, Y(t)), u = (t?.width ? t?.width : c.width) + a * 2, d = u / 2, f = d / (2.5 + u / 50), p = (t?.height ? t?.height : c.height) + f + o * 2, m = p * .1, h, { cssStyles: g } = t;
	if (t.look === "handDrawn") {
		let e = K.svg(s), n = Sx(0, 0, u, p, d, f, m), r = Cx(0, f, u, p, d, f), i = W(t, {}), a = e.path(n, i), o = e.path(r, i);
		s.insert(() => o, ":first-child").attr("class", "line"), (h = s.insert(() => a, ":first-child")).attr("class", "basic label-container"), g && h.attr("style", g);
	} else {
		let e = xx(0, 0, u, p, d, f, m);
		h = s.insert("path", ":first-child").attr("d", e).attr("class", "basic label-container outer-path").attr("style", d0(g)).attr("style", r);
	}
	return h.attr("label-offset-y", f), h.attr("transform", `translate(${-u / 2}, ${-(p / 2 + f)})`), J(t, h), l.attr("transform", `translate(${-(c.width / 2) - (c.x - (c.left ?? 0))}, ${-(c.height / 2) + f - (c.y - (c.top ?? 0))})`), t.intersect = function(e) {
		let n = Z.rect(t, e), r = n.x - (t.x ?? 0);
		if (d != 0 && (Math.abs(r) < (t.width ?? 0) / 2 || Math.abs(r) == (t.width ?? 0) / 2 && Math.abs(n.y - (t.y ?? 0)) > (t.height ?? 0) / 2 - f)) {
			let i = f * f * (1 - r * r / (d * d));
			i > 0 && (i = Math.sqrt(i)), i = f - i, e.y - (t.y ?? 0) > 0 && (i = -i), n.y += i;
		}
		return n;
	}, s;
}
async function Tx(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i;
	(t.width || t.height) && (t.width = (t.width ?? 0) * 10 / 11 - a * 2, t.width < 10 && (t.width = 10), t.height = (t?.height ?? 0) - o * 2, t.height < 10 && (t.height = 10));
	let { shapeSvg: s, bbox: c, label: l } = await q(e, t, Y(t)), u = (t?.width ? t?.width : c.width) + (a ?? 0) * 2, d = (t?.height ? t?.height : c.height) + (o ?? 0) * 2, f = t.look === "neo" ? d / 4 : d / 8, p = d + f, { cssStyles: m } = t, h = K.svg(s), g = W(t, {});
	t.look !== "handDrawn" && (g.roughness = 0, g.fillStyle = "solid");
	let _ = [
		{
			x: -u / 2 - u / 2 * .1,
			y: -p / 2
		},
		{
			x: -u / 2 - u / 2 * .1,
			y: p / 2
		},
		...tb(-u / 2 - u / 2 * .1, p / 2, u / 2 + u / 2 * .1, p / 2, f, .8),
		{
			x: u / 2 + u / 2 * .1,
			y: -p / 2
		},
		{
			x: -u / 2 - u / 2 * .1,
			y: -p / 2
		},
		{
			x: -u / 2,
			y: -p / 2
		},
		{
			x: -u / 2,
			y: p / 2 * 1.1
		},
		{
			x: -u / 2,
			y: -p / 2
		}
	], v = h.polygon(_.map((e) => [e.x, e.y]), g), y = s.insert(() => v, ":first-child");
	return y.attr("class", "basic label-container outer-path"), m && t.look !== "handDrawn" && y.selectAll("path").attr("style", m), r && t.look !== "handDrawn" && y.selectAll("path").attr("style", r), y.attr("transform", `translate(0,${-f / 2})`), l.attr("transform", `translate(${-u / 2 + (t.padding ?? 0) + u / 2 * .1 / 2 - (c.x - (c.left ?? 0))},${-d / 2 + (t.padding ?? 0) - f / 2 - (c.y - (c.top ?? 0))})`), J(t, y), t.intersect = function(e) {
		return Z.polygon(t, _, e);
	}, s;
}
async function Ex(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i, s = t.look === "neo" ? 10 : 5;
	(t.width || t.height) && (t.width = Math.max((t?.width ?? 0) - a * 2 - 2 * s, 10), t.height = Math.max((t?.height ?? 0) - o * 2 - 2 * s, 10));
	let { shapeSvg: c, bbox: l, label: u } = await q(e, t, Y(t)), d = (t?.width ? t?.width : l.width) + a * 2 + 2 * s, f = (t?.height ? t?.height : l.height) + o * 2 + 2 * s, p = d - 2 * s, m = f - 2 * s, h = -p / 2, g = -m / 2, { cssStyles: _ } = t, v = K.svg(c), y = W(t, {}), b = [
		{
			x: h - s,
			y: g + s
		},
		{
			x: h - s,
			y: g + m + s
		},
		{
			x: h + p - s,
			y: g + m + s
		},
		{
			x: h + p - s,
			y: g + m
		},
		{
			x: h + p,
			y: g + m
		},
		{
			x: h + p,
			y: g + m - s
		},
		{
			x: h + p + s,
			y: g + m - s
		},
		{
			x: h + p + s,
			y: g - s
		},
		{
			x: h + s,
			y: g - s
		},
		{
			x: h + s,
			y: g
		},
		{
			x: h,
			y: g
		},
		{
			x: h,
			y: g + s
		}
	], x = [
		{
			x: h,
			y: g + s
		},
		{
			x: h + p - s,
			y: g + s
		},
		{
			x: h + p - s,
			y: g + m
		},
		{
			x: h + p,
			y: g + m
		},
		{
			x: h + p,
			y: g
		},
		{
			x: h,
			y: g
		}
	];
	t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid");
	let S = X(b), C = v.path(S, y), w = X(x), T = v.path(w, y);
	t.look !== "handDrawn" && (C = rb(C), T = rb(T));
	let E = c.insert("g", ":first-child");
	return E.insert(() => C), E.insert(() => T), E.attr("class", "basic label-container outer-path"), _ && t.look !== "handDrawn" && E.selectAll("path").attr("style", _), r && t.look !== "handDrawn" && E.selectAll("path").attr("style", r), u.attr("transform", `translate(${-(l.width / 2) - s - (l.x - (l.left ?? 0))}, ${-(l.height / 2) + s - (l.y - (l.top ?? 0))})`), J(t, E), t.intersect = function(e) {
		return Z.polygon(t, b, e);
	}, c;
}
async function e5(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await q(e, t, Y(t)), s = t.padding ?? 0, c = t.look === "neo" ? 16 : s, l = t.look === "neo" ? 12 : s, u = !0;
	(t.width || t.height) && (u = !1, t.width = (t?.width ?? 0) - c * 2, t.height = (t?.height ?? 0) - l * 3);
	let d = Math.max(a.width, t?.width ?? 0) + c * 2, f = Math.max(a.height, t?.height ?? 0) + l * 3, p = t.look === "neo" ? f / 4 : f / 8, m = f + (u ? p / 2 : -p / 2), h = -d / 2, g = -m / 2, { cssStyles: _ } = t, v = tb(h - 10, g + m + 10, h + d - 10, g + m + 10, p, .8), y = v?.[v.length - 1], b = [
		{
			x: h - 10,
			y: g + 10
		},
		{
			x: h - 10,
			y: g + m + 10
		},
		...v,
		{
			x: h + d - 10,
			y: y.y - 10
		},
		{
			x: h + d,
			y: y.y - 10
		},
		{
			x: h + d,
			y: y.y - 20
		},
		{
			x: h + d + 10,
			y: y.y - 20
		},
		{
			x: h + d + 10,
			y: g - 10
		},
		{
			x: h + 10,
			y: g - 10
		},
		{
			x: h + 10,
			y: g
		},
		{
			x: h,
			y: g
		},
		{
			x: h,
			y: g + 10
		}
	], x = [
		{
			x: h,
			y: g + 10
		},
		{
			x: h + d - 10,
			y: g + 10
		},
		{
			x: h + d - 10,
			y: y.y - 10
		},
		{
			x: h + d,
			y: y.y - 10
		},
		{
			x: h + d,
			y: g
		},
		{
			x: h,
			y: g
		}
	], S = K.svg(i), C = W(t, {});
	t.look !== "handDrawn" && (C.roughness = 0, C.fillStyle = "solid");
	let w = X(b), T = S.path(w, C), E = X(x), D = S.path(E, C), O = i.insert(() => T, ":first-child");
	return O.insert(() => D), O.attr("class", "basic label-container outer-path"), _ && t.look !== "handDrawn" && O.selectAll("path").attr("style", _), r && t.look !== "handDrawn" && O.selectAll("path").attr("style", r), O.attr("transform", `translate(0,${-p / 2})`), o.attr("transform", `translate(${-(a.width / 2) - 10 - (a.x - (a.left ?? 0))}, ${-(a.height / 2) + 10 - p / 2 - (a.y - (a.top ?? 0))})`), J(t, O), t.intersect = function(e) {
		return Z.polygon(t, b, e);
	}, i;
}
async function t5(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: i } = U(t);
	t.labelStyle = r, t.useHtmlLabels || Es(_s()) || (t.centerLabel = !0);
	let { shapeSvg: a, bbox: o, label: s } = await q(e, t, Y(t)), c = Math.max(o.width + (t.padding ?? 0) * 2, t?.width ?? 0), l = Math.max(o.height + (t.padding ?? 0) * 2, t?.height ?? 0), u = -c / 2, d = -l / 2, { cssStyles: f } = t, p = K.svg(a), m = W(t, {
		fill: n.noteBkgColor,
		stroke: n.noteBorderColor
	});
	t.look !== "handDrawn" && (m.roughness = 0, m.fillStyle = "solid");
	let h = p.rectangle(u, d, c, l, m), g = a.insert(() => h, ":first-child");
	return g.attr("class", "basic label-container outer-path"), s.attr("class", "label noteLabel"), f && t.look !== "handDrawn" && g.selectAll("path").attr("style", f), i && t.look !== "handDrawn" && g.selectAll("path").attr("style", i), s.attr("transform", `translate(${-o.width / 2 - (o.x - (o.left ?? 0))}, ${-(o.height / 2) - (o.y - (o.top ?? 0))})`), J(t, g), t.intersect = function(e) {
		return Z.rect(t, e);
	}, a;
}
N(wx, "linedCylinder"), N(Tx, "linedWaveEdgedRect"), N(Ex, "multiRect"), N(e5, "multiWaveEdgedRectangle"), N(t5, "note");
var n5 = /* @__PURE__ */ N((e, t, n) => [
	`M${e + n / 2},${t}`,
	`L${e + n},${t - n / 2}`,
	`L${e + n / 2},${t - n}`,
	`L${e},${t - n / 2}`,
	"Z"
].join(" "), "createDecisionBoxPathD");
async function r5(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a } = await q(e, t, Y(t)), o = a.width + (t.padding ?? 0) + (a.height + (t.padding ?? 0)), s = [
		{
			x: o / 2,
			y: 0
		},
		{
			x: o,
			y: -o / 2
		},
		{
			x: o / 2,
			y: -o
		},
		{
			x: 0,
			y: -o / 2
		}
	], c, { cssStyles: l } = t;
	if (t.look === "handDrawn") {
		let e = K.svg(i), n = W(t, {}), r = n5(0, 0, o), a = e.path(r, n);
		c = i.insert(() => a, ":first-child").attr("transform", `translate(${-o / 2 + .5}, ${o / 2})`), l && c.attr("style", l);
	} else (c = Tb(i, o, o, s)).attr("transform", `translate(${-o / 2 + .5}, ${o / 2})`);
	return r && c.attr("style", r), J(t, c), t.calcIntersect = function(e, t) {
		let n = e.width, r = [
			{
				x: n / 2,
				y: 0
			},
			{
				x: n,
				y: -n / 2
			},
			{
				x: n / 2,
				y: -n
			},
			{
				x: 0,
				y: -n / 2
			}
		], i = Z.polygon(e, r, t);
		return {
			x: i.x - .5,
			y: i.y - .5
		};
	}, t.intersect = function(e) {
		return this.calcIntersect(t, e);
	}, i;
}
async function i5(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 21 : i ?? 0, o = t.look === "neo" ? 12 : i ?? 0, { shapeSvg: s, bbox: c, label: l } = await q(e, t, Y(t)), u = c.width + (t.look === "neo" ? a * 2 : a), d = Math.max(c.height + (t.look === "neo" ? o * 2 : o), t.height ?? 0), f = d / 4, p = -Math.max(u, (t.width ?? 0) - f) / 2, m = -d / 2, h = m / 2, g = [
		{
			x: p + h,
			y: m
		},
		{
			x: p,
			y: 0
		},
		{
			x: p + h,
			y: -m
		},
		{
			x: -p,
			y: -m
		},
		{
			x: -p,
			y: m
		}
	], { cssStyles: _ } = t, v = K.svg(s), y = W(t, {});
	t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid");
	let b = X(g), x = v.path(b, y), S = s.insert(() => x, ":first-child");
	return S.attr("class", "basic label-container outer-path"), _ && t.look !== "handDrawn" && S.selectAll("path").attr("style", _), r && t.look !== "handDrawn" && S.selectAll("path").attr("style", r), S.attr("transform", `translate(${-h / 2},0)`), l.attr("transform", `translate(${-h / 2 - c.width / 2 - (c.x - (c.left ?? 0))}, ${-(c.height / 2) - (c.y - (c.top ?? 0))})`), J(t, S), t.intersect = function(e) {
		return Z.polygon(t, g, e);
	}, s;
}
async function a5(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t), i;
	t.labelStyle = n, i = t.cssClasses ? "node " + t.cssClasses : "node default";
	let a = e.insert("g").attr("class", i).attr("id", t.domId || t.id), o = a.insert("g"), s = a.insert("g").attr("class", "label").attr("style", r), c = t.description, l = await ob(s, t.label, t.labelStyle, !0, !0), u = {
		width: 0,
		height: 0
	};
	if (Es(V())) {
		let e = l.children[0], t = H(l);
		u = e.getBoundingClientRect(), t.attr("width", u.width), t.attr("height", u.height);
	}
	P.info("Text 2", c);
	let d = c || [], f = l.getBBox(), p = await ob(s, Array.isArray(d) ? d.join("<br/>") : d, t.labelStyle, !0, !0), m = p.children[0], h = H(p);
	u = m.getBoundingClientRect(), h.attr("width", u.width), h.attr("height", u.height);
	let g = (t.padding || 0) / 2;
	H(p).attr("transform", "translate( " + (u.width > f.width ? 0 : (f.width - u.width) / 2) + ", " + (f.height + g + 5) + ")"), H(l).attr("transform", "translate( " + (u.width < f.width ? 0 : -(f.width - u.width) / 2) + ", 0)"), u = s.node().getBBox(), s.attr("transform", "translate(" + -u.width / 2 + ", " + (-u.height / 2 - g + 3) + ")");
	let _ = u.width + (t.padding || 0), v = u.height + (t.padding || 0), y = -u.width / 2 - g, b = -u.height / 2 - g, x, S;
	if (t.look === "handDrawn") {
		let e = K.svg(a), n = W(t, {}), r = e.path(ab(y, b, _, v, t.rx || 0), n), i = e.line(-u.width / 2 - g, -u.height / 2 - g + f.height + g, u.width / 2 + g, -u.height / 2 - g + f.height + g, n);
		S = a.insert(() => (P.debug("Rough node insert CXC", r), i), ":first-child"), x = a.insert(() => (P.debug("Rough node insert CXC", r), r), ":first-child");
	} else x = o.insert("rect", ":first-child"), S = o.insert("line"), x.attr("class", "outer title-state").attr("style", r).attr("x", -u.width / 2 - g).attr("y", -u.height / 2 - g).attr("width", u.width + (t.padding || 0)).attr("height", u.height + (t.padding || 0)), S.attr("class", "divider").attr("x1", -u.width / 2 - g).attr("x2", u.width / 2 + g).attr("y1", -u.height / 2 - g + f.height + g).attr("y2", -u.height / 2 - g + f.height + g);
	return J(t, x), t.intersect = function(e) {
		return Z.rect(t, e);
	}, a;
}
async function o5(e, t, { config: { themeVariables: n } }) {
	let r = n?.radius ?? 5;
	return E8(e, t, {
		rx: r,
		ry: r,
		classes: "",
		labelPaddingX: (t?.padding ?? 0) * 1,
		labelPaddingY: (t?.padding ?? 0) * 1
	});
}
async function s5(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.look === "neo" ? 16 : t.padding ?? 0, a = t.look === "neo" ? 12 : t.padding ?? 0, { shapeSvg: o, bbox: s, label: c } = await q(e, t, Y(t)), l = (t?.width ?? s.width) + i * 2 + (t.look === "neo" ? 8 : 16), u = (t?.height ?? s.height) + a * 2, d = l - 8, f = 8 - l / 2, p = -u / 2, { cssStyles: m } = t, h = K.svg(o), g = W(t, {});
	t.look !== "handDrawn" && (g.roughness = 0, g.fillStyle = "solid");
	let _ = [
		{
			x: f,
			y: p
		},
		{
			x: f + d,
			y: p
		},
		{
			x: f + d,
			y: p + u
		},
		{
			x: f - 8,
			y: p + u
		},
		{
			x: f - 8,
			y: p
		},
		{
			x: f,
			y: p
		},
		{
			x: f,
			y: p + u
		}
	], v = h.polygon(_.map((e) => [e.x, e.y]), g), y = o.insert(() => v, ":first-child");
	return y.attr("class", "basic label-container outer-path").attr("style", d0(m)), r && t.look !== "handDrawn" && y.selectAll("path").attr("style", r), m && t.look !== "handDrawn" && y.selectAll("path").attr("style", r), c.attr("transform", `translate(${4 - s.width / 2 - (s.x - (s.left ?? 0))}, ${-(s.height / 2) - (s.y - (s.top ?? 0))})`), J(t, y), t.intersect = function(e) {
		return Z.rect(t, e);
	}, o;
}
async function c5(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i;
	(t.width || t.height) && (t.width = Math.max((t?.width ?? 0) - a * 2, 10), t.height = Math.max((t?.height ?? 0) / 1.5 - o * 2, 10));
	let { shapeSvg: s, bbox: c, label: l } = await q(e, t, Y(t)), u = (t?.width ? t?.width : c.width) + a * 2, d = ((t?.height ? t?.height : c.height) + o * 2) * 1.5 / 1.5, f = -u / 2, p = -d / 2, { cssStyles: m } = t, h = K.svg(s), g = W(t, {});
	t.look !== "handDrawn" && (g.roughness = 0, g.fillStyle = "solid");
	let _ = [
		{
			x: f,
			y: p
		},
		{
			x: f,
			y: p + d
		},
		{
			x: f + u,
			y: p + d
		},
		{
			x: f + u,
			y: p - d / 2
		}
	], v = X(_), y = h.path(v, g), b = s.insert(() => y, ":first-child");
	return b.attr("class", "basic label-container  outer-path"), m && t.look !== "handDrawn" && b.selectChildren("path").attr("style", m), r && t.look !== "handDrawn" && b.selectChildren("path").attr("style", r), b.attr("transform", `translate(0, ${d / 4})`), l.attr("transform", `translate(${-u / 2 + (t.padding ?? 0) - (c.x - (c.left ?? 0))}, ${-d / 4 + (t.padding ?? 0) - (c.y - (c.top ?? 0))})`), J(t, b), t.intersect = function(e) {
		return Z.polygon(t, _, e);
	}, s;
}
async function l5(e, t) {
	let n = t.padding ?? 0, r = t.look === "neo" ? 16 : n * 2, i = t.look === "neo" ? 12 : n;
	return E8(e, t, {
		rx: 0,
		ry: 0,
		classes: "",
		labelPaddingX: t.labelPaddingX ?? r,
		labelPaddingY: i
	});
}
async function u5(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 20 : i, o = t.look === "neo" ? 12 : i, { shapeSvg: s, bbox: c } = await q(e, t, Y(t)), l = c.height + (t.look === "neo" ? o * 2 : o), u = c.width + l / 4 + (t.look === "neo" ? a * 2 : a), d = l / 2, { cssStyles: f } = t, p = K.svg(s), m = W(t, {});
	t.look !== "handDrawn" && (m.roughness = 0, m.fillStyle = "solid");
	let h = [
		{
			x: -u / 2 + d,
			y: -l / 2
		},
		{
			x: u / 2 - d,
			y: -l / 2
		},
		...nb(-u / 2 + d, 0, d, 50, 90, 270),
		{
			x: u / 2 - d,
			y: l / 2
		},
		...nb(u / 2 - d, 0, d, 50, 270, 450)
	], g = X(h), _ = p.path(g, m), v = s.insert(() => _, ":first-child");
	return v.attr("class", "basic label-container outer-path"), f && t.look !== "handDrawn" && v.selectChildren("path").attr("style", f), r && t.look !== "handDrawn" && v.selectChildren("path").attr("style", r), J(t, v), t.intersect = function(e) {
		return Z.polygon(t, h, e);
	}, s;
}
async function d5(e, t) {
	return E8(e, t, {
		rx: t.look === "neo" ? 3 : 5,
		ry: t.look === "neo" ? 3 : 5,
		classes: "flowchart-node"
	});
}
function f5(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: i } = U(t);
	t.labelStyle = r;
	let { cssStyles: a } = t, { lineColor: o, stateBorder: s, nodeBorder: c, nodeShadow: l } = n;
	(t.width || t.height) && ((t.width ?? 0) < 14 && (t.width = 14), (t.height ?? 0) < 14 && (t.height = 14)), t.width ||= 14, t.height ||= 14;
	let u = e.insert("g").attr("class", "node default").attr("id", t.domId ?? t.id), d = K.svg(u), f = W(t, {});
	t.look !== "handDrawn" && (f.roughness = 0, f.fillStyle = "solid");
	let p = d.circle(0, 0, t.width, {
		...f,
		stroke: o,
		strokeWidth: 2
	}), m = s ?? c, h = (t.width ?? 0) * 5 / 14, g = d.circle(0, 0, h, {
		...f,
		fill: m,
		stroke: m,
		strokeWidth: 2,
		fillStyle: "solid"
	}), _ = u.insert(() => p, ":first-child");
	if (_.insert(() => g), t.look !== "handDrawn" && _.attr("class", "outer-path"), a && _.selectAll("path").attr("style", a), i && _.selectAll("path").attr("style", i), t.width < 25 && l && t.look !== "handDrawn") {
		let t = e.node()?.ownerSVGElement?.id ?? "", n = t ? `${t}-drop-shadow-small` : "drop-shadow-small";
		_.attr("style", `filter:url(#${n})`);
	}
	return J(t, _), t.intersect = function(e) {
		return Z.circle(t, (t.width ?? 0) / 2, e);
	}, u;
}
function p5(e, t, { config: { themeVariables: n } }) {
	let { lineColor: r, nodeShadow: i } = n;
	(t.width || t.height) && ((t.width ?? 0) < 14 && (t.width = 14), (t.height ?? 0) < 14 && (t.height = 14)), t.width ||= 14, t.height ||= 14;
	let a = e.insert("g").attr("class", "node default").attr("id", t.domId || t.id), o;
	if (t.look === "handDrawn") {
		let e = K.svg(a).circle(0, 0, t.width, th(r));
		(o = a.insert(() => e)).attr("class", "state-start").attr("r", (t.width ?? 7) / 2).attr("width", t.width ?? 14).attr("height", t.height ?? 14);
	} else (o = a.insert("circle", ":first-child")).attr("class", "state-start").attr("r", (t.width ?? 7) / 2).attr("width", t.width ?? 14).attr("height", t.height ?? 14);
	if (t.width < 25 && i && t.look !== "handDrawn") {
		let t = e.node()?.ownerSVGElement?.id ?? "", n = t ? `${t}-drop-shadow-small` : "drop-shadow-small";
		o.attr("style", `filter:url(#${n})`);
	}
	return J(t, o), t.intersect = function(e) {
		return Z.circle(t, (t.width ?? 7) / 2, e);
	}, a;
}
async function m5(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t?.padding ?? 8, a = t.look === "neo" ? 28 : i, o = t.look === "neo" ? 12 : i, { shapeSvg: s, bbox: c } = await q(e, t, Y(t)), l = Math.max(c.width + 16 + a, t.width ?? 0), u = Math.max(c.height + o, t.height ?? 0), d = l - 16, f = -l / 2, p = -u / 2, m = [
		{
			x: 0,
			y: 0
		},
		{
			x: d,
			y: 0
		},
		{
			x: d,
			y: -u
		},
		{
			x: 0,
			y: -u
		},
		{
			x: 0,
			y: 0
		},
		{
			x: -8,
			y: 0
		},
		{
			x: d + 8,
			y: 0
		},
		{
			x: d + 8,
			y: -u
		},
		{
			x: -8,
			y: -u
		},
		{
			x: -8,
			y: 0
		}
	];
	if (t.look === "handDrawn") {
		let e = K.svg(s), n = W(t, {}), r = e.rectangle(f, p, d + 16, u, n), i = e.line(f + 8, p, f + 8, p + u, n), a = e.line(f + 8 + d, p, f + 8 + d, p + u, n);
		s.insert(() => i, ":first-child"), s.insert(() => a, ":first-child");
		let o = s.insert(() => r, ":first-child"), { cssStyles: c } = t;
		o.attr("class", "basic label-container").attr("style", d0(c)), J(t, o);
	} else {
		let e = Tb(s, d, u, m);
		r && e.attr("style", r), J(t, e);
	}
	return t.intersect = function(e) {
		return Z.polygon(t, m, e);
	}, s;
}
async function h5(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i;
	(t.width || t.height) && (t.height = Math.max((t?.height ?? 0) - o * 2, 10), t.width = Math.max((t?.width ?? 0) - a * 2 - .2 * (t.height + o * 2), 10));
	let { shapeSvg: s, bbox: c } = await q(e, t, Y(t)), l = (t?.height ? t?.height : c.height) + o * 2, u = .2 * l, d = .2 * l, f = (t?.width ? t?.width : c.width) + a * 2 + u - u, p = -f / 2, m = -l / 2, { cssStyles: h } = t, g = K.svg(s), _ = W(t, {}), v = [
		{
			x: p - u / 2,
			y: m
		},
		{
			x: p + f + u / 2,
			y: m
		},
		{
			x: p + f + u / 2,
			y: m + l
		},
		{
			x: p - u / 2,
			y: m + l
		}
	], y = [
		{
			x: p + f - u / 2,
			y: m + l
		},
		{
			x: p + f + u / 2,
			y: m + l
		},
		{
			x: p + f + u / 2,
			y: m + l - d
		}
	];
	t.look !== "handDrawn" && (_.roughness = 0, _.fillStyle = "solid");
	let b = X(v), x = g.path(b, _), S = X(y), C = g.path(S, {
		..._,
		fillStyle: "solid"
	}), w = s.insert(() => C, ":first-child");
	return w.insert(() => x, ":first-child"), w.attr("class", "basic label-container outer-path"), h && t.look !== "handDrawn" && w.selectAll("path").attr("style", h), r && t.look !== "handDrawn" && w.selectAll("path").attr("style", r), J(t, w), t.intersect = function(e) {
		return Z.polygon(t, v, e);
	}, s;
}
async function g5(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await q(e, t, Y(t)), s = Math.max(a.width + (t.padding ?? 0) * 2, t?.width ?? 0), c = Math.max(a.height + (t.padding ?? 0) * 2, t?.height ?? 0), l = c / 8, u = .2 * s, d = .2 * c, f = c + l, { cssStyles: p } = t, m = K.svg(i), h = W(t, {});
	t.look !== "handDrawn" && (h.roughness = 0, h.fillStyle = "solid");
	let g = [
		{
			x: -s / 2 - s / 2 * .1,
			y: f / 2
		},
		...tb(-s / 2 - s / 2 * .1, f / 2, s / 2 + s / 2 * .1, f / 2, l, .8),
		{
			x: s / 2 + s / 2 * .1,
			y: -f / 2
		},
		{
			x: -s / 2 - s / 2 * .1,
			y: -f / 2
		}
	], _ = -s / 2 + s / 2 * .1, v = -f / 2 - d * .4, y = [
		{
			x: _ + s - u,
			y: (v + c) * 1.3
		},
		{
			x: _ + s,
			y: v + c - d
		},
		{
			x: _ + s,
			y: (v + c) * .9
		},
		...tb(_ + s, (v + c) * 1.25, _ + s - u, (v + c) * 1.3, -c * .02, .5)
	], b = X(g), x = m.path(b, h), S = X(y), C = m.path(S, {
		...h,
		fillStyle: "solid"
	}), w = i.insert(() => C, ":first-child");
	return w.insert(() => x, ":first-child"), w.attr("class", "basic label-container outer-path"), p && t.look !== "handDrawn" && w.selectAll("path").attr("style", p), r && t.look !== "handDrawn" && w.selectAll("path").attr("style", r), w.attr("transform", `translate(0,${-l / 2})`), o.attr("transform", `translate(${-s / 2 + (t.padding ?? 0) - (a.x - (a.left ?? 0))},${-c / 2 + (t.padding ?? 0) - l / 2 - (a.y - (a.top ?? 0))})`), J(t, w), t.intersect = function(e) {
		return Z.polygon(t, g, e);
	}, i;
}
async function _5(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a } = await q(e, t, Y(t)), o = Math.max(a.width + (t.padding ?? 0), t?.width || 0), s = Math.max(a.height + (t.padding ?? 0), t?.height || 0), c = -o / 2, l = -s / 2, u = i.insert("rect", ":first-child");
	return u.attr("class", "text").attr("style", r).attr("rx", 0).attr("ry", 0).attr("x", c).attr("y", l).attr("width", o).attr("height", s), J(t, u), t.intersect = function(e) {
		return Z.rect(t, e);
	}, i;
}
N(r5, "question"), N(i5, "rect_left_inv_arrow"), N(a5, "rectWithTitle"), N(o5, "roundedRect"), N(s5, "shadedProcess"), N(c5, "slopedRect"), N(l5, "squareRect"), N(u5, "stadium"), N(d5, "state"), N(f5, "stateEnd"), N(p5, "stateStart"), N(m5, "subroutine"), N(h5, "taggedRect"), N(g5, "taggedWaveEdgedRectangle"), N(_5, "text");
var v5 = /* @__PURE__ */ N((e, t, n, r, i, a) => `M${e},${t}
    a${i},${a} 0,0,1 0,${-r}
    l${n},0
    a${i},${a} 0,0,1 0,${r}
    M${n},${-r}
    a${i},${a} 0,0,0 0,${r}
    l${-n},0`, "createCylinderPathD"), y5 = /* @__PURE__ */ N((e, t, n, r, i, a) => [
	`M${e},${t}`,
	`M${e + n},${t}`,
	`a${i},${a} 0,0,0 0,${-r}`,
	`l${-n},0`,
	`a${i},${a} 0,0,0 0,${r}`,
	`l${n},0`
].join(" "), "createOuterCylinderPathD"), b5 = /* @__PURE__ */ N((e, t, n, r, i, a) => [`M${e + n / 2},${-r / 2}`, `a${i},${a} 0,0,0 0,${r}`].join(" "), "createInnerCylinderPathD");
async function x5(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 12 : i / 2, o = t.height ?? 0;
	if (t.height && (t.height -= a, t.height < 5 && (t.height = 5)), t.width) {
		let e = o / 2 / (2.5 + o / 50);
		t.width = t.width - a - e * 3, t.width < 10 && (t.width = 10);
	}
	let { shapeSvg: s, bbox: c, label: l } = await q(e, t, Y(t)), u = Math.max(t.height ?? 0, c.height) + a, d = u / 2, f = d / (2.5 + u / 50), p = Math.max(t.width ?? 0, c.width) + f + a, { cssStyles: m } = t, h;
	if (t.look === "handDrawn") {
		let e = K.svg(s), n = y5(0, 0, p, u, f, d), r = b5(0, 0, p, u, f, d), i = e.path(n, W(t, {})), a = e.path(r, W(t, { fill: "none" }));
		h = s.insert(() => a, ":first-child"), (h = s.insert(() => i, ":first-child")).attr("class", "basic label-container"), m && h.attr("style", m);
	} else {
		let e = v5(0, 0, p, u, f, d);
		(h = s.insert("path", ":first-child").attr("d", e).attr("class", "basic label-container").attr("style", d0(m)).attr("style", r)).attr("class", "basic label-container outer-path"), m && h.selectAll("path").attr("style", m), r && h.selectAll("path").attr("style", r);
	}
	return h.attr("label-offset-x", f), h.attr("transform", `translate(${-p / 2}, ${u / 2} )`), l.attr("transform", `translate(${-(c.width / 2) - f - (c.x - (c.left ?? 0))}, ${-(c.height / 2) - (c.y - (c.top ?? 0))})`), J(t, h), t.intersect = function(e) {
		let n = Z.rect(t, e), r = n.y - (t.y ?? 0);
		if (d != 0 && (Math.abs(r) < (t.height ?? 0) / 2 || Math.abs(r) == (t.height ?? 0) / 2 && Math.abs(n.x - (t.x ?? 0)) > (t.width ?? 0) / 2 - f)) {
			let i = f * f * (1 - r * r / (d * d));
			i != 0 && (i = Math.sqrt(Math.abs(i))), i = f - i, e.x - (t.x ?? 0) > 0 && (i = -i), n.x += i;
		}
		return n;
	}, s;
}
async function S5(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = (t.look, i), o = t.look === "neo" ? i * 2 : i, { shapeSvg: s, bbox: c } = await q(e, t, Y(t)), l = Math.max(c.height + a, t.height ?? 0), u = Math.max(c.width + o, (t.width ?? 0) - l), d = [
		{
			x: -3 * l / 6,
			y: 0
		},
		{
			x: u + 3 * l / 6,
			y: 0
		},
		{
			x: u,
			y: -l
		},
		{
			x: 0,
			y: -l
		}
	], f, { cssStyles: p } = t;
	if (t.look === "handDrawn") {
		let e = K.svg(s), n = W(t, {}), r = X(d), i = e.path(r, n);
		f = s.insert(() => i, ":first-child").attr("transform", `translate(${-u / 2}, ${l / 2})`), p && f.attr("style", p);
	} else f = Tb(s, u, l, d);
	return r && f.attr("style", r), t.width = u, t.height = l, J(t, f), t.intersect = function(e) {
		return Z.polygon(t, d, e);
	}, s;
}
async function C5(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i;
	(t.width || t.height) && (t.height = (t.height ?? 0) - o * 2, t.height < 5 && (t.height = 5), t.width = (t.width ?? 0) - a * 2, t.width < 15 && (t.width = 15));
	let { shapeSvg: s, bbox: c } = await q(e, t, Y(t)), l = (t?.width ? t?.width : c.width) + a * 2, u = (t?.height ? t?.height : c.height) + o * 2, { cssStyles: d } = t, f = K.svg(s), p = W(t, {});
	t.look !== "handDrawn" && (p.roughness = 0, p.fillStyle = "solid");
	let m = [
		{
			x: -l / 2 * .8,
			y: -u / 2
		},
		{
			x: l / 2 * .8,
			y: -u / 2
		},
		{
			x: l / 2,
			y: -u / 2 * .6
		},
		{
			x: l / 2,
			y: u / 2
		},
		{
			x: -l / 2,
			y: u / 2
		},
		{
			x: -l / 2,
			y: -u / 2 * .6
		}
	], h = X(m), g = f.path(h, p), _ = s.insert(() => g, ":first-child");
	return _.attr("class", "basic label-container outer-path"), d && t.look !== "handDrawn" && _.selectChildren("path").attr("style", d), r && t.look !== "handDrawn" && _.selectChildren("path").attr("style", r), J(t, _), t.intersect = function(e) {
		return Z.polygon(t, m, e);
	}, s;
}
async function w5(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? i * 2 : i;
	(t.width || t.height) && (t.width = ((t?.width ?? 0) - a) / 2, t.width < 10 && (t.width = 10), t.height = t?.height ?? 0, t.height < 10 && (t.height = 10));
	let { shapeSvg: o, bbox: s, label: c } = await q(e, t, Y(t)), l = os(V().flowchart?.htmlLabels), u = (t?.width ? t?.width : s.width) + a, d = t?.height ? t?.height : u + s.height, f = [
		{
			x: 0,
			y: 0
		},
		{
			x: d,
			y: 0
		},
		{
			x: d / 2,
			y: -d
		}
	], { cssStyles: p } = t, m = K.svg(o), h = W(t, {});
	t.look !== "handDrawn" && (h.roughness = 0, h.fillStyle = "solid");
	let g = X(f), _ = m.path(g, h), v = o.insert(() => _, ":first-child").attr("transform", `translate(${-d / 2}, ${d / 2})`).attr("class", "outer-path");
	return p && t.look !== "handDrawn" && v.selectChildren("path").attr("style", p), r && t.look !== "handDrawn" && v.selectChildren("path").attr("style", r), t.width = u, t.height = d, J(t, v), c.attr("transform", `translate(${-s.width / 2 - (s.x - (s.left ?? 0))}, ${d / 2 - (s.height + (t.padding ?? 0) / (l ? 2 : 1) - (s.y - (s.top ?? 0)))})`), t.intersect = function(e) {
		return P.info("Triangle intersect", t, f, e), Z.polygon(t, f, e);
	}, o;
}
async function T5(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i, s = !0;
	(t.width || t.height) && (s = !1, t.width = (t?.width ?? 0) - a * 2, t.width < 10 && (t.width = 10), t.height = (t?.height ?? 0) - o * 2, t.height < 10 && (t.height = 10));
	let { shapeSvg: c, bbox: l, label: u } = await q(e, t, Y(t)), d = (t?.width ? t?.width : l.width) + (a ?? 0) * 2, f = (t?.height ? t?.height : l.height) + (o ?? 0) * 2, p = t.look === "neo" ? f / 4 : f / 8, m = f + (s ? p : -p), { cssStyles: h } = t, g = 14 - d, _ = g > 0 ? g / 2 : 0, v = K.svg(c), y = W(t, {});
	t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid");
	let b = [
		{
			x: -d / 2 - _,
			y: m / 2
		},
		...tb(-d / 2 - _, m / 2, d / 2 + _, m / 2, p, .8),
		{
			x: d / 2 + _,
			y: -m / 2
		},
		{
			x: -d / 2 - _,
			y: -m / 2
		}
	], x = X(b), S = v.path(x, y), C = c.insert(() => S, ":first-child");
	return C.attr("class", "basic label-container outer-path"), h && t.look !== "handDrawn" && C.selectAll("path").attr("style", h), r && t.look !== "handDrawn" && C.selectAll("path").attr("style", r), C.attr("transform", `translate(0,${-p / 2})`), u.attr("transform", `translate(${-d / 2 + (t.padding ?? 0) - (l.x - (l.left ?? 0))},${-f / 2 + (t.padding ?? 0) - p - (l.y - (l.top ?? 0))})`), J(t, C), t.intersect = function(e) {
		return Z.polygon(t, b, e);
	}, c;
}
async function E5(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 20 : i;
	if (t.width || t.height) {
		t.width = t?.width ?? 0, t.width < 20 && (t.width = 20), t.height = t?.height ?? 0, t.height < 10 && (t.height = 10);
		let e = Math.min(t.height * .2, t.height / 4);
		t.height = Math.ceil(t.height - o - 20 / 9 * e), t.width -= a * 2;
	}
	let { shapeSvg: s, bbox: c } = await q(e, t, Y(t)), l = (t?.width ? t?.width : c.width) + a * 2, u = (t?.height ? t?.height : c.height) + o, d = u / 8, f = u + d * 2, { cssStyles: p } = t, m = K.svg(s), h = W(t, {});
	t.look !== "handDrawn" && (h.roughness = 0, h.fillStyle = "solid");
	let g = [
		{
			x: -l / 2,
			y: f / 2
		},
		...tb(-l / 2, f / 2, l / 2, f / 2, d, 1),
		{
			x: l / 2,
			y: -f / 2
		},
		...tb(l / 2, -f / 2, -l / 2, -f / 2, d, -1)
	], _ = X(g), v = m.path(_, h), y = s.insert(() => v, ":first-child");
	return y.attr("class", "basic label-container"), p && t.look !== "handDrawn" && y.selectAll("path").attr("style", p), r && t.look !== "handDrawn" && y.selectAll("path").attr("style", r), J(t, y), t.intersect = function(e) {
		return Z.polygon(t, g, e);
	}, s;
}
async function e7(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = t.look === "neo" ? 16 : t.padding ?? 0, a = t.look === "neo" ? 12 : t.padding ?? 0;
	(t.width || t.height) && (t.width = Math.max((t?.width ?? 0) - i * 2 - 10, 10), t.height = Math.max((t?.height ?? 0) - a * 2 - 10, 10));
	let { shapeSvg: o, bbox: s, label: c } = await q(e, t, Y(t)), l = (t?.width ? t?.width : s.width) + i * 2 + 10, u = (t?.height ? t?.height : s.height) + a * 2 + 10, d = l - 10, f = u - 10, p = -d / 2, m = -f / 2, { cssStyles: h } = t, g = K.svg(o), _ = W(t, {}), v = [
		{
			x: p - 10,
			y: m - 10
		},
		{
			x: p - 10,
			y: m + f
		},
		{
			x: p + d,
			y: m + f
		},
		{
			x: p + d,
			y: m - 10
		}
	], y = `M${p - 10},${m - 10} L${p + d},${m - 10} L${p + d},${m + f} L${p - 10},${m + f} L${p - 10},${m - 10}
                M${p - 10},${m} L${p + d},${m}
                M${p},${m - 10} L${p},${m + f}`;
	t.look !== "handDrawn" && (_.roughness = 0, _.fillStyle = "solid");
	let b = g.path(y, _), x = o.insert(() => b, ":first-child");
	return x.attr("transform", "translate(5, 5)"), x.attr("class", "basic label-container outer-path"), h && t.look !== "handDrawn" && x.selectAll("path").attr("style", h), r && t.look !== "handDrawn" && x.selectAll("path").attr("style", r), c.attr("transform", `translate(${-(s.width / 2) + 5 - (s.x - (s.left ?? 0))}, ${-(s.height / 2) + 5 - (s.y - (s.top ?? 0))})`), J(t, x), t.intersect = function(e) {
		return Z.polygon(t, v, e);
	}, o;
}
N(x5, "tiltedCylinder"), N(S5, "trapezoid"), N(C5, "trapezoidalPentagon"), N(w5, "triangle"), N(T5, "waveEdgedRectangle"), N(E5, "waveRectangle"), N(e7, "windowPane");
var t7 = /* @__PURE__ */ new Set(["redux-color", "redux-dark-color"]), n7 = /* @__PURE__ */ new Set([
	"redux",
	"redux-dark",
	"redux-color",
	"redux-dark-color"
]);
async function r7(e, t) {
	t.alias && (t.label = t.alias);
	let { theme: n, themeVariables: r } = _s(), { rowEven: i, rowOdd: a, nodeBorder: o, borderColorArray: s } = r;
	if (t.look === "handDrawn") {
		let { themeVariables: n } = _s(), { background: r } = n;
		await r7(e, {
			...t,
			id: t.id + "-background",
			domId: (t.domId || t.id) + "-background",
			look: "default",
			cssStyles: ["stroke: none", `fill: ${r}`]
		});
	}
	let c = _s();
	t.useHtmlLabels = c.htmlLabels;
	let l = c.er?.diagramPadding ?? 10, u = c.er?.entityPadding ?? 6, { cssStyles: d } = t, { labelStyles: f, nodeStyles: p } = U(t);
	if (t.attributes.length === 0 && t.label) {
		let r = {
			rx: 0,
			ry: 0,
			labelPaddingX: l,
			labelPaddingY: l * 1.5,
			classes: ""
		};
		T1(t.label, c) + r.labelPaddingX * 2 < c.er.minEntityWidth && (t.width = c.er.minEntityWidth);
		let i = await E8(e, t, r);
		if (n != null && t7.has(n)) {
			let e = t.colorIndex ?? 0;
			i.attr("data-color-id", `color-${e % s.length}`);
		}
		if (!os(c.htmlLabels)) {
			let e = i.select("text"), t = e.node()?.getBBox();
			e.attr("transform", `translate(${-t.width / 2}, 0)`);
		}
		return i;
	}
	c.htmlLabels || (l *= 1.25, u *= 1.25);
	let m = Y(t);
	m ||= "node default";
	let h = e.insert("g").attr("class", m).attr("id", t.domId || t.id), g = await i7(h, t.label ?? "", c, 0, 0, ["name"], f);
	g.height += u;
	let _ = 0, v = [], y = [], b = 0, x = 0, S = 0, C = 0, w = !0, T = !0;
	for (let e of t.attributes) {
		let t = await i7(h, e.type, c, 0, _, ["attribute-type"], f);
		b = Math.max(b, t.width + l);
		let n = await i7(h, e.name, c, 0, _, ["attribute-name"], f);
		x = Math.max(x, n.width + l);
		let r = await i7(h, e.keys.join(), c, 0, _, ["attribute-keys"], f);
		S = Math.max(S, r.width + l);
		let i = await i7(h, e.comment, c, 0, _, ["attribute-comment"], f);
		C = Math.max(C, i.width + l);
		let a = Math.max(t.height, n.height, r.height, i.height) + u;
		y.push({
			yOffset: _,
			rowHeight: a
		}), _ += a;
	}
	let E = 4;
	S <= l && (w = !1, S = 0, E--), C <= l && (T = !1, C = 0, E--);
	let D = h.node().getBBox();
	if (g.width + l * 2 - (b + x + S + C) > 0) {
		let e = g.width + l * 2 - (b + x + S + C);
		b += e / E, x += e / E, S > 0 && (S += e / E), C > 0 && (C += e / E);
	}
	let O = b + x + S + C, k = K.svg(h), ee = W(t, {});
	t.look !== "handDrawn" && (ee.roughness = 0, ee.fillStyle = "solid");
	let te = 0;
	y.length > 0 && (te = y.reduce((e, t) => e + (t?.rowHeight ?? 0), 0));
	let ne = Math.max(D.width + l * 2, t?.width || 0, O), re = Math.max((te ?? 0) + g.height, t?.height || 0), A = -ne / 2, ie = -re / 2;
	if (h.selectAll("g:not(:first-child)").each((e, t, n) => {
		let r = H(n[t]), i = r.attr("transform"), a = 0, o = 0;
		if (i) {
			let e = RegExp(/translate\(([^,]+),([^)]+)\)/).exec(i);
			e && (a = parseFloat(e[1]), o = parseFloat(e[2]), r.attr("class").includes("attribute-name") ? a += b : r.attr("class").includes("attribute-keys") ? a += b + x : r.attr("class").includes("attribute-comment") && (a += b + x + S));
		}
		r.attr("transform", `translate(${A + l / 2 + a}, ${o + ie + g.height + u / 2})`);
	}), h.select(".name").attr("transform", "translate(" + -g.width / 2 + ", " + (ie + u / 2) + ")"), n != null && t7.has(n)) {
		let e = t.colorIndex ?? 0;
		h.attr("data-color-id", `color-${e % s.length}`);
	}
	let ae = k.rectangle(A, ie, ne, re, ee), oe = h.insert(() => ae, ":first-child").attr("class", "outer-path").attr("style", d.join(""));
	v.push(0);
	for (let [e, t] of y.entries()) {
		let n = (e + 1) % 2 == 0 && t.yOffset !== 0, r = k.rectangle(A, g.height + ie + t?.yOffset, ne, t?.rowHeight, {
			...ee,
			fill: n ? i : a,
			stroke: o
		});
		h.insert(() => r, "g.label").attr("style", d.join("")).attr("class", `row-rect-${n ? "even" : "odd"}`);
	}
	let j = 1e-4, se = a7(A, g.height + ie, ne + A, g.height + ie, j), ce = k.polygon(se.map((e) => [e.x, e.y]), ee);
	if (h.insert(() => ce).attr("class", "divider"), se = a7(b + A, g.height + ie, b + A, re + ie, j), ce = k.polygon(se.map((e) => [e.x, e.y]), ee), h.insert(() => ce).attr("class", "divider"), w) {
		let e = b + x + A;
		se = a7(e, g.height + ie, e, re + ie, j), ce = k.polygon(se.map((e) => [e.x, e.y]), ee), h.insert(() => ce).attr("class", "divider");
	}
	if (T) {
		let e = b + x + S + A;
		se = a7(e, g.height + ie, e, re + ie, j), ce = k.polygon(se.map((e) => [e.x, e.y]), ee), h.insert(() => ce).attr("class", "divider");
	}
	for (let e of v) {
		let t = g.height + ie + e;
		se = a7(A, t, ne + A, t, j), ce = k.polygon(se.map((e) => [e.x, e.y]), ee), h.insert(() => ce).attr("class", "divider");
	}
	if (J(t, oe), p && t.look !== "handDrawn") {
		if (n != null && n7.has(n)) h.selectAll("path").attr("style", p);
		else {
			let e = p.split(";")?.filter((e) => e.includes("stroke"))?.map((e) => `${e}`).join("; ");
			h.selectAll("path").attr("style", e ?? ""), h.selectAll(".row-rect-even path").attr("style", p);
		}
	}
	return t.intersect = function(e) {
		return Z.rect(t, e);
	}, h;
}
async function i7(e, t, n, r = 0, i = 0, a = [], o = "") {
	let s = e.insert("g").attr("class", `label ${a.join(" ")}`).attr("transform", `translate(${r}, ${i})`).attr("style", o);
	t !== wc(t) && (t = wc(t), t = t.replaceAll("<", "&lt;").replaceAll(">", "&gt;"));
	let c = s.node().appendChild(await g4(s, t, {
		width: T1(t, n) + 100,
		style: o,
		useHtmlLabels: n.htmlLabels
	}, n));
	if (t.includes("&lt;") || t.includes("&gt;")) {
		let e = c.children[0];
		for (e.textContent = e.textContent.replaceAll("&lt;", "<").replaceAll("&gt;", ">"); e.childNodes[0];) e = e.childNodes[0], e.textContent = e.textContent.replaceAll("&lt;", "<").replaceAll("&gt;", ">");
	}
	let l = c.getBBox();
	if (os(n.htmlLabels)) {
		let e = c.children[0];
		e.style.textAlign = "start";
		let t = H(c);
		l = e.getBoundingClientRect(), t.attr("width", l.width), t.attr("height", l.height);
	}
	return l;
}
function a7(e, t, n, r, i) {
	return e === n ? [
		{
			x: e - i / 2,
			y: t
		},
		{
			x: e + i / 2,
			y: t
		},
		{
			x: n + i / 2,
			y: r
		},
		{
			x: n - i / 2,
			y: r
		}
	] : [
		{
			x: e,
			y: t - i / 2
		},
		{
			x: e,
			y: t + i / 2
		},
		{
			x: n,
			y: r + i / 2
		},
		{
			x: n,
			y: r - i / 2
		}
	];
}
async function o7(e, t, n, r, i = n.class.padding ?? 12) {
	let a = r ? 0 : 3, o = e.insert("g").attr("class", Y(t)).attr("id", t.domId || t.id), s = null, c = null, l = null, u = null, d = 0, f = 0, p = 0;
	if (s = o.insert("g").attr("class", "annotation-group text"), t.annotations.length > 0) {
		let e = t.annotations[0];
		await s7(s, { text: `«${e}»` }, 0), d = s.node().getBBox().height;
	}
	c = o.insert("g").attr("class", "label-group text"), await s7(c, t, 0, ["font-weight: bolder"]);
	let m = c.node().getBBox();
	f = m.height, l = o.insert("g").attr("class", "members-group text");
	let h = 0;
	for (let e of t.members) {
		let t = await s7(l, e, h, [e.parseClassifier()]);
		h += t + a;
	}
	(p = l.node().getBBox().height) <= 0 && (p = i / 2), u = o.insert("g").attr("class", "methods-group text");
	let g = 0;
	for (let e of t.methods) {
		let t = await s7(u, e, g, [e.parseClassifier()]);
		g += t + a;
	}
	let _ = o.node().getBBox();
	if (s !== null) {
		let e = s.node().getBBox();
		s.attr("transform", `translate(${-e.width / 2})`);
	}
	return c.attr("transform", `translate(${-m.width / 2}, ${d})`), _ = o.node().getBBox(), l.attr("transform", `translate(0, ${d + f + i * 2})`), _ = o.node().getBBox(), u.attr("transform", `translate(0, ${d + f + (p ? p + i * 4 : i * 2)})`), _ = o.node().getBBox(), {
		shapeSvg: o,
		bbox: _
	};
}
async function s7(e, t, n, r = []) {
	let i = e.insert("g").attr("class", "label").attr("style", r.join("; ")), a = _s(), o = "useHtmlLabels" in t ? t.useHtmlLabels : os(a.htmlLabels) ?? !0, s = "";
	s = "text" in t ? t.text : t.label, !o && s.startsWith("\\") && (s = s.substring(1)), rl(s) && (o = !0);
	let c = await g4(i, ou(l0(s)), {
		width: T1(s, a) + 50,
		classes: "markdown-node-label",
		useHtmlLabels: o
	}, a), l, u = 1;
	if (o) {
		let e = c.children[0], t = H(c);
		u = e.innerHTML.split("<br>").length, e.innerHTML.includes("</math>") && (u += e.innerHTML.split("<mrow>").length - 1), await S6(e), l = e.getBoundingClientRect(), t.attr("width", l.width), t.attr("height", l.height);
	} else {
		r.includes("font-weight: bolder") && H(c).selectAll("tspan").attr("font-weight", ""), u = c.children.length;
		let e = c.children[0];
		(c.textContent === "" || c.textContent.includes("&gt")) && (e.textContent = s[0] + s.substring(1).replaceAll("&gt;", ">").replaceAll("&lt;", "<").trim(), s[1] === " " && (e.textContent = e.textContent[0] + " " + e.textContent.substring(1))), e.textContent === "undefined" && (e.textContent = ""), l = c.getBBox();
	}
	return i.attr("transform", "translate(0," + (-l.height / (2 * u) + n) + ")"), l.height;
}
async function c7(e, t) {
	let n = V(), { themeVariables: r } = n, { useGradient: i } = r, a = n.class.padding ?? 12, o = a, s = t.useHtmlLabels ?? os(n.htmlLabels) ?? !0, c = t;
	c.annotations = c.annotations ?? [], c.members = c.members ?? [], c.methods = c.methods ?? [];
	let { shapeSvg: l, bbox: u } = await o7(e, t, n, s, o), { labelStyles: d, nodeStyles: f } = U(t);
	t.labelStyle = d, t.cssStyles = c.styles || "";
	let p = c.styles?.join(";") || f || "";
	t.cssStyles ||= p.replaceAll("!important", "").split(";");
	let m = c.members.length === 0 && c.methods.length === 0 && !n.class?.hideEmptyMembersBox, h = K.svg(l), g = W(t, {});
	t.look !== "handDrawn" && (g.roughness = 0, g.fillStyle = "solid");
	let _ = Math.max(t.width ?? 0, u.width), v = Math.max(t.height ?? 0, u.height), y = (t.height ?? 0) > u.height;
	c.members.length === 0 && c.methods.length === 0 ? v += o : c.members.length > 0 && c.methods.length === 0 && (v += o * 2);
	let b = -_ / 2, x = -v / 2, S = m ? a * 2 : c.members.length === 0 && c.methods.length === 0 ? -a : 0;
	y && (S = a * 2);
	let C = h.rectangle(b - a, x - a - (m ? a : c.members.length === 0 && c.methods.length === 0 ? -a / 2 : 0), _ + 2 * a, v + 2 * a + S, g), w = l.insert(() => C, ":first-child");
	w.attr("class", "basic label-container outer-path");
	let T = w.node().getBBox(), E = l.select(".annotation-group").node().getBBox().height - (m ? a / 2 : 0) || 0, D = l.select(".label-group").node().getBBox().height - (m ? a / 2 : 0) || 0, O = l.select(".members-group").node().getBBox().height - (m ? a / 2 : 0) || 0, k = (E + D + x + a - (x - a - (m ? a : c.members.length === 0 && c.methods.length === 0 ? -a / 2 : 0))) / 2;
	if (l.selectAll(".text").each((e, t, r) => {
		let i = H(r[t]), u = i.attr("transform"), d = 0;
		if (u) {
			let e = RegExp(/translate\(([^,]+),([^)]+)\)/).exec(u);
			e && (d = parseFloat(e[2]));
		}
		let f = d + x + a - (m ? a : c.members.length === 0 && c.methods.length === 0 ? -a / 2 : 0);
		if (i.attr("class").includes("methods-group")) {
			let e = Math.max(O, o / 2);
			f = y ? Math.max(k, E + D + e + x + o * 2 + a) + o * 2 : E + D + e + x + o * 4 + a;
		}
		c.members.length === 0 && c.methods.length === 0 && n.class?.hideEmptyMembersBox && (f = c.annotations.length > 0 ? d - o : d), s || (f -= 4);
		let p = b;
		(i.attr("class").includes("label-group") || i.attr("class").includes("annotation-group")) && (p = -i.node()?.getBBox().width / 2 || 0, l.selectAll("text").each(function(e, t, n) {
			window.getComputedStyle(n[t]).textAnchor === "middle" && (p = 0);
		})), i.attr("transform", `translate(${p}, ${f})`);
	}), c.members.length > 0 || c.methods.length > 0 || m) {
		let e = E + D + x + a, n = h.line(T.x, e, T.x + T.width, e + .001, g);
		l.insert(() => n).attr("class", `divider${t.look === "neo" && !i ? " neo-line" : ""}`).attr("style", p);
	}
	if (m || c.members.length > 0 || c.methods.length > 0) {
		let e = E + D + O + x + o * 2 + a, n = h.line(T.x, y ? Math.max(k, e) : e, T.x + T.width, (y ? Math.max(k, e) : e) + .001, g);
		l.insert(() => n).attr("class", `divider${t.look === "neo" && !i ? " neo-line" : ""}`).attr("style", p);
	}
	if (c.look !== "handDrawn" && l.selectAll("path").attr("style", p), w.select(":nth-child(2)").attr("style", p), l.selectAll(".divider").select("path").attr("style", p), t.labelStyle ? l.selectAll("span").attr("style", t.labelStyle) : l.selectAll("span").attr("style", p), !s) {
		let e = RegExp(/color\s*:\s*([^;]*)/), t = e.exec(p);
		if (t) {
			let e = t[0].replace("color", "fill");
			l.selectAll("tspan").attr("style", e);
		} else if (d) {
			let t = e.exec(d);
			if (t) {
				let e = t[0].replace("color", "fill");
				l.selectAll("tspan").attr("style", e);
			}
		}
	}
	return J(t, w), t.intersect = function(e) {
		return Z.rect(t, e);
	}, l;
}
async function l7(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let i = "verifyMethod" in t, a = Y(t), o = V(), { themeVariables: s } = o, { borderColorArray: c, requirementEdgeLabelBackground: l } = s, u = o.layout === "elk" ? "start" : "center", d = e.insert("g").attr("class", a).attr("id", t.domId ?? t.id), f;
	f = i ? await u7(d, `&lt;&lt;${t.type}&gt;&gt;`, 0, t.labelStyle) : await u7(d, "&lt;&lt;Element&gt;&gt;", 0, t.labelStyle);
	let p = f, m = await u7(d, t.name, p, t.labelStyle + "; font-weight: bold;");
	if (p += m + 20, i) {
		let e = await u7(d, `${t.requirementId ? `ID: ${t.requirementId}` : ""}`, p, t.labelStyle, u);
		p += e;
		let n = await u7(d, `${t.text ? `Text: ${t.text}` : ""}`, p, t.labelStyle, u);
		p += n;
		let r = await u7(d, `${t.risk ? `Risk: ${t.risk}` : ""}`, p, t.labelStyle, u);
		p += r, await u7(d, `${t.verifyMethod ? `Verification: ${t.verifyMethod}` : ""}`, p, t.labelStyle, u);
	} else {
		let e = await u7(d, `${t.type ? `Type: ${t.type}` : ""}`, p, t.labelStyle, u);
		p += e, await u7(d, `${t.docRef ? `Doc Ref: ${t.docRef}` : ""}`, p, t.labelStyle, u);
	}
	let h = (d.node()?.getBBox().width ?? 200) + 20, g = (d.node()?.getBBox().height ?? 200) + 20, _ = -h / 2, v = -g / 2, y = K.svg(d), b = W(t, {});
	t.look !== "handDrawn" && (b.roughness = 0, b.fillStyle = "solid");
	let x = y.rectangle(_, v, h, g, b), S = d.insert(() => x, ":first-child");
	if (S.attr("class", "basic label-container outer-path").attr("style", r), c?.length) {
		let e = t.colorIndex ?? 0;
		d.attr("data-color-id", `color-${e % c.length}`);
	}
	if (d.selectAll(".label").each((e, t, n) => {
		let r = H(n[t]), i = r.attr("transform"), a = 0, o = 0;
		if (i) {
			let e = RegExp(/translate\(([^,]+),([^)]+)\)/).exec(i);
			e && (a = parseFloat(e[1]), o = parseFloat(e[2]));
		}
		let s = o - g / 2, c = _ + 10;
		(t === 0 || t === 1) && (c = a), r.attr("transform", `translate(${c}, ${s + 20})`);
	}), p > f + m + 20) {
		let e = v + f + m + 20, n;
		if (t.look === "neo") {
			let t = [
				[_, e],
				[_ + h, e],
				[_ + h, e + .001],
				[_, e + .001]
			];
			n = y.polygon(t, b);
		} else n = y.line(_, e, _ + h, e, b);
		d.insert(() => n).attr("class", "divider");
	}
	return J(t, S), t.intersect = function(e) {
		return Z.rect(t, e);
	}, r && t.look !== "handDrawn" && (l || c?.length) && d.selectAll("path").attr("style", r), d;
}
async function u7(e, t, n, r = "", i = "center") {
	if (t === "") return 0;
	let a = e.insert("g").attr("class", "label").attr("style", r), o = V(), s = o.htmlLabels ?? !0, c = await g4(a, ou(l0(t)), {
		width: T1(t, o) + 50,
		classes: "markdown-node-label",
		useHtmlLabels: s,
		style: r
	}, o), l;
	if (s) {
		let e = c.children[0], t = H(c);
		i === "start" && H(e).style("text-align", "left"), l = e.getBoundingClientRect(), t.attr("width", l.width), t.attr("height", l.height);
	} else {
		let e = c.children[0];
		for (let t of e.children) r && t.setAttribute("style", r);
		if (i === "start") {
			e.setAttribute("text-anchor", "start");
			for (let t of e.children) t.setAttribute("text-anchor", "start");
		}
		l = c.getBBox(), l.height += 6;
	}
	return a.attr("transform", `translate(${-l.width / 2},${-l.height / 2 + n})`), l.height;
}
N(r7, "erBox"), N(i7, "addText"), N(a7, "lineToPolygon"), N(o7, "textHelper"), N(s7, "addText"), N(c7, "classBox"), N(l7, "requirementBox"), N(u7, "addText");
var d7 = /* @__PURE__ */ N((e) => {
	switch (e) {
		case "Very High": return "red";
		case "High": return "orange";
		case "Medium": return null;
		case "Low": return "blue";
		case "Very Low": return "lightblue";
	}
}, "colorFromPriority");
async function f7(e, t, { config: n }) {
	let { labelStyles: r, nodeStyles: i } = U(t);
	t.labelStyle = r || "";
	let a = t.width;
	t.width = (t.width ?? 200) - 10;
	let { shapeSvg: o, bbox: s, label: c } = await q(e, t, Y(t)), l = t.padding || 10, u = "", d;
	"ticket" in t && t.ticket && n?.kanban?.ticketBaseUrl && (u = n?.kanban?.ticketBaseUrl.replace("#TICKET#", t.ticket), d = o.insert("svg:a", ":first-child").attr("class", "kanban-ticket-link").attr("xlink:href", u).attr("target", "_blank"));
	let f = {
		useHtmlLabels: t.useHtmlLabels,
		labelStyle: t.labelStyle || "",
		width: t.width,
		img: t.img,
		padding: t.padding || 8,
		centerLabel: !1
	}, p, m;
	d ? {label: p, bbox: m} = await eb(d, "ticket" in t && t.ticket || "", f) : {label: p, bbox: m} = await eb(o, "ticket" in t && t.ticket || "", f);
	let { label: h, bbox: g } = await eb(o, "assigned" in t && t.assigned || "", f);
	t.width = a;
	let _ = t?.width || 0, v = Math.max(m.height, g.height) / 2, y = Math.max(s.height + 20, t?.height || 0) + v, b = -_ / 2, x = -y / 2;
	c.attr("transform", "translate(" + (l - _ / 2) + ", " + (-v - s.height / 2) + ")"), p.attr("transform", "translate(" + (l - _ / 2) + ", " + (-v + s.height / 2) + ")"), h.attr("transform", "translate(" + (l + _ / 2 - g.width - 20) + ", " + (-v + s.height / 2) + ")");
	let S, { rx: C, ry: w } = t, { cssStyles: T } = t;
	if (t.look === "handDrawn") {
		let e = K.svg(o), n = W(t, {}), r = C || w ? e.path(ab(b, x, _, y, C || 0), n) : e.rectangle(b, x, _, y, n);
		(S = o.insert(() => r, ":first-child")).attr("class", "basic label-container").attr("style", T || null);
	} else {
		(S = o.insert("rect", ":first-child")).attr("class", "basic label-container __APA__").attr("style", i).attr("rx", C ?? 5).attr("ry", w ?? 5).attr("x", b).attr("y", x).attr("width", _).attr("height", y);
		let e = "priority" in t && t.priority;
		if (e) {
			let t = o.append("line"), n = b + 2, r = x + Math.floor((C ?? 0) / 2), i = x + y - Math.floor((C ?? 0) / 2);
			t.attr("x1", n).attr("y1", r).attr("x2", n).attr("y2", i).attr("stroke-width", "4").attr("stroke", d7(e));
		}
	}
	return J(t, S), t.height = y, t.intersect = function(e) {
		return Z.rect(t, e);
	}, o;
}
async function p7(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, halfPadding: o, label: s } = await q(e, t, Y(t)), c = a.width + 10 * o, l = a.height + 8 * o, u = .15 * c, { cssStyles: d } = t, f = a.width + 20, p = a.height + 20, m = Math.max(c, f), h = Math.max(l, p);
	s.attr("transform", `translate(${-a.width / 2}, ${-a.height / 2})`);
	let g, _ = `M0 0 
    a${u},${u} 1 0,0 ${m * .25},${-1 * h * .1}
    a${u},${u} 1 0,0 ${m * .25},0
    a${u},${u} 1 0,0 ${m * .25},0
    a${u},${u} 1 0,0 ${m * .25},${h * .1}

    a${u},${u} 1 0,0 ${m * .15},${h * .33}
    a${u * .8},${u * .8} 1 0,0 0,${h * .34}
    a${u},${u} 1 0,0 ${-1 * m * .15},${h * .33}

    a${u},${u} 1 0,0 ${-1 * m * .25},${h * .15}
    a${u},${u} 1 0,0 ${-1 * m * .25},0
    a${u},${u} 1 0,0 ${-1 * m * .25},0
    a${u},${u} 1 0,0 ${-1 * m * .25},${-1 * h * .15}

    a${u},${u} 1 0,0 ${-1 * m * .1},${-1 * h * .33}
    a${u * .8},${u * .8} 1 0,0 0,${-1 * h * .34}
    a${u},${u} 1 0,0 ${m * .1},${-1 * h * .33}
  H0 V0 Z`;
	if (t.look === "handDrawn") {
		let e = K.svg(i), n = W(t, {}), r = e.path(_, n);
		(g = i.insert(() => r, ":first-child")).attr("class", "basic label-container").attr("style", d0(d));
	} else g = i.insert("path", ":first-child").attr("class", "basic label-container").attr("style", r).attr("d", _);
	return g.attr("transform", `translate(${-m / 2}, ${-h / 2})`), J(t, g), t.calcIntersect = function(e, t) {
		return Z.rect(e, t);
	}, t.intersect = function(e) {
		return P.info("Bang intersect", t, e), Z.rect(t, e);
	}, i;
}
async function m7(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, halfPadding: o, label: s } = await q(e, t, Y(t)), c = a.width + 2 * o, l = a.height + 2 * o, u = .15 * c, d = .25 * c, f = .35 * c, p = .2 * c, { cssStyles: m } = t, h, g = `M0 0 
    a${u},${u} 0 0,1 ${c * .25},${-1 * c * .1}
    a${f},${f} 1 0,1 ${c * .4},${-1 * c * .1}
    a${d},${d} 1 0,1 ${c * .35},${c * .2}

    a${u},${u} 1 0,1 ${c * .15},${l * .35}
    a${p},${p} 1 0,1 ${-1 * c * .15},${l * .65}

    a${d},${u} 1 0,1 ${-1 * c * .25},${c * .15}
    a${f},${f} 1 0,1 ${-1 * c * .5},0
    a${u},${u} 1 0,1 ${-1 * c * .25},${-1 * c * .15}

    a${u},${u} 1 0,1 ${-1 * c * .1},${-1 * l * .35}
    a${p},${p} 1 0,1 ${c * .1},${-1 * l * .65}
  H0 V0 Z`;
	if (t.look === "handDrawn") {
		let e = K.svg(i), n = W(t, {}), r = e.path(g, n);
		(h = i.insert(() => r, ":first-child")).attr("class", "basic label-container").attr("style", d0(m));
	} else h = i.insert("path", ":first-child").attr("class", "basic label-container").attr("style", r).attr("d", g);
	return s.attr("transform", `translate(${-a.width / 2}, ${-a.height / 2})`), h.attr("transform", `translate(${-c / 2}, ${-l / 2})`), J(t, h), t.calcIntersect = function(e, t) {
		return Z.rect(e, t);
	}, t.intersect = function(e) {
		return P.info("Cloud intersect", t, e), Z.rect(t, e);
	}, i;
}
async function h7(e, t) {
	let { labelStyles: n, nodeStyles: r } = U(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, halfPadding: o, label: s } = await q(e, t, Y(t)), c = a.width + 8 * o, l = a.height + 2 * o, u = t.look === "neo" ? `
    M${-c / 2} ${l / 2 - 5}
    v${-l + 10}
    q0,-5 5,-5
    h${c - 10}
    q5,0 5,5
    v${l - 5}
    H${-c / 2}
    Z
  ` : `
    M${-c / 2} ${l / 2 - 5}
    v${-l + 10}
    q0,-5 5,-5
    h${c - 10}
    q5,0 5,5
    v${l - 10}
    q0,5 -5,5
    h${-(c - 10)}
    q-5,0 -5,-5
    Z
  `;
	if (!t.domId) throw Error(`defaultMindmapNode: node "${t.id}" is missing a domId — was render.ts domId prefixing skipped?`);
	let d = i.append("path").attr("id", t.domId).attr("class", "node-bkg node-" + t.type).attr("style", r).attr("d", u);
	return i.append("line").attr("class", "node-line-").attr("x1", -c / 2).attr("y1", l / 2).attr("x2", c / 2).attr("y2", l / 2), s.attr("transform", `translate(${-a.width / 2}, ${-a.height / 2})`), i.append(() => s.node()), J(t, d), t.calcIntersect = function(e, t) {
		return Z.rect(e, t);
	}, t.intersect = function(e) {
		return Z.rect(t, e);
	}, i;
}
async function g7(e, t) {
	return l8(e, t, { padding: t.padding ?? 0 });
}
N(f7, "kanbanItem"), N(p7, "bang"), N(m7, "cloud"), N(h7, "defaultMindmapNode"), N(g7, "mindmapCircle");
var _7 = [
	{
		semanticName: "Process",
		name: "Rectangle",
		shortName: "rect",
		description: "Standard process shape",
		aliases: [
			"proc",
			"process",
			"rectangle"
		],
		internalAliases: ["squareRect"],
		handler: l5
	},
	{
		semanticName: "Event",
		name: "Rounded Rectangle",
		shortName: "rounded",
		description: "Represents an event",
		aliases: ["event"],
		internalAliases: ["roundedRect"],
		handler: o5
	},
	{
		semanticName: "Terminal Point",
		name: "Stadium",
		shortName: "stadium",
		description: "Terminal point",
		aliases: ["terminal", "pill"],
		handler: u5
	},
	{
		semanticName: "Subprocess",
		name: "Framed Rectangle",
		shortName: "fr-rect",
		description: "Subprocess",
		aliases: [
			"subprocess",
			"subproc",
			"framed-rectangle",
			"subroutine"
		],
		handler: m5
	},
	{
		semanticName: "Database",
		name: "Cylinder",
		shortName: "cyl",
		description: "Database storage",
		aliases: [
			"db",
			"database",
			"cylinder"
		],
		handler: T8
	},
	{
		semanticName: "Data Store",
		name: "Data Store",
		shortName: "datastore",
		description: "Data flow diagram data store",
		aliases: ["data-store"],
		handler: ex
	},
	{
		semanticName: "Folder",
		name: "Folder",
		shortName: "folder",
		description: "Folder or directory",
		aliases: ["directory"],
		handler: ax
	},
	{
		semanticName: "Bucket",
		name: "Bucket",
		shortName: "bucket",
		description: "Object storage bucket",
		handler: yb
	},
	{
		semanticName: "Console",
		name: "Console (terminal window)",
		shortName: "console",
		description: "Terminal or console window",
		handler: d8
	},
	{
		semanticName: "Browser",
		name: "Browser",
		shortName: "browser",
		description: "Browser window",
		handler: o8
	},
	{
		semanticName: "Person",
		name: "Person",
		shortName: "person",
		description: "Person (circular head above a rounded body)",
		handler: x8
	},
	{
		semanticName: "Start",
		name: "Circle",
		shortName: "circle",
		description: "Starting point",
		aliases: ["circ"],
		handler: l8
	},
	{
		semanticName: "Bang",
		name: "Bang",
		shortName: "bang",
		description: "Bang",
		aliases: ["bang"],
		handler: p7
	},
	{
		semanticName: "Cloud",
		name: "Cloud",
		shortName: "cloud",
		description: "cloud",
		aliases: ["cloud"],
		handler: m7
	},
	{
		semanticName: "Decision",
		name: "Diamond",
		shortName: "diam",
		description: "Decision-making step",
		aliases: [
			"decision",
			"diamond",
			"question"
		],
		handler: r5
	},
	{
		semanticName: "Prepare Conditional",
		name: "Hexagon",
		shortName: "hex",
		description: "Preparation or condition step",
		aliases: ["hexagon", "prepare"],
		handler: lx
	},
	{
		semanticName: "Data Input/Output",
		name: "Lean Right",
		shortName: "lean-r",
		description: "Represents input or output",
		aliases: ["lean-right", "in-out"],
		internalAliases: ["lean_right"],
		handler: yx
	},
	{
		semanticName: "Data Input/Output",
		name: "Lean Left",
		shortName: "lean-l",
		description: "Represents output or input",
		aliases: ["lean-left", "out-in"],
		internalAliases: ["lean_left"],
		handler: vx
	},
	{
		semanticName: "Priority Action",
		name: "Trapezoid Base Bottom",
		shortName: "trap-b",
		description: "Priority action",
		aliases: [
			"priority",
			"trapezoid-bottom",
			"trapezoid"
		],
		handler: S5
	},
	{
		semanticName: "Manual Operation",
		name: "Trapezoid Base Top",
		shortName: "trap-t",
		description: "Represents a manual task",
		aliases: [
			"manual",
			"trapezoid-top",
			"inv-trapezoid"
		],
		internalAliases: ["inv_trapezoid"],
		handler: gx
	},
	{
		semanticName: "Stop",
		name: "Double Circle",
		shortName: "dbl-circ",
		description: "Represents a stop point",
		aliases: ["double-circle"],
		internalAliases: ["doublecircle"],
		handler: nx
	},
	{
		semanticName: "Text Block",
		name: "Text Block",
		shortName: "text",
		description: "Text block",
		handler: _5
	},
	{
		semanticName: "Card",
		name: "Notched Rectangle",
		shortName: "notch-rect",
		description: "Represents a card",
		aliases: ["card", "notched-rectangle"],
		handler: s8
	},
	{
		semanticName: "Lined/Shaded Process",
		name: "Lined Rectangle",
		shortName: "lin-rect",
		description: "Lined process shape",
		aliases: [
			"lined-rectangle",
			"lined-process",
			"lin-proc",
			"shaded-process"
		],
		handler: s5
	},
	{
		semanticName: "Start",
		name: "Small Circle",
		shortName: "sm-circ",
		description: "Small starting point",
		aliases: ["start", "small-circle"],
		internalAliases: ["stateStart"],
		handler: p5
	},
	{
		semanticName: "Stop",
		name: "Framed Circle",
		shortName: "fr-circ",
		description: "Stop point",
		aliases: ["stop", "framed-circle"],
		internalAliases: ["stateEnd"],
		handler: f5
	},
	{
		semanticName: "Fork/Join",
		name: "Filled Rectangle",
		shortName: "fork",
		description: "Fork or join in process flow",
		aliases: ["join"],
		internalAliases: ["forkJoin"],
		handler: ox
	},
	{
		semanticName: "Collate",
		name: "Hourglass",
		shortName: "hourglass",
		description: "Represents a collate operation",
		aliases: ["hourglass", "collate"],
		handler: ux
	},
	{
		semanticName: "Comment",
		name: "Curly Brace",
		shortName: "brace",
		description: "Adds a comment",
		aliases: ["comment", "brace-l"],
		handler: h8
	},
	{
		semanticName: "Comment Right",
		name: "Curly Brace",
		shortName: "brace-r",
		description: "Adds a comment",
		handler: _8
	},
	{
		semanticName: "Comment with braces on both sides",
		name: "Curly Braces",
		shortName: "braces",
		description: "Adds a comment",
		handler: y8
	},
	{
		semanticName: "Com Link",
		name: "Lightning Bolt",
		shortName: "bolt",
		description: "Communication link",
		aliases: ["com-link", "lightning-bolt"],
		handler: bx
	},
	{
		semanticName: "Document",
		name: "Document",
		shortName: "doc",
		description: "Represents a document",
		aliases: ["doc", "document"],
		handler: T5
	},
	{
		semanticName: "Delay",
		name: "Half-Rounded Rectangle",
		shortName: "delay",
		description: "Represents a delay",
		aliases: ["half-rounded-rectangle"],
		handler: sx
	},
	{
		semanticName: "Direct Access Storage",
		name: "Horizontal Cylinder",
		shortName: "h-cyl",
		description: "Direct access storage",
		aliases: ["das", "horizontal-cylinder"],
		handler: x5
	},
	{
		semanticName: "Disk Storage",
		name: "Lined Cylinder",
		shortName: "lin-cyl",
		description: "Disk storage",
		aliases: ["disk", "lined-cylinder"],
		handler: wx
	},
	{
		semanticName: "Display",
		name: "Curved Trapezoid",
		shortName: "curv-trap",
		description: "Represents a display",
		aliases: ["curved-trapezoid", "display"],
		handler: b8
	},
	{
		semanticName: "Divided Process",
		name: "Divided Rectangle",
		shortName: "div-rect",
		description: "Divided process shape",
		aliases: [
			"div-proc",
			"divided-rectangle",
			"divided-process"
		],
		handler: tx
	},
	{
		semanticName: "Extract",
		name: "Triangle",
		shortName: "tri",
		description: "Extraction process",
		aliases: ["extract", "triangle"],
		handler: w5
	},
	{
		semanticName: "Internal Storage",
		name: "Window Pane",
		shortName: "win-pane",
		description: "Internal storage",
		aliases: ["internal-storage", "window-pane"],
		handler: e7
	},
	{
		semanticName: "Junction",
		name: "Filled Circle",
		shortName: "f-circ",
		description: "Junction point",
		aliases: ["junction", "filled-circle"],
		handler: rx
	},
	{
		semanticName: "Loop Limit",
		name: "Trapezoidal Pentagon",
		shortName: "notch-pent",
		description: "Loop limit step",
		aliases: ["loop-limit", "notched-pentagon"],
		handler: C5
	},
	{
		semanticName: "Manual File",
		name: "Flipped Triangle",
		shortName: "flip-tri",
		description: "Manual file operation",
		aliases: ["manual-file", "flipped-triangle"],
		handler: ix
	},
	{
		semanticName: "Manual Input",
		name: "Sloped Rectangle",
		shortName: "sl-rect",
		description: "Manual input step",
		aliases: ["manual-input", "sloped-rectangle"],
		handler: c5
	},
	{
		semanticName: "Multi-Document",
		name: "Stacked Document",
		shortName: "docs",
		description: "Multiple documents",
		aliases: [
			"documents",
			"st-doc",
			"stacked-document"
		],
		handler: e5
	},
	{
		semanticName: "Multi-Process",
		name: "Stacked Rectangle",
		shortName: "st-rect",
		description: "Multiple processes",
		aliases: [
			"procs",
			"processes",
			"stacked-rectangle"
		],
		handler: Ex
	},
	{
		semanticName: "Stored Data",
		name: "Bow Tie Rectangle",
		shortName: "bow-rect",
		description: "Stored data",
		aliases: ["stored-data", "bow-tie-rectangle"],
		handler: vb
	},
	{
		semanticName: "Summary",
		name: "Crossed Circle",
		shortName: "cross-circ",
		description: "Summary",
		aliases: ["summary", "crossed-circle"],
		handler: p8
	},
	{
		semanticName: "Tagged Document",
		name: "Tagged Document",
		shortName: "tag-doc",
		description: "Tagged document",
		aliases: ["tag-doc", "tagged-document"],
		handler: g5
	},
	{
		semanticName: "Tagged Process",
		name: "Tagged Rectangle",
		shortName: "tag-rect",
		description: "Tagged process",
		aliases: [
			"tagged-rectangle",
			"tag-proc",
			"tagged-process"
		],
		handler: h5
	},
	{
		semanticName: "Paper Tape",
		name: "Flag",
		shortName: "flag",
		description: "Paper tape",
		aliases: ["paper-tape"],
		handler: E5
	},
	{
		semanticName: "Odd",
		name: "Odd",
		shortName: "odd",
		description: "Odd shape",
		internalAliases: ["rect_left_inv_arrow"],
		handler: i5
	},
	{
		semanticName: "Lined Document",
		name: "Lined Document",
		shortName: "lin-doc",
		description: "Lined document",
		aliases: ["lined-document"],
		handler: Tx
	}
], v7 = (/* @__PURE__ */ N(() => {
	let e = [...Object.entries({
		state: d5,
		choice: c8,
		note: t5,
		composite: u8,
		rectWithTitle: a5,
		labelRect: _x,
		block_arrow: a8,
		collapsedGroup: wb,
		iconSquare: mx,
		iconCircle: fx,
		icon: dx,
		iconRounded: px,
		imageSquare: hx,
		anchor: hb,
		kanbanItem: f7,
		mindmapCircle: g7,
		defaultMindmapNode: h7,
		classBox: c7,
		erBox: r7,
		requirementBox: l7
	}), ..._7.flatMap((e) => [
		e.shortName,
		..."aliases" in e ? e.aliases : [],
		..."internalAliases" in e ? e.internalAliases : []
	].map((t) => [t, e.handler]))];
	return Object.fromEntries(e);
}, "generateShapeMap"))();
function y7(e) {
	return e in v7;
}
N(y7, "isValidShape");
// ../../node_modules/.pnpm/mermaid@11.17.2/node_modules/mermaid/dist/chunks/mermaid.core/chunk-GVQU2GXP.mjs
var b7 = /* @__PURE__ */ N(({ flowchart: e }) => {
	let t = e?.subGraphTitleMargin?.top ?? 0, n = e?.subGraphTitleMargin?.bottom ?? 0;
	return {
		subGraphTitleTopMargin: t,
		subGraphTitleBottomMargin: n,
		subGraphTitleTotalMargin: t + n
	};
}, "getSubGraphTitleMargins"), x7 = /* @__PURE__ */ new Map();
async function S7(e, t, n) {
	let r, i;
	t.shape === "rect" && (t.shape = t.rx && t.ry ? "roundedRect" : "squareRect");
	let a = t.shape ? v7[t.shape] : void 0;
	if (!a) throw Error(`No such shape: ${t.shape}. Please check your syntax.`);
	if (t.link) {
		let o;
		n.config.securityLevel === "sandbox" ? o = "_top" : t.linkTarget && (o = t.linkTarget || "_blank"), r = e.insert("svg:a").attr("xlink:href", t.link).attr("target", o ?? null), i = await a(r, t, n);
	} else r = i = await a(e, t, n);
	return r.attr("data-look", d0(t.look)), t.tooltip && i.attr("title", t.tooltip), x7.set(t.id, r), t.haveCallback && r.attr("class", r.attr("class") + " clickable"), r;
}
N(S7, "insertNode");
var C7 = /* @__PURE__ */ N((e, t) => {
	x7.set(t.id, e);
}, "setNodeElem"), w7 = /* @__PURE__ */ N(() => {
	x7.clear();
}, "clear"), T7 = /* @__PURE__ */ N((e) => {
	let t = x7.get(e.id);
	P.trace("Transforming node", e.diff, e, "translate(" + (e.x - e.width / 2 - 5) + ", " + e.width / 2 + ")");
	let n = e.diff || 0;
	return e.clusterNode ? t.attr("transform", "translate(" + (e.x + n - e.width / 2) + ", " + (e.y - e.height / 2 - 8) + ")") : t.attr("transform", "translate(" + e.x + ", " + e.y + ")"), n;
}, "positionNode"), 
// ../../node_modules/.pnpm/mermaid@11.17.2/node_modules/mermaid/dist/chunks/mermaid.core/chunk-L3NEJ4N5.mjs
E7 = /* @__PURE__ */ N(async (e, t) => {
	let n = V(), { themeVariables: r, handDrawnSeed: i } = n, { clusterBkg: a, clusterBorder: o } = r, s = o, { labelStyles: c, nodeStyles: l, borderStyles: u, backgroundStyles: d } = U(t), f = e.insert("g").attr("class", "cluster swimlane " + (t.cssClasses || "")).attr("id", t.id).attr("data-id", t.id).attr("data-et", "cluster").attr("data-look", t.look), p = os(n.flowchart.htmlLabels), m = t.direction === "LR", h = f.insert("g").attr("class", "cluster-label swimlane-label"), g = await g4(h, t.label, {
		style: t.labelStyle,
		useHtmlLabels: p,
		isNode: !0,
		width: t.width
	}), _ = g.getBBox();
	if (p) {
		let e = g.children[0], t = H(g);
		_ = e.getBoundingClientRect(), t.attr("width", _.width), t.attr("height", _.height);
	}
	let v = t.padding ?? 0, y = t.width <= _.width + v ? _.width + v : t.width;
	t.diff = t.width <= _.width + v ? (y - t.width) / 2 - v : -v;
	let b = t.height, x = t.y - b / 2, S = t.y + b / 2, C = t.x - y / 2, w = t.swimlaneContentTop === void 0 ? x + b / 3 : t.swimlaneContentTop, T = m ? 4 : 0, E = _.height + 2 * T, D, O;
	if (m) {
		let e = Math.max(E, _.height + 2 * T), n = C + e, r = Math.max(0, y - e);
		if (t.look === "handDrawn") {
			let o = K.svg(f), c = W(t, {
				roughness: .7,
				fill: a,
				stroke: s,
				fillWeight: 3,
				seed: i
			}), l = W(t, {
				roughness: .7,
				fill: "none",
				stroke: s,
				seed: i
			}), p = o.rectangle(C, x, e, b, c);
			D = f.insert(() => p, ":first-child");
			let m = o.rectangle(n, x, r, b, l);
			O = f.insert(() => m, ":first-child"), D.select("path:nth-child(2)").attr("style", u.join(";")), D.select("path").attr("style", d.join(";").replace("fill", "stroke"));
		} else D = f.insert("rect", ":first-child"), O = f.insert("rect", ":first-child"), D.attr("class", "swimlane-title").attr("style", l).attr("x", C).attr("y", x).attr("width", e).attr("height", b).attr("fill", a).attr("stroke", s), O.attr("class", "swimlane-body").attr("style", l).attr("x", n).attr("y", x).attr("width", r).attr("height", b).attr("fill", "none").attr("stroke", s);
		let o = C + e / 2, c = t.y;
		h.attr("transform", `translate(${o}, ${c}) rotate(-90) translate(${-_.width / 2}, ${-_.height / 2})`);
	} else {
		let e = Math.max(0, w - x), n = Math.min(E, e), r = x + n, o = Math.max(0, S - r), c = t.x - y / 2;
		if (t.look === "handDrawn") {
			let e = K.svg(f), l = W(t, {
				roughness: .7,
				fill: a,
				stroke: s,
				fillWeight: 3,
				seed: i
			}), p = W(t, {
				roughness: .7,
				fill: "none",
				stroke: s,
				seed: i
			}), m = e.rectangle(c, x, y, n, l);
			D = f.insert(() => m, ":first-child");
			let h = e.rectangle(c, r, y, o, p);
			O = f.insert(() => h, ":first-child"), D.select("path:nth-child(2)").attr("style", u.join(";")), D.select("path").attr("style", d.join(";").replace("fill", "stroke"));
		} else D = f.insert("rect", ":first-child"), O = f.insert("rect", ":first-child"), D.attr("class", "swimlane-title").attr("style", l).attr("x", c).attr("y", x).attr("width", y).attr("height", n).attr("fill", a).attr("stroke", s), O.attr("class", "swimlane-body").attr("style", l).attr("x", c).attr("y", r).attr("width", y).attr("height", o).attr("fill", "none").attr("stroke", s);
		let p = t.x - _.width / 2, m = x + (n - _.height) / 2;
		h.attr("transform", `translate(${p}, ${m})`);
	}
	if (P.trace("Swimlane data ", t, JSON.stringify(t)), c) {
		let e = h.select("span");
		e && e.attr("style", c);
	}
	return t.offsetX = 0, t.width = y, t.height = b, t.offsetY = _.height - v / 2, t.intersect = function(e) {
		return ib(t, e);
	}, {
		cluster: f,
		labelBBox: _
	};
}, "swimlane"), e9 = /* @__PURE__ */ N(async (e, t) => {
	P.info("Creating subgraph rect for ", t.id, t);
	let n = V(), { themeVariables: r, handDrawnSeed: i } = n, { clusterBkg: a, clusterBorder: o } = r, { labelStyles: s, nodeStyles: c, borderStyles: l, backgroundStyles: u } = U(t), d = e.insert("g").attr("class", "cluster " + t.cssClasses).attr("id", t.domId).attr("data-look", t.look), f = Es(n), p = d.insert("g").attr("class", "cluster-label "), m;
	m = t.labelType === "markdown" ? await g4(p, t.label, {
		style: t.labelStyle,
		useHtmlLabels: f,
		isNode: !0,
		width: t.width
	}) : await ob(p, t.label, t.labelStyle || "", !1, !0);
	let h = m.getBBox();
	if (Es(n)) {
		let e = m.children[0], t = H(m);
		h = e.getBoundingClientRect(), t.attr("width", h.width), t.attr("height", h.height);
	}
	let g = t.width <= h.width + t.padding ? h.width + t.padding : t.width;
	t.diff = t.width <= h.width + t.padding ? (g - t.width) / 2 - t.padding : -t.padding;
	let _ = t.height, v = t.x - g / 2, y = t.y - _ / 2, b;
	if (P.trace("Data ", t, JSON.stringify(t)), t.look === "handDrawn") {
		let e = K.svg(d), n = W(t, {
			roughness: .7,
			fill: a,
			stroke: o,
			fillWeight: 3,
			seed: i
		}), r = e.path(ab(v, y, g, _, 0), n);
		(b = d.insert(() => (P.debug("Rough node insert CXC", r), r), ":first-child")).select("path:nth-child(2)").attr("style", l.join(";")), b.select("path").attr("style", u.join(";").replace("fill", "stroke"));
	} else (b = d.insert("rect", ":first-child")).attr("style", c).attr("rx", t.rx).attr("ry", t.ry).attr("x", v).attr("y", y).attr("width", g).attr("height", _);
	let { subGraphTitleTopMargin: x } = b7(n);
	if (p.attr("transform", `translate(${t.x - h.width / 2}, ${t.y - t.height / 2 + x})`), s) {
		let e = p.select("span");
		e && e.attr("style", s);
	}
	let S = b.node().getBBox();
	return t.offsetX = 0, t.width = S.width, t.height = S.height, t.offsetY = h.height - t.padding / 2, t.intersect = function(e) {
		return ib(t, e);
	}, {
		cluster: d,
		labelBBox: h
	};
}, "rect"), t9 = {
	rect: e9,
	squareRect: e9,
	roundedWithTitle: /* @__PURE__ */ N(async (e, t) => {
		let n = V(), { themeVariables: r, handDrawnSeed: i } = n, { altBackground: a, compositeBackground: o, compositeTitleBackground: s, nodeBorder: c } = r, l = e.insert("g").attr("class", t.cssClasses).attr("id", t.domId).attr("data-id", t.id).attr("data-look", t.look), u = l.insert("g", ":first-child"), d = l.insert("g").attr("class", "cluster-label"), f = l.append("rect"), p = await ob(d, t.label, t.labelStyle, void 0, !0), m = p.getBBox();
		if (Es(n)) {
			let e = p.children[0], t = H(p);
			m = e.getBoundingClientRect(), t.attr("width", m.width), t.attr("height", m.height);
		}
		let h = 0 * t.padding, g = h / 2, _ = (t.width <= m.width + t.padding ? m.width + t.padding : t.width) + h;
		t.diff = t.width <= m.width + t.padding ? (_ - t.width) / 2 - t.padding : -t.padding;
		let v = t.height + h, y = t.height + h - m.height - 6, b = t.x - _ / 2, x = t.y - v / 2;
		t.width = _;
		let S = t.y - t.height / 2 - g + m.height + 2, C;
		if (t.look === "handDrawn") {
			let e = t.cssClasses.includes("statediagram-cluster-alt"), n = K.svg(l), r = t.rx || t.ry ? n.path(ab(b, x, _, v, 10), {
				roughness: .7,
				fill: s,
				fillStyle: "solid",
				stroke: c,
				seed: i
			}) : n.rectangle(b, x, _, v, { seed: i });
			C = l.insert(() => r, ":first-child");
			let u = n.rectangle(b, S, _, y, {
				fill: e ? a : o,
				fillStyle: e ? "hachure" : "solid",
				stroke: c,
				seed: i
			});
			C = l.insert(() => r, ":first-child"), f = l.insert(() => u);
		} else (C = u.insert("rect", ":first-child")).attr("class", "outer").attr("x", b).attr("y", x).attr("width", _).attr("height", v).attr("data-look", t.look), f.attr("class", "inner").attr("x", b).attr("y", S).attr("width", _).attr("height", y);
		return d.attr("transform", `translate(${t.x - m.width / 2}, ${x + 1 - (Es(n) ? 0 : 3)})`), t.height = C.node().getBBox().height, t.offsetX = 0, t.offsetY = m.height - t.padding / 2, t.labelBBox = m, t.intersect = function(e) {
			return ib(t, e);
		}, {
			cluster: l,
			labelBBox: m
		};
	}, "roundedWithTitle"),
	noteGroup: /* @__PURE__ */ N((e, t) => {
		let n = e.insert("g").attr("class", "note-cluster").attr("id", t.domId), r = n.insert("rect", ":first-child"), i = 0 * t.padding, a = i / 2;
		r.attr("rx", t.rx).attr("ry", t.ry).attr("x", t.x - t.width / 2 - a).attr("y", t.y - t.height / 2 - a).attr("width", t.width + i).attr("height", t.height + i).attr("fill", "none");
		let o = r.node().getBBox();
		return t.width = o.width, t.height = o.height, t.intersect = function(e) {
			return ib(t, e);
		}, {
			cluster: n,
			labelBBox: {
				width: 0,
				height: 0
			}
		};
	}, "noteGroup"),
	divider: /* @__PURE__ */ N((e, t) => {
		let { themeVariables: n, handDrawnSeed: r } = V(), { nodeBorder: i } = n, a = e.insert("g").attr("class", t.cssClasses).attr("id", t.domId).attr("data-look", t.look), o = a.insert("g", ":first-child"), s = 0 * t.padding, c = t.width + s;
		t.diff = -t.padding;
		let l = t.height + s, u = t.x - c / 2, d = t.y - l / 2, f;
		if (t.width = c, t.look === "handDrawn") {
			let e = K.svg(a).rectangle(u, d, c, l, {
				fill: "lightgrey",
				roughness: .5,
				strokeLineDash: [5],
				stroke: i,
				seed: r
			});
			f = a.insert(() => e, ":first-child");
		} else {
			f = o.insert("rect", ":first-child");
			let e = "outer";
			e = (t.look, "divider"), f.attr("class", e).attr("x", u).attr("y", d).attr("width", c).attr("height", l).attr("data-look", t.look);
		}
		return t.height = f.node().getBBox().height, t.offsetX = 0, t.offsetY = 0, t.intersect = function(e) {
			return ib(t, e);
		}, {
			cluster: a,
			labelBBox: {}
		};
	}, "divider"),
	kanbanSection: /* @__PURE__ */ N(async (e, t) => {
		P.info("Creating subgraph rect for ", t.id, t);
		let n = V(), { themeVariables: r, handDrawnSeed: i } = n, { clusterBkg: a, clusterBorder: o } = r, { labelStyles: s, nodeStyles: c, borderStyles: l, backgroundStyles: u } = U(t), d = e.insert("g").attr("class", "cluster " + t.cssClasses).attr("id", t.domId).attr("data-look", t.look), f = Es(n), p = d.insert("g").attr("class", "cluster-label "), m = await g4(p, t.label, {
			style: t.labelStyle,
			useHtmlLabels: f,
			isNode: !0,
			width: t.width
		}), h = m.getBBox();
		if (Es(n)) {
			let e = m.children[0], t = H(m);
			h = e.getBoundingClientRect(), t.attr("width", h.width), t.attr("height", h.height);
		}
		let g = t.width <= h.width + t.padding ? h.width + t.padding : t.width;
		t.diff = t.width <= h.width + t.padding ? (g - t.width) / 2 - t.padding : -t.padding;
		let _ = t.height, v = t.x - g / 2, y = t.y - _ / 2, b;
		if (P.trace("Data ", t, JSON.stringify(t)), t.look === "handDrawn") {
			let e = K.svg(d), n = W(t, {
				roughness: .7,
				fill: a,
				stroke: o,
				fillWeight: 4,
				seed: i
			}), r = e.path(ab(v, y, g, _, t.rx), n);
			(b = d.insert(() => (P.debug("Rough node insert CXC", r), r), ":first-child")).select("path:nth-child(2)").attr("style", l.join(";")), b.select("path").attr("style", u.join(";").replace("fill", "stroke"));
		} else (b = d.insert("rect", ":first-child")).attr("style", c).attr("rx", t.rx).attr("ry", t.ry).attr("x", v).attr("y", y).attr("width", g).attr("height", _);
		let { subGraphTitleTopMargin: x } = b7(n);
		if (p.attr("transform", `translate(${t.x - h.width / 2}, ${t.y - t.height / 2 + x})`), s) {
			let e = p.select("span");
			e && e.attr("style", s);
		}
		let S = b.node().getBBox();
		return t.offsetX = 0, t.width = S.width, t.height = S.height, t.offsetY = h.height - t.padding / 2, t.intersect = function(e) {
			return ib(t, e);
		}, {
			cluster: d,
			labelBBox: h
		};
	}, "kanbanSection"),
	swimlane: E7
}, n9 = /* @__PURE__ */ new Map(), r9 = /* @__PURE__ */ N(async (e, t) => {
	let n = await t9[t.shape || "rect"](e, t);
	return n9.set(t.id, n), n;
}, "insertCluster"), i9 = /* @__PURE__ */ N(() => {
	n9 = /* @__PURE__ */ new Map();
}, "clear"), 
// ../../node_modules/.pnpm/mermaid@11.17.2/node_modules/mermaid/dist/chunks/mermaid.core/chunk-OSK3NFVY.mjs
a9 = /* @__PURE__ */ N((e, t) => {
	if (t) return "translate(" + -e.width / 2 + ", " + -e.height / 2 + ")";
	let n = e.x ?? 0, r = e.y ?? 0;
	return "translate(" + -(n + e.width / 2) + ", " + -(r + e.height / 2) + ")";
}, "computeLabelTransform"), o9 = {
	aggregation: 17.25,
	extension: 17.25,
	composition: 17.25,
	dependency: 6,
	lollipop: 13.5,
	arrow_point: 4,
	arrow_barb: 0,
	arrow_barb_neo: 5.5
}, s9 = {
	arrow_point: 4,
	arrow_cross: 12.5,
	arrow_circle: 12.5
};
function c9(e, t) {
	if (e === void 0 || t === void 0) return {
		angle: 0,
		deltaX: 0,
		deltaY: 0
	};
	e = l9(e), t = l9(t);
	let [n, r] = [e.x, e.y], [i, a] = [t.x, t.y], o = i - n, s = a - r;
	return {
		angle: Math.atan(s / o),
		deltaX: o,
		deltaY: s
	};
}
N(c9, "calculateDeltaAndAngle");
var l9 = /* @__PURE__ */ N((e) => Array.isArray(e) ? {
	x: e[0],
	y: e[1]
} : e, "pointTransformer"), u9 = /* @__PURE__ */ N((e) => ({
	x: /* @__PURE__ */ N(function(t, n, r) {
		let i = 0, a = l9(r[0]).x < l9(r[r.length - 1]).x ? "left" : "right";
		if (n === 0 && Object.hasOwn(o9, e.arrowTypeStart)) {
			let { angle: t, deltaX: n } = c9(r[0], r[1]);
			i = o9[e.arrowTypeStart] * Math.cos(t) * (n >= 0 ? 1 : -1);
		} else if (n === r.length - 1 && Object.hasOwn(o9, e.arrowTypeEnd)) {
			let { angle: t, deltaX: n } = c9(r[r.length - 1], r[r.length - 2]);
			i = o9[e.arrowTypeEnd] * Math.cos(t) * (n >= 0 ? 1 : -1);
		}
		let o = Math.abs(l9(t).x - l9(r[r.length - 1]).x), s = Math.abs(l9(t).y - l9(r[r.length - 1]).y), c = Math.abs(l9(t).x - l9(r[0]).x), l = Math.abs(l9(t).y - l9(r[0]).y), u = o9[e.arrowTypeStart], d = o9[e.arrowTypeEnd];
		if (o < d && o > 0 && s < d) {
			let e = d + 1 - o;
			e *= a === "right" ? -1 : 1, i -= e;
		}
		if (c < u && c > 0 && l < u) {
			let e = u + 1 - c;
			e *= a === "right" ? -1 : 1, i += e;
		}
		return l9(t).x + i;
	}, "x"),
	y: /* @__PURE__ */ N(function(t, n, r) {
		let i = 0, a = l9(r[0]).y < l9(r[r.length - 1]).y ? "down" : "up";
		if (n === 0 && Object.hasOwn(o9, e.arrowTypeStart)) {
			let { angle: t, deltaY: n } = c9(r[0], r[1]);
			i = o9[e.arrowTypeStart] * Math.abs(Math.sin(t)) * (n >= 0 ? 1 : -1);
		} else if (n === r.length - 1 && Object.hasOwn(o9, e.arrowTypeEnd)) {
			let { angle: t, deltaY: n } = c9(r[r.length - 1], r[r.length - 2]);
			i = o9[e.arrowTypeEnd] * Math.abs(Math.sin(t)) * (n >= 0 ? 1 : -1);
		}
		let o = Math.abs(l9(t).y - l9(r[r.length - 1]).y), s = Math.abs(l9(t).x - l9(r[r.length - 1]).x), c = Math.abs(l9(t).y - l9(r[0]).y), l = Math.abs(l9(t).x - l9(r[0]).x), u = o9[e.arrowTypeStart], d = o9[e.arrowTypeEnd];
		if (o < d && o > 0 && s < d) {
			let e = d + 1 - o;
			e *= a === "up" ? -1 : 1, i -= e;
		}
		if (c < u && c > 0 && l < u) {
			let e = u + 1 - c;
			e *= a === "up" ? -1 : 1, i += e;
		}
		return l9(t).y + i;
	}, "y")
}), "getLineFunctionsWithOffset"), d9 = /* @__PURE__ */ N((e, t, n, r, i, a = !1, o) => {
	t.arrowTypeStart && m9(e, "start", t.arrowTypeStart, n, r, i, a, o), t.arrowTypeEnd && m9(e, "end", t.arrowTypeEnd, n, r, i, a, o);
}, "addEdgeMarkers"), f9 = {
	arrow_cross: {
		type: "cross",
		fill: !1
	},
	arrow_point: {
		type: "point",
		fill: !0
	},
	arrow_barb: {
		type: "barb",
		fill: !0
	},
	arrow_barb_neo: {
		type: "barb",
		fill: !0
	},
	arrow_circle: {
		type: "circle",
		fill: !1
	},
	aggregation: {
		type: "aggregation",
		fill: !1
	},
	extension: {
		type: "extension",
		fill: !1
	},
	composition: {
		type: "composition",
		fill: !0
	},
	dependency: {
		type: "dependency",
		fill: !0
	},
	lollipop: {
		type: "lollipop",
		fill: !1
	},
	only_one: {
		type: "onlyOne",
		fill: !1
	},
	zero_or_one: {
		type: "zeroOrOne",
		fill: !1
	},
	one_or_more: {
		type: "oneOrMore",
		fill: !1
	},
	zero_or_more: {
		type: "zeroOrMore",
		fill: !1
	},
	requirement_arrow: {
		type: "requirement_arrow",
		fill: !1
	},
	requirement_contains: {
		type: "requirement_contains",
		fill: !1
	}
}, p9 = [
	"cross",
	"point",
	"circle",
	"lollipop",
	"aggregation",
	"extension",
	"composition",
	"dependency",
	"barb"
], m9 = /* @__PURE__ */ N((e, t, n, r, i, a, o = !1, s) => {
	if (!n || n === "none") return;
	let c = f9[n], l = c && p9.includes(c.type);
	if (!c) {
		P.warn(`Unknown arrow type: ${n}`);
		return;
	}
	let u = `${i}_${a}-${c.type}${t === "start" ? "Start" : "End"}${o && l ? "-margin" : ""}`;
	if (s && s.trim() !== "") {
		let n = `${u}_${s.replace(/[^\dA-Za-z]/g, "_")}`;
		if (!document.getElementById(n)) {
			let e = document.getElementById(u);
			if (e) {
				let t = e.cloneNode(!0);
				t.id = n, t.querySelectorAll("path, circle, line").forEach((e) => {
					e.setAttribute("stroke", s), c.fill && e.setAttribute("fill", s);
				}), e.parentNode?.appendChild(t);
			}
		}
		e.attr(`marker-${t}`, `url(${r}#${n})`);
	} else e.attr(`marker-${t}`, `url(${r}#${u})`);
}, "addEdgeMarker"), h9 = /* @__PURE__ */ N((e) => typeof e == "string" ? e : V()?.flowchart?.curve, "resolveEdgeCurveType"), g9 = /* @__PURE__ */ new Map(), _9 = /* @__PURE__ */ new Map(), v9 = /* @__PURE__ */ N(() => {
	g9.clear(), _9.clear();
}, "clear"), y9 = /* @__PURE__ */ N((e) => !!(e.label || e.startLabelLeft || e.startLabelRight || e.endLabelLeft || e.endLabelRight), "hasEdgeLabel"), b9 = /* @__PURE__ */ N((e) => e ? typeof e == "string" ? e : e.reduce((e, t) => e + ";" + t, "") : "", "getLabelStyles"), x9 = /* @__PURE__ */ N(async (e, t) => {
	let n = V(), r = Es(n), { labelStyles: i } = U(t);
	t.labelStyle = i;
	let a = e.insert("g").attr("class", "edgeLabel"), o = a.insert("g").attr("class", "label").attr("data-id", t.id), s = t.labelType === "markdown", c = await g4(e, t.label, {
		style: b9(t.labelStyle),
		useHtmlLabels: r,
		addSvgBackground: !0,
		isNode: !1,
		markdown: s,
		width: void 0
	}, n);
	o.node().appendChild(c), P.info("abc82", t, t.labelType);
	let l, u, d;
	if (r) {
		let e = c.children[0], t = H(c);
		u = l = await S2.measure(() => e.getBoundingClientRect()), t.attr("width", l.width), t.attr("height", l.height);
	} else {
		let e = H(c).select("text").node();
		await S2.measure(() => {
			l = c.getBBox(), u = e && typeof e.getBBox == "function" ? e.getBBox() : l;
		});
	}
	if (o.attr("transform", a9(u, r)), g9.set(t.id, a), t.width = l.width, t.height = l.height, t.startLabelLeft) {
		let n = e.insert("g").attr("class", "edgeTerminals"), i = n.insert("g").attr("class", "inner"), a = await ob(i, t.startLabelLeft, b9(t.labelStyle) || "", !1, !1);
		d = a;
		let o = a.getBBox();
		if (r) {
			let e = a.children[0], t = H(a);
			o = e.getBoundingClientRect(), t.attr("width", o.width), t.attr("height", o.height);
		}
		i.attr("transform", a9(o, r)), _9.get(t.id) || _9.set(t.id, {}), _9.get(t.id).startLeft = n, S9(d, t.startLabelLeft);
	}
	if (t.startLabelRight) {
		let n = e.insert("g").attr("class", "edgeTerminals"), i = n.insert("g").attr("class", "inner"), a = await ob(i, t.startLabelRight, b9(t.labelStyle) || "", !1, !1);
		d = a;
		let o = a.getBBox();
		if (r) {
			let e = a.children[0], t = H(a);
			o = e.getBoundingClientRect(), t.attr("width", o.width), t.attr("height", o.height);
		}
		i.attr("transform", a9(o, r)), _9.get(t.id) || _9.set(t.id, {}), _9.get(t.id).startRight = n, S9(d, t.startLabelRight);
	}
	if (t.endLabelLeft) {
		let n = e.insert("g").attr("class", "edgeTerminals"), i = n.insert("g").attr("class", "inner"), a = await ob(n, t.endLabelLeft, b9(t.labelStyle) || "", !1, !1);
		d = a;
		let o = a.getBBox();
		if (r) {
			let e = a.children[0], t = H(a);
			o = e.getBoundingClientRect(), t.attr("width", o.width), t.attr("height", o.height);
		}
		i.attr("transform", a9(o, r)), _9.get(t.id) || _9.set(t.id, {}), _9.get(t.id).endLeft = n, S9(d, t.endLabelLeft);
	}
	if (t.endLabelRight) {
		let n = e.insert("g").attr("class", "edgeTerminals"), i = n.insert("g").attr("class", "inner"), a = await ob(n, t.endLabelRight, b9(t.labelStyle) || "", !1, !1);
		d = a;
		let o = a.getBBox();
		if (r) {
			let e = a.children[0], t = H(a);
			o = e.getBoundingClientRect(), t.attr("width", o.width), t.attr("height", o.height);
		}
		i.attr("transform", a9(o, r)), _9.get(t.id) || _9.set(t.id, {}), _9.get(t.id).endRight = n, S9(d, t.endLabelRight);
	}
	return c;
}, "insertEdgeLabel");
function S9(e, t) {
	Es(V()) && e && (e.style.width = t.length * 9 + "px", e.style.height = "12px");
}
N(S9, "setTerminalWidth");
var C9 = /* @__PURE__ */ N((e, t) => {
	P.debug("Moving label abc88 ", e.id, e.label, g9.get(e.id), t);
	let n = t.updatedPath ? t.updatedPath : t.originalPath, { subGraphTitleTotalMargin: r } = b7(V());
	if (e.label) {
		let i = g9.get(e.id), a = e.x, o = e.y;
		if (n) {
			let r = s0.calcLabelPosition(n);
			P.debug("Moving label " + e.label + " from (", a, ",", o, ") to (", r.x, ",", r.y, ") abc88"), t.updatedPath && (a = r.x, o = r.y);
		}
		i.attr("transform", `translate(${a}, ${o + r / 2})`);
	}
	if (e.startLabelLeft) {
		let t = _9.get(e.id).startLeft, r = e.x, i = e.y;
		if (n) {
			let t = s0.calcTerminalLabelPosition(e.arrowTypeStart ? 10 : 0, "start_left", n);
			r = t.x, i = t.y;
		}
		t.attr("transform", `translate(${r}, ${i})`);
	}
	if (e.startLabelRight) {
		let t = _9.get(e.id).startRight, r = e.x, i = e.y;
		if (n) {
			let t = s0.calcTerminalLabelPosition(e.arrowTypeStart ? 10 : 0, "start_right", n);
			r = t.x, i = t.y;
		}
		t.attr("transform", `translate(${r}, ${i})`);
	}
	if (e.endLabelLeft) {
		let t = _9.get(e.id).endLeft, r = e.x, i = e.y;
		if (n) {
			let t = s0.calcTerminalLabelPosition(e.arrowTypeEnd ? 10 : 0, "end_left", n);
			r = t.x, i = t.y;
		}
		t.attr("transform", `translate(${r}, ${i})`);
	}
	if (e.endLabelRight) {
		let t = _9.get(e.id).endRight, r = e.x, i = e.y;
		if (n) {
			let t = s0.calcTerminalLabelPosition(e.arrowTypeEnd ? 10 : 0, "end_right", n);
			r = t.x, i = t.y;
		}
		t.attr("transform", `translate(${r}, ${i})`);
	}
}, "positionEdgeLabel"), w9 = /* @__PURE__ */ N((e, t) => {
	if (!e?.isLabelEdge || !e?.id?.endsWith("-to-label") || !Array.isArray(t) || t.length !== 2) return t;
	let [n, r] = t, i = Math.abs(r.x - n.x), a = Math.abs(r.y - n.y);
	return i < .001 || a < .001 ? t : a >= i ? [
		n,
		{
			x: n.x,
			y: r.y
		},
		r
	] : [
		n,
		{
			x: r.x,
			y: n.y
		},
		r
	];
}, "orthogonalizeToLabelClippedPoints"), T9 = /* @__PURE__ */ N((e, t) => {
	let n = e.x, r = e.y, i = Math.abs(t.x - n), a = Math.abs(t.y - r), o = e.width / 2, s = e.height / 2;
	return i >= o || a >= s;
}, "outsideNode"), E9 = /* @__PURE__ */ N((e, t, n) => {
	P.debug(`intersection calc abc89:
  outsidePoint: ${JSON.stringify(t)}
  insidePoint : ${JSON.stringify(n)}
  node        : x:${e.x} y:${e.y} w:${e.width} h:${e.height}`);
	let r = e.x, i = e.y, a = Math.abs(r - n.x), o = e.width / 2, s = n.x < t.x ? o - a : o + a, c = e.height / 2, l = Math.abs(t.y - n.y), u = Math.abs(t.x - n.x);
	if (Math.abs(i - t.y) * o > Math.abs(r - t.x) * c) {
		let e = n.y < t.y ? t.y - c - i : i - c - t.y;
		s = u * e / l;
		let r = {
			x: n.x < t.x ? n.x + s : n.x - u + s,
			y: n.y < t.y ? n.y + l - e : n.y - l + e
		};
		return s === 0 && (r.x = t.x, r.y = t.y), u === 0 && (r.x = t.x), l === 0 && (r.y = t.y), P.debug(`abc89 top/bottom calc, Q ${l}, q ${e}, R ${u}, r ${s}`, r), r;
	}
	{
		s = n.x < t.x ? t.x - o - r : r - o - t.x;
		let e = l * s / u, i = n.x < t.x ? n.x + u - s : n.x - u + s, a = n.y < t.y ? n.y + e : n.y - e;
		return P.debug(`sides calc abc89, Q ${l}, q ${e}, R ${u}, r ${s}`, {
			_x: i,
			_y: a
		}), s === 0 && (i = t.x, a = t.y), u === 0 && (i = t.x), l === 0 && (a = t.y), {
			x: i,
			y: a
		};
	}
}, "intersection"), eS = /* @__PURE__ */ N((e, t) => {
	P.warn("abc88 cutPathAtIntersect", e, t);
	let n = [], r = e[0], i = !1;
	return e.forEach((e) => {
		if (P.info("abc88 checking point", e, t), !T9(t, e) && !i) {
			let a = E9(t, r, e);
			P.debug("abc88 inside", e, r, a), P.debug("abc88 intersection", a, t);
			let o = !1;
			n.forEach((e) => {
				o ||= e.x === a.x && e.y === a.y;
			}), n.some((e) => e.x === a.x && e.y === a.y) ? P.warn("abc88 no intersect", a, n) : n.push(a), i = !0;
		} else P.warn("abc88 outside", e, r), r = e, i || n.push(e);
	}), P.debug("returning points", n), n;
}, "cutPathAtIntersect");
function tS(e) {
	let t = [], n = [];
	for (let r = 1; r < e.length - 1; r++) {
		let i = e[r - 1], a = e[r], o = e[r + 1];
		(i.x === a.x && a.y === o.y && Math.abs(a.x - o.x) > 5 && Math.abs(a.y - i.y) > 5 || i.y === a.y && a.x === o.x && Math.abs(a.x - i.x) > 5 && Math.abs(a.y - o.y) > 5) && (t.push(a), n.push(r));
	}
	return {
		cornerPoints: t,
		cornerPointPositions: n
	};
}
N(tS, "extractCornerPoints");
var nS = /* @__PURE__ */ N(function(e, t, n) {
	let r = t.x - e.x, i = t.y - e.y, a = n / Math.sqrt(r * r + i * i);
	return {
		x: t.x - a * r,
		y: t.y - a * i
	};
}, "findAdjacentPoint"), rS = /* @__PURE__ */ N(function(e) {
	let { cornerPointPositions: t } = tS(e), n = [];
	for (let r = 0; r < e.length; r++) if (t.includes(r)) {
		let t = e[r - 1], i = e[r + 1], a = e[r], o = nS(t, a, 5), s = nS(i, a, 5), c = s.x - o.x, l = s.y - o.y;
		n.push(o);
		let u = Math.sqrt(2) * 2, d = {
			x: a.x,
			y: a.y
		};
		Math.abs(i.x - t.x) > 10 && Math.abs(i.y - t.y) >= 10 ? (P.debug("Corner point fixing", Math.abs(i.x - t.x), Math.abs(i.y - t.y)), d = a.x === o.x ? {
			x: c < 0 ? o.x - 5 + u : o.x + 5 - u,
			y: l < 0 ? o.y - u : o.y + u
		} : {
			x: c < 0 ? o.x - u : o.x + u,
			y: l < 0 ? o.y - 5 + u : o.y + 5 - u
		}) : P.debug("Corner point skipping fixing", Math.abs(i.x - t.x), Math.abs(i.y - t.y)), n.push(d, s);
	} else n.push(e[r]);
	return n;
}, "fixCorners"), iS = /* @__PURE__ */ N((e, t, n) => {
	let r = e - t - n, i = Math.floor(r / 4);
	return `0 ${t} ${Array(Number.isFinite(i) ? Math.max(0, i) : 0).fill("2 2").join(" ")} ${n}`;
}, "generateDashArray"), aS = /* @__PURE__ */ N(function(e, t, n, r, i, a, o, s = !1) {
	if (!o) throw Error(`insertEdge: missing diagramId for edge "${t.id}" — edge IDs require a diagram prefix for uniqueness`);
	let { handDrawnSeed: c, layout: l } = V(), u = t.points, d = !1, f = [];
	for (let e in t.cssCompiledStyles) ah(e) || f.push(t.cssCompiledStyles[e]);
	if (l === "swimlane") {
		if (a.intersect && i.intersect && Array.isArray(u) && u.length >= 2) {
			if (u.length === 2) u = [i.intersect(u[0]), a.intersect(u[1])];
			else {
				let e = u.slice(1, -1), t = e[0], n = e[e.length - 1], r = Math.abs(u[u.length - 1].x - n.x) < .5 && Math.abs(u[u.length - 1].y - n.y) < .5, o = i.intersect(t), s = r ? n : a.intersect(n), c = Math.abs(s.x - n.x) < .5 && Math.abs(s.y - n.y) < .5, l = Math.abs(o.x - t.x) < .5 && Math.abs(o.y - t.y) < .5 ? [] : [o], d = c ? [] : [s];
				u = [
					...l,
					...e,
					...d
				];
			}
		}
		u = w9(t, u);
	} else a.intersect && i.intersect && !s && ((u = u.slice(1, t.points.length - 1)).unshift(i.intersect(u[0])), u.push(a.intersect(u[u.length - 1])));
	let p = btoa(JSON.stringify(u));
	t.toCluster && (P.info("to cluster abc88", n.get(t.toCluster)), u = eS(t.points, n.get(t.toCluster).node), d = !0), t.fromCluster && (P.debug("from cluster abc88", n.get(t.fromCluster), JSON.stringify(u, null, 2)), u = eS(u.reverse(), n.get(t.fromCluster).node).reverse(), d = !0);
	let m = u.filter((e) => !Number.isNaN(e.y)), h = h9(t.curve);
	h !== "rounded" && (m = rS(m));
	let g = rp;
	switch (h) {
		case "linear":
			g = rp;
			break;
		case "basis":
			g = vp;
			break;
		case "cardinal":
			g = Tp;
			break;
		case "bumpX":
			g = fp;
			break;
		case "bumpY":
			g = pp;
			break;
		case "catmullRom":
			g = am;
			break;
		case "monotoneX":
			g = vm;
			break;
		case "monotoneY":
			g = ym;
			break;
		case "natural":
			g = Sm;
			break;
		case "step":
			g = wm;
			break;
		case "stepAfter":
			g = Em;
			break;
		case "stepBefore":
			g = Tm;
			break;
		case "rounded":
			g = rp;
			break;
		default: g = vp;
	}
	let { x: _, y: v } = u9(t), y = op().x(_).y(v).curve(g), b;
	switch (t.thickness) {
		case "normal":
			b = "edge-thickness-normal";
			break;
		case "thick":
			b = "edge-thickness-thick";
			break;
		case "invisible":
			b = "edge-thickness-invisible";
			break;
		default: b = "edge-thickness-normal";
	}
	switch (t.pattern) {
		case "solid":
			b += " edge-pattern-solid";
			break;
		case "dotted":
			b += " edge-pattern-dotted";
			break;
		case "dashed":
			b += " edge-pattern-dashed";
			break;
		default: b += " edge-pattern-solid";
	}
	let x, S = h === "rounded" ? oS(cS(m, t), 5) : y(m), C = Array.isArray(t.style) ? t.style : [t.style], w = C.find((e) => e?.startsWith("stroke:")), T = "";
	t.animate && (T = "edge-animation-fast"), t.animation && (T = "edge-animation-" + t.animation);
	let E = !1;
	if (t.look === "handDrawn") {
		let n = K.svg(e);
		Object.assign([], m);
		let r = n.path(S, {
			roughness: .3,
			seed: c
		});
		b += " transition", x = H(r).select("path").attr("id", `${o}-${t.id}`).attr("class", " " + b + (t.classes ? " " + t.classes : "") + (T ? " " + T : "")).attr("style", C ? C.reduce((e, t) => e + ";" + t, "") : "");
		let i = x.attr("d");
		x.attr("d", i), e.node().appendChild(x.node());
	} else {
		let n = f.join(";"), r = C ? C.reduce((e, t) => e + t + ";", "") : "", i = (n ? n + ";" + r + ";" : r) + ";" + (C ? C.reduce((e, t) => e + ";" + t, "") : "");
		x = e.append("path").attr("d", S).attr("id", `${o}-${t.id}`).attr("class", " " + b + (t.classes ? " " + t.classes : "") + (T ? " " + T : "")).attr("style", i), w = i.match(/stroke:([^;]+)/)?.[1], E = t.animate === !0 || !!t.animation || n.includes("animation");
		let a = x.node(), s = typeof a.getTotalLength == "function" ? a.getTotalLength() : 0, c = s9[t.arrowTypeStart] || 0, l = s9[t.arrowTypeEnd] || 0;
		if (t.look === "neo" && !E) {
			let e = `stroke-dasharray: ${t.pattern === "dotted" || t.pattern === "dashed" ? iS(s, c, l) : `0 ${c} ${s - c - l} ${l}`}; stroke-dashoffset: 0;`;
			x.attr("style", e + x.attr("style"));
		}
	}
	x.attr("data-edge", !0), x.attr("data-et", "edge"), x.attr("data-id", t.id), x.attr("data-points", p), x.attr("data-look", d0(t.look)), t.showPoints && m.forEach((t) => {
		e.append("circle").style("stroke", "red").style("fill", "red").attr("r", 1).attr("cx", t.x).attr("cy", t.y);
	});
	let D = "";
	(V().flowchart.arrowMarkerAbsolute || V().state.arrowMarkerAbsolute) && (D = window.location.protocol + "//" + window.location.host + window.location.pathname + window.location.search, D = D.replace(/\(/g, "\\(").replace(/\)/g, "\\)")), P.info("arrowTypeStart", t.arrowTypeStart), P.info("arrowTypeEnd", t.arrowTypeEnd);
	let O = !E && t?.look === "neo";
	d9(x, t, D, o, r, O, w);
	let k = Math.floor(u.length / 2), ee = u[k];
	s0.isLabelCoordinateInPath(ee, x.attr("d")) || (d = !0);
	let te = {};
	return d && (te.updatedPath = u), te.originalPath = t.points, te;
}, "insertEdge");
function oS(e, t) {
	if (e.length < 2) return "";
	let n = "", r = e.length, i = 1e-5;
	for (let a = 0; a < r; a++) {
		let o = e[a], s = e[a - 1], c = e[a + 1];
		if (a === 0) n += `M${o.x},${o.y}`;
		else if (a === r - 1) n += `L${o.x},${o.y}`;
		else {
			let e = o.x - s.x, r = o.y - s.y, a = c.x - o.x, l = c.y - o.y, u = Math.hypot(e, r), d = Math.hypot(a, l);
			if (u < i || d < i) {
				n += `L${o.x},${o.y}`;
				continue;
			}
			let f = e / u, p = r / u, m = a / d, h = l / d, g = f * m + p * h, _ = Math.acos(Math.max(-1, Math.min(1, g)));
			if (_ < i || Math.abs(Math.PI - _) < i) {
				n += `L${o.x},${o.y}`;
				continue;
			}
			let v = Math.min(t / Math.sin(_ / 2), u / 2, d / 2), y = o.x - f * v, b = o.y - p * v, x = o.x + m * v, S = o.y + h * v;
			n += `L${y},${b}`, n += `Q${o.x},${o.y} ${x},${S}`;
		}
	}
	return n;
}
function sS(e, t) {
	if (!e || !t) return {
		angle: 0,
		deltaX: 0,
		deltaY: 0
	};
	let n = t.x - e.x, r = t.y - e.y;
	return {
		angle: Math.atan2(r, n),
		deltaX: n,
		deltaY: r
	};
}
function cS(e, t) {
	let n = e.map((e) => ({ ...e }));
	if (e.length >= 2 && o9[t.arrowTypeStart]) {
		let r = o9[t.arrowTypeStart], i = e[0], { angle: a } = sS(i, e[1]), o = r * Math.cos(a), s = r * Math.sin(a);
		n[0].x = i.x + o, n[0].y = i.y + s;
	}
	let r = e.length;
	if (r >= 2 && o9[t.arrowTypeEnd]) {
		let i = o9[t.arrowTypeEnd], a = e[r - 1], { angle: o } = sS(e[r - 2], a), s = i * Math.cos(o), c = i * Math.sin(o);
		n[r - 1].x = a.x - s, n[r - 1].y = a.y - c;
	}
	return n;
}
N(oS, "generateRoundedPath"), N(sS, "calculateDeltaAndAngle"), N(cS, "applyMarkerOffsetsToPoints");
var lS = /* @__PURE__ */ N((e, t, n, r) => {
	t.forEach((t) => {
		uS[t](e, n, r);
	});
}, "insertMarkers"), uS = {
	extension: /* @__PURE__ */ N((e, t, n) => {
		P.trace("Making markers for ", n), e.append("defs").append("marker").attr("id", n + "_" + t + "-extensionStart").attr("class", "marker extension " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 1,7 L18,13 V 1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-extensionEnd").attr("class", "marker extension " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 1,1 V 13 L18,7 Z"), e.append("marker").attr("id", n + "_" + t + "-extensionStart-margin").attr("class", "marker extension " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").attr("viewBox", "0 0 20 14").append("polygon").attr("points", "10,7 18,13 18,1").style("stroke-width", 2).style("stroke-dasharray", "0"), e.append("defs").append("marker").attr("id", n + "_" + t + "-extensionEnd-margin").attr("class", "marker extension " + t).attr("refX", 9).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").attr("viewBox", "0 0 20 14").append("polygon").attr("points", "10,1 10,13 18,7").style("stroke-width", 2).style("stroke-dasharray", "0");
	}, "extension"),
	composition: /* @__PURE__ */ N((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-compositionStart").attr("class", "marker composition " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-compositionEnd").attr("class", "marker composition " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-compositionStart-margin").attr("class", "marker composition " + t).attr("refX", 15).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("viewBox", "0 0 15 15").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-compositionEnd-margin").attr("class", "marker composition " + t).attr("refX", 3.5).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("d", "M 18,7 L9,13 L1,7 L9,1 Z");
	}, "composition"),
	aggregation: /* @__PURE__ */ N((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-aggregationStart").attr("class", "marker aggregation " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-aggregationEnd").attr("class", "marker aggregation " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-aggregationStart-margin").attr("class", "marker aggregation " + t).attr("refX", 15).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 2).attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-aggregationEnd-margin").attr("class", "marker aggregation " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 2).attr("d", "M 18,7 L9,13 L1,7 L9,1 Z");
	}, "aggregation"),
	dependency: /* @__PURE__ */ N((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-dependencyStart").attr("class", "marker dependency " + t).attr("refX", 6).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 5,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-dependencyEnd").attr("class", "marker dependency " + t).attr("refX", 13).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L14,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-dependencyStart-margin").attr("class", "marker dependency " + t).attr("refX", 4).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("d", "M 5,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-dependencyEnd-margin").attr("class", "marker dependency " + t).attr("refX", 16).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("d", "M 18,7 L9,13 L14,7 L9,1 Z");
	}, "dependency"),
	lollipop: /* @__PURE__ */ N((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-lollipopStart").attr("class", "marker lollipop " + t).attr("refX", 13).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6), e.append("defs").append("marker").attr("id", n + "_" + t + "-lollipopEnd").attr("class", "marker lollipop " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6), e.append("defs").append("marker").attr("id", n + "_" + t + "-lollipopStart-margin").attr("class", "marker lollipop " + t).attr("refX", 13).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6).attr("stroke-width", 2), e.append("defs").append("marker").attr("id", n + "_" + t + "-lollipopEnd-margin").attr("class", "marker lollipop " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6).attr("stroke-width", 2);
	}, "lollipop"),
	point: /* @__PURE__ */ N((e, t, n) => {
		e.append("marker").attr("id", n + "_" + t + "-pointEnd").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", 5).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 8).attr("markerHeight", 8).attr("orient", "auto").append("path").attr("d", "M 0 0 L 10 5 L 0 10 z").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-pointStart").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", 4.5).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 8).attr("markerHeight", 8).attr("orient", "auto").append("path").attr("d", "M 0 5 L 10 10 L 10 0 z").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-pointEnd-margin").attr("class", "marker " + t).attr("viewBox", "0 0 11.5 14").attr("refX", 11.5).attr("refY", 7).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 10.5).attr("markerHeight", 14).attr("orient", "auto").append("path").attr("d", "M 0 0 L 11.5 7 L 0 14 z").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-pointStart-margin").attr("class", "marker " + t).attr("viewBox", "0 0 11.5 14").attr("refX", 1).attr("refY", 7).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11.5).attr("markerHeight", 14).attr("orient", "auto").append("polygon").attr("points", "0,7 11.5,14 11.5,0").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0");
	}, "point"),
	circle: /* @__PURE__ */ N((e, t, n) => {
		e.append("marker").attr("id", n + "_" + t + "-circleEnd").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", 11).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-circleStart").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", -1).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-circleEnd-margin").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refY", 5).attr("refX", 12.25).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 14).attr("markerHeight", 14).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-circleStart-margin").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", -2).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 14).attr("markerHeight", 14).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0");
	}, "circle"),
	cross: /* @__PURE__ */ N((e, t, n) => {
		e.append("marker").attr("id", n + "_" + t + "-crossEnd").attr("class", "marker cross " + t).attr("viewBox", "0 0 11 11").attr("refX", 12).attr("refY", 5.2).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("path").attr("d", "M 1,1 l 9,9 M 10,1 l -9,9").attr("class", "arrowMarkerPath").style("stroke-width", 2).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-crossStart").attr("class", "marker cross " + t).attr("viewBox", "0 0 11 11").attr("refX", -1).attr("refY", 5.2).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("path").attr("d", "M 1,1 l 9,9 M 10,1 l -9,9").attr("class", "arrowMarkerPath").style("stroke-width", 2).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-crossEnd-margin").attr("class", "marker cross " + t).attr("viewBox", "0 0 15 15").attr("refX", 17.7).attr("refY", 7.5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 12).attr("orient", "auto").append("path").attr("d", "M 1,1 L 14,14 M 1,14 L 14,1").attr("class", "arrowMarkerPath").style("stroke-width", 2.5), e.append("marker").attr("id", n + "_" + t + "-crossStart-margin").attr("class", "marker cross " + t).attr("viewBox", "0 0 15 15").attr("refX", -3.5).attr("refY", 7.5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 12).attr("orient", "auto").append("path").attr("d", "M 1,1 L 14,14 M 1,14 L 14,1").attr("class", "arrowMarkerPath").style("stroke-width", 2.5).style("stroke-dasharray", "1,0");
	}, "cross"),
	barb: /* @__PURE__ */ N((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-barbEnd").attr("refX", 19).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 14).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto").append("path").attr("d", "M 19,7 L9,13 L14,7 L9,1 Z");
	}, "barb"),
	barbNeo: /* @__PURE__ */ N((e, t, n) => {
		let { themeVariables: r } = _s(), { transitionColor: i } = r;
		e.append("defs").append("marker").attr("id", n + "_" + t + "-barbEnd").attr("refX", 19).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 14).attr("markerUnits", "strokeWidth").attr("orient", "auto").append("path").attr("d", "M 19,7 L11,14 L13,7 L11,0 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-barbEnd-margin").attr("refX", 17).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 14).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto").append("path").attr("d", "M 19,7 L11,14 L13,7 L11,0 Z").attr("fill", `${i}`);
	}, "barbNeo"),
	only_one: /* @__PURE__ */ N((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-onlyOneStart").attr("class", "marker onlyOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").append("path").attr("d", "M9,0 L9,18 M15,0 L15,18"), e.append("defs").append("marker").attr("id", n + "_" + t + "-onlyOneEnd").attr("class", "marker onlyOne " + t).attr("refX", 18).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").append("path").attr("d", "M3,0 L3,18 M9,0 L9,18");
	}, "only_one"),
	zero_or_one: /* @__PURE__ */ N((e, t, n) => {
		let r = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrOneStart").attr("class", "marker zeroOrOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("orient", "auto");
		r.append("circle").attr("fill", "white").attr("cx", 21).attr("cy", 9).attr("r", 6), r.append("path").attr("d", "M9,0 L9,18");
		let i = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrOneEnd").attr("class", "marker zeroOrOne " + t).attr("refX", 30).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("orient", "auto");
		i.append("circle").attr("fill", "white").attr("cx", 9).attr("cy", 9).attr("r", 6), i.append("path").attr("d", "M21,0 L21,18");
	}, "zero_or_one"),
	one_or_more: /* @__PURE__ */ N((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-oneOrMoreStart").attr("class", "marker oneOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("orient", "auto").append("path").attr("d", "M0,18 Q 18,0 36,18 Q 18,36 0,18 M42,9 L42,27"), e.append("defs").append("marker").attr("id", n + "_" + t + "-oneOrMoreEnd").attr("class", "marker oneOrMore " + t).attr("refX", 27).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("orient", "auto").append("path").attr("d", "M3,9 L3,27 M9,18 Q27,0 45,18 Q27,36 9,18");
	}, "one_or_more"),
	zero_or_more: /* @__PURE__ */ N((e, t, n) => {
		let r = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrMoreStart").attr("class", "marker zeroOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("orient", "auto");
		r.append("circle").attr("fill", "white").attr("cx", 48).attr("cy", 18).attr("r", 6), r.append("path").attr("d", "M0,18 Q18,0 36,18 Q18,36 0,18");
		let i = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrMoreEnd").attr("class", "marker zeroOrMore " + t).attr("refX", 39).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("orient", "auto");
		i.append("circle").attr("fill", "white").attr("cx", 9).attr("cy", 18).attr("r", 6), i.append("path").attr("d", "M21,18 Q39,0 57,18 Q39,36 21,18");
	}, "zero_or_more"),
	only_one_neo: /* @__PURE__ */ N((e, t, n) => {
		let { themeVariables: r } = _s(), { strokeWidth: i } = r;
		e.append("defs").append("marker").attr("id", n + "_" + t + "-onlyOneStart").attr("class", "marker onlyOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M9,0 L9,18 M15,0 L15,18").attr("stroke-width", `${i}`), e.append("defs").append("marker").attr("id", n + "_" + t + "-onlyOneEnd").attr("class", "marker onlyOne " + t).attr("refX", 18).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M3,0 L3,18 M9,0 L9,18").attr("stroke-width", `${i}`);
	}, "only_one_neo"),
	zero_or_one_neo: /* @__PURE__ */ N((e, t, n) => {
		let { themeVariables: r } = _s(), { strokeWidth: i, mainBkg: a } = r, o = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrOneStart").attr("class", "marker zeroOrOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse");
		o.append("circle").attr("fill", a ?? "white").attr("cx", 21).attr("cy", 9).attr("stroke-width", `${i}`).attr("r", 6), o.append("path").attr("d", "M9,0 L9,18").attr("stroke-width", `${i}`);
		let s = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrOneEnd").attr("class", "marker zeroOrOne " + t).attr("refX", 30).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto");
		s.append("circle").attr("fill", a ?? "white").attr("cx", 9).attr("cy", 9).attr("stroke-width", `${i}`).attr("r", 6), s.append("path").attr("d", "M21,0 L21,18").attr("stroke-width", `${i}`);
	}, "zero_or_one_neo"),
	one_or_more_neo: /* @__PURE__ */ N((e, t, n) => {
		let { themeVariables: r } = _s(), { strokeWidth: i } = r;
		e.append("defs").append("marker").attr("id", n + "_" + t + "-oneOrMoreStart").attr("class", "marker oneOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M0,18 Q 18,0 36,18 Q 18,36 0,18 M42,9 L42,27").attr("stroke-width", `${i}`), e.append("defs").append("marker").attr("id", n + "_" + t + "-oneOrMoreEnd").attr("class", "marker oneOrMore " + t).attr("refX", 27).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto").append("path").attr("d", "M3,9 L3,27 M9,18 Q27,0 45,18 Q27,36 9,18").attr("stroke-width", `${i}`);
	}, "one_or_more_neo"),
	zero_or_more_neo: /* @__PURE__ */ N((e, t, n) => {
		let { themeVariables: r } = _s(), { strokeWidth: i, mainBkg: a } = r, o = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrMoreStart").attr("class", "marker zeroOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto");
		o.append("circle").attr("fill", a ?? "white").attr("cx", 45.5).attr("cy", 18).attr("r", 6).attr("stroke-width", `${i}`), o.append("path").attr("d", "M0,18 Q18,0 36,18 Q18,36 0,18").attr("stroke-width", `${i}`);
		let s = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrMoreEnd").attr("class", "marker zeroOrMore " + t).attr("refX", 39).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse");
		s.append("circle").attr("fill", a ?? "white").attr("cx", 11).attr("cy", 18).attr("r", 6).attr("stroke-width", `${i}`), s.append("path").attr("d", "M21,18 Q39,0 57,18 Q39,36 21,18").attr("stroke-width", `${i}`);
	}, "zero_or_more_neo"),
	requirement_arrow: /* @__PURE__ */ N((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-requirement_arrowEnd").attr("refX", 20).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").append("path").attr("d", "M0,0\n      L20,10\n      M20,10\n      L0,20");
	}, "requirement_arrow"),
	requirement_contains: /* @__PURE__ */ N((e, t, n) => {
		let r = e.append("defs").append("marker").attr("id", n + "_" + t + "-requirement_containsStart").attr("refX", 0).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").append("g");
		r.append("circle").attr("cx", 10).attr("cy", 10).attr("r", 9).attr("fill", "none"), r.append("line").attr("x1", 1).attr("x2", 19).attr("y1", 10).attr("y2", 10), r.append("line").attr("y1", 1).attr("y2", 19).attr("x1", 10).attr("x2", 10);
	}, "requirement_contains"),
	requirement_arrow_neo: /* @__PURE__ */ N((e, t, n) => {
		let { themeVariables: r } = _s(), { strokeWidth: i } = r;
		e.append("defs").append("marker").attr("id", n + "_" + t + "-requirement_arrowEnd").attr("refX", 20).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").attr("stroke-width", `${i}`).attr("viewBox", "0 0 25 20").append("path").attr("d", "M0,0\n      L20,10\n      M20,10\n      L0,20").attr("stroke-linejoin", "miter");
	}, "requirement_arrow_neo"),
	requirement_contains_neo: /* @__PURE__ */ N((e, t, n) => {
		let { themeVariables: r } = _s(), { strokeWidth: i } = r, a = e.append("defs").append("marker").attr("id", n + "_" + t + "-requirement_containsStart").attr("refX", 0).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("g");
		a.append("circle").attr("cx", 10).attr("cy", 10).attr("r", 9).attr("fill", "none"), a.append("line").attr("x1", 1).attr("x2", 19).attr("y1", 10).attr("y2", 10), a.append("line").attr("y1", 1).attr("y2", 19).attr("x1", 10).attr("x2", 10), a.selectAll("*").attr("stroke-width", `${i}`);
	}, "requirement_contains_neo")
}, dS = lS, 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_freeGlobal.js
fS = typeof global == "object" && global && global.Object === Object && global, 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_root.js
pS = typeof self == "object" && self && self.Object === Object && self, mS = fS || pS || Function("return this")(), 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Symbol.js
hS = mS.Symbol, 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getRawTag.js
gS = Object.prototype, _S = gS.hasOwnProperty, vS = gS.toString, yS = hS ? hS.toStringTag : void 0, 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_objectToString.js
bS = Object.prototype.toString, 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGetTag.js
xS = "[object Null]", SS = "[object Undefined]", CS = hS ? hS.toStringTag : void 0;
function wS(e) {
	return e == null ? e === void 0 ? SS : xS : CS && CS in Object(e) ? function(e) {
		var t = _S.call(e, yS), n = e[yS];
		try {
			e[yS] = void 0;
			var r = !0;
		} catch {}
		var i = vS.call(e);
		return r && (t ? e[yS] = n : delete e[yS]), i;
	}(e) : function(e) {
		return bS.call(e);
	}(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isObjectLike.js
function TS(e) {
	return typeof e == "object" && !!e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isSymbol.js
var ES = "[object Symbol]";
function eC(e) {
	return typeof e == "symbol" || TS(e) && wS(e) == ES;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayMap.js
function tC(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArray.js
var nC = Array.isArray, 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseToString.js
rC = hS ? hS.prototype : void 0, iC = rC ? rC.toString : void 0;
function aC(e) {
	if (typeof e == "string") return e;
	if (nC(e)) return tC(e, aC) + "";
	if (eC(e)) return iC ? iC.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -1e400 ? "-0" : t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isObject.js
function oC(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/identity.js
function sC(e) {
	return e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isFunction.js
var cC = "[object AsyncFunction]", lC = "[object Function]", uC = "[object GeneratorFunction]", dC = "[object Proxy]";
function fC(e) {
	if (!oC(e)) return !1;
	var t = wS(e);
	return t == lC || t == uC || t == cC || t == dC;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_coreJsData.js
var pC = mS["__core-js_shared__"], 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isMasked.js
mC = function() {
	var e = /[^.]+$/.exec(pC && pC.keys && pC.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}(), 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_toSource.js
hC = Function.prototype.toString;
function gC(e) {
	if (e != null) {
		try {
			return hC.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsNative.js
var _C = /[\\^$.*+?()[\]{}|]/g, vC = /^\[object .+?Constructor\]$/, yC = Function.prototype, bC = Object.prototype, xC = yC.toString, SC = bC.hasOwnProperty, CC = RegExp("^" + xC.call(SC).replace(_C, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getNative.js
function wC(e, t) {
	var n = e?.[t];
	return oC(n) && !function(e) {
		return !!mC && mC in e;
	}(n) && (fC(n) ? CC : vC).test(gC(n)) ? n : void 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_WeakMap.js
var TC = wC(mS, "WeakMap"), EC = Date.now;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/constant.js
function ew(e) {
	return function() {
		return e;
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_defineProperty.js
var tw = function() {
	try {
		var e = wC(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}(), 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_setToString.js
nw = function(e) {
	var t = 0, n = 0;
	return function() {
		var r = EC(), i = 16 - (r - n);
		if (n = r, i > 0) {
			if (++t >= 800) return arguments[0];
		} else t = 0;
		return e.apply(void 0, arguments);
	};
}(tw ? function(e, t) {
	return tw(e, "toString", {
		configurable: !0,
		enumerable: !1,
		value: ew(t),
		writable: !0
	});
} : sC);
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayEach.js
function rw(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
	return e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseFindIndex.js
function iw(e, t, n, r) {
	for (var i = e.length, a = n + (r ? 1 : -1); r ? a-- : ++a < i;) if (t(e[a], a, e)) return a;
	return -1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsNaN.js
function aw(e) {
	return e !== e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayIncludes.js
function ow(e, t) {
	return !!(e != null && e.length) && (
	// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIndexOf.js
	function(e, t, n) {
		return t === t ? (
		// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_strictIndexOf.js
		function(e, t, n) {
			for (var r = -1, i = e.length; ++r < i;) if (e[r] === t) return r;
			return -1;
		})(e, t, n) : iw(e, aw, n);
	})(e, t, 0) > -1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isIndex.js
var sw = 0x1fffffffffffff, cw = /^(?:0|[1-9]\d*)$/;
function lw(e, t) {
	var n = typeof e;
	return !!(t ??= sw) && (n == "number" || n != "symbol" && cw.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/eq.js
function uw(e, t) {
	return e === t || e !== e && t !== t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_overRest.js
var dw = Math.max;
function fw(e, t, n) {
	return t = dw(t === void 0 ? e.length - 1 : t, 0), function() {
		for (var r = arguments, i = -1, a = dw(r.length - t, 0), o = Array(a); ++i < a;) o[i] = r[t + i];
		i = -1;
		for (var s = Array(t + 1); ++i < t;) s[i] = r[i];
		return s[t] = n(o), (
		// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_apply.js
		function(e, t, n) {
			switch (n.length) {
				case 0: return e.call(t);
				case 1: return e.call(t, n[0]);
				case 2: return e.call(t, n[0], n[1]);
				case 3: return e.call(t, n[0], n[1], n[2]);
			}
			return e.apply(t, n);
		})(e, this, s);
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseRest.js
function pw(e, t) {
	return nw(fw(e, t, sC), e + "");
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isLength.js
var mw = 0x1fffffffffffff;
function hw(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= mw;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArrayLike.js
function gw(e) {
	return e != null && hw(e.length) && !fC(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isPrototype.js
var _w = Object.prototype;
function vw(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || _w);
}
function yw(e) {
	return TS(e) && wS(e) == "[object Arguments]";
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArguments.js
var bw = Object.prototype, xw = bw.hasOwnProperty, Sw = bw.propertyIsEnumerable, Cw = yw(function() {
	return arguments;
}()) ? yw : function(e) {
	return TS(e) && xw.call(e, "callee") && !Sw.call(e, "callee");
}, 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isBuffer.js
ww = typeof exports == "object" && exports && !exports.nodeType && exports, Tw = ww && typeof module == "object" && module && !module.nodeType && module, Ew = Tw && Tw.exports === ww ? mS.Buffer : void 0, eT = (Ew ? Ew.isBuffer : void 0) || 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/stubFalse.js
function() {
	return !1;
}, tT = {};
tT["[object Float32Array]"] = tT["[object Float64Array]"] = tT["[object Int8Array]"] = tT["[object Int16Array]"] = tT["[object Int32Array]"] = tT["[object Uint8Array]"] = tT["[object Uint8ClampedArray]"] = tT["[object Uint16Array]"] = tT["[object Uint32Array]"] = !0, tT["[object Arguments]"] = tT["[object Array]"] = tT["[object ArrayBuffer]"] = tT["[object Boolean]"] = tT["[object DataView]"] = tT["[object Date]"] = tT["[object Error]"] = tT["[object Function]"] = tT["[object Map]"] = tT["[object Number]"] = tT["[object Object]"] = tT["[object RegExp]"] = tT["[object Set]"] = tT["[object String]"] = tT["[object WeakMap]"] = !1;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseUnary.js
function nT(e) {
	return function(t) {
		return e(t);
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nodeUtil.js
var rT = typeof exports == "object" && exports && !exports.nodeType && exports, iT = rT && typeof module == "object" && module && !module.nodeType && module, aT = iT && iT.exports === rT && fS.process, oT = function() {
	try {
		return iT && iT.require && iT.require("util").types || aT && aT.binding && aT.binding("util");
	} catch {}
}(), 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isTypedArray.js
sT = oT && oT.isTypedArray, cT = sT ? nT(sT) : function(e) {
	return TS(e) && hw(e.length) && !!tT[wS(e)];
}, 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayLikeKeys.js
lT = Object.prototype.hasOwnProperty;
function uT(e, t) {
	var n = nC(e), r = !n && Cw(e), i = !n && !r && eT(e), a = !n && !r && !i && cT(e), o = n || r || i || a, s = o ? (
	// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseTimes.js
	function(e, t) {
		for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
		return r;
	})(e.length, String) : [], c = s.length;
	for (var l in e) (t || lT.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || lw(l, c))) && s.push(l);
	return s;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_overArg.js
function dT(e, t) {
	return function(n) {
		return e(t(n));
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeKeys.js
var fT = dT(Object.keys, Object), 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseKeys.js
pT = Object.prototype.hasOwnProperty;
function mT(e) {
	if (!vw(e)) return fT(e);
	var t = [];
	for (var n in Object(e)) pT.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/keys.js
function hT(e) {
	return gw(e) ? uT(e) : mT(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isKey.js
var gT = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, _T = /^\w*$/;
function vT(e, t) {
	if (nC(e)) return !1;
	var n = typeof e;
	return n == "number" || n == "symbol" || n == "boolean" || e == null || eC(e) ? !0 : _T.test(e) || !gT.test(e) || t != null && e in Object(t);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeCreate.js
var yT = wC(Object, "create"), bT = Object.prototype.hasOwnProperty, 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashHas.js
xT = Object.prototype.hasOwnProperty;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Hash.js
function ST(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
ST.prototype.clear = 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashClear.js
function() {
	this.__data__ = yT ? yT(null) : {}, this.size = 0;
}, ST.prototype.delete = 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashDelete.js
function(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}, ST.prototype.get = function(e) {
	var t = this.__data__;
	if (yT) {
		var n = t[e];
		return n === "__lodash_hash_undefined__" ? void 0 : n;
	}
	return bT.call(t, e) ? t[e] : void 0;
}, ST.prototype.has = function(e) {
	var t = this.__data__;
	return yT ? t[e] !== void 0 : xT.call(t, e);
}, ST.prototype.set = function(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = yT && t === void 0 ? "__lodash_hash_undefined__" : t, this;
};
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_assocIndexOf.js
function CT(e, t) {
	for (var n = e.length; n--;) if (uw(e[n][0], t)) return n;
	return -1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheDelete.js
var wT = Array.prototype.splice;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_ListCache.js
function TT(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
TT.prototype.clear = 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheClear.js
function() {
	this.__data__ = [], this.size = 0;
}, TT.prototype.delete = function(e) {
	var t = this.__data__, n = CT(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : wT.call(t, n, 1), --this.size, !0);
}, TT.prototype.get = 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheGet.js
function(e) {
	var t = this.__data__, n = CT(t, e);
	return n < 0 ? void 0 : t[n][1];
}, TT.prototype.has = 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheHas.js
function(e) {
	return CT(this.__data__, e) > -1;
}, TT.prototype.set = 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheSet.js
function(e, t) {
	var n = this.__data__, r = CT(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
};
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Map.js
var ET = wC(mS, "Map");
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getMapData.js
function eE(e, t) {
	var n = e.__data__;
	return (
	// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isKeyable.js
	function(e) {
		var t = typeof e;
		return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
	})(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_MapCache.js
function tE(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
function nE(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError("Expected a function");
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (nE.Cache || tE)(), n;
}
tE.prototype.clear = 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheClear.js
function() {
	this.size = 0, this.__data__ = {
		hash: new ST(),
		map: new (ET || TT)(),
		string: new ST()
	};
}, tE.prototype.delete = 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheDelete.js
function(e) {
	var t = eE(this, e).delete(e);
	return this.size -= +!!t, t;
}, tE.prototype.get = 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheGet.js
function(e) {
	return eE(this, e).get(e);
}, tE.prototype.has = 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheHas.js
function(e) {
	return eE(this, e).has(e);
}, tE.prototype.set = 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheSet.js
function(e, t) {
	var n = eE(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
}, nE.Cache = tE;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stringToPath.js
var rE = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, iE = /\\(\\)?/g, aE = function(e) {
	var t = nE(e, function(e) {
		return n.size === 500 && n.clear(), e;
	}), n = t.cache;
	return t;
}(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(rE, function(e, n, r, i) {
		t.push(r ? i.replace(iE, "$1") : n || e);
	}), t;
});
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/toString.js
function oE(e) {
	return e == null ? "" : aC(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_castPath.js
function sE(e, t) {
	return nC(e) ? e : vT(e, t) ? [e] : aE(oE(e));
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_toKey.js
function cE(e) {
	if (typeof e == "string" || eC(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -1e400 ? "-0" : t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGet.js
function lE(e, t) {
	t = sE(t, e);
	for (var n = 0, r = t.length; e != null && n < r;) e = e[cE(t[n++])];
	return n && n == r ? e : void 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayPush.js
function uE(e, t) {
	for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
	return e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isFlattenable.js
var dE = hS ? hS.isConcatSpreadable : void 0;
function fE(e) {
	return nC(e) || Cw(e) || !!(dE && e && e[dE]);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseFlatten.js
function pE(e, t, n, r, i) {
	var a = -1, o = e.length;
	for (n ||= fE, i ||= []; ++a < o;) {
		var s = e[a];
		t > 0 && n(s) ? t > 1 ? pE(s, t - 1, n, r, i) : uE(i, s) : r || (i[i.length] = s);
	}
	return i;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayReduce.js
function mE(e, t, n, r) {
	var i = -1, a = e == null ? 0 : e.length;
	for (r && a && (n = e[++i]); ++i < a;) n = t(n, e[i], i, e);
	return n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Stack.js
function hE(e) {
	var t = this.__data__ = new TT(e);
	this.size = t.size;
}
hE.prototype.clear = 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackClear.js
function() {
	this.__data__ = new TT(), this.size = 0;
}, hE.prototype.delete = 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackDelete.js
function(e) {
	var t = this.__data__, n = t.delete(e);
	return this.size = t.size, n;
}, hE.prototype.get = 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackGet.js
function(e) {
	return this.__data__.get(e);
}, hE.prototype.has = 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackHas.js
function(e) {
	return this.__data__.has(e);
}, hE.prototype.set = 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackSet.js
function(e, t) {
	var n = this.__data__;
	if (n instanceof TT) {
		var r = n.__data__;
		if (!ET || r.length < 199) return r.push([e, t]), this.size = ++n.size, this;
		n = this.__data__ = new tE(r);
	}
	return n.set(e, t), this.size = n.size, this;
};
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayFilter.js
function gE(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
		var o = e[n];
		t(o, n, e) && (a[i++] = o);
	}
	return a;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/stubArray.js
function _E() {
	return [];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getSymbols.js
var vE = Object.prototype.propertyIsEnumerable, yE = Object.getOwnPropertySymbols, bE = yE ? function(e) {
	return e == null ? [] : (e = Object(e), gE(yE(e), function(t) {
		return vE.call(e, t);
	}));
} : _E;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGetAllKeys.js
function xE(e, t, n) {
	var r = t(e);
	return nC(e) ? r : uE(r, n(e));
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getAllKeys.js
function SE(e) {
	return xE(e, hT, bE);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_DataView.js
var CE = wC(mS, "DataView"), 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Promise.js
wE = wC(mS, "Promise"), 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Set.js
TE = wC(mS, "Set"), 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getTag.js
EE = "[object Map]", eD = "[object Object]", tD = "[object Promise]", nD = "[object Set]", rD = "[object WeakMap]", iD = "[object DataView]", aD = gC(CE), oD = gC(ET), sD = gC(wE), cD = gC(TE), lD = gC(TC), uD = wS;
(CE && uD(new CE(/* @__PURE__ */ new ArrayBuffer(1))) != iD || ET && uD(new ET()) != EE || wE && uD(wE.resolve()) != tD || TE && uD(new TE()) != nD || TC && uD(new TC()) != rD) && (uD = function(e) {
	var t = wS(e), n = t == eD ? e.constructor : void 0, r = n ? gC(n) : "";
	if (r) switch (r) {
		case aD: return iD;
		case oD: return EE;
		case sD: return tD;
		case cD: return nD;
		case lD: return rD;
	}
	return t;
});
var dD = uD, 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Uint8Array.js
fD = mS.Uint8Array;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_SetCache.js
function pD(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.__data__ = new tE(); ++t < n;) this.add(e[t]);
}
pD.prototype.add = pD.prototype.push = function(e) {
	return this.__data__.set(e, "__lodash_hash_undefined__"), this;
}, pD.prototype.has = 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_setCacheHas.js
function(e) {
	return this.__data__.has(e);
};
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arraySome.js
function mD(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r;) if (t(e[n], n, e)) return !0;
	return !1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cacheHas.js
function hD(e, t) {
	return e.has(t);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_equalArrays.js
var gD = 1, _D = 2;
function vD(e, t, n, r, i, a) {
	var o = n & gD, s = e.length, c = t.length;
	if (s != c && !(o && c > s)) return !1;
	var l = a.get(e), u = a.get(t);
	if (l && u) return l == t && u == e;
	var d = -1, f = !0, p = n & _D ? new pD() : void 0;
	for (a.set(e, t), a.set(t, e); ++d < s;) {
		var m = e[d], h = t[d];
		if (r) var g = o ? r(h, m, d, t, e, a) : r(m, h, d, e, t, a);
		if (g !== void 0) {
			if (g) continue;
			f = !1;
			break;
		}
		if (p) {
			if (!mD(t, function(e, t) {
				if (!hD(p, t) && (m === e || i(m, e, n, r, a))) return p.push(t);
			})) {
				f = !1;
				break;
			}
		} else if (!(m === h || i(m, h, n, r, a))) {
			f = !1;
			break;
		}
	}
	return a.delete(e), a.delete(t), f;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapToArray.js
function yD(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e, r) {
		n[++t] = [r, e];
	}), n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_setToArray.js
function bD(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e) {
		n[++t] = e;
	}), n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_equalByTag.js
var xD = 1, SD = 2, CD = "[object Boolean]", wD = "[object Date]", TD = "[object Error]", ED = "[object Map]", eO = "[object Number]", tO = "[object RegExp]", nO = "[object Set]", rO = "[object String]", iO = "[object Symbol]", aO = "[object ArrayBuffer]", oO = "[object DataView]", sO = hS ? hS.prototype : void 0, cO = sO ? sO.valueOf : void 0, 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_equalObjects.js
lO = 1, uO = Object.prototype.hasOwnProperty, 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsEqualDeep.js
dO = 1, fO = "[object Arguments]", pO = "[object Array]", mO = "[object Object]", hO = Object.prototype.hasOwnProperty;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsEqual.js
function gO(e, t, n, r, i) {
	return e === t ? !0 : e == null || t == null || !TS(e) && !TS(t) ? e !== e && t !== t : function(e, t, n, r, i, a) {
		var o = nC(e), s = nC(t), c = o ? pO : dD(e), l = s ? pO : dD(t);
		c = c == fO ? mO : c, l = l == fO ? mO : l;
		var u = c == mO, d = l == mO, f = c == l;
		if (f && eT(e)) {
			if (!eT(t)) return !1;
			o = !0, u = !1;
		}
		if (f && !u) return a ||= new hE(), o || cT(e) ? vD(e, t, n, r, i, a) : function(e, t, n, r, i, a, o) {
			switch (n) {
				case oO:
					if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
					e = e.buffer, t = t.buffer;
				case aO: return !(e.byteLength != t.byteLength || !a(new fD(e), new fD(t)));
				case CD:
				case wD:
				case eO: return uw(+e, +t);
				case TD: return e.name == t.name && e.message == t.message;
				case tO:
				case rO: return e == t + "";
				case ED: var s = yD;
				case nO:
					var c = r & xD;
					if (s ||= bD, e.size != t.size && !c) return !1;
					var l = o.get(e);
					if (l) return l == t;
					r |= SD, o.set(e, t);
					var u = vD(s(e), s(t), r, i, a, o);
					return o.delete(e), u;
				case iO: if (cO) return cO.call(e) == cO.call(t);
			}
			return !1;
		}(e, t, c, n, r, i, a);
		if (!(n & dO)) {
			var p = u && hO.call(e, "__wrapped__"), m = d && hO.call(t, "__wrapped__");
			if (p || m) {
				var h = p ? e.value() : e, g = m ? t.value() : t;
				return a ||= new hE(), i(h, g, n, r, a);
			}
		}
		return f ? (a ||= new hE(), function(e, t, n, r, i, a) {
			var o = n & lO, s = SE(e), c = s.length;
			if (c != SE(t).length && !o) return !1;
			for (var l = c; l--;) {
				var u = s[l];
				if (!(o ? u in t : uO.call(t, u))) return !1;
			}
			var d = a.get(e), f = a.get(t);
			if (d && f) return d == t && f == e;
			var p = !0;
			a.set(e, t), a.set(t, e);
			for (var m = o; ++l < c;) {
				u = s[l];
				var h = e[u], g = t[u];
				if (r) var _ = o ? r(g, h, u, t, e, a) : r(h, g, u, e, t, a);
				if (!(_ === void 0 ? h === g || i(h, g, n, r, a) : _)) {
					p = !1;
					break;
				}
				m ||= u == "constructor";
			}
			if (p && !m) {
				var v = e.constructor, y = t.constructor;
				v != y && "constructor" in e && "constructor" in t && !(typeof v == "function" && v instanceof v && typeof y == "function" && y instanceof y) && (p = !1);
			}
			return a.delete(e), a.delete(t), p;
		}(e, t, n, r, i, a)) : !1;
	}(e, t, n, r, gO, i);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isStrictComparable.js
function _O(e) {
	return e === e && !oC(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_matchesStrictComparable.js
function vO(e, t) {
	return function(n) {
		return n != null && n[e] === t && (t !== void 0 || e in Object(n));
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseHasIn.js
function yO(e, t) {
	return e != null && t in Object(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hasPath.js
function bO(e, t, n) {
	t = sE(t, e);
	for (var r = -1, i = t.length, a = !1; ++r < i;) {
		var o = cE(t[r]);
		if (!(a = e != null && n(e, o))) break;
		e = e[o];
	}
	return a || ++r != i ? a : !!(i = e == null ? 0 : e.length) && hw(i) && lw(o, i) && (nC(e) || Cw(e));
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/hasIn.js
function xO(e, t) {
	return e != null && bO(e, t, yO);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseProperty.js
function SO(e) {
	return function(t) {
		return t?.[e];
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIteratee.js
function CO(e) {
	return typeof e == "function" ? e : e == null ? sC : typeof e == "object" ? nC(e) ? (
	// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseMatchesProperty.js
	function(e, t) {
		return vT(e) && _O(t) ? vO(cE(e), t) : function(n) {
			var r = (
			// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/get.js
			function(e, t, n) {
				var r = e == null ? void 0 : lE(e, t);
				return r === void 0 ? n : r;
			})(n, e);
			return r === void 0 && r === t ? xO(n, e) : gO(t, r, 3);
		};
	})(e[0], e[1]) : (
	// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseMatches.js
	function(e) {
		var t = (
		// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getMatchData.js
		function(e) {
			for (var t = hT(e), n = t.length; n--;) {
				var r = t[n], i = e[r];
				t[n] = [
					r,
					i,
					_O(i)
				];
			}
			return t;
		})(e);
		return t.length == 1 && t[0][2] ? vO(t[0][0], t[0][1]) : function(n) {
			return n === e || (
			// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsMatch.js
			function(e, t, n, r) {
				var i = n.length, a = i;
				if (e == null) return !a;
				for (e = Object(e); i--;) {
					var o = n[i];
					if (o[2] ? o[1] !== e[o[0]] : !(o[0] in e)) return !1;
				}
				for (; ++i < a;) {
					o = n[i];
					var s = o[0], c = e[s], l = o[1];
					if (o[2]) {
						if (c === void 0 && !(s in e)) return !1;
					} else {
						var u = new hE();
						if (0) var d;
						if (!(d === void 0 ? gO(l, c, 3, r, u) : d)) return !1;
					}
				}
				return !0;
			})(n, e, t);
		};
	})(e) : vT(e) ? SO(cE(e)) : (
	// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_basePropertyDeep.js
	function(e) {
		return function(t) {
			return lE(t, e);
		};
	})(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseFor.js
var wO = function(e, t, n) {
	for (var r = -1, i = Object(e), a = n(e), o = a.length; o--;) {
		var s = a[++r];
		if (t(i[s], s, i) === !1) break;
	}
	return e;
};
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseForOwn.js
function TO(e, t) {
	return e && wO(e, t, hT);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseEach.js
var EO = (
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_createBaseEach.js
function(e, t) {
	return function(t, n) {
		if (t == null) return t;
		if (!gw(t)) return e(t, n);
		for (var r = t.length, i = -1, a = Object(t); ++i < r && n(a[i], i, a) !== !1;);
		return t;
	};
})(TO);
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArrayLikeObject.js
function ek(e) {
	return TS(e) && gw(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_castFunction.js
function tk(e) {
	return typeof e == "function" ? e : sC;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/forEach.js
function nk(e, t) {
	return (nC(e) ? rw : EO)(e, tk(t));
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/filter.js
function rk(e, t) {
	return (nC(e) ? gE : 
	// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseFilter.js
	function(e, t) {
		var n = [];
		return EO(e, function(e, r, i) {
			t(e, r, i) && n.push(e);
		}), n;
	})(e, CO(t, 3));
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/values.js
function ik(e) {
	return e == null ? [] : (
	// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseValues.js
	function(e, t) {
		return tC(t, function(t) {
			return e[t];
		});
	})(e, hT(e));
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isEmpty.js
var ak = "[object Map]", ok = "[object Set]", sk = Object.prototype.hasOwnProperty;
function ck(e) {
	if (e == null) return !0;
	if (gw(e) && (nC(e) || typeof e == "string" || typeof e.splice == "function" || eT(e) || cT(e) || Cw(e))) return !e.length;
	var t = dD(e);
	if (t == ak || t == ok) return !e.size;
	if (vw(e)) return !mT(e).length;
	for (var n in e) if (sk.call(e, n)) return !1;
	return !0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isUndefined.js
function lk(e) {
	return e === void 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseReduce.js
function uk(e, t, n, r, i) {
	return i(e, function(e, i, a) {
		n = r ? (r = !1, e) : t(n, e, i, a);
	}), n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/reduce.js
function dk(e, t, n) {
	var r = nC(e) ? mE : uk, i = arguments.length < 3;
	return r(e, CO(t, 4), n, i, EO);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_createSet.js
var fk = TE && 1 / bD(new TE([, -0]))[1] == 1 / 0 ? function(e) {
	return new TE(e);
} : 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/noop.js
function() {}, 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseUniq.js
pk = 200, 
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/union.js
mk = pw(function(e) {
	return function(e, t, n) {
		var r = -1, i = ow, a = e.length, o = !0, s = [], c = s;
		if (a >= pk) {
			var l = fk(e);
			if (l) return bD(l);
			o = !1, i = hD, c = new pD();
		} else c = s;
		e: for (; ++r < a;) {
			var u = e[r], d = u;
			if (u = u === 0 ? 0 : u, o && d === d) {
				for (var f = c.length; f--;) if (c[f] === d) continue e;
				s.push(u);
			} else i(c, d, n) || (c !== s && c.push(d), s.push(u));
		}
		return s;
	}(pE(e, 1, ek, !0));
}), 
// ../../node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/graphlib/graph.js
hk = "\0", gk = "\0", _k = "", vk = class {
	constructor(e = {}) {
		this._isDirected = !Object.prototype.hasOwnProperty.call(e, "directed") || e.directed, this._isMultigraph = Object.prototype.hasOwnProperty.call(e, "multigraph") ? e.multigraph : !1, this._isCompound = Object.prototype.hasOwnProperty.call(e, "compound") ? e.compound : !1, this._label = void 0, this._defaultNodeLabelFn = ew(void 0), this._defaultEdgeLabelFn = ew(void 0), this._nodes = {}, this._isCompound && (this._parent = {}, this._children = {}, this._children[gk] = {}), this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {};
	}
	isDirected() {
		return this._isDirected;
	}
	isMultigraph() {
		return this._isMultigraph;
	}
	isCompound() {
		return this._isCompound;
	}
	setGraph(e) {
		return this._label = e, this;
	}
	graph() {
		return this._label;
	}
	setDefaultNodeLabel(e) {
		return fC(e) || (e = ew(e)), this._defaultNodeLabelFn = e, this;
	}
	nodeCount() {
		return this._nodeCount;
	}
	nodes() {
		return hT(this._nodes);
	}
	sources() {
		var e = this;
		return rk(this.nodes(), function(t) {
			return ck(e._in[t]);
		});
	}
	sinks() {
		var e = this;
		return rk(this.nodes(), function(t) {
			return ck(e._out[t]);
		});
	}
	setNodes(e, t) {
		var n = arguments, r = this;
		return nk(e, function(e) {
			n.length > 1 ? r.setNode(e, t) : r.setNode(e);
		}), this;
	}
	setNode(e, t) {
		return Object.prototype.hasOwnProperty.call(this._nodes, e) ? arguments.length > 1 && (this._nodes[e] = t) : (this._nodes[e] = arguments.length > 1 ? t : this._defaultNodeLabelFn(e), this._isCompound && (this._parent[e] = gk, this._children[e] = {}, this._children[gk][e] = !0), this._in[e] = {}, this._preds[e] = {}, this._out[e] = {}, this._sucs[e] = {}, ++this._nodeCount), this;
	}
	node(e) {
		return this._nodes[e];
	}
	hasNode(e) {
		return Object.prototype.hasOwnProperty.call(this._nodes, e);
	}
	removeNode(e) {
		if (Object.prototype.hasOwnProperty.call(this._nodes, e)) {
			var t = (e) => this.removeEdge(this._edgeObjs[e]);
			delete this._nodes[e], this._isCompound && (this._removeFromParentsChildList(e), delete this._parent[e], nk(this.children(e), (e) => {
				this.setParent(e);
			}), delete this._children[e]), nk(hT(this._in[e]), t), delete this._in[e], delete this._preds[e], nk(hT(this._out[e]), t), delete this._out[e], delete this._sucs[e], --this._nodeCount;
		}
		return this;
	}
	setParent(e, t) {
		if (!this._isCompound) throw Error("Cannot set parent in a non-compound graph");
		if (lk(t)) t = gk;
		else {
			t += "";
			for (var n = t; !lk(n); n = this.parent(n)) if (n === e) throw Error("Setting " + t + " as parent of " + e + " would create a cycle");
			this.setNode(t);
		}
		return this.setNode(e), this._removeFromParentsChildList(e), this._parent[e] = t, this._children[t][e] = !0, this;
	}
	_removeFromParentsChildList(e) {
		delete this._children[this._parent[e]][e];
	}
	parent(e) {
		if (this._isCompound) {
			var t = this._parent[e];
			if (t !== gk) return t;
		}
	}
	children(e) {
		if (lk(e) && (e = gk), this._isCompound) {
			var t = this._children[e];
			if (t) return hT(t);
		} else if (e === gk) return this.nodes();
		else if (this.hasNode(e)) return [];
	}
	predecessors(e) {
		var t = this._preds[e];
		if (t) return hT(t);
	}
	successors(e) {
		var t = this._sucs[e];
		if (t) return hT(t);
	}
	neighbors(e) {
		var t = this.predecessors(e);
		if (t) return mk(t, this.successors(e));
	}
	isLeaf(e) {
		return (this.isDirected() ? this.successors(e) : this.neighbors(e)).length === 0;
	}
	filterNodes(e) {
		var t = new this.constructor({
			directed: this._isDirected,
			multigraph: this._isMultigraph,
			compound: this._isCompound
		});
		t.setGraph(this.graph());
		var n = this;
		nk(this._nodes, function(n, r) {
			e(r) && t.setNode(r, n);
		}), nk(this._edgeObjs, function(e) {
			t.hasNode(e.v) && t.hasNode(e.w) && t.setEdge(e, n.edge(e));
		});
		var r = {};
		function i(e) {
			var a = n.parent(e);
			return a === void 0 || t.hasNode(a) ? (r[e] = a, a) : a in r ? r[a] : i(a);
		}
		return this._isCompound && nk(t.nodes(), function(e) {
			t.setParent(e, i(e));
		}), t;
	}
	setDefaultEdgeLabel(e) {
		return fC(e) || (e = ew(e)), this._defaultEdgeLabelFn = e, this;
	}
	edgeCount() {
		return this._edgeCount;
	}
	edges() {
		return ik(this._edgeObjs);
	}
	setPath(e, t) {
		var n = this, r = arguments;
		return dk(e, function(e, i) {
			return r.length > 1 ? n.setEdge(e, i, t) : n.setEdge(e, i), i;
		}), this;
	}
	setEdge() {
		var e, t, n, r, i = !1, a = arguments[0];
		typeof a == "object" && a && "v" in a ? (e = a.v, t = a.w, n = a.name, arguments.length === 2 && (r = arguments[1], i = !0)) : (e = a, t = arguments[1], n = arguments[3], arguments.length > 2 && (r = arguments[2], i = !0)), e = "" + e, t = "" + t, lk(n) || (n = "" + n);
		var o = xk(this._isDirected, e, t, n);
		if (Object.prototype.hasOwnProperty.call(this._edgeLabels, o)) return i && (this._edgeLabels[o] = r), this;
		if (!lk(n) && !this._isMultigraph) throw Error("Cannot set a named edge when isMultigraph = false");
		this.setNode(e), this.setNode(t), this._edgeLabels[o] = i ? r : this._defaultEdgeLabelFn(e, t, n);
		var s = function(e, t, n, r) {
			var i = "" + t, a = "" + n;
			if (!e && i > a) {
				var o = i;
				i = a, a = o;
			}
			var s = {
				v: i,
				w: a
			};
			return r && (s.name = r), s;
		}(this._isDirected, e, t, n);
		return e = s.v, t = s.w, Object.freeze(s), this._edgeObjs[o] = s, yk(this._preds[t], e), yk(this._sucs[e], t), this._in[t][o] = s, this._out[e][o] = s, this._edgeCount++, this;
	}
	edge(e, t, n) {
		var r = arguments.length === 1 ? Sk(this._isDirected, arguments[0]) : xk(this._isDirected, e, t, n);
		return this._edgeLabels[r];
	}
	hasEdge(e, t, n) {
		var r = arguments.length === 1 ? Sk(this._isDirected, arguments[0]) : xk(this._isDirected, e, t, n);
		return Object.prototype.hasOwnProperty.call(this._edgeLabels, r);
	}
	removeEdge(e, t, n) {
		var r = arguments.length === 1 ? Sk(this._isDirected, arguments[0]) : xk(this._isDirected, e, t, n), i = this._edgeObjs[r];
		return i && (e = i.v, t = i.w, delete this._edgeLabels[r], delete this._edgeObjs[r], bk(this._preds[t], e), bk(this._sucs[e], t), delete this._in[t][r], delete this._out[e][r], this._edgeCount--), this;
	}
	inEdges(e, t) {
		var n = this._in[e];
		if (n) {
			var r = ik(n);
			return t ? rk(r, function(e) {
				return e.v === t;
			}) : r;
		}
	}
	outEdges(e, t) {
		var n = this._out[e];
		if (n) {
			var r = ik(n);
			return t ? rk(r, function(e) {
				return e.w === t;
			}) : r;
		}
	}
	nodeEdges(e, t) {
		var n = this.inEdges(e, t);
		if (n) return n.concat(this.outEdges(e, t));
	}
};
function yk(e, t) {
	e[t] ? e[t]++ : e[t] = 1;
}
function bk(e, t) {
	--e[t] || delete e[t];
}
function xk(e, t, n, r) {
	var i = "" + t, a = "" + n;
	if (!e && i > a) {
		var o = i;
		i = a, a = o;
	}
	return i + _k + a + _k + (lk(r) ? hk : r);
}
function Sk(e, t) {
	return xk(e, t.v, t.w, t.name);
}
// ../../node_modules/.pnpm/mermaid@11.17.2/node_modules/mermaid/dist/chunks/mermaid.core/chunk-2E4U76K2.mjs
function Ck(e, { edgePathsClass: t = "edges edgePaths" } = {}) {
	let n = e.insert("g").attr("class", "root");
	return {
		clusters: n.insert("g").attr("class", "clusters"),
		edgePaths: n.insert("g").attr("class", t),
		edgeLabels: n.insert("g").attr("class", "edgeLabels"),
		nodes: n.insert("g").attr("class", "nodes"),
		rootGroups: n
	};
}
async function wk(e, t) {
	if (t.label) {
		let { shapeSvg: n, bbox: r } = await q(e, t);
		t.labelBBox = {
			width: r.width,
			height: r.height
		}, n.remove();
	} else t.labelBBox = {
		width: 0,
		height: 0
	};
}
async function Tk(e, t, n) {
	let r = await S7(e, t, n), i = r.node()?.getBBox() ?? {
		width: 0,
		height: 0
	};
	return t.width = i.width, t.height = i.height, r;
}
async function Ek(e, t) {
	let n = new vk({
		multigraph: !0,
		compound: !0
	}), r = [...t.edges], i = V(), a = Ck(e), { edgeLabels: o, nodes: s } = a, c = /* @__PURE__ */ new Map(), l = e.node() != null;
	await Promise.all(t.nodes.map(async (e) => {
		if (e.isGroup) l && await wk(s, e), n.setNode(e.id, { ...e });
		else {
			if (l) {
				let t = await Tk(s, e, {
					config: i,
					dir: e.dir
				});
				c.set(e.id, t);
			}
			n.setNode(e.id, { ...e });
		}
	}));
	for (let e of r) l && y9(e) && await x9(o, e), n.setEdge(e.start, e.end, { ...e }, e.id), t.edges.some((t) => t.id === e.id) || t.edges.push(e);
	if (globalThis.mermaidCaptureSizes) {
		let { captureNodeSizes: n } = await import("./sizeCapture-INFHLROL.js");
		n(e, t);
	}
	return {
		graph: n,
		groups: a,
		nodeElements: c
	};
}
vk.prototype._nodeCount = 0, vk.prototype._edgeCount = 0, N(Ck, "createLayoutElementGroups"), N(wk, "measureGroupLabel"), N(Tk, "insertMeasuredNode"), N(Ek, "createGraphWithElements");
var Q = /* @__PURE__ */ new Map(), eA = /* @__PURE__ */ new Map(), tA = /* @__PURE__ */ new Map(), nA = /* @__PURE__ */ N(() => {
	eA.clear(), tA.clear(), Q.clear();
}, "clear"), rA = /* @__PURE__ */ N((e, t) => {
	let n = eA.get(t) || [];
	return P.trace("In isDescendant", t, " ", e, " = ", n.includes(e)), n.includes(e);
}, "isDescendant"), iA = /* @__PURE__ */ N((e, t) => {
	let n = eA.get(t) || [];
	return P.info("Descendants of ", t, " is ", n), P.info("Edge is ", e), e.v === t || e.w === t ? !1 : n ? n.includes(e.v) || rA(e.v, t) || rA(e.w, t) || n.includes(e.w) : (P.debug("Tilt, ", t, ",not in descendants"), !1);
}, "edgeInCluster"), aA = /* @__PURE__ */ N((e, t, n, r) => {
	P.debug("Copying children of ", e, "root", r, "data", t.node(e), r);
	let i = t.children(e) || [];
	e !== r && i.push(e), P.debug("Copying (nodes) clusterId", e, "nodes", i), i.forEach((i) => {
		if (t.children(i).length > 0) aA(i, t, n, r);
		else {
			let a = t.node(i);
			P.info("cp ", i, " to ", r, " with parent ", e), n.setNode(i, a), r !== t.parent(i) && (P.debug("Setting parent", i, t.parent(i)), n.setParent(i, t.parent(i))), e !== r && i !== e ? (P.debug("Setting parent", i, e), n.setParent(i, e)) : (P.info("In copy ", e, "root", r, "data", t.node(e), r), P.debug("Not Setting parent for node=", i, "cluster!==rootId", e !== r, "node!==clusterId", i !== e));
			let o = t.edges(i);
			P.debug("Copying Edges", o), o.forEach((i) => {
				P.info("Edge", i);
				let a = t.edge(i.v, i.w, i.name);
				P.info("Edge data", a, r);
				try {
					iA(i, r) ? (P.info("Copying as ", i.v, i.w, a, i.name), n.setEdge(i.v, i.w, a, i.name), P.info("newGraph edges ", n.edges(), n.edge(n.edges()[0]))) : P.info("Skipping copy of edge ", i.v, "-->", i.w, " rootId: ", r, " clusterId:", e);
				} catch (e) {
					P.error(e);
				}
			});
		}
		P.debug("Removing node", i), t.removeNode(i);
	});
}, "copy"), oA = /* @__PURE__ */ N((e, t) => {
	let n = t.children(e), r = [...n];
	for (let i of n) tA.set(i, e), r = [...r, ...oA(i, t)];
	return r;
}, "extractDescendants"), sA = /* @__PURE__ */ N((e, t, n) => {
	let r = e.edges().filter((e) => e.v === t || e.w === t), i = e.edges().filter((e) => e.v === n || e.w === n), a = r.map((e) => ({
		v: e.v === t ? n : e.v,
		w: e.w === t ? t : e.w
	})), o = i.map((e) => ({
		v: e.v,
		w: e.w
	}));
	return a.filter((e) => o.some((t) => e.v === t.v && e.w === t.w));
}, "findCommonEdges"), cA = /* @__PURE__ */ N((e, t, n) => {
	let r = t.children(e), i;
	if (P.trace("Searching children of id ", e, r), r.length < 1) return e;
	for (let e of r) {
		let r = cA(e, t, n), a = sA(t, n, r);
		if (r) {
			if (a.length > 0) i = r;
			else return r;
		}
	}
	return i;
}, "findNonClusterChild"), lA = /* @__PURE__ */ N((e) => !Q.has(e) || !Q.get(e).externalConnections ? e : Q.has(e) ? Q.get(e).id : e, "getAnchorId"), uA = /* @__PURE__ */ N((e, t) => {
	if (!e || t > 10) P.debug("Opting out, no graph ");
	else {
		P.debug("Opting in, graph "), e.nodes().forEach(function(t) {
			e.children(t).length > 0 && (P.debug("Cluster identified", t, " Replacement id in edges: ", cA(t, e, t)), eA.set(t, oA(t, e)), Q.set(t, {
				id: cA(t, e, t),
				clusterData: e.node(t)
			}));
		}), e.nodes().forEach(function(t) {
			let n = e.children(t), r = e.edges();
			n.length > 0 ? (P.debug("Cluster identified", t, eA), r.forEach((e) => {
				rA(e.v, t) ^ rA(e.w, t) && (P.debug("Edge: ", e, " leaves cluster ", t), P.debug("Descendants of XXX ", t, ": ", eA.get(t)), Q.get(t).externalConnections = !0);
			})) : P.debug("Not a cluster ", t, eA);
		});
		for (let t of Q.keys()) {
			let n = Q.get(t).id, r = e.parent(n);
			r !== t && Q.has(r) && !Q.get(r).externalConnections && (Q.get(t).id = r);
			let i = e.edges().some((e) => e.v === t);
			if (n && Q.get(t)?.externalConnections && i && mA(e, n, t)) {
				let r = hA(e, t, e.parent(n));
				r && (Q.get(t).id = r);
			}
		}
		e.edges().forEach(function(t) {
			let n = e.edge(t);
			P.debug("Edge " + t.v + " -> " + t.w + ": " + JSON.stringify(t)), P.debug("Edge " + t.v + " -> " + t.w + ": " + JSON.stringify(e.edge(t)));
			let r = t.v, i = t.w;
			if (P.debug("Fix XXX", Q, "ids:", t.v, t.w, "Translating: ", Q.get(t.v), " --- ", Q.get(t.w)), Q.get(t.v) || Q.get(t.w)) {
				if (P.debug("Fixing and trying - removing XXX", t.v, t.w, t.name), r = lA(t.v), i = lA(t.w), e.removeEdge(t.v, t.w, t.name), r !== t.v) {
					let i = e.parent(r);
					Q.get(i).externalConnections = !0, n.fromCluster = t.v;
				}
				if (i !== t.w) {
					let r = e.parent(i);
					Q.get(r).externalConnections = !0, n.toCluster = t.w;
				}
				P.debug("Fix Replacing with XXX", r, i, t.name), e.setEdge(r, i, n, t.name);
			}
		}), dA(e, 0), P.trace(Q);
	}
}, "adjustClustersAndEdges"), dA = /* @__PURE__ */ N((e, t) => {
	if (t > 10) {
		P.error("Bailing out");
		return;
	}
	let n = e.nodes(), r = !1;
	for (let t of n) {
		let n = e.children(t);
		r ||= n.length > 0;
	}
	if (!r) P.debug("Done, no node has children", e.nodes());
	else {
		P.debug("Nodes = ", n, t);
		for (let r of n) if (P.debug("Extracting node", r, Q, Q.has(r) && !Q.get(r).externalConnections, !e.parent(r), e.node(r), e.children("D"), " Depth ", t), !Q.has(r)) P.debug("Not a cluster", r, t);
		else if (!Q.get(r).externalConnections && e.children(r) && e.children(r).length > 0) {
			P.debug("Cluster without external connections, without a parent and with children", r, t);
			let n = e.graph().rankdir === "TB" ? "LR" : "TB";
			Q.get(r)?.clusterData?.dir && (n = Q.get(r).clusterData.dir, P.debug("Fixing dir", Q.get(r).clusterData.dir, n));
			let i = new vk({
				multigraph: !0,
				compound: !0
			}).setGraph({
				rankdir: n,
				nodesep: 50,
				ranksep: 50,
				marginx: 8,
				marginy: 8
			}).setDefaultEdgeLabel(function() {
				return {};
			});
			aA(r, e, i, r), e.setNode(r, {
				clusterNode: !0,
				id: r,
				clusterData: Q.get(r).clusterData,
				label: Q.get(r).label,
				graph: i
			});
		} else P.debug("Cluster ** ", r, " **not meeting the criteria !externalConnections:", !Q.get(r).externalConnections, " no parent: ", !e.parent(r), " children ", e.children(r) && e.children(r).length > 0, e.children("D"), t), P.debug(Q);
		n = e.nodes(), P.debug("New list of nodes", n);
		for (let r of n) {
			let n = e.node(r);
			P.debug(" Now next level", r, n), n?.clusterNode && dA(n.graph, t + 1);
		}
	}
}, "extractor"), fA = /* @__PURE__ */ N((e, t) => {
	if (t.length === 0) return [];
	let n = Object.assign([], t);
	return t.forEach((t) => {
		let r = fA(e, e.children(t));
		n = [...n, ...r];
	}), n;
}, "sorter"), pA = /* @__PURE__ */ N((e) => fA(e, e.children()), "sortNodesByHierarchy"), mA = /* @__PURE__ */ N((e, t, n) => {
	let r = e.parent(t);
	for (; r && r !== n;) {
		let t = Q.get(r);
		if (t && !t.externalConnections) return !0;
		r = e.parent(r);
	}
	return !1;
}, "isNodeInExtractableCluster"), hA = /* @__PURE__ */ N((e, t, n) => {
	let r = e.children(t) ?? [];
	for (let i of r) {
		if (i === n || rA(i, n)) continue;
		let r = cA(i, e, t);
		if (r && !mA(e, r, t)) return r;
	}
	return null;
}, "findSafeAnchorNode");
function gA({ prepareLayout: e, measureLayout: t, runLayoutCore: n, paintLayout: r, afterPaint: i, paintOptions: a }) {
	let o = t ?? vA;
	return /* @__PURE__ */ N(async function(t, s, c, l) {
		let u = s.select("g");
		(c?.insertMarkers ?? dS)(u, t.markers, t.type, t.diagramId), _A();
		let d = {
			element: u,
			helpers: c,
			options: l
		};
		d.preparedLayout = await e?.(t, d);
		let f = await o(t, d), p = await n(t, d), m = {
			...d,
			measure: f
		};
		r ? await r(t, m, p) : await yA(t, m, a), await i?.(t, m, p);
	}, "render");
}
function _A() {
	w7(), v9(), i9(), nA();
}
async function vA(e, { element: t }) {
	return await Ek(t, e);
}
async function yA(e, t, n = {}) {
	let { measure: r } = t, { groups: i } = r;
	for (let r of n.getNodes?.(e, t) ?? e.nodes) n.skipNode?.(r, t) || await bA(i, r, t, n);
	let a = SA(e.nodes);
	for (let r of e.edges) CA(r, n) || await wA(i, r, a, e, n, t);
}
async function bA(e, t, n, r) {
	t.clusterNode ? T7(t) : xA(t, n, r) ? await r9(e.clusters, t) : T7(t);
}
function xA(e, t, n) {
	return e.isGroup === !0 && (n.isCluster?.(e, t) ?? !0);
}
function SA(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) n?.id && t.set(n.id, n);
	return t;
}
function CA(e, t) {
	return e.isLayoutOnly || !!t.skipEdge?.(e);
}
async function wA(e, t, n, r, i, a) {
	let o = aS(e.edgePaths, { ...t }, i.clusterDb ?? /* @__PURE__ */ new Map(), r.type, TA(t.start, t, n, a, i), TA(t.end, t, n, a, i), r.diagramId, EA(t, i));
	y9(t) && (g9.has(t.id) || await x9(e.edgeLabels, t), ej(t, o));
}
function TA(e, t, n, r, i) {
	return i.getEdgeNode?.(e, t, r) ?? (e ? n.get(e) ?? {} : {});
}
function EA(e, t) {
	return typeof t.skipIntersect == "function" ? t.skipIntersect(e) : t.skipIntersect ?? !1;
}
function ej(e, t) {
	let n = t?.updatedPath ?? t?.originalPath, { subGraphTitleTotalMargin: r } = b7({ flowchart: _s().flowchart ?? {} });
	if (e.label) {
		let i = g9.get(e.id), a = e.x, o = e.y;
		if (n) {
			let r = s0.calcLabelPosition(n);
			P.debug("Moving label " + e.label + " from (", a, ",", o, ") to (", r.x, ",", r.y, ") abc88"), t?.updatedPath && (a = r.x, o = r.y);
		}
		i.attr("transform", `translate(${a}, ${o + r / 2})`);
	}
	if (e?.startLabelLeft) {
		let t = _9.get(e.id).startLeft, r = e?.x, i = e?.y;
		if (n) {
			let t = s0.calcTerminalLabelPosition(e.arrowTypeStart ? 10 : 0, "start_left", n);
			r = t.x, i = t.y;
		}
		t.attr("transform", `translate(${r}, ${i})`);
	}
	if (e.startLabelRight) {
		let t = _9.get(e.id).startRight, r = e.x, i = e.y;
		if (n) {
			let t = s0.calcTerminalLabelPosition(e.arrowTypeStart ? 10 : 0, "start_right", n);
			r = t.x, i = t.y;
		}
		t.attr("transform", `translate(${r}, ${i})`);
	}
	if (e.endLabelLeft) {
		let t = _9.get(e.id).endLeft, r = e.x, i = e.y;
		if (n) {
			let t = s0.calcTerminalLabelPosition(e.arrowTypeEnd ? 10 : 0, "end_left", n);
			r = t.x, i = t.y;
		}
		t.attr("transform", `translate(${r}, ${i})`);
	}
	if (e.endLabelRight) {
		let t = _9.get(e.id).endRight, r = e.x, i = e.y;
		if (n) {
			let t = s0.calcTerminalLabelPosition(e.arrowTypeEnd ? 10 : 0, "end_right", n);
			r = t.x, i = t.y;
		}
		t.attr("transform", `translate(${r}, ${i})`);
	}
}
// ../../node_modules/.pnpm/mermaid@11.17.2/node_modules/mermaid/dist/chunks/mermaid.core/chunk-LNGE3PJU.mjs
function tj(e) {
	return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
N(gA, "createCommonLayoutRenderer"), N(_A, "clearLayoutRenderState"), N(vA, "defaultMeasureLayout"), N(yA, "paintLayoutData"), N(bA, "paintLayoutNode"), N(xA, "shouldPaintAsCluster"), N(SA, "buildNodeLookup"), N(CA, "shouldSkipPaintEdge"), N(wA, "paintLayoutEdge"), N(TA, "getRenderedNode"), N(EA, "shouldSkipIntersect"), N(ej, "positionRenderedEdgeLabel"), N(tj, "getDefaultExportFromCjs");
var nj = {}, rj = {}, ij = {}, aj;
function oj() {
	if (aj) return ij;
	function e(e) {
		return e == null;
	}
	function t(e) {
		return typeof e == "object" && !!e;
	}
	function n(t) {
		return Array.isArray(t) ? t : e(t) ? [] : [t];
	}
	function r(e, t) {
		if (t) {
			let n = Object.keys(t);
			for (let r = 0, i = n.length; r < i; r += 1) {
				let i = n[r];
				e[i] = t[i];
			}
		}
		return e;
	}
	function i(e, t) {
		let n = "";
		for (let r = 0; r < t; r += 1) n += e;
		return n;
	}
	function a(e) {
		return e === 0 && 1 / e == -1e400;
	}
	return aj = 1, N(e, "isNothing"), N(t, "isObject"), N(n, "toArray"), N(r, "extend"), N(i, "repeat"), N(a, "isNegativeZero"), ij.isNothing = e, ij.isObject = t, ij.toArray = n, ij.repeat = i, ij.isNegativeZero = a, ij.extend = r, ij;
}
N(oj, "requireCommon");
var sj, cj;
function lj() {
	if (cj) return sj;
	function e(e, t) {
		let n = "", r = e.reason || "(unknown reason)";
		return e.mark ? (e.mark.name && (n += "in \"" + e.mark.name + "\" "), n += "(" + (e.mark.line + 1) + ":" + (e.mark.column + 1) + ")", !t && e.mark.snippet && (n += "\n\n" + e.mark.snippet), r + " " + n) : r;
	}
	function t(t, n) {
		Error.call(this), this.name = "YAMLException", this.reason = t, this.mark = n, this.message = e(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = (/* @__PURE__ */ Error()).stack || "";
	}
	return cj = 1, N(e, "formatError"), N(t, "YAMLException2"), t.prototype = Object.create(Error.prototype), t.prototype.constructor = t, t.prototype.toString = /* @__PURE__ */ N(function(t) {
		return this.name + ": " + e(this, t);
	}, "toString"), sj = t;
}
N(lj, "requireException");
var uj, dj;
function fj() {
	if (dj) return uj;
	dj = 1;
	let e = oj();
	function t(e, t, n, r, i) {
		let a = "", o = "", s = Math.floor(i / 2) - 1;
		return r - t > s && (a = " ... ", t = r - s + a.length), n - r > s && (o = " ...", n = r + s - o.length), {
			str: a + e.slice(t, n).replace(/\t/g, "→") + o,
			pos: r - t + a.length
		};
	}
	function n(t, n) {
		return e.repeat(" ", n - t.length) + t;
	}
	function r(r, i) {
		if (i = Object.create(i || null), !r.buffer) return null;
		i.maxLength || (i.maxLength = 79), typeof i.indent != "number" && (i.indent = 1), typeof i.linesBefore != "number" && (i.linesBefore = 3), typeof i.linesAfter != "number" && (i.linesAfter = 2);
		let a = /\r?\n|\r|\0/g, o = [0], s = [], c, l = -1;
		for (; c = a.exec(r.buffer);) s.push(c.index), o.push(c.index + c[0].length), r.position <= c.index && l < 0 && (l = o.length - 2);
		l < 0 && (l = o.length - 1);
		let u = "", d = Math.min(r.line + i.linesAfter, s.length).toString().length, f = i.maxLength - (i.indent + d + 3);
		for (let a = 1; a <= i.linesBefore && !(l - a < 0); a++) {
			let c = t(r.buffer, o[l - a], s[l - a], r.position - (o[l] - o[l - a]), f);
			u = e.repeat(" ", i.indent) + n((r.line - a + 1).toString(), d) + " | " + c.str + "\n" + u;
		}
		let p = t(r.buffer, o[l], s[l], r.position, f);
		u += e.repeat(" ", i.indent) + n((r.line + 1).toString(), d) + " | " + p.str + "\n", u += e.repeat("-", i.indent + d + 3 + p.pos) + "^\n";
		for (let a = 1; a <= i.linesAfter && !(l + a >= s.length); a++) {
			let c = t(r.buffer, o[l + a], s[l + a], r.position - (o[l] - o[l + a]), f);
			u += e.repeat(" ", i.indent) + n((r.line + a + 1).toString(), d) + " | " + c.str + "\n";
		}
		return u.replace(/\n$/, "");
	}
	return N(t, "getLine"), N(n, "padStart"), N(r, "makeSnippet"), uj = r;
}
N(fj, "requireSnippet");
var pj, mj;
function hj() {
	if (mj) return pj;
	mj = 1;
	let e = lj(), t = [
		"kind",
		"multi",
		"resolve",
		"construct",
		"instanceOf",
		"predicate",
		"represent",
		"representName",
		"defaultStyle",
		"styleAliases"
	], n = [
		"scalar",
		"sequence",
		"mapping"
	];
	function r(e) {
		let t = {};
		return e !== null && Object.keys(e).forEach(function(n) {
			e[n].forEach(function(e) {
				t[String(e)] = n;
			});
		}), t;
	}
	function i(i, a) {
		if (a ||= {}, Object.keys(a).forEach(function(n) {
			if (t.indexOf(n) === -1) throw new e("Unknown option \"" + n + "\" is met in definition of \"" + i + "\" YAML type.");
		}), this.options = a, this.tag = i, this.kind = a.kind || null, this.resolve = a.resolve || function() {
			return !0;
		}, this.construct = a.construct || function(e) {
			return e;
		}, this.instanceOf = a.instanceOf || null, this.predicate = a.predicate || null, this.represent = a.represent || null, this.representName = a.representName || null, this.defaultStyle = a.defaultStyle || null, this.multi = a.multi || !1, this.styleAliases = r(a.styleAliases || null), n.indexOf(this.kind) === -1) throw new e("Unknown kind \"" + this.kind + "\" is specified for \"" + i + "\" YAML type.");
	}
	return N(r, "compileStyleAliases"), N(i, "Type2"), pj = i;
}
N(hj, "requireType");
var gj, _j;
function vj() {
	if (_j) return gj;
	_j = 1;
	let e = lj(), t = hj();
	function n(e, t) {
		let n = [];
		return e[t].forEach(function(e) {
			let t = n.length;
			n.forEach(function(n, r) {
				n.tag === e.tag && n.kind === e.kind && n.multi === e.multi && (t = r);
			}), n[t] = e;
		}), n;
	}
	function r() {
		let e = {
			scalar: {},
			sequence: {},
			mapping: {},
			fallback: {},
			multi: {
				scalar: [],
				sequence: [],
				mapping: [],
				fallback: []
			}
		};
		function t(t) {
			t.multi ? (e.multi[t.kind].push(t), e.multi.fallback.push(t)) : e[t.kind][t.tag] = e.fallback[t.tag] = t;
		}
		N(t, "collectType");
		for (let e = 0, n = arguments.length; e < n; e += 1) arguments[e].forEach(t);
		return e;
	}
	function i(e) {
		return this.extend(e);
	}
	return N(n, "compileList"), N(r, "compileMap"), N(i, "Schema2"), i.prototype.extend = /* @__PURE__ */ N(function(a) {
		let o = [], s = [];
		if (a instanceof t) s.push(a);
		else if (Array.isArray(a)) s = s.concat(a);
		else if (a && (Array.isArray(a.implicit) || Array.isArray(a.explicit))) a.implicit && (o = o.concat(a.implicit)), a.explicit && (s = s.concat(a.explicit));
		else throw new e("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
		o.forEach(function(n) {
			if (!(n instanceof t)) throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.");
			if (n.loadKind && n.loadKind !== "scalar") throw new e("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
			if (n.multi) throw new e("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
		}), s.forEach(function(n) {
			if (!(n instanceof t)) throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.");
		});
		let c = Object.create(i.prototype);
		return c.implicit = (this.implicit || []).concat(o), c.explicit = (this.explicit || []).concat(s), c.compiledImplicit = n(c, "implicit"), c.compiledExplicit = n(c, "explicit"), c.compiledTypeMap = r(c.compiledImplicit, c.compiledExplicit), c;
	}, "extend"), gj = i;
}
N(vj, "requireSchema");
var yj, bj;
function xj() {
	return bj ? yj : (bj = 1, yj = new (hj())("tag:yaml.org,2002:str", {
		kind: "scalar",
		construct: /* @__PURE__ */ N(function(e) {
			return e === null ? "" : e;
		}, "construct")
	}));
}
N(xj, "requireStr");
var Sj, Cj;
function wj() {
	return Cj ? Sj : (Cj = 1, Sj = new (hj())("tag:yaml.org,2002:seq", {
		kind: "sequence",
		construct: /* @__PURE__ */ N(function(e) {
			return e === null ? [] : e;
		}, "construct")
	}));
}
N(wj, "requireSeq");
var Tj, Ej;
function eM() {
	return Ej ? Tj : (Ej = 1, Tj = new (hj())("tag:yaml.org,2002:map", {
		kind: "mapping",
		construct: /* @__PURE__ */ N(function(e) {
			return e === null ? {} : e;
		}, "construct")
	}));
}
N(eM, "requireMap");
var tM, nM;
function rM() {
	return nM ? tM : (nM = 1, tM = new (vj())({ explicit: [
		xj(),
		wj(),
		eM()
	] }));
}
N(rM, "requireFailsafe");
var iM, aM;
function oM() {
	if (aM) return iM;
	aM = 1;
	let e = hj();
	function t(e) {
		if (e === null) return !0;
		let t = e.length;
		return t === 1 && e === "~" || t === 4 && (e === "null" || e === "Null" || e === "NULL");
	}
	function n() {
		return null;
	}
	function r(e) {
		return e === null;
	}
	return N(t, "resolveYamlNull"), N(n, "constructYamlNull"), N(r, "isNull"), iM = new e("tag:yaml.org,2002:null", {
		kind: "scalar",
		resolve: t,
		construct: n,
		predicate: r,
		represent: {
			canonical: /* @__PURE__ */ N(function() {
				return "~";
			}, "canonical"),
			lowercase: /* @__PURE__ */ N(function() {
				return "null";
			}, "lowercase"),
			uppercase: /* @__PURE__ */ N(function() {
				return "NULL";
			}, "uppercase"),
			camelcase: /* @__PURE__ */ N(function() {
				return "Null";
			}, "camelcase"),
			empty: /* @__PURE__ */ N(function() {
				return "";
			}, "empty")
		},
		defaultStyle: "lowercase"
	});
}
N(oM, "require_null");
var sM, cM;
function lM() {
	if (cM) return sM;
	cM = 1;
	let e = hj();
	function t(e) {
		if (e === null) return !1;
		let t = e.length;
		return t === 4 && (e === "true" || e === "True" || e === "TRUE") || t === 5 && (e === "false" || e === "False" || e === "FALSE");
	}
	function n(e) {
		return e === "true" || e === "True" || e === "TRUE";
	}
	function r(e) {
		return Object.prototype.toString.call(e) === "[object Boolean]";
	}
	return N(t, "resolveYamlBoolean"), N(n, "constructYamlBoolean"), N(r, "isBoolean"), sM = new e("tag:yaml.org,2002:bool", {
		kind: "scalar",
		resolve: t,
		construct: n,
		predicate: r,
		represent: {
			lowercase: /* @__PURE__ */ N(function(e) {
				return e ? "true" : "false";
			}, "lowercase"),
			uppercase: /* @__PURE__ */ N(function(e) {
				return e ? "TRUE" : "FALSE";
			}, "uppercase"),
			camelcase: /* @__PURE__ */ N(function(e) {
				return e ? "True" : "False";
			}, "camelcase")
		},
		defaultStyle: "lowercase"
	});
}
N(lM, "requireBool");
var uM, dM;
function fM() {
	if (dM) return uM;
	dM = 1;
	let e = oj(), t = hj();
	function n(e) {
		return e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102;
	}
	function r(e) {
		return e >= 48 && e <= 55;
	}
	function i(e) {
		return e >= 48 && e <= 57;
	}
	function a(e) {
		if (e === null) return !1;
		let t = e.length, a = 0, s = !1;
		if (!t) return !1;
		let c = e[a];
		if ((c === "-" || c === "+") && (c = e[++a]), c === "0") {
			if (a + 1 === t) return !0;
			if ((c = e[++a]) === "b") {
				for (a++; a < t; a++) {
					if ((c = e[a]) !== "0" && c !== "1") return !1;
					s = !0;
				}
				return s && isFinite(o(e));
			}
			if (c === "x") {
				for (a++; a < t; a++) {
					if (!n(e.charCodeAt(a))) return !1;
					s = !0;
				}
				return s && isFinite(o(e));
			}
			if (c === "o") {
				for (a++; a < t; a++) {
					if (!r(e.charCodeAt(a))) return !1;
					s = !0;
				}
				return s && isFinite(o(e));
			}
		}
		for (; a < t; a++) {
			if (!i(e.charCodeAt(a))) return !1;
			s = !0;
		}
		return s ? isFinite(o(e)) : !1;
	}
	function o(e) {
		let t = e, n = 1, r = t[0];
		if ((r === "-" || r === "+") && (r === "-" && (n = -1), t = t.slice(1), r = t[0]), t === "0") return 0;
		if (r === "0") {
			if (t[1] === "b") return n * parseInt(t.slice(2), 2);
			if (t[1] === "x") return n * parseInt(t.slice(2), 16);
			if (t[1] === "o") return n * parseInt(t.slice(2), 8);
		}
		return n * parseInt(t, 10);
	}
	function s(e) {
		return o(e);
	}
	function c(t) {
		return Object.prototype.toString.call(t) === "[object Number]" && t % 1 == 0 && !e.isNegativeZero(t);
	}
	return N(n, "isHexCode"), N(r, "isOctCode"), N(i, "isDecCode"), N(a, "resolveYamlInteger"), N(o, "parseYamlInteger"), N(s, "constructYamlInteger"), N(c, "isInteger"), uM = new t("tag:yaml.org,2002:int", {
		kind: "scalar",
		resolve: a,
		construct: s,
		predicate: c,
		represent: {
			binary: /* @__PURE__ */ N(function(e) {
				return e >= 0 ? "0b" + e.toString(2) : "-0b" + e.toString(2).slice(1);
			}, "binary"),
			octal: /* @__PURE__ */ N(function(e) {
				return e >= 0 ? "0o" + e.toString(8) : "-0o" + e.toString(8).slice(1);
			}, "octal"),
			decimal: /* @__PURE__ */ N(function(e) {
				return e.toString(10);
			}, "decimal"),
			hexadecimal: /* @__PURE__ */ N(function(e) {
				return e >= 0 ? "0x" + e.toString(16).toUpperCase() : "-0x" + e.toString(16).toUpperCase().slice(1);
			}, "hexadecimal")
		},
		defaultStyle: "decimal",
		styleAliases: {
			binary: [2, "bin"],
			octal: [8, "oct"],
			decimal: [10, "dec"],
			hexadecimal: [16, "hex"]
		}
	});
}
N(fM, "requireInt");
var pM, mM;
function hM() {
	if (mM) return pM;
	mM = 1;
	let e = oj(), t = hj(), n = /* @__PURE__ */ RegExp("^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), r = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
	function i(e) {
		return e === null || !n.test(e) ? !1 : isFinite(parseFloat(e, 10)) ? !0 : r.test(e);
	}
	function a(e) {
		let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
		return "+-".indexOf(t[0]) >= 0 && (t = t.slice(1)), t === ".inf" ? n === 1 ? 1e400 : -1e400 : t === ".nan" ? NaN : n * parseFloat(t, 10);
	}
	N(i, "resolveYamlFloat"), N(a, "constructYamlFloat");
	let o = /^[-+]?[0-9]+e/;
	function s(t, n) {
		if (isNaN(t)) switch (n) {
			case "lowercase": return ".nan";
			case "uppercase": return ".NAN";
			case "camelcase": return ".NaN";
		}
		else if (t === 1e400) switch (n) {
			case "lowercase": return ".inf";
			case "uppercase": return ".INF";
			case "camelcase": return ".Inf";
		}
		else if (t === -1e400) switch (n) {
			case "lowercase": return "-.inf";
			case "uppercase": return "-.INF";
			case "camelcase": return "-.Inf";
		}
		else if (e.isNegativeZero(t)) return "-0.0";
		let r = t.toString(10);
		return o.test(r) ? r.replace("e", ".e") : r;
	}
	function c(t) {
		return Object.prototype.toString.call(t) === "[object Number]" && (t % 1 != 0 || e.isNegativeZero(t));
	}
	return N(s, "representYamlFloat"), N(c, "isFloat"), pM = new t("tag:yaml.org,2002:float", {
		kind: "scalar",
		resolve: i,
		construct: a,
		predicate: c,
		represent: s,
		defaultStyle: "lowercase"
	});
}
N(hM, "requireFloat");
var gM, _M;
function vM() {
	return _M ? gM : (_M = 1, gM = rM().extend({ implicit: [
		oM(),
		lM(),
		fM(),
		hM()
	] }));
}
N(vM, "requireJson");
var yM, bM;
function xM() {
	return bM ? yM : (bM = 1, yM = vM());
}
N(xM, "requireCore");
var SM, CM;
function wM() {
	if (CM) return SM;
	CM = 1;
	let e = hj(), t = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), n = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
	function r(e) {
		return e === null ? !1 : t.exec(e) !== null || n.exec(e) !== null;
	}
	function i(e) {
		let r = 0, i = null, a = t.exec(e);
		if (a === null && (a = n.exec(e)), a === null) throw Error("Date resolve error");
		let o = +a[1], s = a[2] - 1, c = +a[3];
		if (!a[4]) return new Date(Date.UTC(o, s, c));
		let l = +a[4], u = +a[5], d = +a[6];
		if (a[7]) {
			for (r = a[7].slice(0, 3); r.length < 3;) r += "0";
			r = +r;
		}
		if (a[9]) {
			let e = +a[10], t = +(a[11] || 0);
			i = (e * 60 + t) * 6e4, a[9] === "-" && (i = -i);
		}
		let f = new Date(Date.UTC(o, s, c, l, u, d, r));
		return i && f.setTime(f.getTime() - i), f;
	}
	function a(e) {
		return e.toISOString();
	}
	return N(r, "resolveYamlTimestamp"), N(i, "constructYamlTimestamp"), N(a, "representYamlTimestamp"), SM = new e("tag:yaml.org,2002:timestamp", {
		kind: "scalar",
		resolve: r,
		construct: i,
		instanceOf: Date,
		represent: a
	});
}
N(wM, "requireTimestamp");
var TM, EM;
function eN() {
	if (EM) return TM;
	EM = 1;
	let e = hj();
	function t(e) {
		return e === "<<" || e === null;
	}
	return N(t, "resolveYamlMerge"), TM = new e("tag:yaml.org,2002:merge", {
		kind: "scalar",
		resolve: t
	});
}
N(eN, "requireMerge");
var tN, nN;
function rN() {
	if (nN) return tN;
	nN = 1;
	let e = hj();
	function t(e) {
		if (e === null) return !1;
		let t = 0, n = e.length;
		for (let r = 0; r < n; r++) {
			let n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r".indexOf(e.charAt(r));
			if (!(n > 64)) {
				if (n < 0) return !1;
				t += 6;
			}
		}
		return t % 8 == 0;
	}
	function n(e) {
		let t = e.replace(/[\r\n=]/g, ""), n = t.length, r = 0, i = [];
		for (let e = 0; e < n; e++) e % 4 == 0 && e && (i.push(r >> 16 & 255), i.push(r >> 8 & 255), i.push(r & 255)), r = r << 6 | "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r".indexOf(t.charAt(e));
		let a = n % 4 * 6;
		return a === 0 ? (i.push(r >> 16 & 255), i.push(r >> 8 & 255), i.push(r & 255)) : a === 18 ? (i.push(r >> 10 & 255), i.push(r >> 2 & 255)) : a === 12 && i.push(r >> 4 & 255), new Uint8Array(i);
	}
	function r(e) {
		let t = "", n = 0, r = e.length, i = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r";
		for (let a = 0; a < r; a++) a % 3 == 0 && a && (t += i[n >> 18 & 63], t += i[n >> 12 & 63], t += i[n >> 6 & 63], t += i[n & 63]), n = (n << 8) + e[a];
		let a = r % 3;
		return a === 0 ? (t += i[n >> 18 & 63], t += i[n >> 12 & 63], t += i[n >> 6 & 63], t += i[n & 63]) : a === 2 ? (t += i[n >> 10 & 63], t += i[n >> 4 & 63], t += i[n << 2 & 63], t += i[64]) : a === 1 && (t += i[n >> 2 & 63], t += i[n << 4 & 63], t += i[64], t += i[64]), t;
	}
	function i(e) {
		return Object.prototype.toString.call(e) === "[object Uint8Array]";
	}
	return N(t, "resolveYamlBinary"), N(n, "constructYamlBinary"), N(r, "representYamlBinary"), N(i, "isBinary"), tN = new e("tag:yaml.org,2002:binary", {
		kind: "scalar",
		resolve: t,
		construct: n,
		predicate: i,
		represent: r
	});
}
N(rN, "requireBinary");
var iN, aN;
function oN() {
	if (aN) return iN;
	aN = 1;
	let e = hj(), t = Object.prototype.hasOwnProperty, n = Object.prototype.toString;
	function r(e) {
		if (e === null) return !0;
		let r = [];
		for (let i = 0, a = e.length; i < a; i += 1) {
			let a = e[i], o = !1, s;
			if (n.call(a) !== "[object Object]") return !1;
			for (s in a) if (t.call(a, s)) {
				if (!o) o = !0;
				else return !1;
			}
			if (!o) return !1;
			if (r.indexOf(s) === -1) r.push(s);
			else return !1;
		}
		return !0;
	}
	function i(e) {
		return e === null ? [] : e;
	}
	return N(r, "resolveYamlOmap"), N(i, "constructYamlOmap"), iN = new e("tag:yaml.org,2002:omap", {
		kind: "sequence",
		resolve: r,
		construct: i
	});
}
N(oN, "requireOmap");
var sN, cN;
function lN() {
	if (cN) return sN;
	cN = 1;
	let e = hj(), t = Object.prototype.toString;
	function n(e) {
		if (e === null) return !0;
		let n = Array(e.length);
		for (let r = 0, i = e.length; r < i; r += 1) {
			let i = e[r];
			if (t.call(i) !== "[object Object]") return !1;
			let a = Object.keys(i);
			if (a.length !== 1) return !1;
			n[r] = [a[0], i[a[0]]];
		}
		return !0;
	}
	function r(e) {
		if (e === null) return [];
		let t = Array(e.length);
		for (let n = 0, r = e.length; n < r; n += 1) {
			let r = e[n], i = Object.keys(r);
			t[n] = [i[0], r[i[0]]];
		}
		return t;
	}
	return N(n, "resolveYamlPairs"), N(r, "constructYamlPairs"), sN = new e("tag:yaml.org,2002:pairs", {
		kind: "sequence",
		resolve: n,
		construct: r
	});
}
N(lN, "requirePairs");
var uN, dN;
function fN() {
	if (dN) return uN;
	dN = 1;
	let e = hj(), t = Object.prototype.hasOwnProperty;
	function n(e) {
		if (e === null) return !0;
		for (let n in e) if (t.call(e, n) && e[n] !== null) return !1;
		return !0;
	}
	function r(e) {
		return e === null ? {} : e;
	}
	return N(n, "resolveYamlSet"), N(r, "constructYamlSet"), uN = new e("tag:yaml.org,2002:set", {
		kind: "mapping",
		resolve: n,
		construct: r
	});
}
N(fN, "requireSet");
var pN, mN;
function hN() {
	return mN ? pN : (mN = 1, pN = xM().extend({
		implicit: [wM(), eN()],
		explicit: [
			rN(),
			oN(),
			lN(),
			fN()
		]
	}));
}
N(hN, "require_default");
var gN;
function _N() {
	if (gN) return rj;
	gN = 1;
	let e = oj(), t = lj(), n = fj(), r = hN(), i = Object.prototype.hasOwnProperty, a = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, o = /[\x85\u2028\u2029]/, s = /[,\[\]{}]/, c = /^(?:!|!!|![0-9A-Za-z-]+!)$/, l = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
	function u(e) {
		return Object.prototype.toString.call(e);
	}
	function d(e) {
		return e === 10 || e === 13;
	}
	function f(e) {
		return e === 9 || e === 32;
	}
	function p(e) {
		return e === 9 || e === 32 || e === 10 || e === 13;
	}
	function m(e) {
		return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
	}
	function h(e) {
		if (e >= 48 && e <= 57) return e - 48;
		let t = e | 32;
		return t >= 97 && t <= 102 ? t - 97 + 10 : -1;
	}
	function g(e) {
		return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
	}
	function _(e) {
		return e >= 48 && e <= 57 ? e - 48 : -1;
	}
	function v(e) {
		switch (e) {
			case 48: return "\0";
			case 97: return "\x07";
			case 98: return "\b";
			case 116:
			case 9: return "	";
			case 110: return "\n";
			case 118: return "\v";
			case 102: return "\f";
			case 114: return "\r";
			case 101: return "\x1B";
			case 32: return " ";
			case 34: return "\"";
			case 47: return "/";
			case 92: return "\\";
			case 78: return "";
			case 95: return "\xA0";
			case 76: return "\u2028";
			case 80: return "\u2029";
			default: return "";
		}
	}
	function y(e) {
		return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode((e - 65536 >> 10) + 55296, (e - 65536 & 1023) + 56320);
	}
	function b(e, t, n) {
		t === "__proto__" ? Object.defineProperty(e, t, {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			value: n
		}) : e[t] = n;
	}
	N(u, "_class"), N(d, "isEol"), N(f, "isWhiteSpace"), N(p, "isWsOrEol"), N(m, "isFlowIndicator"), N(h, "fromHexCode"), N(g, "escapedHexLen"), N(_, "fromDecimalCode"), N(v, "simpleEscapeSequence"), N(y, "charFromCodepoint"), N(b, "setProperty");
	let x = Array(256), S = Array(256);
	for (let e = 0; e < 256; e++) x[e] = +!!v(e), S[e] = v(e);
	function C(e, t) {
		this.input = e, this.filename = t.filename || null, this.schema = t.schema || r, this.onWarning = t.onWarning || null, this.legacy = t.legacy || !1, this.json = t.json || !1, this.listener = t.listener || null, this.maxDepth = typeof t.maxDepth == "number" ? t.maxDepth : 100, this.maxTotalMergeKeys = typeof t.maxTotalMergeKeys == "number" ? t.maxTotalMergeKeys : 1e4, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = e.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.depth = 0, this.totalMergeKeys = 0, this.firstTabInLine = -1, this.documents = [], this.anchorMapTransactions = [];
	}
	function w(e, r) {
		let i = {
			name: e.filename,
			buffer: e.input.slice(0, -1),
			position: e.position,
			line: e.line,
			column: e.position - e.lineStart
		};
		return i.snippet = n(i), new t(r, i);
	}
	function T(e, t) {
		throw w(e, t);
	}
	function E(e, t) {
		e.onWarning && e.onWarning.call(null, w(e, t));
	}
	function D(e, t, n) {
		let r = e.anchorMapTransactions;
		if (r.length !== 0) {
			let n = r[r.length - 1];
			i.call(n, t) || (n[t] = {
				existed: i.call(e.anchorMap, t),
				value: e.anchorMap[t]
			});
		}
		e.anchorMap[t] = n;
	}
	function O(e) {
		e.anchorMapTransactions.push(/* @__PURE__ */ Object.create(null));
	}
	function k(e) {
		let t = e.anchorMapTransactions.pop(), n = e.anchorMapTransactions;
		if (n.length === 0) return;
		let r = n[n.length - 1], a = Object.keys(t);
		for (let e = 0, n = a.length; e < n; e += 1) {
			let n = a[e];
			i.call(r, n) || (r[n] = t[n]);
		}
	}
	function ee(e) {
		let t = e.anchorMapTransactions.pop(), n = Object.keys(t);
		for (let r = n.length - 1; r >= 0; --r) {
			let i = t[n[r]];
			i.existed ? e.anchorMap[n[r]] = i.value : delete e.anchorMap[n[r]];
		}
	}
	function te(e) {
		return {
			position: e.position,
			line: e.line,
			lineStart: e.lineStart,
			lineIndent: e.lineIndent,
			firstTabInLine: e.firstTabInLine,
			tag: e.tag,
			anchor: e.anchor,
			kind: e.kind,
			result: e.result
		};
	}
	function ne(e, t) {
		e.position = t.position, e.line = t.line, e.lineStart = t.lineStart, e.lineIndent = t.lineIndent, e.firstTabInLine = t.firstTabInLine, e.tag = t.tag, e.anchor = t.anchor, e.kind = t.kind, e.result = t.result;
	}
	N(C, "State"), N(w, "generateError"), N(T, "throwError"), N(E, "throwWarning"), N(D, "storeAnchor"), N(O, "beginAnchorTransaction"), N(k, "commitAnchorTransaction"), N(ee, "rollbackAnchorTransaction"), N(te, "snapshotState"), N(ne, "restoreState");
	let re = {
		YAML: /* @__PURE__ */ N(function(e, t, n) {
			e.version !== null && T(e, "duplication of %YAML directive"), n.length !== 1 && T(e, "YAML directive accepts exactly one argument");
			let r = /^([0-9]+)\.([0-9]+)$/.exec(n[0]);
			r === null && T(e, "ill-formed argument of the YAML directive");
			let i = parseInt(r[1], 10), a = parseInt(r[2], 10);
			i !== 1 && T(e, "unacceptable YAML version of the document"), e.version = n[0], e.checkLineBreaks = a < 2, a !== 1 && a !== 2 && E(e, "unsupported YAML version of the document");
		}, "handleYamlDirective"),
		TAG: /* @__PURE__ */ N(function(e, t, n) {
			let r;
			n.length !== 2 && T(e, "TAG directive accepts exactly two arguments");
			let a = n[0];
			r = n[1], c.test(a) || T(e, "ill-formed tag handle (first argument) of the TAG directive"), i.call(e.tagMap, a) && T(e, "there is a previously declared suffix for \"" + a + "\" tag handle"), l.test(r) || T(e, "ill-formed tag prefix (second argument) of the TAG directive");
			try {
				r = decodeURIComponent(r);
			} catch {
				T(e, "tag prefix is malformed: " + r);
			}
			e.tagMap[a] = r;
		}, "handleTagDirective")
	};
	function A(e, t, n, r) {
		if (t < n) {
			let i = e.input.slice(t, n);
			if (r) for (let t = 0, n = i.length; t < n; t += 1) {
				let n = i.charCodeAt(t);
				n === 9 || n >= 32 && n <= 1114111 || T(e, "expected valid JSON character");
			}
			else a.test(i) && T(e, "the stream contains non-printable characters");
			e.result += i;
		}
	}
	function ie(t, n, r, a) {
		e.isObject(r) || T(t, "cannot merge mappings; the provided source object is unacceptable");
		let o = Object.keys(r);
		for (let e = 0, s = o.length; e < s; e += 1) {
			let s = o[e];
			t.maxTotalMergeKeys !== -1 && ++t.totalMergeKeys > t.maxTotalMergeKeys && T(t, "merge keys exceeded maxTotalMergeKeys (" + t.maxTotalMergeKeys + ")"), i.call(n, s) || (b(n, s, r[s]), a[s] = !0);
		}
	}
	function ae(e, t, n, r, a, o, s, c, l) {
		if (Array.isArray(a)) {
			a = Array.prototype.slice.call(a);
			for (let t = 0, n = a.length; t < n; t += 1) Array.isArray(a[t]) && T(e, "nested arrays are not supported inside keys"), typeof a == "object" && u(a[t]) === "[object Object]" && (a[t] = "[object Object]");
		}
		if (typeof a == "object" && u(a) === "[object Object]" && (a = "[object Object]"), a = String(a), t === null && (t = {}), r === "tag:yaml.org,2002:merge") {
			if (Array.isArray(o)) for (let r = 0, i = o.length; r < i; r += 1) ie(e, t, o[r], n);
			else ie(e, t, o, n);
		} else !e.json && !i.call(n, a) && i.call(t, a) && (e.line = s || e.line, e.lineStart = c || e.lineStart, e.position = l || e.position, T(e, "duplicated mapping key")), b(t, a, o), delete n[a];
		return t;
	}
	function oe(e) {
		let t = e.input.charCodeAt(e.position);
		t === 10 ? e.position++ : t === 13 ? (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++) : T(e, "a line break is expected"), e.line += 1, e.lineStart = e.position, e.firstTabInLine = -1;
	}
	function j(e, t, n) {
		let r = 0, i = e.input.charCodeAt(e.position);
		for (; i !== 0;) {
			for (; f(i);) i === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position), i = e.input.charCodeAt(++e.position);
			if (t && i === 35) do
				i = e.input.charCodeAt(++e.position);
			while (i !== 10 && i !== 13 && i !== 0);
			if (d(i)) for (oe(e), i = e.input.charCodeAt(e.position), r++, e.lineIndent = 0; i === 32;) e.lineIndent++, i = e.input.charCodeAt(++e.position);
			else break;
		}
		return n !== -1 && r !== 0 && e.lineIndent < n && E(e, "deficient indentation"), r;
	}
	function se(e) {
		let t = e.position, n = e.input.charCodeAt(t);
		return !!((n === 45 || n === 46) && n === e.input.charCodeAt(t + 1) && n === e.input.charCodeAt(t + 2) && (t += 3, (n = e.input.charCodeAt(t)) === 0 || p(n)));
	}
	function ce(t, n) {
		n === 1 ? t.result += " " : n > 1 && (t.result += e.repeat("\n", n - 1));
	}
	function le(e, t, n) {
		let r, i, a, o, s, c, l = e.kind, u = e.result, h = e.input.charCodeAt(e.position);
		if (p(h) || m(h) || h === 35 || h === 38 || h === 42 || h === 33 || h === 124 || h === 62 || h === 39 || h === 34 || h === 37 || h === 64 || h === 96) return !1;
		if (h === 63 || h === 45) {
			let t = e.input.charCodeAt(e.position + 1);
			if (p(t) || n && m(t)) return !1;
		}
		for (e.kind = "scalar", e.result = "", r = i = e.position, a = !1; h !== 0;) {
			if (h === 58) {
				let t = e.input.charCodeAt(e.position + 1);
				if (p(t) || n && m(t)) break;
			} else if (h === 35) {
				if (p(e.input.charCodeAt(e.position - 1))) break;
			} else if (e.position === e.lineStart && se(e) || n && m(h)) break;
			else if (d(h)) {
				if (o = e.line, s = e.lineStart, c = e.lineIndent, j(e, !1, -1), e.lineIndent >= t) {
					a = !0, h = e.input.charCodeAt(e.position);
					continue;
				}
				e.position = i, e.line = o, e.lineStart = s, e.lineIndent = c;
				break;
			}
			a &&= (A(e, r, i, !1), ce(e, e.line - o), r = i = e.position, !1), f(h) || (i = e.position + 1), h = e.input.charCodeAt(++e.position);
		}
		return A(e, r, i, !1), e.result ? !0 : (e.kind = l, e.result = u, !1);
	}
	function ue(e, t) {
		let n, r, i = e.input.charCodeAt(e.position);
		if (i !== 39) return !1;
		for (e.kind = "scalar", e.result = "", e.position++, n = r = e.position; (i = e.input.charCodeAt(e.position)) !== 0;) if (i === 39) {
			if (A(e, n, e.position, !0), (i = e.input.charCodeAt(++e.position)) === 39) n = e.position, e.position++, r = e.position;
			else return !0;
		} else d(i) ? (A(e, n, r, !0), ce(e, j(e, !1, t)), n = r = e.position) : e.position === e.lineStart && se(e) ? T(e, "unexpected end of the document within a single quoted scalar") : (e.position++, f(i) || (r = e.position));
		T(e, "unexpected end of the stream within a single quoted scalar");
	}
	function de(e, t) {
		let n, r, i, a = e.input.charCodeAt(e.position);
		if (a !== 34) return !1;
		for (e.kind = "scalar", e.result = "", e.position++, n = r = e.position; (a = e.input.charCodeAt(e.position)) !== 0;) if (a === 34) return A(e, n, e.position, !0), e.position++, !0;
		else if (a === 92) {
			if (A(e, n, e.position, !0), a = e.input.charCodeAt(++e.position), d(a)) j(e, !1, t);
			else if (a < 256 && x[a]) e.result += S[a], e.position++;
			else if ((i = g(a)) > 0) {
				let t = i, n = 0;
				for (; t > 0; t--) a = e.input.charCodeAt(++e.position), (i = h(a)) >= 0 ? n = (n << 4) + i : T(e, "expected hexadecimal character");
				e.result += y(n), e.position++;
			} else T(e, "unknown escape sequence");
			n = r = e.position;
		} else d(a) ? (A(e, n, r, !0), ce(e, j(e, !1, t)), n = r = e.position) : e.position === e.lineStart && se(e) ? T(e, "unexpected end of the document within a double quoted scalar") : (e.position++, f(a) || (r = e.position));
		T(e, "unexpected end of the stream within a double quoted scalar");
	}
	function fe(e, t) {
		let n = !0, r, i, a, o = e.tag, s, c = e.anchor, l, u, d, f, m = /* @__PURE__ */ Object.create(null), h, g, _, v = e.input.charCodeAt(e.position);
		if (v === 91) l = 93, f = !1, s = [];
		else if (v === 123) l = 125, f = !0, s = {};
		else return !1;
		for (e.anchor !== null && D(e, e.anchor, s), v = e.input.charCodeAt(++e.position); v !== 0;) {
			if (j(e, !0, t), (v = e.input.charCodeAt(e.position)) === l) return e.position++, e.tag = o, e.anchor = c, e.kind = f ? "mapping" : "sequence", e.result = s, !0;
			n ? v === 44 && T(e, "expected the node content, but found ','") : T(e, "missed comma between flow collection entries"), g = h = _ = null, u = d = !1, v === 63 && p(e.input.charCodeAt(e.position + 1)) && (u = d = !0, e.position++, j(e, !0, t)), r = e.line, i = e.lineStart, a = e.position, be(e, t, 1, !1, !0), g = e.tag, h = e.result, j(e, !0, t), v = e.input.charCodeAt(e.position), (d || e.line === r) && v === 58 && (u = !0, v = e.input.charCodeAt(++e.position), j(e, !0, t), be(e, t, 1, !1, !0), _ = e.result), f ? ae(e, s, m, g, h, _, r, i, a) : u ? s.push(ae(e, null, m, g, h, _, r, i, a)) : s.push(h), j(e, !0, t), (v = e.input.charCodeAt(e.position)) === 44 ? (n = !0, v = e.input.charCodeAt(++e.position)) : n = !1;
		}
		T(e, "unexpected end of the stream within a flow collection");
	}
	function pe(t, n) {
		let r, i = 1, a = !1, o = !1, s = n, c = 0, l = !1, u, p = t.input.charCodeAt(t.position);
		if (p === 124) r = !1;
		else if (p === 62) r = !0;
		else return !1;
		for (t.kind = "scalar", t.result = ""; p !== 0;) if ((p = t.input.charCodeAt(++t.position)) === 43 || p === 45) i === 1 ? i = p === 43 ? 3 : 2 : T(t, "repeat of a chomping mode identifier");
		else if ((u = _(p)) >= 0) u === 0 ? T(t, "bad explicit indentation width of a block scalar; it cannot be less than one") : o ? T(t, "repeat of an indentation width identifier") : (s = n + u - 1, o = !0);
		else break;
		if (f(p)) {
			do
				p = t.input.charCodeAt(++t.position);
			while (f(p));
			if (p === 35) do
				p = t.input.charCodeAt(++t.position);
			while (!d(p) && p !== 0);
		}
		for (; p !== 0;) {
			for (oe(t), t.lineIndent = 0, p = t.input.charCodeAt(t.position); (!o || t.lineIndent < s) && p === 32;) t.lineIndent++, p = t.input.charCodeAt(++t.position);
			if (!o && t.lineIndent > s && (s = t.lineIndent), d(p)) {
				c++;
				continue;
			}
			if (!o && s === 0 && T(t, "missing indentation for block scalar"), t.lineIndent < s) {
				i === 3 ? t.result += e.repeat("\n", a ? 1 + c : c) : i === 1 && a && (t.result += "\n");
				break;
			}
			r ? f(p) ? (l = !0, t.result += e.repeat("\n", a ? 1 + c : c)) : l ? (l = !1, t.result += e.repeat("\n", c + 1)) : c === 0 ? a && (t.result += " ") : t.result += e.repeat("\n", c) : t.result += e.repeat("\n", a ? 1 + c : c), o = a = !0, c = 0;
			let n = t.position;
			for (; !d(p) && p !== 0;) p = t.input.charCodeAt(++t.position);
			A(t, n, t.position, !1);
		}
		return !0;
	}
	function me(e, t) {
		let n = e.tag, r = e.anchor, i = [], a = !1;
		if (e.firstTabInLine !== -1) return !1;
		e.anchor !== null && D(e, e.anchor, i);
		let o = e.input.charCodeAt(e.position);
		for (; o !== 0 && (e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, T(e, "tab characters must not be used in indentation")), o === 45 && p(e.input.charCodeAt(e.position + 1)));) {
			if (a = !0, e.position++, j(e, !0, -1) && e.lineIndent <= t) {
				i.push(null), o = e.input.charCodeAt(e.position);
				continue;
			}
			let n = e.line;
			if (be(e, t, 3, !1, !0), i.push(e.result), j(e, !0, -1), o = e.input.charCodeAt(e.position), (e.line === n || e.lineIndent > t) && o !== 0) T(e, "bad indentation of a sequence entry");
			else if (e.lineIndent < t) break;
		}
		return a ? (e.tag = n, e.anchor = r, e.kind = "sequence", e.result = i, !0) : !1;
	}
	function he(e, t, n) {
		let r, i, a, o, s = e.tag, c = e.anchor, l = {}, u = /* @__PURE__ */ Object.create(null), d = null, m = null, h = null, g = !1, _ = !1;
		if (e.firstTabInLine !== -1) return !1;
		e.anchor !== null && D(e, e.anchor, l);
		let v = e.input.charCodeAt(e.position);
		for (; v !== 0;) {
			!g && e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, T(e, "tab characters must not be used in indentation"));
			let y = e.input.charCodeAt(e.position + 1), b = e.line;
			if ((v === 63 || v === 58) && p(y)) v === 63 ? (g && (ae(e, l, u, d, m, null, i, a, o), d = m = h = null), r = g = _ = !0) : g ? (g = !1, r = !0) : T(e, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), e.position += 1, v = y;
			else {
				if (i = e.line, a = e.lineStart, o = e.position, !be(e, n, 2, !1, !0)) break;
				if (e.line === b) {
					for (v = e.input.charCodeAt(e.position); f(v);) v = e.input.charCodeAt(++e.position);
					if (v === 58) v = e.input.charCodeAt(++e.position), p(v) || T(e, "a whitespace character is expected after the key-value separator within a block mapping"), g && (ae(e, l, u, d, m, null, i, a, o), d = m = h = null), _ = !0, r = g = !1, d = e.tag, m = e.result;
					else if (_) T(e, "can not read an implicit mapping pair; a colon is missed");
					else return e.tag = s, e.anchor = c, !0;
				} else if (_) T(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
				else return e.tag = s, e.anchor = c, !0;
			}
			if ((e.line === b || e.lineIndent > t) && (g && (i = e.line, a = e.lineStart, o = e.position), be(e, t, 4, !0, r) && (g ? m = e.result : h = e.result), g || (ae(e, l, u, d, m, h, i, a, o), d = m = h = null), j(e, !0, -1), v = e.input.charCodeAt(e.position)), (e.line === b || e.lineIndent > t) && v !== 0) T(e, "bad indentation of a mapping entry");
			else if (e.lineIndent < t) break;
		}
		return g && ae(e, l, u, d, m, null, i, a, o), _ && (e.tag = s, e.anchor = c, e.kind = "mapping", e.result = l), _;
	}
	function ge(e) {
		let t = !1, n = !1, r, a, o = e.input.charCodeAt(e.position);
		if (o !== 33) return !1;
		e.tag !== null && T(e, "duplication of a tag property"), (o = e.input.charCodeAt(++e.position)) === 60 ? (t = !0, o = e.input.charCodeAt(++e.position)) : o === 33 ? (n = !0, r = "!!", o = e.input.charCodeAt(++e.position)) : r = "!";
		let u = e.position;
		if (t) {
			do
				o = e.input.charCodeAt(++e.position);
			while (o !== 0 && o !== 62);
			e.position < e.length ? (a = e.input.slice(u, e.position), o = e.input.charCodeAt(++e.position)) : T(e, "unexpected end of the stream within a verbatim tag");
		} else {
			for (; o !== 0 && !p(o);) o === 33 && (n ? T(e, "tag suffix cannot contain exclamation marks") : (r = e.input.slice(u - 1, e.position + 1), c.test(r) || T(e, "named tag handle cannot contain such characters"), n = !0, u = e.position + 1)), o = e.input.charCodeAt(++e.position);
			a = e.input.slice(u, e.position), s.test(a) && T(e, "tag suffix cannot contain flow indicator characters");
		}
		a && !l.test(a) && T(e, "tag name cannot contain such characters: " + a);
		try {
			a = decodeURIComponent(a);
		} catch {
			T(e, "tag name is malformed: " + a);
		}
		return t ? e.tag = a : i.call(e.tagMap, r) ? e.tag = e.tagMap[r] + a : r === "!" ? e.tag = "!" + a : r === "!!" ? e.tag = "tag:yaml.org,2002:" + a : T(e, "undeclared tag handle \"" + r + "\""), !0;
	}
	function _e(e) {
		let t = e.input.charCodeAt(e.position);
		if (t !== 38) return !1;
		e.anchor !== null && T(e, "duplication of an anchor property"), t = e.input.charCodeAt(++e.position);
		let n = e.position;
		for (; t !== 0 && !p(t) && !m(t);) t = e.input.charCodeAt(++e.position);
		return e.position === n && T(e, "name of an anchor node must contain at least one character"), e.anchor = e.input.slice(n, e.position), !0;
	}
	function ve(e) {
		let t = e.input.charCodeAt(e.position);
		if (t !== 42) return !1;
		t = e.input.charCodeAt(++e.position);
		let n = e.position;
		for (; t !== 0 && !p(t) && !m(t);) t = e.input.charCodeAt(++e.position);
		e.position === n && T(e, "name of an alias node must contain at least one character");
		let r = e.input.slice(n, e.position);
		return i.call(e.anchorMap, r) || T(e, "unidentified alias \"" + r + "\""), e.result = e.anchorMap[r], j(e, !0, -1), !0;
	}
	function ye(e, t, n, r) {
		let i = te(e);
		return O(e), ne(e, t), e.tag = null, e.anchor = null, e.kind = null, e.result = null, he(e, n, r) && e.kind === "mapping" ? (k(e), !0) : (ee(e), ne(e, i), !1);
	}
	function be(e, t, n, r, a) {
		let o, s, c = 1, l = !1, u = !1, d = null, f, p, m;
		e.depth >= e.maxDepth && T(e, "nesting exceeded maxDepth (" + e.maxDepth + ")"), e.depth += 1, e.listener !== null && e.listener("open", e), e.tag = null, e.anchor = null, e.kind = null, e.result = null;
		let h = o = s = n === 4 || n === 3;
		if (r && j(e, !0, -1) && (l = !0, e.lineIndent > t ? c = 1 : e.lineIndent === t ? c = 0 : e.lineIndent < t && (c = -1)), c === 1) for (;;) {
			let n = e.input.charCodeAt(e.position), r = te(e);
			if (l && (n === 33 && e.tag !== null || n === 38 && e.anchor !== null) || !ge(e) && !_e(e)) break;
			d === null && (d = r), j(e, !0, -1) ? (l = !0, s = h, e.lineIndent > t ? c = 1 : e.lineIndent === t ? c = 0 : e.lineIndent < t && (c = -1)) : s = !1;
		}
		if (s &&= l || a, c === 1 || n === 4) {
			if (p = n === 1 || n === 2 ? t : t + 1, m = e.position - e.lineStart, c === 1) {
				if (s && (me(e, m) || he(e, m, p)) || fe(e, p)) u = !0;
				else {
					let t = e.input.charCodeAt(e.position);
					d !== null && h && !s && t !== 124 && t !== 62 && ye(e, d, d.position - d.lineStart, p) || o && pe(e, p) || ue(e, p) || de(e, p) ? u = !0 : ve(e) ? (u = !0, (e.tag !== null || e.anchor !== null) && T(e, "alias node should not have any properties")) : le(e, p, n === 1) && (u = !0, e.tag === null && (e.tag = "?")), e.anchor !== null && D(e, e.anchor, e.result);
				}
			} else c === 0 && (u = s && me(e, m));
		}
		if (e.tag === null) e.anchor !== null && D(e, e.anchor, e.result);
		else if (e.tag === "?") {
			e.result !== null && e.kind !== "scalar" && T(e, "unacceptable node kind for !<?> tag; it should be \"scalar\", not \"" + e.kind + "\"");
			for (let t = 0, n = e.implicitTypes.length; t < n; t += 1) if ((f = e.implicitTypes[t]).resolve(e.result)) {
				e.result = f.construct(e.result), e.tag = f.tag, e.anchor !== null && D(e, e.anchor, e.result);
				break;
			}
		} else if (e.tag !== "!") {
			if (i.call(e.typeMap[e.kind || "fallback"], e.tag)) f = e.typeMap[e.kind || "fallback"][e.tag];
			else {
				f = null;
				let t = e.typeMap.multi[e.kind || "fallback"];
				for (let n = 0, r = t.length; n < r; n += 1) if (e.tag.slice(0, t[n].tag.length) === t[n].tag) {
					f = t[n];
					break;
				}
			}
			f || T(e, "unknown tag !<" + e.tag + ">"), e.result !== null && f.kind !== e.kind && T(e, "unacceptable node kind for !<" + e.tag + "> tag; it should be \"" + f.kind + "\", not \"" + e.kind + "\""), f.resolve(e.result, e.tag) ? (e.result = f.construct(e.result, e.tag), e.anchor !== null && D(e, e.anchor, e.result)) : T(e, "cannot resolve a node with !<" + e.tag + "> explicit tag");
		}
		return e.listener !== null && e.listener("close", e), --e.depth, e.tag !== null || e.anchor !== null || u;
	}
	function xe(e) {
		let t = e.position, n = !1, r;
		for (e.version = null, e.checkLineBreaks = e.legacy, e.tagMap = /* @__PURE__ */ Object.create(null), e.anchorMap = /* @__PURE__ */ Object.create(null); (r = e.input.charCodeAt(e.position)) !== 0 && (j(e, !0, -1), r = e.input.charCodeAt(e.position), !(e.lineIndent > 0 || r !== 37));) {
			n = !0, r = e.input.charCodeAt(++e.position);
			let t = e.position;
			for (; r !== 0 && !p(r);) r = e.input.charCodeAt(++e.position);
			let a = e.input.slice(t, e.position), o = [];
			for (a.length < 1 && T(e, "directive name must not be less than one character in length"); r !== 0;) {
				for (; f(r);) r = e.input.charCodeAt(++e.position);
				if (r === 35) {
					do
						r = e.input.charCodeAt(++e.position);
					while (r !== 0 && !d(r));
					break;
				}
				if (d(r)) break;
				for (t = e.position; r !== 0 && !p(r);) r = e.input.charCodeAt(++e.position);
				o.push(e.input.slice(t, e.position));
			}
			r !== 0 && oe(e), i.call(re, a) ? re[a](e, a, o) : E(e, "unknown document directive \"" + a + "\"");
		}
		j(e, !0, -1), e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 ? (e.position += 3, j(e, !0, -1)) : n && T(e, "directives end mark is expected"), be(e, e.lineIndent - 1, 4, !1, !0), j(e, !0, -1), e.checkLineBreaks && o.test(e.input.slice(t, e.position)) && E(e, "non-ASCII line breaks are interpreted as content"), e.documents.push(e.result), e.position === e.lineStart && se(e) ? e.input.charCodeAt(e.position) === 46 && (e.position += 3, j(e, !0, -1)) : e.position < e.length - 1 && T(e, "end of the stream or a document separator is expected");
	}
	function Se(e, t) {
		e = String(e), t ||= {}, e.length !== 0 && (e.charCodeAt(e.length - 1) !== 10 && e.charCodeAt(e.length - 1) !== 13 && (e += "\n"), e.charCodeAt(0) === 65279 && (e = e.slice(1)));
		let n = new C(e, t), r = e.indexOf("\0");
		for (r !== -1 && (n.position = r, T(n, "null byte is not allowed in input")), n.input += "\0"; n.input.charCodeAt(n.position) === 32;) n.lineIndent += 1, n.position += 1;
		for (; n.position < n.length - 1;) xe(n);
		return n.documents;
	}
	function Ce(e, t, n) {
		typeof t == "object" && t && n === void 0 && (n = t, t = null);
		let r = Se(e, n);
		if (typeof t != "function") return r;
		for (let e = 0, n = r.length; e < n; e += 1) t(r[e]);
	}
	function we(e, n) {
		let r = Se(e, n);
		if (r.length !== 0) {
			if (r.length === 1) return r[0];
			throw new t("expected a single document in the stream, but found more");
		}
	}
	return N(A, "captureSegment"), N(ie, "mergeMappings"), N(ae, "storeMappingPair"), N(oe, "readLineBreak"), N(j, "skipSeparationSpace"), N(se, "testDocumentSeparator"), N(ce, "writeFoldedLines"), N(le, "readPlainScalar"), N(ue, "readSingleQuotedScalar"), N(de, "readDoubleQuotedScalar"), N(fe, "readFlowCollection"), N(pe, "readBlockScalar"), N(me, "readBlockSequence"), N(he, "readBlockMapping"), N(ge, "readTagProperty"), N(_e, "readAnchorProperty"), N(ve, "readAlias"), N(ye, "tryReadBlockMappingFromProperty"), N(be, "composeNode"), N(xe, "readDocument"), N(Se, "loadDocuments"), N(Ce, "loadAll2"), N(we, "load2"), rj.loadAll = Ce, rj.load = we, rj;
}
N(_N, "requireLoader");
var vN = {}, yN;
function bN() {
	if (yN) return vN;
	yN = 1;
	let e = oj(), t = lj(), n = hN(), r = Object.prototype.toString, i = Object.prototype.hasOwnProperty, a = {};
	a[0] = "\\0", a[7] = "\\a", a[8] = "\\b", a[9] = "\\t", a[10] = "\\n", a[11] = "\\v", a[12] = "\\f", a[13] = "\\r", a[27] = "\\e", a[34] = "\\\"", a[92] = "\\\\", a[133] = "\\N", a[160] = "\\_", a[8232] = "\\L", a[8233] = "\\P";
	let o = [
		"y",
		"Y",
		"yes",
		"Yes",
		"YES",
		"on",
		"On",
		"ON",
		"n",
		"N",
		"no",
		"No",
		"NO",
		"off",
		"Off",
		"OFF"
	], s = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
	function c(e, t) {
		if (t === null) return {};
		let n = {}, r = Object.keys(t);
		for (let a = 0, o = r.length; a < o; a += 1) {
			let o = r[a], s = String(t[o]);
			o.slice(0, 2) === "!!" && (o = "tag:yaml.org,2002:" + o.slice(2));
			let c = e.compiledTypeMap.fallback[o];
			c && i.call(c.styleAliases, s) && (s = c.styleAliases[s]), n[o] = s;
		}
		return n;
	}
	function l(n) {
		let r, i, a = n.toString(16).toUpperCase();
		if (n <= 255) r = "x", i = 2;
		else if (n <= 65535) r = "u", i = 4;
		else if (n <= 0xffffffff) r = "U", i = 8;
		else throw new t("code point within a string may not be greater than 0xFFFFFFFF");
		return "\\" + r + e.repeat("0", i - a.length) + a;
	}
	function u(t) {
		this.schema = t.schema || n, this.indent = Math.max(1, t.indent || 2), this.noArrayIndent = t.noArrayIndent || !1, this.skipInvalid = t.skipInvalid || !1, this.flowLevel = e.isNothing(t.flowLevel) ? -1 : t.flowLevel, this.styleMap = c(this.schema, t.styles || null), this.sortKeys = t.sortKeys || !1, this.lineWidth = t.lineWidth || 80, this.noRefs = t.noRefs || !1, this.noCompatMode = t.noCompatMode || !1, this.condenseFlow = t.condenseFlow || !1, this.quotingType = t.quotingType === "\"" ? 2 : 1, this.forceQuotes = t.forceQuotes || !1, this.replacer = typeof t.replacer == "function" ? t.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
	}
	function d(t, n) {
		let r = e.repeat(" ", n), i = 0, a = "", o = t.length;
		for (; i < o;) {
			let e, n = t.indexOf("\n", i);
			n === -1 ? (e = t.slice(i), i = o) : (e = t.slice(i, n + 1), i = n + 1), e.length && e !== "\n" && (a += r), a += e;
		}
		return a;
	}
	function f(t, n) {
		return "\n" + e.repeat(" ", t.indent * n);
	}
	function p(e, t) {
		for (let n = 0, r = e.implicitTypes.length; n < r; n += 1) if (e.implicitTypes[n].resolve(t)) return !0;
		return !1;
	}
	function m(e) {
		return e === 32 || e === 9;
	}
	function h(e) {
		return e >= 32 && e <= 126 || e >= 161 && e <= 55295 && e !== 8232 && e !== 8233 || e >= 57344 && e <= 65533 && e !== 65279 || e >= 65536 && e <= 1114111;
	}
	function g(e) {
		return h(e) && e !== 65279 && e !== 13 && e !== 10;
	}
	function _(e, t, n) {
		let r = g(e), i = r && !m(e);
		return (n ? r : r && e !== 44 && e !== 91 && e !== 93 && e !== 123 && e !== 125) && e !== 35 && !(t === 58 && !i) || g(t) && !m(t) && e === 35 || t === 58 && i;
	}
	function v(e) {
		return h(e) && e !== 65279 && !m(e) && e !== 45 && e !== 63 && e !== 58 && e !== 44 && e !== 91 && e !== 93 && e !== 123 && e !== 125 && e !== 35 && e !== 38 && e !== 42 && e !== 33 && e !== 124 && e !== 61 && e !== 62 && e !== 39 && e !== 34 && e !== 37 && e !== 64 && e !== 96;
	}
	function y(e) {
		return !m(e) && e !== 58;
	}
	function b(e, t) {
		let n = e.charCodeAt(t), r;
		return n >= 55296 && n <= 56319 && t + 1 < e.length && (r = e.charCodeAt(t + 1)) >= 56320 && r <= 57343 ? (n - 55296) * 1024 + r - 56320 + 65536 : n;
	}
	function x(e) {
		return /^\n* /.test(e);
	}
	function S(e, t, n, r, i, a, o, s) {
		let c, l = 0, u = null, d = !1, f = !1, p = r !== -1, m = -1, g = v(b(e, 0)) && y(b(e, e.length - 1));
		if (t || o) for (c = 0; c < e.length; l >= 65536 ? c += 2 : c++) {
			if (l = b(e, c), !h(l)) return 5;
			g &&= _(l, u, s), u = l;
		}
		else {
			for (c = 0; c < e.length; l >= 65536 ? c += 2 : c++) {
				if ((l = b(e, c)) === 10) d = !0, p && (f ||= c - m - 1 > r && e[m + 1] !== " ", m = c);
				else if (!h(l)) return 5;
				g &&= _(l, u, s), u = l;
			}
			f ||= p && c - m - 1 > r && e[m + 1] !== " ";
		}
		return !d && !f ? g && !o && !i(e) ? 1 : a === 2 ? 5 : 2 : n > 9 && x(e) ? 5 : o ? a === 2 ? 5 : 2 : f ? 4 : 3;
	}
	function C(e, n, r, i, a) {
		e.dump = (function() {
			if (n.length === 0) return e.quotingType === 2 ? "\"\"" : "''";
			if (!e.noCompatMode && (o.indexOf(n) !== -1 || s.test(n))) return e.quotingType === 2 ? "\"" + n + "\"" : "'" + n + "'";
			let c = e.indent * Math.max(1, r), l = e.lineWidth === -1 ? -1 : Math.max(Math.min(e.lineWidth, 40), e.lineWidth - c), u = i || e.flowLevel > -1 && r >= e.flowLevel;
			function f(t) {
				return p(e, t);
			}
			switch (N(f, "testAmbiguity"), S(n, u, e.indent, l, f, e.quotingType, e.forceQuotes && !i, a)) {
				case 1: return n;
				case 2: return "'" + n.replace(/'/g, "''") + "'";
				case 3: return "|" + w(n, e.indent) + T(d(n, c));
				case 4: return ">" + w(n, e.indent) + T(d(E(n, l), c));
				case 5: return "\"" + O(n) + "\"";
				default: throw new t("impossible error: invalid scalar style");
			}
		})();
	}
	function w(e, t) {
		let n = x(e) ? String(t) : "", r = e[e.length - 1] === "\n";
		return n + (r && (e[e.length - 2] === "\n" || e === "\n") ? "+" : r ? "" : "-") + "\n";
	}
	function T(e) {
		return e[e.length - 1] === "\n" ? e.slice(0, -1) : e;
	}
	function E(e, t) {
		let n = /(\n+)([^\n]*)/g, r = (function() {
			let r = e.indexOf("\n");
			return r = r === -1 ? e.length : r, n.lastIndex = r, D(e.slice(0, r), t);
		})(), i = e[0] === "\n" || e[0] === " ", a, o;
		for (; o = n.exec(e);) {
			let e = o[1], n = o[2];
			a = n[0] === " ", r += e + (!i && !a && n !== "" ? "\n" : "") + D(n, t), i = a;
		}
		return r;
	}
	function D(e, t) {
		if (e === "" || e[0] === " ") return e;
		let n = / [^ ]/g, r, i = 0, a, o = 0, s = 0, c = "";
		for (; r = n.exec(e);) (s = r.index) - i > t && (a = o > i ? o : s, c += "\n" + e.slice(i, a), i = a + 1), o = s;
		return c += "\n", e.length - i > t && o > i ? c += e.slice(i, o) + "\n" + e.slice(o + 1) : c += e.slice(i), c.slice(1);
	}
	function O(e) {
		let t = "", n = 0;
		for (let r = 0; r < e.length; n >= 65536 ? r += 2 : r++) {
			n = b(e, r);
			let i = a[n];
			!i && h(n) ? (t += e[r], n >= 65536 && (t += e[r + 1])) : t += i || l(n);
		}
		return t;
	}
	function k(e, t, n) {
		let r = "", i = e.tag;
		for (let i = 0, a = n.length; i < a; i += 1) {
			let a = n[i];
			e.replacer && (a = e.replacer.call(n, String(i), a)), (A(e, t, a, !1, !1) || a === void 0 && A(e, t, null, !1, !1)) && (r !== "" && (r += "," + (e.condenseFlow ? "" : " ")), r += e.dump);
		}
		e.tag = i, e.dump = "[" + r + "]";
	}
	function ee(e, t, n, r) {
		let i = "", a = e.tag;
		for (let a = 0, o = n.length; a < o; a += 1) {
			let o = n[a];
			e.replacer && (o = e.replacer.call(n, String(a), o)), (A(e, t + 1, o, !0, !0, !1, !0) || o === void 0 && A(e, t + 1, null, !0, !0, !1, !0)) && (r && i === "" || (i += f(e, t)), e.dump && e.dump.charCodeAt(0) === 10 ? i += "-" : i += "- ", i += e.dump);
		}
		e.tag = a, e.dump = i || "[]";
	}
	function te(e, t, n) {
		let r = "", i = e.tag, a = Object.keys(n);
		for (let i = 0, o = a.length; i < o; i += 1) {
			let o = "";
			r !== "" && (o += ", "), e.condenseFlow && (o += "\"");
			let s = a[i], c = n[s];
			e.replacer && (c = e.replacer.call(n, s, c)), A(e, t, s, !1, !1) && (e.dump.length > 1024 && (o += "? "), o += e.dump + (e.condenseFlow ? "\"" : "") + ":" + (e.condenseFlow ? "" : " "), A(e, t, c, !1, !1) && (o += e.dump, r += o));
		}
		e.tag = i, e.dump = "{" + r + "}";
	}
	function ne(e, n, r, i) {
		let a = "", o = e.tag, s = Object.keys(r);
		if (e.sortKeys === !0) s.sort();
		else if (typeof e.sortKeys == "function") s.sort(e.sortKeys);
		else if (e.sortKeys) throw new t("sortKeys must be a boolean or a function");
		for (let t = 0, o = s.length; t < o; t += 1) {
			let o = "";
			i && a === "" || (o += f(e, n));
			let c = s[t], l = r[c];
			if (e.replacer && (l = e.replacer.call(r, c, l)), !A(e, n + 1, c, !0, !0, !0)) continue;
			let u = e.tag !== null && e.tag !== "?" || e.dump && e.dump.length > 1024;
			u && (e.dump && e.dump.charCodeAt(0) === 10 ? o += "?" : o += "? "), o += e.dump, u && (o += f(e, n)), A(e, n + 1, l, !0, u) && (e.dump && e.dump.charCodeAt(0) === 10 ? o += ":" : o += ": ", o += e.dump, a += o);
		}
		e.tag = o, e.dump = a || "{}";
	}
	function re(e, n, a) {
		let o = a ? e.explicitTypes : e.implicitTypes;
		for (let s = 0, c = o.length; s < c; s += 1) {
			let c = o[s];
			if ((c.instanceOf || c.predicate) && (!c.instanceOf || typeof n == "object" && n instanceof c.instanceOf) && (!c.predicate || c.predicate(n))) {
				if (e.tag = a ? c.multi && c.representName ? c.representName(n) : c.tag : "?", c.represent) {
					let a = e.styleMap[c.tag] || c.defaultStyle, o;
					if (r.call(c.represent) === "[object Function]") o = c.represent(n, a);
					else if (i.call(c.represent, a)) o = c.represent[a](n, a);
					else throw new t("!<" + c.tag + "> tag resolver accepts not \"" + a + "\" style");
					e.dump = o;
				}
				return !0;
			}
		}
		return !1;
	}
	function A(e, n, i, a, o, s, c) {
		e.tag = null, e.dump = i, re(e, i, !1) || re(e, i, !0);
		let l = r.call(e.dump), u = a;
		a &&= e.flowLevel < 0 || e.flowLevel > n;
		let d = l === "[object Object]" || l === "[object Array]", f, p;
		if (d && (f = e.duplicates.indexOf(i), p = f !== -1), (e.tag !== null && e.tag !== "?" || p || e.indent !== 2 && n > 0) && (o = !1), p && e.usedDuplicates[f]) e.dump = "*ref_" + f;
		else {
			if (d && p && !e.usedDuplicates[f] && (e.usedDuplicates[f] = !0), l === "[object Object]") a && Object.keys(e.dump).length !== 0 ? (ne(e, n, e.dump, o), p && (e.dump = "&ref_" + f + e.dump)) : (te(e, n, e.dump), p && (e.dump = "&ref_" + f + " " + e.dump));
			else if (l === "[object Array]") a && e.dump.length !== 0 ? (e.noArrayIndent && !c && n > 0 ? ee(e, n - 1, e.dump, o) : ee(e, n, e.dump, o), p && (e.dump = "&ref_" + f + e.dump)) : (k(e, n, e.dump), p && (e.dump = "&ref_" + f + " " + e.dump));
			else if (l === "[object String]") e.tag !== "?" && C(e, e.dump, n, s, u);
			else if (l === "[object Undefined]") return !1;
			else {
				if (e.skipInvalid) return !1;
				throw new t("unacceptable kind of an object to dump " + l);
			}
			if (e.tag !== null && e.tag !== "?") {
				let t = encodeURI(e.tag[0] === "!" ? e.tag.slice(1) : e.tag).replace(/!/g, "%21");
				t = e.tag[0] === "!" ? "!" + t : t.slice(0, 18) === "tag:yaml.org,2002:" ? "!!" + t.slice(18) : "!<" + t + ">", e.dump = t + " " + e.dump;
			}
		}
		return !0;
	}
	function ie(e, t) {
		let n = [], r = [];
		ae(e, n, r);
		let i = r.length;
		for (let e = 0; e < i; e += 1) t.duplicates.push(n[r[e]]);
		t.usedDuplicates = Array(i);
	}
	function ae(e, t, n) {
		if (typeof e == "object" && e) {
			let r = t.indexOf(e);
			if (r !== -1) n.indexOf(r) === -1 && n.push(r);
			else if (t.push(e), Array.isArray(e)) for (let r = 0, i = e.length; r < i; r += 1) ae(e[r], t, n);
			else {
				let r = Object.keys(e);
				for (let i = 0, a = r.length; i < a; i += 1) ae(e[r[i]], t, n);
			}
		}
	}
	function oe(e, t) {
		t ||= {};
		let n = new u(t);
		n.noRefs || ie(e, n);
		let r = e;
		return n.replacer && (r = n.replacer.call({ "": r }, "", r)), A(n, 0, r, !0, !0) ? n.dump + "\n" : "";
	}
	return N(c, "compileStyleMap"), N(l, "encodeHex"), N(u, "State"), N(d, "indentString"), N(f, "generateNextLine"), N(p, "testImplicitResolving"), N(m, "isWhitespace"), N(h, "isPrintable"), N(g, "isNsCharOrWhitespace"), N(_, "isPlainSafe"), N(v, "isPlainSafeFirst"), N(y, "isPlainSafeLast"), N(b, "codePointAt"), N(x, "needIndentIndicator"), N(S, "chooseScalarStyle"), N(C, "writeScalar"), N(w, "blockHeader"), N(T, "dropEndingNewline"), N(E, "foldString"), N(D, "foldLine"), N(O, "escapeString"), N(k, "writeFlowSequence"), N(ee, "writeBlockSequence"), N(te, "writeFlowMapping"), N(ne, "writeBlockMapping"), N(re, "detectType"), N(A, "writeNode"), N(ie, "getDuplicateReferences"), N(ae, "inspectNode"), N(oe, "dump2"), vN.dump = oe, vN;
}
N(bN, "requireDumper");
var xN;
function SN() {
	if (xN) return nj;
	xN = 1;
	let e = _N(), t = bN();
	function n(e, t) {
		return function() {
			throw Error("Function yaml." + e + " is removed in js-yaml 4. Use yaml." + t + " instead, which is now safe by default.");
		};
	}
	return N(n, "renamed"), nj.Type = hj(), nj.Schema = vj(), nj.FAILSAFE_SCHEMA = rM(), nj.JSON_SCHEMA = vM(), nj.CORE_SCHEMA = xM(), nj.DEFAULT_SCHEMA = hN(), nj.load = e.load, nj.loadAll = e.loadAll, nj.dump = t.dump, nj.YAMLException = lj(), nj.types = {
		binary: rN(),
		float: hM(),
		map: eM(),
		null: oM(),
		pairs: lN(),
		set: fN(),
		timestamp: wM(),
		bool: lM(),
		int: fM(),
		merge: eN(),
		omap: oN(),
		seq: wj(),
		str: xj()
	}, nj.safeLoad = n("safeLoad", "load"), nj.safeLoadAll = n("safeLoadAll", "loadAll"), nj.safeDump = n("safeDump", "dump"), nj;
}
N(SN, "requireJsYaml");
var { Type: CN, Schema: wN, FAILSAFE_SCHEMA: TN, JSON_SCHEMA: EN, CORE_SCHEMA: eP, DEFAULT_SCHEMA: tP, load: nP, loadAll: rP, dump: iP, YAMLException: aP, types: oP, safeLoad: sP, safeLoadAll: cP, safeDump: lP } = /* @__PURE__ */ tj(SN()), 
// ../../node_modules/.pnpm/mermaid@11.17.2/node_modules/mermaid/dist/chunks/mermaid.core/chunk-TLUHSLCS.mjs
uP = {
	common: sl,
	getConfig: _s,
	insertCluster: r9,
	insertEdge: aS,
	insertEdgeLabel: x9,
	insertMarkers: dS,
	insertNode: S7,
	interpolateToCurve: a1,
	labelHelper: q,
	log: P,
	positionEdgeLabel: C9
}, dP = {}, fP = /* @__PURE__ */ N((e) => {
	for (let t of e) dP[t.name] = t;
}, "registerLayoutLoaders");
(/* @__PURE__ */ N(() => {
	fP([
		{
			name: "dagre",
			loader: /* @__PURE__ */ N(async () => await import("./dagre-GXQ25YYZ.js"), "loader")
		},
		{
			name: "swimlane",
			loader: /* @__PURE__ */ N(async () => await import("./swimlanes-42K2YHIH.js"), "loader")
		},
		{
			name: "cose-bilkent",
			loader: /* @__PURE__ */ N(async () => await import("./cose-bilkent-JH36ORCC.js"), "loader")
		}
	]);
}, "registerDefaultLayoutLoaders"))();
var pP = /* @__PURE__ */ N(async (e, t) => {
	if (!(e.layoutAlgorithm in dP)) throw Error(`Unknown layout algorithm: ${e.layoutAlgorithm}`);
	if (e.diagramId) for (let t of e.nodes) {
		let n = t.domId || t.id;
		t.domId = `${e.diagramId}-${n}`;
	}
	let n = dP[e.layoutAlgorithm], r = await n.loader(), { theme: i, themeVariables: a } = e.config, { useGradient: o, gradientStart: s, gradientStop: c } = a, l = t.attr("id");
	if (t.append("defs").append("filter").attr("id", `${l}-drop-shadow`).attr("height", "130%").attr("width", "130%").append("feDropShadow").attr("dx", "4").attr("dy", "4").attr("stdDeviation", 0).attr("flood-opacity", "0.06").attr("flood-color", `${i?.includes("dark") ? "#FFFFFF" : "#000000"}`), t.append("defs").append("filter").attr("id", `${l}-drop-shadow-small`).attr("height", "150%").attr("width", "150%").append("feDropShadow").attr("dx", "2").attr("dy", "2").attr("stdDeviation", 0).attr("flood-opacity", "0.06").attr("flood-color", `${i?.includes("dark") ? "#FFFFFF" : "#000000"}`), o) {
		let e = t.append("linearGradient").attr("id", t.attr("id") + "-gradient").attr("gradientUnits", "objectBoundingBox").attr("x1", "0%").attr("y1", "0%").attr("x2", "100%").attr("y2", "0%");
		e.append("svg:stop").attr("offset", "0%").attr("stop-color", s).attr("stop-opacity", 1), e.append("svg:stop").attr("offset", "100%").attr("stop-color", c).attr("stop-opacity", 1);
	}
	return r.render(e, t, uP, { algorithm: n.algorithm });
}, "render"), mP = /* @__PURE__ */ N((e = "", { fallback: t = "dagre" } = {}) => {
	if (e in dP) return e;
	if (t in dP) return P.warn(`Layout algorithm ${e} is not registered. Using ${t} as fallback.`), t;
	throw Error(`Both layout algorithms ${e} and ${t} are not registered.`);
}, "getRegisteredLayoutAlgorithm"), 
// ../../node_modules/.pnpm/stylis@4.4.0/node_modules/stylis/src/Enum.js
hP = "comm", gP = "rule", _P = "decl", vP = "@import", yP = "@namespace", bP = "@keyframes", xP = "@layer", 
// ../../node_modules/.pnpm/stylis@4.4.0/node_modules/stylis/src/Utility.js
SP = Math.abs, CP = String.fromCharCode;
function wP(e) {
	return e.trim();
}
function TP(e, t, n) {
	return e.replace(t, n);
}
function EP(e, t) {
	return e.charCodeAt(t) | 0;
}
function eF(e, t, n) {
	return e.slice(t, n);
}
function tF(e) {
	return e.length;
}
function nF(e) {
	return e.length;
}
function rF(e, t) {
	return t.push(e), e;
}
// ../../node_modules/.pnpm/stylis@4.4.0/node_modules/stylis/src/Tokenizer.js
var iF = 1, aF = 1, oF = 0, sF = 0, cF = 0, lF = "";
function uF(e, t, n, r, i, a, o, s) {
	return {
		value: e,
		root: t,
		parent: n,
		type: r,
		props: i,
		children: a,
		line: iF,
		column: aF,
		length: o,
		return: "",
		siblings: s
	};
}
function dF() {
	return cF = sF > 0 ? EP(lF, --sF) : 0, aF--, cF === 10 && (aF = 1, iF--), cF;
}
function fF() {
	return cF = sF < oF ? EP(lF, sF++) : 0, aF++, cF === 10 && (aF = 1, iF++), cF;
}
function pF() {
	return EP(lF, sF);
}
function mF() {
	return sF;
}
function hF(e, t) {
	return eF(lF, e, t);
}
function gF(e) {
	switch (e) {
		case 0:
		case 9:
		case 10:
		case 13:
		case 32: return 5;
		case 33:
		case 43:
		case 44:
		case 47:
		case 62:
		case 64:
		case 126:
		case 59:
		case 123:
		case 125: return 4;
		case 58: return 3;
		case 34:
		case 39:
		case 40:
		case 91: return 2;
		case 41:
		case 93: return 1;
	}
	return 0;
}
function _F(e) {
	return wP(hF(sF - 1, bF(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function vF(e) {
	for (; (cF = pF()) && cF < 33;) fF();
	return gF(e) > 2 || gF(cF) > 3 ? "" : " ";
}
function yF(e, t) {
	for (; --t && fF() && !(cF < 48 || cF > 102 || cF > 57 && cF < 65 || cF > 70 && cF < 97););
	return hF(e, mF() + (t < 6 && pF() == 32 && fF() == 32));
}
function bF(e) {
	for (; fF();) switch (cF) {
		case e: return sF;
		case 34:
		case 39:
			e !== 34 && e !== 39 && bF(cF);
			break;
		case 40:
			e === 41 && bF(e);
			break;
		case 92: fF();
	}
	return sF;
}
function xF(e, t) {
	for (; fF() && e + cF !== 57 && (e + cF !== 84 || pF() !== 47););
	return "/*" + hF(t, sF - 1) + "*" + CP(e === 47 ? e : fF());
}
function SF(e) {
	for (; !gF(pF());) fF();
	return hF(e, sF);
}
function CF(e, t, n, r, i, a, o, s, c) {
	for (var l = 0, u = 0, d = o, f = 0, p = 0, m = 0, h = 1, g = 1, _ = 1, v = 0, y = 0, b = "", x = i, S = a, C = r, w = b; g;) switch (m = y, y = fF()) {
		case 40:
			m != 108 && EP(w, d - 1) == 58 ? (v++, w += "(") : w += _F(y);
			break;
		case 41:
			v--, w += ")";
			break;
		case 34:
		case 39:
		case 91:
			w += _F(y);
			break;
		case 9:
		case 10:
		case 13:
		case 32:
			if (v > 0) {
				w += CP(y);
				break;
			}
			w += vF(m);
			break;
		case 92:
			w += yF(mF() - 1, 7);
			continue;
		case 47:
			switch (pF()) {
				case 42:
				case 47:
					rF(TF(xF(fF(), mF()), t, n, c), c), (gF(m || 1) == 5 || gF(pF() || 1) == 5) && tF(w) && eF(w, -1, void 0) !== " " && (w += " ");
					break;
				default: w += "/";
			}
			break;
		case 123 * h: s[l++] = tF(w) * _;
		case 125 * h:
		case 59:
		case 0:
			if (v > 0 && y) {
				w += CP(y);
				break;
			}
			switch (y) {
				case 0:
				case 125: g = 0;
				case 59 + u:
					_ == -1 && (w = TP(w, /\f/g, "")), p > 0 && (tF(w) - d || h === 0) && rF(p > 32 ? EF(w + ";", r, n, d - 1, c) : EF(TP(w, " ", "") + ";", r, n, d - 2, c), c);
					break;
				case 59: w += ";";
				default: if (rF(C = wF(w, t, n, l, u, i, s, b, x = [], S = [], d, a), a), y === 123) {
					if (u === 0) CF(w, t, C, C, x, a, d, s, S);
					else {
						switch (f) {
							case 99: if (EP(w, 3) === 110) break;
							case 108: if (EP(w, 2) === 97) break;
							default: u = 0;
							case 100:
							case 109:
							case 115:
						}
						u ? CF(e, C, C, r && rF(wF(e, C, C, 0, 0, i, s, b, i, x = [], d, S), S), i, S, d, s, r ? x : S) : CF(w, C, C, C, [""], S, 0, s, S);
					}
				}
			}
			l = u = p = 0, h = _ = 1, b = w = "", d = o;
			break;
		case 58: d = 1 + tF(w), p = m;
		default:
			if (h < 1) {
				if (y == 123) --h;
				else if (y == 125 && h++ == 0 && dF() == 125) continue;
			}
			switch (w += CP(y), y * h) {
				case 38:
					_ = u > 0 ? 1 : (w += "\f", -1);
					break;
				case 44:
					if (v > 0) break;
					s[l++] = (tF(w) - 1) * _, _ = 1;
					break;
				case 64:
					pF() === 45 && (w += _F(fF())), f = pF(), u = d = tF(b = w += SF(mF())), y++;
					break;
				case 45: m === 45 && tF(w) == 2 && (h = 0);
			}
	}
	return a;
}
function wF(e, t, n, r, i, a, o, s, c, l, u, d) {
	for (var f = i - 1, p = i === 0 ? a : [""], m = nF(p), h = 0, g = 0, _ = 0; h < r; ++h) for (var v = 0, y = eF(e, f + 1, f = SP(g = o[h])), b = e; v < m; ++v) (b = wP(g > 0 ? p[v] + " " + y : TP(y, /&\f/g, p[v]))) && (c[_++] = b);
	return uF(e, t, n, i === 0 ? gP : s, c, l, u, d);
}
function TF(e, t, n, r) {
	return uF(e, t, n, hP, CP(cF), eF(e, 2, -2), 0, r);
}
function EF(e, t, n, r, i) {
	return uF(e, t, n, _P, eF(e, 0, r), eF(e, r + 1, -1), r, i);
}
// ../../node_modules/.pnpm/stylis@4.4.0/node_modules/stylis/src/Serializer.js
function eI(e, t) {
	for (var n = "", r = 0; r < e.length; r++) n += t(e[r], r, e, t) || "";
	return n;
}
function tI(e, t, n, r) {
	switch (e.type) {
		case xP: if (e.children.length) break;
		case vP:
		case yP:
		case _P: return e.return = e.return || e.value;
		case hP: return "";
		case bP: return e.return = e.value + "{" + eI(e.children, r) + "}";
		case gP: if (!tF(e.value = e.props.join(","))) return "";
	}
	return tF(n = eI(e.children, r)) ? e.return = e.value + "{" + n + "}" : "";
}
// ../../node_modules/.pnpm/mermaid@11.17.2/node_modules/mermaid/dist/mermaid.core.mjs
var nI = "c4", rI = {
	id: nI,
	detector: /* @__PURE__ */ N((e) => /^\s*C4Context|C4Container|C4Component|C4Dynamic|C4Deployment/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./c4Diagram-7LVT6UL2.js");
		return {
			id: nI,
			diagram: e
		};
	}, "loader")
}, iI = "flowchart", aI = {
	id: iI,
	detector: /* @__PURE__ */ N((e, t) => t?.flowchart?.defaultRenderer === "dagre-wrapper" || t?.flowchart?.defaultRenderer === "elk" ? !1 : /^\s*graph/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./flowDiagram-HODETNUW.js");
		return {
			id: iI,
			diagram: e
		};
	}, "loader")
}, oI = "flowchart-v2", sI = {
	id: oI,
	detector: /* @__PURE__ */ N((e, t) => t?.flowchart?.defaultRenderer !== "dagre-d3" && (t?.flowchart?.defaultRenderer === "elk" && (t.layout = "elk"), /^\s*graph/.test(e) && t?.flowchart?.defaultRenderer === "dagre-wrapper" ? !0 : /^\s*flowchart/.test(e)), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./flowDiagram-HODETNUW.js");
		return {
			id: oI,
			diagram: e
		};
	}, "loader")
}, cI = "swimlane", lI = {
	id: cI,
	detector: /* @__PURE__ */ N((e) => /^\s*swimlane-beta\b/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./swimlanesDiagram-VR7AAH4N.js");
		return {
			id: cI,
			diagram: e
		};
	}, "loader")
}, uI = "er", dI = {
	id: uI,
	detector: /* @__PURE__ */ N((e) => /^\s*erDiagram/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./erDiagram-RLTQ6QDP.js");
		return {
			id: uI,
			diagram: e
		};
	}, "loader")
}, fI = "gitGraph", pI = {
	id: fI,
	detector: /* @__PURE__ */ N((e) => /^\s*gitGraph/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./gitGraphDiagram-WWUBYQGX.js");
		return {
			id: fI,
			diagram: e
		};
	}, "loader")
}, mI = "gantt", hI = {
	id: mI,
	detector: /* @__PURE__ */ N((e) => /^\s*gantt/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./ganttDiagram-EL5Y4UJY.js");
		return {
			id: mI,
			diagram: e
		};
	}, "loader")
}, gI = "info", _I = {
	id: gI,
	detector: /* @__PURE__ */ N((e) => /^\s*info/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./infoDiagram-27XIBGKW.js");
		return {
			id: gI,
			diagram: e
		};
	}, "loader")
}, vI = "pie", yI = {
	id: vI,
	detector: /* @__PURE__ */ N((e) => /^\s*pie/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./pieDiagram-E7YTZNPT.js");
		return {
			id: vI,
			diagram: e
		};
	}, "loader")
}, bI = "quadrantChart", xI = {
	id: bI,
	detector: /* @__PURE__ */ N((e) => /^\s*quadrantChart/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./quadrantDiagram-AXDQQJYC.js");
		return {
			id: bI,
			diagram: e
		};
	}, "loader")
}, SI = "xychart", CI = {
	id: SI,
	detector: /* @__PURE__ */ N((e) => /^\s*xychart(-beta)?/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./xychartDiagram-S5SC5T6Z.js");
		return {
			id: SI,
			diagram: e
		};
	}, "loader")
}, wI = "requirement", TI = {
	id: wI,
	detector: /* @__PURE__ */ N((e) => /^\s*requirement(Diagram)?/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./requirementDiagram-BXWQKSXE.js");
		return {
			id: wI,
			diagram: e
		};
	}, "loader")
}, EI = "sequence", eL = {
	id: EI,
	detector: /* @__PURE__ */ N((e) => /^\s*sequenceDiagram/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./sequenceDiagram-WJ2MYXX4.js");
		return {
			id: EI,
			diagram: e
		};
	}, "loader")
}, tL = "class", nL = {
	id: tL,
	detector: /* @__PURE__ */ N((e, t) => t?.class?.defaultRenderer !== "dagre-wrapper" && /^\s*classDiagram/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./classDiagram-ZZMXUADV.js");
		return {
			id: tL,
			diagram: e
		};
	}, "loader")
}, rL = "classDiagram", iL = {
	id: rL,
	detector: /* @__PURE__ */ N((e, t) => /^\s*classDiagram/.test(e) && t?.class?.defaultRenderer === "dagre-wrapper" ? !0 : /^\s*classDiagram-v2/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./classDiagram-v2-VYDZK3BY.js");
		return {
			id: rL,
			diagram: e
		};
	}, "loader")
}, aL = "state", oL = {
	id: aL,
	detector: /* @__PURE__ */ N((e, t) => t?.state?.defaultRenderer !== "dagre-wrapper" && /^\s*stateDiagram/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./stateDiagram-D77RDMKH.js");
		return {
			id: aL,
			diagram: e
		};
	}, "loader")
}, sL = "stateDiagram", cL = {
	id: sL,
	detector: /* @__PURE__ */ N((e, t) => !!(/^\s*stateDiagram-v2/.test(e) || /^\s*stateDiagram/.test(e) && t?.state?.defaultRenderer === "dagre-wrapper"), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./stateDiagram-v2-MP3YSRHH.js");
		return {
			id: sL,
			diagram: e
		};
	}, "loader")
}, lL = "journey", uL = {
	id: lL,
	detector: /* @__PURE__ */ N((e) => /^\s*journey/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./journeyDiagram-3NMN7TZE.js");
		return {
			id: lL,
			diagram: e
		};
	}, "loader")
}, dL = { draw: /* @__PURE__ */ N((e, t, n) => {
	P.debug("rendering svg for syntax error\n");
	let r = eh(t), i = r.append("g");
	r.attr("viewBox", "0 0 2412 512"), ul(r, 100, 512, !0), i.append("path").attr("class", "error-icon").attr("d", "m411.313,123.313c6.25-6.25 6.25-16.375 0-22.625s-16.375-6.25-22.625,0l-32,32-9.375,9.375-20.688-20.688c-12.484-12.5-32.766-12.5-45.25,0l-16,16c-1.261,1.261-2.304,2.648-3.31,4.051-21.739-8.561-45.324-13.426-70.065-13.426-105.867,0-192,86.133-192,192s86.133,192 192,192 192-86.133 192-192c0-24.741-4.864-48.327-13.426-70.065 1.402-1.007 2.79-2.049 4.051-3.31l16-16c12.5-12.492 12.5-32.758 0-45.25l-20.688-20.688 9.375-9.375 32.001-31.999zm-219.313,100.687c-52.938,0-96,43.063-96,96 0,8.836-7.164,16-16,16s-16-7.164-16-16c0-70.578 57.422-128 128-128 8.836,0 16,7.164 16,16s-7.164,16-16,16z"), i.append("path").attr("class", "error-icon").attr("d", "m459.02,148.98c-6.25-6.25-16.375-6.25-22.625,0s-6.25,16.375 0,22.625l16,16c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688 6.25-6.25 6.25-16.375 0-22.625l-16.001-16z"), i.append("path").attr("class", "error-icon").attr("d", "m340.395,75.605c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688 6.25-6.25 6.25-16.375 0-22.625l-16-16c-6.25-6.25-16.375-6.25-22.625,0s-6.25,16.375 0,22.625l15.999,16z"), i.append("path").attr("class", "error-icon").attr("d", "m400,64c8.844,0 16-7.164 16-16v-32c0-8.836-7.156-16-16-16-8.844,0-16,7.164-16,16v32c0,8.836 7.156,16 16,16z"), i.append("path").attr("class", "error-icon").attr("d", "m496,96.586h-32c-8.844,0-16,7.164-16,16 0,8.836 7.156,16 16,16h32c8.844,0 16-7.164 16-16 0-8.836-7.156-16-16-16z"), i.append("path").attr("class", "error-icon").attr("d", "m436.98,75.605c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688l32-32c6.25-6.25 6.25-16.375 0-22.625s-16.375-6.25-22.625,0l-32,32c-6.251,6.25-6.251,16.375-0.001,22.625z"), i.append("text").attr("class", "error-text").attr("x", 1440).attr("y", 250).attr("font-size", "150px").style("text-anchor", "middle").text("Syntax error in text"), i.append("text").attr("class", "error-text").attr("x", 1250).attr("y", 400).attr("font-size", "100px").style("text-anchor", "middle").text(`mermaid version ${n}`);
}, "draw") }, fL = dL, pL = {
	db: {},
	renderer: dL,
	parser: { parse: /* @__PURE__ */ N(() => {}, "parse") }
}, mL = "flowchart-elk", hL = {
	id: mL,
	detector: /* @__PURE__ */ N((e, t = {}) => /^\s*flowchart-elk/.test(e) || /^\s*(flowchart|graph)/.test(e) && t?.flowchart?.defaultRenderer === "elk" ? (t.layout = "elk", !0) : !1, "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./flowDiagram-HODETNUW.js");
		return {
			id: mL,
			diagram: e
		};
	}, "loader")
}, gL = "timeline", _L = {
	id: gL,
	detector: /* @__PURE__ */ N((e) => /^\s*timeline/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./timeline-definition-24CTP7MA.js");
		return {
			id: gL,
			diagram: e
		};
	}, "loader")
}, vL = "mindmap", yL = {
	id: vL,
	detector: /* @__PURE__ */ N((e) => /^\s*mindmap/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./mindmap-definition-YA3MSWOX.js");
		return {
			id: vL,
			diagram: e
		};
	}, "loader")
}, bL = "kanban", xL = {
	id: bL,
	detector: /* @__PURE__ */ N((e) => /^\s*kanban/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./kanban-definition-UXKFOSKX.js");
		return {
			id: bL,
			diagram: e
		};
	}, "loader")
}, SL = "sankey", CL = {
	id: SL,
	detector: /* @__PURE__ */ N((e) => /^\s*sankey(-beta)?/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./sankeyDiagram-P5KCCOFB.js");
		return {
			id: SL,
			diagram: e
		};
	}, "loader")
}, wL = "packet", TL = {
	id: wL,
	detector: /* @__PURE__ */ N((e) => /^\s*packet(-beta)?/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./diagram-Z3DM3KII.js");
		return {
			id: wL,
			diagram: e
		};
	}, "loader")
}, EL = "radar", eR = {
	id: EL,
	detector: /* @__PURE__ */ N((e) => /^\s*radar-beta/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./diagram-UQ7AKVKN.js");
		return {
			id: EL,
			diagram: e
		};
	}, "loader")
}, tR = "block", nR = {
	id: tR,
	detector: /* @__PURE__ */ N((e) => /^\s*block(-beta)?/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./blockDiagram-I7D4REHJ.js");
		return {
			id: tR,
			diagram: e
		};
	}, "loader")
}, rR = "treeView", iR = {
	id: rR,
	detector: /* @__PURE__ */ N((e) => /^\s*treeView-beta/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./diagram-S7CK7UJ4.js");
		return {
			id: rR,
			diagram: e
		};
	}, "loader")
}, aR = "architecture", oR = {
	id: aR,
	detector: /* @__PURE__ */ N((e) => /^\s*architecture/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./architectureDiagram-5GKGNRK7.js");
		return {
			id: aR,
			diagram: e
		};
	}, "loader")
}, sR = "eventmodeling", cR = {
	id: sR,
	detector: /* @__PURE__ */ N((e) => /^\s*eventmodeling/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./diagram-VSXAHHWV.js");
		return {
			id: sR,
			diagram: e
		};
	}, "loader")
}, lR = "ishikawa", uR = {
	id: lR,
	detector: /* @__PURE__ */ N((e) => /^\s*ishikawa(-beta)?\b/i.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./ishikawaDiagram-5VMMS53U.js");
		return {
			id: lR,
			diagram: e
		};
	}, "loader")
}, dR = "venn", fR = {
	id: dR,
	detector: /* @__PURE__ */ N((e) => /^\s*venn-beta/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./vennDiagram-4TSXK5OY.js");
		return {
			id: dR,
			diagram: e
		};
	}, "loader")
}, pR = "treemap", mR = {
	id: pR,
	detector: /* @__PURE__ */ N((e) => /^\s*treemap/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./diagram-VX7I27RA.js");
		return {
			id: pR,
			diagram: e
		};
	}, "loader")
}, hR = "wardley", gR = {
	id: hR,
	detector: /* @__PURE__ */ N((e) => /^\s*wardley-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./wardleyDiagram-VM6X3IG4.js");
		return {
			id: hR,
			diagram: e
		};
	}, "loader")
}, _R = "cynefin", vR = {
	id: _R,
	detector: /* @__PURE__ */ N((e) => /^\s*cynefin-beta(?:[\s:]|$)/.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./cynefinDiagram-5FMLGOSQ.js");
		return {
			id: _R,
			diagram: e
		};
	}, "loader")
}, yR = "railroad", bR = {
	id: yR,
	detector: /* @__PURE__ */ N((e) => /^\s*railroad-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./railroadDiagram-O6MQD6OU.js");
		return {
			id: yR,
			diagram: e
		};
	}, "loader")
}, xR = "railroadEbnf", SR = {
	id: xR,
	detector: /* @__PURE__ */ N((e) => /^\s*railroad-ebnf-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./ebnfDiagram-PWID7BFC.js");
		return {
			id: xR,
			diagram: e
		};
	}, "loader")
}, CR = "railroadAbnf", wR = {
	id: CR,
	detector: /* @__PURE__ */ N((e) => /^\s*railroad-abnf-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./abnfDiagram-VCTEODGH.js");
		return {
			id: CR,
			diagram: e
		};
	}, "loader")
}, TR = "railroadPeg", ER = {
	id: TR,
	detector: /* @__PURE__ */ N((e) => /^\s*railroad-peg-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ N(async () => {
		let { diagram: e } = await import("./pegDiagram-XKGWAZYB.js");
		return {
			id: TR,
			diagram: e
		};
	}, "loader")
}, ez = !1, tz = /* @__PURE__ */ N(() => {
	ez || (ez = !0, uu("error", pL, (e) => e.toLowerCase().trim() === "error"), uu("---", {
		db: { clear: /* @__PURE__ */ N(() => {}, "clear") },
		styles: {},
		renderer: { draw: /* @__PURE__ */ N(() => {}, "draw") },
		parser: { parse: /* @__PURE__ */ N(() => {
			throw Error("Diagrams beginning with --- are not valid. If you were trying to use a YAML front-matter, please ensure that you've correctly opened and closed the YAML front-matter with un-indented `---` blocks");
		}, "parse") },
		init: /* @__PURE__ */ N(() => null, "init")
	}, (e) => e.toLowerCase().trimStart().startsWith("---")), oc(hL, yL, oR), oc(rI, xL, iL, nL, dI, hI, _I, yI, TI, eL, lI, sI, aI, _L, pI, cL, oL, uL, xI, CL, TL, CI, nR, cR, iR, eR, uR, mR, bR, SR, wR, ER, fR, gR, vR));
}, "addDiagrams"), nz = /* @__PURE__ */ N(async () => {
	P.debug("Loading registered diagrams");
	let e = (await Promise.allSettled(Object.entries(ic).map(async ([e, { detector: t, loader: n }]) => {
		if (n) try {
			du(e);
		} catch {
			try {
				let { diagram: e, id: r } = await n();
				uu(r, e, t);
			} catch (t) {
				throw P.error(`Failed to load external diagram with key ${e}. Removing from detectors.`), delete ic[e], t;
			}
		}
	}))).filter((e) => e.status === "rejected");
	if (e.length > 0) {
		P.error(`Failed to load ${e.length} external diagrams`);
		for (let t of e) P.error(t);
		throw Error(`Failed to load ${e.length} external diagrams`);
	}
}, "loadRegisteredDiagrams"), rz = "graphics-document document";
function iz(e, t) {
	e.attr("role", rz), t !== "" && e.attr("aria-roledescription", t);
}
function az(e, t, n, r) {
	if (e.insert !== void 0) {
		if (n) {
			let t = `chart-desc-${r}`;
			e.attr("aria-describedby", t), e.insert("desc", ":first-child").attr("id", t).text(n);
		}
		if (t) {
			let n = `chart-title-${r}`;
			e.attr("aria-labelledby", n), e.insert("title", ":first-child").attr("id", n).text(t);
		}
	}
}
N(iz, "setA11yDiagramInfo"), N(az, "addSVGa11yTitleDescription");
var oz = class e {
	constructor(e, t, n, r, i) {
		this.type = e, this.text = t, this.db = n, this.parser = r, this.renderer = i;
	}
	static {
		N(this, "Diagram");
	}
	static async fromText(t, n = {}) {
		let r = _s(), i = ac(t, r);
		t = c0(t) + "\n";
		try {
			du(i);
		} catch {
			let e = cc(i);
			if (!e) throw new rc(`Diagram ${i} not found.`);
			let { id: t, diagram: n } = await e();
			uu(t, n);
		}
		let { db: a, parser: o, renderer: s, init: c } = du(i);
		return o.parser && (o.parser.yy = a), a.clear?.(), c?.(r), n.title && a.setDiagramTitle?.(n.title), await o.parse(t), new e(i, t, a, o, s);
	}
	async render(e, t) {
		await this.renderer.draw(this.text, e, t, this);
	}
	getParser() {
		return this.parser;
	}
	getType() {
		return this.type;
	}
}, sz = [], cz = /* @__PURE__ */ N(() => {
	sz.forEach((e) => {
		e();
	}), sz = [];
}, "attachFunctions"), lz = /* @__PURE__ */ N((e) => e.replace(/^\s*%%(?!{)[^\n]+\n?/gm, "").trimStart(), "cleanupComments");
function uz(e) {
	let t = e.match(ec);
	if (!t) return {
		text: e,
		metadata: {}
	};
	let n = t[1], r = nP(n ? t[2].split("\n").map((e) => e.startsWith(n) ? e.slice(n.length) : e).join("\n") : t[2], { schema: EN }) ?? {};
	r = typeof r == "object" && !Array.isArray(r) ? r : {};
	let i = {};
	return r.displayMode && (i.displayMode = r.displayMode.toString()), r.title && (i.title = r.title.toString()), r.config && (i.config = r.config), {
		text: e.slice(t[0].length),
		metadata: i
	};
}
N(uz, "extractFrontMatter");
var dz = /* @__PURE__ */ N((e) => e.replace(/\r\n?/g, "\n").replace(/<(\w+)([^>]*)>/g, (e, t, n) => "<" + t + n.replace(/="([^"]*)"/g, "='$1'") + ">"), "cleanupText"), fz = /* @__PURE__ */ N((e) => {
	let { text: t, metadata: n } = uz(e), { displayMode: r, title: i, config: a = {} } = n;
	return r && (a.gantt ||= {}, a.gantt.displayMode = r), {
		title: i,
		config: a,
		text: t
	};
}, "processFrontmatter"), pz = /* @__PURE__ */ N((e) => {
	let t = s0.detectInit(e) ?? {}, n = s0.detectDirective(e, "wrap");
	return Array.isArray(n) ? t.wrap = n.some(({ type: e }) => e === "wrap") : n?.type === "wrap" && (t.wrap = !0), {
		text: r1(e),
		directive: t
	};
}, "processDirectives");
function mz(e) {
	let t = fz(dz(e)), n = pz(t.text), r = o0(t.config, n.directive);
	return e = lz(n.text), {
		code: e,
		title: t.title,
		config: r
	};
}
function hz(e) {
	let t = new TextEncoder().encode(e), n = Array.from(t, (e) => String.fromCodePoint(e)).join("");
	return btoa(n);
}
N(mz, "preprocessDiagram"), N(hz, "toBase64");
var gz = 5e4, _z = "graph TB;a[Maximum text size in diagram exceeded];style a fill:#faa", vz = "sandbox", yz = "loose", bz = "http://www.w3.org/2000/svg", xz = "http://www.w3.org/1999/xlink", Sz = "http://www.w3.org/1999/xhtml", Cz = "100%", wz = "100%", Tz = "border:0;margin:0;", Ez = "margin:0", eB = "allow-top-navigation-by-user-activation allow-popups", tB = "The \"iframe\" tag is not supported by your browser.", nB = ["foreignobject"], rB = ["dominant-baseline"];
function iB(e) {
	let t = mz(e);
	return bs(), ys(t.config ?? {}), t;
}
async function aB(e, t) {
	tz();
	try {
		let { code: t, config: n } = iB(e);
		return {
			diagramType: (await _B(t)).type,
			config: n
		};
	} catch (e) {
		if (t?.suppressErrors) return !1;
		throw e;
	}
}
N(iB, "processAndSetConfigs"), N(aB, "parse");
var oB = /* @__PURE__ */ N((e, t, n = []) => `.${e} ${t} ${is(`{ ${n.join(" !important; ")} !important; }`)}`, "cssImportantStyles"), sB = /* @__PURE__ */ N((e, t = /* @__PURE__ */ new Map()) => {
	let n = new CSSStyleSheet();
	if (e.fontFamily !== void 0 && n.insertRule(`:root { --mermaid-font-family: ${e.fontFamily}}`, n.cssRules.length), e.altFontFamily !== void 0 && n.insertRule(`:root { --mermaid-alt-font-family: ${e.altFontFamily}}`, n.cssRules.length), t instanceof Map) {
		let r = Es(e) ? ["> *", "span"] : [
			"rect",
			"polygon",
			"ellipse",
			"circle",
			"path"
		];
		t.forEach((e) => {
			w_(e.styles) || r.forEach((t) => {
				n.insertRule(oB(e.id, t, e.styles), n.cssRules.length);
			}), w_(e.textStyles) || n.insertRule(oB(e.id, "tspan", (e?.textStyles || []).map((e) => e.replace("color", "fill"))), n.cssRules.length);
		});
	}
	let r = "";
	if (e.themeCSS !== void 0) {
		if (typeof n.replaceSync == "function") {
			let t = new CSSStyleSheet();
			t.replaceSync(e.themeCSS), r = pl(t) + "\n";
		} else r += `${e.themeCSS}
`;
	}
	return r + pl(n);
}, "createCssStyles"), cB = /* @__PURE__ */ N((e, t) => eI((
// ../../node_modules/.pnpm/stylis@4.4.0/node_modules/stylis/src/Parser.js
function(e) {
	return function(e) {
		return lF = "", e;
	}(CF("", null, null, null, [""], e = function(e) {
		return iF = aF = 1, oF = tF(lF = e), sF = 0, [];
	}(e), 0, [0], e));
})(`${e}{${t}}`), (
// ../../node_modules/.pnpm/stylis@4.4.0/node_modules/stylis/src/Middleware.js
function(e) {
	var t = nF(e);
	return function(n, r, i, a) {
		for (var o = "", s = 0; s < t; s++) o += e[s](n, r, i, a) || "";
		return o;
	};
})([/* @__PURE__ */ N(function(t, n, r, i) {
	if (t.type === "rule" && Array.isArray(t.props)) {
		if (t.parent && t.parent.type === "@keyframes") return;
		t.props = t.props.map((n) => n === e && Array.isArray(t.children) && t.children.every((e) => e.type === "decl" && (/* @__PURE__ */ new Set([
			"font-family",
			"font-size",
			"fill"
		])).has(e.props)) ? n : !n.startsWith(`${e} `) && !n.startsWith(`${e}>`) || n.startsWith(`${e} ||`) ? `${e} ${n}` : n);
	} else t.type.startsWith("@") && ([
		"@media",
		"@supports",
		"@layer",
		"@scope",
		"@container",
		"@starting-style",
		"@keyframes"
	].includes(t.type) || (P.warn(`Removing unsupported at-rule ${t.type} from CSS`), t.type = hP));
}, "addNamespace"), tI])), "compileCSS"), lB = /* @__PURE__ */ N((e, t, n, r) => cB(r, gl(t, sB(e, n), {
	...e.themeVariables,
	theme: e.theme,
	look: e.look
}, r)), "createUserStyles"), uB = /* @__PURE__ */ N((e = "", t, n) => {
	let r = e;
	return !n && !t && (r = r.replace(/marker-end="url\([\d+./:=?A-Za-z-]*?#/g, "marker-end=\"url(#")), r = l0(r), r = r.replace(/<br>/g, "<br/>");
}, "cleanUpSvgCode"), dB = /* @__PURE__ */ N((e = "", t) => `<iframe style="width:${Cz};height:${t?.viewBox?.baseVal?.height ? t.viewBox.baseVal.height + "px" : wz};${Tz}" src="data:text/html;charset=UTF-8;base64,${hz(`<body style="${Ez}">${e}</body>`)}" sandbox="${eB}">
  ${tB}
</iframe>`, "putIntoIFrame"), fB = /* @__PURE__ */ N((e, t, n, r, i) => {
	let a = e.append("div");
	a.attr("id", n), r && a.attr("style", r);
	let o = a.append("svg").attr("id", t).attr("width", "100%").attr("xmlns", bz);
	return i && o.attr("xmlns:xlink", i), o.append("g"), e;
}, "appendDivSvgG");
function pB(e, t) {
	return e.append("iframe").attr("id", t).attr("style", "width: 100%; height: 100%;").attr("sandbox", "");
}
N(pB, "sandboxedIframe");
var mB = /* @__PURE__ */ N((e, t, n, r) => {
	e.getElementById(t)?.remove(), e.getElementById(n)?.remove(), e.getElementById(r)?.remove();
}, "removeExistingElements"), hB = /* @__PURE__ */ N(async function(e, t, n) {
	tz();
	let r = iB(t);
	t = r.code;
	let i = _s();
	P.debug(i), t.length > (i?.maxTextSize ?? gz) && (t = _z);
	let a = `#${e}`, o = "i" + e, s = "#" + o, c = "d" + e, l = "#" + c, u = /* @__PURE__ */ N(() => {
		let e = H(f ? s : l).node();
		e && "remove" in e && e.remove();
	}, "removeTempElements"), d = H(document.body), f = i.securityLevel === vz, p = i.securityLevel === yz, m = i.fontFamily, h, g;
	n === void 0 ? (mB(document, e, c, o), f ? (d = H(pB(H(document.body), o).nodes()[0].contentDocument.body), d.node().style.margin = "0") : d = H("body"), fB(d, e, c)) : (n && (n.innerHTML = ""), f ? (d = H(pB(H(n), o).nodes()[0].contentDocument.body), d.node().style.margin = "0") : d = H(n), fB(d, e, c, `font-family: ${m}`, xz));
	try {
		h = await oz.fromText(t, { title: r.title });
	} catch (e) {
		if (i.suppressErrorRendering) throw u(), e;
		h = await oz.fromText("error"), g = e;
	}
	let _ = d.select(l).node(), v = h.type, y = _.firstChild, b = y.firstChild, x = lB(i, v, h.renderer.getClasses?.(t, h), a), S = document.createElement("style");
	S.innerHTML = x, y.insertBefore(S, b);
	try {
		await h.renderer.draw(t, e, "11.17.2", h);
	} catch (n) {
		throw i.suppressErrorRendering ? u() : fL.draw(t, e, "11.17.2"), n;
	}
	vB(v, d.select(`${l} svg`), h.db.getAccTitle?.(), h.db.getAccDescription?.());
	let C = (/* @__PURE__ */ N(() => {
		d.select(`[id="${e}"]`).selectAll("foreignobject > *").attr("xmlns", Sz);
		let t = d.select(l).node().innerHTML;
		if (P.debug("config.arrowMarkerAbsolute", i.arrowMarkerAbsolute), t = uB(t, f, os(i.arrowMarkerAbsolute)), f) {
			let e = d.select(l + " svg").node();
			t = dB(t, e);
		} else p || (t = Sa.sanitize(t, {
			ADD_TAGS: nB,
			ADD_ATTR: rB,
			HTML_INTEGRATION_POINTS: { foreignobject: !0 }
		}));
		return cz(), t;
	}, "serializeSvg"))();
	if (g) throw g;
	return u(), {
		diagramType: v,
		svg: C,
		bindFunctions: h.db.bindFunctions
	};
}, "render");
function gB(e = {}) {
	let t = wa({}, e);
	t?.fontFamily && !t.themeVariables?.fontFamily && (t.themeVariables ||= {}, t.themeVariables.fontFamily = t.fontFamily), ps(t), t?.theme && t.theme in So ? t.themeVariables = So[t.theme].getThemeVariables(t.themeVariables) : t && (t.themeVariables = So.default.getThemeVariables(t.themeVariables)), yt((typeof t == "object" ? fs(t) : hs()).logLevel), tz();
}
N(gB, "initialize");
var _B = /* @__PURE__ */ N((e, t = {}) => {
	let { code: n } = mz(e);
	return oz.fromText(n, t);
}, "getDiagramFromText");
function vB(e, t, n, r) {
	iz(t, e), az(t, n, r, t.attr("id"));
}
N(vB, "addA11yInfo");
var yB = Object.freeze({
	render: hB,
	parse: aB,
	getDiagramFromText: _B,
	initialize: gB,
	getConfig: _s,
	setConfig: gs,
	getSiteConfig: hs,
	updateSiteConfig: ms,
	reset: /* @__PURE__ */ N(() => {
		bs();
	}, "reset"),
	globalReset: /* @__PURE__ */ N(() => {
		bs(as);
	}, "globalReset"),
	defaultConfig: as
});
yt(_s().logLevel), bs(_s());
var bB = /* @__PURE__ */ N((e, t, n) => {
	P.warn(e), r0(e) ? (n && n(e.str, e.hash), t.push({
		...e,
		message: e.str,
		error: e
	})) : (n && n(e), e instanceof Error && t.push({
		str: e.message,
		message: e.message,
		hash: e.name,
		error: e
	}));
}, "handleError"), xB = /* @__PURE__ */ N(async function(e = { querySelector: ".mermaid" }) {
	try {
		await SB(e);
	} catch (t) {
		if (r0(t) && P.error(t.str), oV.parseError && oV.parseError(t), !e.suppressErrors) throw P.error("Use the suppressErrors option to suppress these errors"), t;
	}
}, "run"), SB = /* @__PURE__ */ N(async function({ postRenderCallback: e, querySelector: t, nodes: n } = { querySelector: ".mermaid" }) {
	let r = yB.getConfig(), i;
	if (P.debug(`${e ? "" : "No "}Callback function found`), n) i = n;
	else if (t) i = document.querySelectorAll(t);
	else throw Error("Nodes and querySelector are both undefined");
	P.debug(`Found ${i.length} diagrams`), r?.startOnLoad !== void 0 && (P.debug("Start On Load: " + r?.startOnLoad), yB.updateSiteConfig({ startOnLoad: r?.startOnLoad }));
	let a = new s0.InitIDGenerator(r.deterministicIds, r.deterministicIDSeed), o, s = [];
	for (let t of Array.from(i)) {
		if (P.info("Rendering diagram: " + t.id), t.getAttribute("data-processed")) continue;
		t.setAttribute("data-processed", "true");
		let n = `mermaid-${a.next()}`;
		o = t.innerHTML, o = h2(s0.entityDecode(o)).trim().replace(/<br\s*\/?>/gi, "<br/>");
		let r = s0.detectInit(o);
		r && P.debug("Detected early reinit: ", r);
		try {
			let { svg: r, bindFunctions: i } = await aV(n, o, t);
			t.innerHTML = r, e && await e(n), i && i(t);
		} catch (e) {
			bB(e, s, oV.parseError);
		}
	}
	if (s.length > 0) throw s[0];
}, "runThrowsErrors"), CB = /* @__PURE__ */ N(function(e) {
	yB.initialize(e);
}, "initialize"), wB = /* @__PURE__ */ N(async function(e, t, n) {
	P.warn("mermaid.init is deprecated. Please use run instead."), e && CB(e);
	let r = {
		postRenderCallback: n,
		querySelector: ".mermaid"
	};
	typeof t == "string" ? r.querySelector = t : t && (r.nodes = t instanceof HTMLElement ? [t] : t), await xB(r);
}, "init"), TB = /* @__PURE__ */ N(async (e, { lazyLoad: t = !0 } = {}) => {
	tz(), oc(...e), t === !1 && await nz();
}, "registerExternalDiagrams"), EB = /* @__PURE__ */ N(function() {
	if (oV.startOnLoad) {
		let { startOnLoad: e } = yB.getConfig();
		e && oV.run().catch((e) => P.error("Mermaid failed to initialize", e));
	}
}, "contentLoaded");
typeof document < "u" && window.addEventListener("load", EB, !1);
var eV = /* @__PURE__ */ N(function(e) {
	oV.parseError = e;
}, "setParseErrorHandler"), tV = [], nV = !1, rV = /* @__PURE__ */ N(async () => {
	if (!nV) {
		for (nV = !0; tV.length > 0;) {
			let e = tV.shift();
			if (e) try {
				await e();
			} catch (e) {
				P.error("Error executing queue", e);
			}
		}
		nV = !1;
	}
}, "executeQueue"), iV = /* @__PURE__ */ N(async (e, t) => new Promise((n, r) => {
	let i = /* @__PURE__ */ N(() => new Promise((i, a) => {
		yB.parse(e, t).then((e) => {
			i(e), n(e);
		}, (e) => {
			P.error("Error parsing", e), oV.parseError?.(e), a(e), r(e);
		});
	}), "performCall");
	tV.push(i), rV().catch(r);
}), "parse"), aV = /* @__PURE__ */ N((e, t, n) => new Promise((r, i) => {
	let a = /* @__PURE__ */ N(() => new Promise((a, o) => {
		yB.render(e, t, n).then((e) => {
			a(e), r(e);
		}, (e) => {
			P.error("Error parsing", e), oV.parseError?.(e), o(e), i(e);
		});
	}), "performCall");
	tV.push(a), rV().catch(i);
}), "render"), oV = {
	startOnLoad: !0,
	mermaidAPI: yB,
	parse: iV,
	render: aV,
	init: wB,
	run: xB,
	registerExternalDiagrams: TB,
	registerLayoutLoaders: fP,
	initialize: CB,
	parseError: void 0,
	contentLoaded: EB,
	setParseErrorHandler: eV,
	detectType: ac,
	registerIconPacks: eg,
	getRegisteredDiagramsMetadata: /* @__PURE__ */ N(() => Object.keys(ic).map((e) => ({ id: e })), "getRegisteredDiagramsMetadata")
}, sV = oV, 
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/cssUtils.js
$ = (e) => e.replace(/\s*!important\s*$/i, "").trim(), cV = (e, t) => {
	let n = t;
	for (; n < e.length && /\s/.test(e[n]);) n += 1;
	let r = n;
	for (; n < e.length && /[a-z-]/i.test(e[n]);) n += 1;
	if (n === r) return !1;
	for (; n < e.length && /\s/.test(e[n]);) n += 1;
	return e[n] === ":";
}, lV = (e) => {
	let t = [], n = 0;
	for (; n < e.length;) {
		for (; n < e.length && /[\s;,]/.test(e[n]);) n += 1;
		if (n >= e.length) break;
		let r = n;
		for (; n < e.length && e[n] !== ":" && e[n] !== ";" && e[n] !== ",";) n += 1;
		if (n >= e.length || e[n] !== ":") break;
		let i = e.substring(r, n).trim().toLowerCase();
		n += 1;
		let a = n, o = 0, s = null;
		for (; n < e.length;) {
			let t = e[n];
			if (s) t === s && e[n - 1] !== "\\" && (s = null), n += 1;
			else if (t === "\"" || t === "'") s = t, n += 1;
			else if (t === "(") o += 1, n += 1;
			else if (t === ")") o = Math.max(0, o - 1), n += 1;
			else {
				if (o === 0 && (t === ";" || t === "," || /\s/.test(t) && cV(e, n))) break;
				n += 1;
			}
		}
		let c = $(e.substring(a, n));
		i && c && t.push({
			property: i,
			value: c
		}), n < e.length && (e[n] === ";" || e[n] === ",") && (n += 1);
	}
	return t;
}, uV = (e) => {
	let t = $(e);
	if (!t) return !1;
	if (typeof CSS < "u" && typeof CSS.supports == "function") return CSS.supports("color", t);
	if (typeof document < "u") {
		let e = document.createElement("div");
		return e.style.color = "", e.style.color = t, e.style.color !== "";
	}
	return !1;
}, dV = (e, t) => {
	let n = e.getAttribute("style");
	return n && lV(n).find((e) => e.property === t)?.value || "";
}, fV = (...e) => {
	for (let t of e) {
		let e = $(t || "");
		if (uV(e)) return e;
	}
}, pV = (e, t) => {
	let n = e.querySelector("text, foreignObject, div, span, p") || e, r = fV(n.getAttribute?.("fill"), dV(n, "fill"), n.style?.fill);
	if (r) return r;
	let i = fV(n.getAttribute?.("color"), dV(n, "color"), n.style?.color);
	if (i) return i;
	let a = fV(t);
	if (a) return a;
}, 
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/flowchart.js
mV = (e, t, n) => {
	switch (t) {
		case c.FILL:
		case c.STROKE:
			uV(n) && (e[t] = n);
			break;
		case c.STROKE_WIDTH:
		case c.STROKE_DASHARRAY: e[t] = n;
	}
}, hV = (e, t, n) => {
	t === s.COLOR && uV(n) && (e[s.COLOR] = n);
}, gV = (e, t, n) => {
	e && lV(e).forEach(({ property: e, value: r }) => {
		mV(t, e, r), hV(n, e, r);
	});
}, _V = (e, t) => {
	e && lV(e).forEach(({ property: e, value: n }) => {
		e === "fill" && uV(n) ? t[s.COLOR] = n : hV(t, e, n);
	});
}, vV = (e, t) => {
	e && [
		[c.FILL, e.getAttribute("fill")],
		[c.STROKE, e.getAttribute("stroke")],
		[c.STROKE_WIDTH, e.getAttribute("stroke-width")],
		[c.STROKE_DASHARRAY, e.getAttribute("stroke-dasharray")]
	].forEach(([e, n]) => {
		let r = $(n || "");
		r && mV(t, e, r);
	});
}, yV = (e, t) => {
	if (!e) return;
	let n = $(e.getAttribute("fill") || e.getAttribute("color") || "");
	uV(n) && (t[s.COLOR] = n);
}, bV = (e, t, n, r) => {
	if (!(t instanceof Map)) return;
	let i = t.get(e);
	i && (i.styles?.forEach((e) => {
		lV(e).forEach(({ property: e, value: t }) => {
			mV(n, e, t), hV(r, e, t);
		});
	}), i.textStyles?.forEach((e) => {
		lV(e).forEach(({ property: e, value: t }) => {
			hV(r, e, t);
		});
	}));
}, xV = (e, t, n) => {
	let r = e.nodes.map((e) => e.startsWith("flowchart-") ? e.split("-")[1] : e), i = t.querySelector(`[id='${e.id}']`);
	if (!i) throw Error("SubGraph element not found");
	let a = wV(i, t), o = i.getBBox(), s = {
		width: o.width,
		height: o.height
	}, c = {}, l = {}, u = i.querySelector(":scope > rect, :scope > path, :scope > polygon, :scope > ellipse") || i.querySelector(".cluster > rect, .cluster > path, .cluster > polygon, .cluster > ellipse") || i.querySelector("rect, path, polygon, ellipse");
	gV(i.getAttribute("style"), c, l), gV(u?.getAttribute("style"), c, l), vV(u, c);
	let d = i.querySelector(".cluster-label text, .cluster-label tspan") || i.querySelector("text");
	return _V(d?.getAttribute("style"), l), yV(d, l), bV(e.id, n, c, l), e.classes?.forEach((e) => {
		bV(e, n, c, l);
	}), {
		id: e.id,
		nodeIds: r,
		text: M(e.title),
		labelType: "text",
		...a,
		...s,
		containerStyle: c,
		labelStyle: l
	};
}, SV = (e, t, n) => {
	let r = t.querySelector(`[id*="${e.domId}"]`), i;
	if (!r) return;
	r.parentElement?.tagName.toLowerCase() === "a" && (i = r.parentElement.getAttribute("xlink:href"));
	let a = wV(i ? r.parentElement : r, t), o = r.getBBox(), s = {
		width: o.width,
		height: o.height
	}, c = {}, l = {};
	e.classes && n instanceof Map && (Array.isArray(e.classes) ? e.classes : [e.classes]).forEach((e) => {
		bV(e, n, c, l);
	}), e.styles?.forEach((e) => {
		gV(e, c, l);
	});
	let u = r.querySelector(".label-container");
	return gV(u?.getAttribute("style"), c, l), vV(u, c), Array.from(r.querySelectorAll(".label, .nodeLabel, .label text, .label tspan, .label span, .label div")).forEach((e) => {
		_V(e.getAttribute("style"), l), yV(e, l);
	}), {
		id: e.id,
		labelType: e.labelType,
		text: M(e.text || ""),
		type: e.type,
		link: i || void 0,
		...a,
		...s,
		containerStyle: c,
		labelStyle: l
	};
}, CV = (e, t, n) => {
	let r = n.querySelector(`[id*="${e.id}"]`);
	if (!r) throw Error("Edge element not found");
	let i = ft(r, wV(r, n));
	return e.length = void 0, {
		...e,
		...i,
		text: M(e.text)
	};
}, wV = (e, t) => {
	if (!e) throw Error("Element not found");
	let n = e.parentElement?.parentElement, r = e.childNodes[0], i = {
		x: 0,
		y: 0
	};
	if (r) {
		let { transformX: e, transformY: t } = at(r), n = r.getBBox();
		i = {
			x: Number(r.getAttribute("x")) || e + n.x || 0,
			y: Number(r.getAttribute("y")) || t + n.y || 0
		};
	}
	let { transformX: a, transformY: o } = at(e), s = {
		x: a + i.x,
		y: o + i.y
	};
	for (; n && n.id !== t.id;) {
		if (n.classList.value === "root" && n.hasAttribute("transform")) {
			let { transformX: e, transformY: t } = at(n);
			s.x += e, s.y += t;
		}
		n = n.parentElement;
	}
	return s;
}, TV = (e, t) => {
	let n = e.getVertices(), r = e.getEdges(), i = e.getSubGraphs(), a = e.getClasses(), o = {}, s = a instanceof Map ? a : {};
	n instanceof Map ? n.forEach((e, n) => {
		o[n] = SV(e, t, s);
	}) : typeof n == "object" && n && Object.entries(n).forEach(([e, n]) => {
		o[e] = SV(n, t, s);
	});
	let c = /* @__PURE__ */ new Map(), l = (Array.isArray(r) ? r : []).map((e) => {
		if (!t.querySelector(`[id*="${e.id}"]`)) return null;
		let n = `${e.start}-${e.end}`, r = c.get(n) || 0;
		return c.set(n, r + 1), CV(e, r, t);
	}).filter((e) => e !== null && e.reflectionPoints.length > 1);
	return {
		type: "flowchart",
		subGraphs: (Array.isArray(i) ? i : []).map((e) => xV(e, t, s)),
		vertices: o,
		edges: l
	};
}, 
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/elementSkeleton.js
EV = (e, t) => {
	let n = {};
	t?.label && (n.label = {
		text: M(t.label),
		fontSize: 16
	});
	let r = e.tagName;
	if (r === "line") n.startX = Number(e.getAttribute("x1")), n.startY = Number(e.getAttribute("y1")), n.endX = Number(e.getAttribute("x2")), n.endY = Number(e.getAttribute("y2"));
	else if (r === "path") {
		let t = e.getAttribute("d");
		if (!t) throw Error("Path element does not contain a \"d\" attribute");
		let r = t.split(/(?=[LC])/), i = r[0].substring(1).split(",").map((e) => parseFloat(e)), a = [];
		r.forEach((e) => {
			let t = e.substring(1).trim().split(" ").map((e) => {
				let [t, n] = e.split(",");
				return [parseFloat(t) - i[0], parseFloat(n) - i[1]];
			});
			a.push(...t);
		});
		let o = a[a.length - 1];
		n.startX = i[0], n.startY = i[1], n.endX = o[0], n.endY = o[1], n.points = a;
	}
	t?.label && (n.startY -= 10, n.endY -= 10);
	let i = e.getAttribute("stroke"), a = (i && i !== "none" ? i : "") || getComputedStyle(e).stroke || "";
	return n.strokeColor = a ? $(a) : null, n.strokeWidth = Number(e.getAttribute("stroke-width")), n.type = "arrow", n.strokeStyle = t?.strokeStyle || "solid", n.startArrowhead = t?.startArrowhead || null, n.endArrowhead = t?.endArrowhead || null, n;
}, eH = (e, t, n, r, i) => {
	let a = {};
	return a.type = "arrow", a.startX = e, a.startY = t, a.endX = n, a.endY = r, Object.assign(a, { ...i }), a;
}, tH = (e, t, n, r) => ({
	type: "text",
	x: e,
	y: t,
	text: n,
	width: r?.width || 20,
	height: r?.height || 20,
	fontSize: r?.fontSize || 20,
	id: r?.id,
	color: r?.color,
	groupId: r?.groupId,
	metadata: r?.metadata
}), nH = (e, t, n) => {
	let r = {}, i = Number(e.getAttribute("x")), a = Number(e.getAttribute("y"));
	r.type = "text", r.text = M(t), n?.id && (r.id = n.id), n?.groupId && (r.groupId = n.groupId);
	let o = e.getBBox();
	return r.width = o.width, r.height = o.height, r.x = i - o.width / 2, r.y = a, r.fontSize = parseInt(getComputedStyle(e).fontSize), r.color = pV(e), r;
}, rH = (e, t, n = {}) => {
	let r = {};
	r.type = t;
	let { label: i, subtype: a, id: o, groupId: s } = n;
	r.id = o, s && (r.groupId = s), i && (r.label = {
		text: M(i.text),
		fontSize: 16,
		textAlign: i?.textAlign,
		verticalAlign: i?.verticalAlign
	});
	let c = e.getBBox();
	switch (r.x = c.x, r.y = c.y, r.width = c.width, r.height = c.height, r.subtype = a, a) {
		case "highlight":
			let t = e.getAttribute("fill");
			t && (r.bgColor = $(t));
			break;
		case "note": r.strokeStyle = "dashed";
	}
	return r;
}, iH = (e, t, n, r, i, a) => {
	let o = {};
	o.startX = t, o.startY = n, o.endX = r, a?.groupId && (o.groupId = a.groupId), a?.id && (o.id = a.id), o.endY = i;
	let s = e.getAttribute("stroke");
	return o.strokeColor = s ? $(s) : null, o.strokeWidth = Number(e.getAttribute("stroke-width")), o.type = "line", o;
}, 
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/sequence.js
aH = {
	0: "SOLID",
	1: "DOTTED",
	3: "SOLID_CROSS",
	4: "DOTTED_CROSS",
	5: "SOLID_OPEN",
	6: "DOTTED_OPEN",
	24: "SOLID_POINT",
	25: "DOTTED_POINT"
}, oH = {
	SOLID: 0,
	DOTTED: 1,
	NOTE: 2,
	SOLID_CROSS: 3,
	DOTTED_CROSS: 4,
	SOLID_OPEN: 5,
	DOTTED_OPEN: 6,
	LOOP_START: 10,
	LOOP_END: 11,
	ALT_START: 12,
	ALT_ELSE: 13,
	ALT_END: 14,
	OPT_START: 15,
	OPT_END: 16,
	ACTIVE_START: 17,
	ACTIVE_END: 18,
	PAR_START: 19,
	PAR_AND: 20,
	PAR_END: 21,
	RECT_START: 22,
	RECT_END: 23,
	SOLID_POINT: 24,
	DOTTED_POINT: 25,
	AUTONUMBER: 26,
	CRITICAL_START: 27,
	CRITICAL_OPTION: 28,
	CRITICAL_END: 29,
	BREAK_START: 30,
	BREAK_END: 31,
	PAR_OVER_START: 32
}, sH = (e) => {
	let t;
	switch (e) {
		case oH.SOLID:
		case oH.SOLID_CROSS:
		case oH.SOLID_OPEN:
		case oH.SOLID_POINT:
			t = "solid";
			break;
		case oH.DOTTED:
		case oH.DOTTED_CROSS:
		case oH.DOTTED_OPEN:
		case oH.DOTTED_POINT:
			t = "dotted";
			break;
		default: t = "solid";
	}
	return t;
}, cH = (e, t) => {
	if (e.nextElementSibling?.classList.contains("sequenceNumber")) {
		let n = e.nextElementSibling?.textContent;
		if (!n) throw Error("sequence number not present");
		let r = {
			type: "rectangle",
			x: t.startX - 10,
			y: t.startY - 15,
			label: {
				text: n,
				fontSize: 14
			},
			bgColor: "#e9ecef",
			height: 30,
			subtype: "sequence"
		};
		Object.assign(t, { sequenceNumber: r });
	}
}, lH = (e, t, n) => {
	if (!e) throw "root node not found";
	let r = S(), i = Array.from(e.children), o = [];
	return i.forEach((e, i) => {
		let s = `${n?.id}-${i}`, c;
		switch (e.tagName) {
			case "line":
				c = iH(e, Number(e.getAttribute("x1")), Number(e.getAttribute("y1")), Number(e.getAttribute("x2")), Number(e.getAttribute("y2")), {
					groupId: r,
					id: s
				});
				break;
			case "text":
				c = nH(e, t, {
					groupId: r,
					id: s
				});
				break;
			case "circle": c = rH(e, "ellipse", {
				label: e.textContent ? { text: e.textContent } : void 0,
				groupId: r,
				id: s
			});
			default: c = rH(e, a[e.tagName], {
				label: e.textContent ? { text: e.textContent } : void 0,
				groupId: r,
				id: s
			});
		}
		o.push(c);
	}), o;
}, uH = (e, t) => {
	let n = t.getAttribute("fill"), r = t.getAttribute("stroke"), i = t.getAttribute("stroke-width"), a = t.getAttribute("stroke-dasharray");
	n && n !== "none" && (e.bgColor = $(n)), r && r !== "none" && (e.strokeColor = $(r)), i && (e.strokeWidth = Number(i)), a && a.trim() && (e.strokeStyle = "dashed");
}, dH = (e, t) => {
	let n = Array.from(t.querySelectorAll(".actor-top")), r = Array.from(t.querySelectorAll(".actor-bottom")), i = [], a = [], o = {}, s = e instanceof Map ? Array.from(e.values()) : Object.values(e), c = Array.from(t.querySelectorAll(".actor-line")), l = (e, t) => {
		let n = e.name, r = c.find((e) => e.getAttribute("name") === n);
		if (r) return r;
		let i = e.type === "participant" ? t.parentElement?.previousElementSibling : t.previousElementSibling;
		return i ? i.tagName === "line" ? i : i.querySelector("line") : null;
	};
	return s.forEach((e) => {
		let t = n.find((t) => t.getAttribute("name") === e.name), s = r.find((t) => t.getAttribute("name") === e.name);
		if (!t || !s) throw "root not found";
		let c = e.description;
		if (e.type === "participant") {
			let n = rH(t, "rectangle", {
				id: `${e.name}-top`,
				label: { text: c },
				subtype: "actor"
			});
			if (uH(n, t), !n) throw "Top Node element not found!";
			i.push([n]);
			let r = rH(s, "rectangle", {
				id: `${e.name}-bottom`,
				label: { text: c },
				subtype: "actor"
			});
			o[e.name] = {
				topId: `${e.name}-top`,
				bottomId: `${e.name}-bottom`,
				bindType: "rectangle"
			}, uH(r, s), i.push([r]);
			let u = l(e, t);
			if (u?.tagName !== "line") throw "Line not found";
			let d = Number(u.getAttribute("x1"));
			if (!n.height) throw "Top node element height is null";
			let f = n.y + n.height, p = r.y, m = iH(u, d, f, Number(u.getAttribute("x2")), p);
			a.push(m);
		} else if (e.type === "actor") {
			let n = lH(t, c, { id: `${e.name}-top` });
			i.push(n);
			let r = lH(s, c, { id: `${e.name}-bottom` });
			i.push(r);
			let u = l(e, t);
			if (u?.tagName !== "line") throw "Line not found";
			let d = Number(u.getAttribute("x1")), f = Number(u.getAttribute("y1")), p = Number(u.getAttribute("x2")), m = r.find((e) => e.type === "ellipse");
			if (m) {
				let e = iH(u, d, f, p, m.y);
				a.push(e);
			}
			let h = n.find((e) => e.type === "ellipse"), g = r.find((e) => e.type === "ellipse");
			h?.id && g?.id && (o[e.name] = {
				topId: h.id,
				bottomId: g.id,
				bindType: "ellipse"
			});
		}
	}), {
		nodes: i,
		lines: a,
		actorMap: o
	};
}, fH = (e, t, n) => {
	let r = [], i = Array.from(t.querySelectorAll("[class*=\"messageLine\"]")), a = Object.keys(aH), o = e.filter((e) => a.includes(e.type.toString()));
	return i.forEach((e, t) => {
		let i = o[t], a = aH[i.type], s = EV(e, {
			label: i?.message,
			strokeStyle: sH(i.type),
			endArrowhead: a === "SOLID_OPEN" || a === "DOTTED_OPEN" ? null : "arrow"
		}), c = n[i.from], l = n[i.to];
		c?.topId && l?.topId && (s.start = {
			type: c.bindType || "rectangle",
			id: c.topId
		}, s.end = {
			type: l.bindType || "rectangle",
			id: l.topId
		}), cH(e, s), r.push(s);
	}), r;
}, pH = (e, t) => {
	let n = Array.from(t.querySelectorAll(".note")).map((e) => e.parentElement), r = e.filter((e) => e.type === oH.NOTE), i = [];
	return n.forEach((e, t) => {
		if (!e) return;
		let n = e.firstChild, a = rH(n, "rectangle", {
			label: { text: r[t].message },
			subtype: "note"
		}), o = n.getAttribute("fill"), s = n.getAttribute("stroke"), c = n.getAttribute("stroke-width"), l = n.getAttribute("stroke-dasharray");
		o && o !== "none" && (a.bgColor = $(o)), s && s !== "none" && (a.strokeColor = $(s)), c && (a.strokeWidth = Number(c)), l && l.trim() && (a.strokeStyle = "dashed"), i.push(a);
	}), i;
}, mH = (e) => {
	let t = Array.from(e.querySelectorAll("[class*=activation]")), n = [];
	return t.forEach((e) => {
		let t = rH(e, "rectangle", {
			label: { text: "" },
			subtype: "activation"
		});
		(() => {
			let n = e.getAttribute("fill"), r = e.getAttribute("stroke"), i = e.getAttribute("stroke-width"), a = e.getAttribute("stroke-dasharray");
			n && n !== "none" && (t.bgColor = $(n)), r && r !== "none" && (t.strokeColor = $(r)), i && (t.strokeWidth = Number(i)), a && a.trim() && (t.strokeStyle = "dashed");
		})(), n.push(t);
	}), n;
}, hH = (e, t) => {
	let n = Array.from(t.querySelectorAll(".loopLine")), r = [], i = [], a = [];
	n.forEach((e) => {
		let t = iH(e, Number(e.getAttribute("x1")), Number(e.getAttribute("y1")), Number(e.getAttribute("x2")), Number(e.getAttribute("y2")));
		t.strokeStyle = "dotted", t.strokeColor = "#adb5bd", t.strokeWidth = 2, r.push(t);
	});
	let o = Array.from(t.querySelectorAll(".loopText")), s = e.filter((e) => e.type === oH.CRITICAL_START).map((e) => e.message);
	o.forEach((e) => {
		let t = e.textContent || "", n = nH(e, t), r = t.match(/\[(.*?)\]/)?.[1] || "";
		s.includes(r) && (n.x += 16), i.push(n);
	});
	let c = Array.from(t?.querySelectorAll(".labelBox")), l = Array.from(t?.querySelectorAll(".labelText"));
	return c.forEach((e, t) => {
		let n = rH(e, "rectangle", { label: { text: l[t]?.textContent || "" } });
		n.strokeColor = "#adb5bd", n.bgColor = "#e9ecef", n.width = void 0, a.push(n);
	}), {
		lines: r,
		texts: i,
		nodes: a
	};
}, gH = (e) => {
	let t = Array.from(e.querySelectorAll(".rect")).filter((e) => e.parentElement?.tagName !== "g"), n = [];
	return t.forEach((e) => {
		let t = rH(e, "rectangle", {
			label: { text: "" },
			subtype: "highlight"
		});
		n.push(t);
	}), n;
}, _H = (e, t) => {
	let n = e.db, r = [], i = n.getBoxes().map((e) => ({
		...e,
		fill: $(e.fill || "")
	})), a = gH(t), { nodes: o, lines: s, actorMap: c } = dH(n.getActors(), t), l = n.getMessages(), u = fH(l, t, c), d = pH(l, t), f = mH(t), p = hH(l, t);
	return r.push(a), r.push(...o), r.push(d), r.push(f), {
		type: "sequence",
		lines: s,
		arrows: u,
		nodes: r,
		loops: p,
		groups: i
	};
}, 
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/class.js
vH = (e) => {
	let t = {};
	return e && e.forEach((e) => {
		lV(e).forEach(({ property: e, value: n }) => {
			e && n && (t[e] = $(n));
		});
	}), t;
}, yH = {
	AGGREGATION: 0,
	EXTENSION: 1,
	COMPOSITION: 2,
	DEPENDENCY: 3,
	LOLLIPOP: 4
}, bH = {
	LINE: 0,
	DOTTED_LINE: 1
}, xH = 16, SH = (e) => {
	let t;
	switch (e) {
		case bH.LINE:
			t = "solid";
			break;
		case bH.DOTTED_LINE:
			t = "dotted";
			break;
		default: t = "solid";
	}
	return t;
}, CH = (e) => {
	let t;
	switch (e) {
		case yH.AGGREGATION:
			t = "diamond_outline";
			break;
		case yH.COMPOSITION:
			t = "diamond";
			break;
		case yH.EXTENSION:
			t = "triangle_outline";
			break;
		case "none":
			t = null;
			break;
		case yH.DEPENDENCY:
		default: t = "arrow";
	}
	return t;
}, wH = (e, t) => {
	let n = 0, r = 0, i = e;
	for (; i && i !== t;) {
		let { transformX: e, transformY: t } = at(i);
		n += e, r += t, i = i.parentElement;
	}
	return {
		tx: n,
		ty: r
	};
}, TH = /* @__PURE__ */ new Set([
	"triangle_outline",
	"diamond",
	"diamond_outline"
]), EH = (e, t = .5) => {
	if (e.length <= 2) return [...e];
	let n = [e[0]];
	for (let r = 1; r < e.length - 1; r++) {
		let i = n[n.length - 1], a = e[r], o = e[r + 1], s = o.x - i.x, c = o.y - i.y, l = Math.hypot(s, c);
		if (!l) continue;
		let u = Math.abs(s * (a.y - i.y) - c * (a.x - i.x)) / l, d = ((a.x - i.x) * s + (a.y - i.y) * c) / (l * l);
		u <= t && d >= -t && d <= 1 + t || n.push(a);
	}
	return n.push(e[e.length - 1]), n;
}, eU = (e) => {
	let t = lt(dt(e).map((e) => [e.x, e.y])).map(([e, t]) => ({
		x: e,
		y: t
	})), n = ut(e);
	return n && t.length >= 2 && (t[0] = {
		x: n.startX,
		y: n.startY
	}, t[t.length - 1] = {
		x: n.endX,
		y: n.endY
	}), EH(t);
}, tU = (e, t, n) => {
	let r = e.x - t.x, i = e.y - t.y, a = Math.hypot(r, i);
	return a ? {
		x: e.x + r / a * n,
		y: e.y + i / a * n
	} : e;
}, nU = (e, t) => {
	let n = lt(t.map((e) => [e.x, e.y])).map(([e, t]) => ({
		x: e,
		y: t
	}));
	if (n.length < 2) throw Error("Arrow route must contain at least two points");
	let r = n[0], i = n[n.length - 1];
	e.startX = r.x, e.startY = r.y, e.endX = i.x, e.endY = i.y, e.points = n.map((e) => [e.x - r.x, e.y - r.y]);
}, rU = (e) => {
	let t = e.points?.map(([t, n]) => ({
		x: e.startX + t,
		y: e.startY + n
	})).filter((e) => Number.isFinite(e.x) && Number.isFinite(e.y));
	if (!t || t.length < 2) return e;
	let n = [...t], r = !!e.startArrowhead && TH.has(e.startArrowhead), i = !!e.endArrowhead && TH.has(e.endArrowhead);
	if (!r && !i) return e;
	if (r && (n[0] = tU(n[0], n[1], xH)), i) {
		let e = n.length - 1;
		n[e] = tU(n[e], n[e - 1], xH);
	}
	return nU(e, n), e;
}, iU = (e, t) => {
	let n = $(e.getAttribute("stroke") || getComputedStyle(e).stroke || ""), r = parseFloat(e.getAttribute("stroke-width") || getComputedStyle(e).strokeWidth || "1");
	uV(n) && n !== "none" && (t.strokeColor = n), Number.isFinite(r) && r > 0 && (t.strokeWidth = r);
}, aU = (e) => {
	let t = [];
	return e.forEach((e) => {
		eU(e).forEach((e) => {
			let n = t[t.length - 1];
			n && n.x === e.x && n.y === e.y || t.push(e);
		});
	}), EH(t);
}, oU = (e, t, n) => {
	if (e.length < 2) throw Error(`Class diagram edge ${t?.id || "<unknown>"} is missing usable path points`);
	let r = e[0], i = e[e.length - 1], a = eH(r.x, r.y, i.x, i.y, {
		id: t?.getAttribute("data-id") || t?.id || void 0,
		...n,
		points: e.map((e) => [e.x - r.x, e.y - r.y])
	});
	return t && iU(t, a), rU(a);
}, sU = (e, t) => oU(aU(e), e[0], t), cU = (e, t) => {
	let n = eU(e);
	return oU([n[0], n[n.length - 1]], e, t);
}, lU = (e, t) => {
	let n = ((e) => e.points?.map(([t, n]) => ({
		x: e.startX + t,
		y: e.startY + n
	})).filter((e) => Number.isFinite(e.x) && Number.isFinite(e.y)) || [])(e);
	if (n.length < 2) return null;
	let r = t === "start", i = r ? n[0] : n[n.length - 1], a = r ? n[1] : n[n.length - 2], o = a.x === i.x ? r ? -1 : 1 : Math.sign(a.x - i.x), s = a.y === i.y ? 1 : Math.sign(a.y - i.y);
	return {
		x: i.x + o * 20,
		y: i.y + (s >= 0 ? 12 : -28)
	};
}, uU = (e, t) => {
	let n = e;
	for (; n && n !== t;) {
		if (n.classList.contains("annotation-group") || n.classList.contains("label-group")) return "header";
		if (n.classList.contains("members-group")) return "members";
		if (n.classList.contains("methods-group")) return "methods";
		n = n.parentElement;
	}
	return "other";
}, dU = (e, t, n) => {
	let r = [], i = [], a = [];
	return Object.values(e).forEach((e) => {
		let { domId: o, id: s } = e, c = S(), l = vH(e.styles || e.cssStyles), u;
		try {
			u = n ? n(s) : void 0;
		} catch {
			u = void 0;
		}
		let d = u && t.querySelector(`#${u}`) || t.querySelector(`#${o}`) || t.querySelector(`[data-id='${s}']`) || ((e) => {
			let n = RegExp(`^classId-${e}(?:-|$)`);
			return Array.from(t.querySelectorAll("[id]")).filter((e) => n.test(e.id))[0];
		})(s);
		if (!d) throw Error(`DOM Node with id ${o} not found`);
		let f = d.querySelector("rect") || d, p = f.getBBox(), { tx: m, ty: h } = wH(f, t), g = {
			type: "rectangle",
			id: s,
			groupId: c,
			x: p.x + m,
			y: p.y + h,
			width: p.width,
			height: p.height,
			metadata: { classId: s }
		}, _ = f.getAttribute("fill"), v = f.getAttribute("stroke"), y = f.getAttribute("stroke-width"), b = f.getAttribute("stroke-dasharray"), x = getComputedStyle(f), C = $(_ || l.fill || (_ ? x.fill : "")), w = $(v || l.stroke || (v ? x.stroke : "")), T = y || l["stroke-width"] || (y ? x.strokeWidth : ""), E = b || l["stroke-dasharray"] || (b ? x.strokeDasharray === "none" ? "" : x.strokeDasharray : ""), D = (e) => {
			if (!e || !uV(e)) return !1;
			let t = e.toLowerCase();
			return t !== "none" && t !== "transparent" && t !== "rgba(0, 0, 0, 0)" && t !== "black" && t !== "#000" && t !== "#000000" && t !== "rgb(0, 0, 0)" && t !== "rgba(0, 0, 0, 1)";
		};
		g.bgColor = D(C) ? C : void 0, g.strokeColor = D(w) ? w : void 0, g.strokeWidth = T ? Number(T) : void 0, g.strokeStyle = E && E.trim().length > 0 ? "dashed" : void 0, r.push(g), [...Array.from(d.querySelectorAll("line")), ...Array.from(d.querySelectorAll("g.divider path"))].forEach((e) => {
			let { tx: n, ty: r } = wH(e, t), a, o, l, u;
			if (e.tagName.toLowerCase() === "line") a = Number(e.getAttribute("x1")) + n, o = Number(e.getAttribute("y1")) + r, l = Number(e.getAttribute("x2")) + n, u = Number(e.getAttribute("y2")) + r;
			else {
				let t = e.getBBox();
				a = t.x + n, l = t.x + t.width + n, u = o = t.y + t.height / 2 + r;
			}
			if (a === l && o === u) return;
			let d = iH(e, a, o, l, u, {
				groupId: c,
				id: S()
			});
			d.strokeColor = g.strokeColor ? g.strokeColor : void 0, d.strokeWidth = g.strokeWidth === void 0 ? void 0 : g.strokeWidth, d.strokeStyle = g.strokeStyle ? g.strokeStyle : void 0, d.metadata = { classId: s }, i.push(d);
		});
		let O = Array.from(d.querySelectorAll("text, foreignObject")), k = [];
		O.forEach((e) => {
			let n = e.tagName.toLowerCase() === "foreignobject", r = n ? [] : Array.from(e.querySelectorAll("tspan")), i = r.length ? r.map((e) => e.textContent?.trim()).filter(Boolean).join("\n") : e.textContent?.trim() || "";
			if (!i) return;
			let a = e.getBBox(), { ty: o } = wH(e, t), s = parseFloat(getComputedStyle(e).fontSize || "");
			if (n && (!Number.isFinite(s) || !s)) {
				let t = e.querySelector("div, span, p");
				t && (s = parseFloat(getComputedStyle(t).fontSize || ""));
			}
			(!Number.isFinite(s) || s <= 0) && (s = Math.max(12, a.height * .6)), s *= .9;
			let c = pV(e, l.color);
			k.push({
				section: uU(e, d),
				text: M(i),
				x: a.x,
				y: a.y + o,
				width: g && g.width ? Math.max(g.width - 8, a.width) : a.width,
				height: a.height,
				fontSize: s,
				color: c
			});
		});
		let ee = k.filter((e) => e.section === "header").sort((e, t) => e.y - t.y || e.x - t.x);
		if (!g.label) {
			let e = ee.length === 0 && k.length === 1 ? k : ee;
			e.length > 0 && (g.label = {
				text: e.map((e) => e.text).join("\n"),
				fontSize: Math.max(...e.map((e) => e.fontSize)),
				color: e.find((e) => e.color)?.color,
				verticalAlign: "top"
			});
		}
		k.filter((e) => ee.length > 0 ? e.section !== "header" : !(g.label && k.length === 1)).forEach((e) => {
			let t = tH((g?.x || 0) + 4, e.y, e.text, {
				width: e.width,
				height: e.height,
				fontSize: e.fontSize,
				color: e.color,
				id: S(),
				groupId: c,
				metadata: { classId: s }
			});
			a.push(t);
		});
	}), {
		nodes: r,
		lines: i,
		text: a
	};
}, fU = (e, t, n, r) => {
	let i = Array.from(n.querySelectorAll(".edgePaths path[data-edge=\"true\"]:not([id^=\"edgeNote\"]):not([id*=\"-cyclic-special-\"])"));
	if (e.length === 0) return {
		arrows: [],
		text: []
	};
	let a = [], o = [], s = 0;
	return e.forEach((e) => {
		let { id1: c, id2: l, relation: u } = e, d = t.find((e) => e.id === c), f = t.find((e) => e.id === l);
		if (!d) throw Error(`parseRelations: Cannot find node with id ${c}`);
		if (!f) throw Error(`parseRelations: Cannot find node with id ${l}`);
		let p = SH(u.lineType), m = CH(u.type1), h = CH(u.type2), g;
		if (c === l) {
			let t = ((e, t) => [
				`${e}-cyclic-special-1`,
				`${e}-cyclic-special-mid`,
				`${e}-cyclic-special-2`
			].map((e) => t.querySelector(`path[id="${e}"][data-edge="true"]`)).filter((e) => e !== null))(c, n);
			if (!t.length) throw Error(`parseRelations: Cannot find rendered SVG edge for relation ${c} -> ${l}`);
			g = sU(t, {
				strokeStyle: p,
				startArrowhead: m,
				endArrowhead: h,
				label: e.title ? { text: e.title } : void 0,
				start: {
					type: "rectangle",
					id: d.id
				},
				end: {
					type: "rectangle",
					id: f.id
				}
			});
		} else {
			let t = i[s];
			if (!t) throw Error(`parseRelations: Cannot find rendered SVG edge for relation ${c} -> ${l}`);
			s += 1, g = cU(t, {
				strokeStyle: p,
				startArrowhead: m,
				endArrowhead: h,
				label: e.title ? { text: e.title } : void 0,
				start: {
					type: "rectangle",
					id: d.id
				},
				end: {
					type: "rectangle",
					id: f.id
				}
			});
		}
		a.push(g);
		let { relationTitle1: _, relationTitle2: v } = e, y = c === l, b, x;
		if (_ && _ !== "none") {
			if (y) {
				let e = lU(g, "start");
				e && (b = e.x, x = e.y);
			} else switch (r) {
				case "TB":
					b = g.startX - 20, g.endX < g.startX && (b -= 15), x = g.startY + 15;
					break;
				case "BT":
					b = g.startX + 20, g.endX > g.startX && (b += 15), x = g.startY - 15;
					break;
				case "LR":
					b = g.startX + 20, x = g.startY + 15, g.endY > g.startY && (x += 15);
					break;
				case "RL":
					b = g.startX - 20, x = g.startY - 15, g.startY > g.endY && (x -= 15);
					break;
				default: b = g.startX - 20, x = g.startY + 15;
			}
			b ??= g.startX - 20, x ??= g.startY + 15;
			let e = tH(b, x, _, { fontSize: 16 });
			o.push(e);
		}
		if (v && v !== "none") {
			if (y) {
				let e = lU(g, "end");
				e && (b = e.x, x = e.y);
			} else switch (r) {
				case "TB":
					b = g.endX + 20, g.endX < g.startX && (b += 15), x = g.endY - 15;
					break;
				case "BT":
					b = g.endX - 20, g.endX > g.startX && (b -= 15), x = g.endY + 15;
					break;
				case "LR":
					b = g.endX - 20, x = g.endY - 15, g.endY > g.startY && (x -= 15);
					break;
				case "RL":
					b = g.endX + 20, x = g.endY + 15, g.startY > g.endY && (x += 15);
					break;
				default: b = g.endX + 20, x = g.endY - 15;
			}
			b ??= g.endX + 20, x ??= g.endY + 15;
			let e = tH(b, x, v, { fontSize: 16 });
			o.push(e);
		}
	}), {
		arrows: a,
		text: o
	};
}, pU = (e, t, n) => {
	let r = [], i = [];
	return e.forEach((e, a) => {
		let { id: o, text: s, class: c } = e, l = t.querySelector(`#${o}`);
		if (!l) throw Error(`Node with id ${o} not found!`);
		let { transformX: u, transformY: d } = at(l), f = rH(l.firstChild, "rectangle", {
			id: o,
			subtype: "note",
			label: { text: s }
		});
		if (Object.assign(f, {
			x: f.x + u,
			y: f.y + d
		}), r.push(f), c) {
			let e = n.find((e) => e.id === c);
			if (!e) throw Error(`class node with id ${c} not found!`);
			let r = t.querySelector(`path[id="edgeNote${a + 1}"][data-edge="true"]`);
			if (r) {
				i.push(((e, t) => sU([e], t))(r, {
					strokeStyle: "dotted",
					startArrowhead: null,
					endArrowhead: null,
					start: {
						id: f.id,
						type: "rectangle"
					},
					end: {
						id: e.id,
						type: "rectangle"
					}
				}));
				return;
			}
			let o = f.x + (f.width || 0) / 2, s = eH(o, f.y + (f.height || 0), o, e.y, {
				strokeStyle: "dotted",
				startArrowhead: null,
				endArrowhead: null,
				start: {
					id: f.id,
					type: "rectangle"
				},
				end: {
					id: e.id,
					type: "rectangle"
				}
			});
			i.push(s);
		}
	}), {
		notes: r,
		connectors: i
	};
}, mU = (e, t) => {
	let n = e.db, r = n.getDirection?.() || "TB", i = [], a = [], o = [], s = [], c = n.getNamespaces?.() || [], l = n.getClasses?.() || {}, u = l instanceof Map ? Object.fromEntries(l) : l;
	if (u && Object.keys(u).length) {
		let e = dU(u, t, typeof n.lookUpDomId == "function" ? n.lookUpDomId.bind(n) : void 0);
		i.push(e.nodes), a.push(...e.lines), o.push(...e.text), s.push(...e.nodes);
	}
	let { arrows: d, text: f } = fU(n.getRelations?.() || [], s, t, r), { notes: p, connectors: m } = pU(n.getNotes?.() || [], t, s);
	return i.push(p), d.push(...m), o.push(...f), {
		type: "class",
		nodes: i,
		lines: a,
		arrows: d,
		text: o,
		namespaces: c
	};
}, 
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/er.js
hU = 18, gU = (e) => {
	let t = {};
	return e && e.forEach((e) => {
		lV(e).forEach(({ property: e, value: n }) => {
			e && n && (t[e] = $(n));
		});
	}), t;
}, _U = (e) => {
	if (e == null || e === "") return;
	let t = typeof e == "number" ? e : parseFloat($(e));
	if (!(!Number.isFinite(t) || t <= 0)) return t;
}, vU = (e, t) => {
	let n = 0, r = 0, i = e;
	for (; i && i !== t;) {
		let { transformX: e, transformY: t } = at(i);
		n += e, r += t, i = i.parentElement;
	}
	return {
		tx: n,
		ty: r
	};
}, yU = (e) => {
	let t = Array.from(e.querySelectorAll("tspan"));
	return M(t.length ? t.map((e) => e.textContent?.trim()).filter(Boolean).join("\n") : e.textContent?.trim() || "");
}, bU = (e) => {
	let t = e.querySelector("text, foreignObject, div, span, p") || e, n = parseFloat(getComputedStyle(t).fontSize || "");
	return (!Number.isFinite(n) || n <= 0) && (n = Math.max(12, e.getBBox().height * .75)), n;
}, xU = (e, t, n) => {
	let r = yU(e);
	if (!r) return null;
	let i = e.getBBox(), { tx: a, ty: o } = vU(e, t);
	return {
		className: e.getAttribute("class") || "",
		text: r,
		x: i.x + a,
		y: i.y + o,
		width: i.width,
		height: i.height,
		fontSize: bU(e),
		color: pV(e, n)
	};
}, SU = (e, t, n, r, i, a, o) => {
	let { tx: s, ty: c } = vU(e, t), l = 0, u = 0, d = 0, f = 0;
	if (e.tagName.toLowerCase() === "line") l = Number(e.getAttribute("x1")) + s, u = Number(e.getAttribute("y1")) + c, d = Number(e.getAttribute("x2")) + s, f = Number(e.getAttribute("y2")) + c;
	else {
		let t = ut(e);
		if (!t) return null;
		l = t.startX + s, u = t.startY + c, d = t.endX + s, f = t.endY + c;
	}
	let p = {
		type: "line",
		id: S(),
		groupId: n,
		startX: l,
		startY: u,
		endX: d,
		endY: f,
		metadata: { entityId: r }
	};
	return i && uV(i) && i !== "none" && (p.strokeColor = i), a !== void 0 && (p.strokeWidth = a), o && (p.strokeStyle = o), p;
}, CU = (e) => {
	switch (e?.toLowerCase()) {
		case "one": return "cardinality_one";
		case "many": return "cardinality_many";
		case "only_one": return "cardinality_exactly_one";
		case "one_or_more": return "cardinality_one_or_many";
		case "zero_or_one": return "cardinality_zero_or_one";
		case "zero_or_more": return "cardinality_zero_or_many";
		default: return null;
	}
}, wU = (e) => {
	switch (e) {
		case "dotted": return "dotted";
		case "dashed": return "dashed";
		default: return "solid";
	}
}, TU = (e, t) => {
	let n = t.querySelector(`path[id="${e.id}"][data-edge="true"]`);
	return n ? [n] : e.start === e.end ? [
		`${e.start}-cyclic-special-1`,
		`${e.start}-cyclic-special-mid`,
		`${e.start}-cyclic-special-2`
	].map((e) => t.querySelector(`path[id="${e}"][data-edge="true"]`)).filter((e) => e !== null) : [];
}, EU = (e) => {
	let t = [];
	return e.forEach((e) => {
		dt(e).forEach((e) => {
			let n = t[t.length - 1];
			n && n.x === e.x && n.y === e.y || t.push(e);
		});
	}), t;
}, eW = (e, t) => {
	let n = t.querySelector(`[id="${e.id}"]`);
	if (!n) throw Error(`ER entity ${e.id} not found in rendered SVG`);
	let r = e.attributes.length ? S() : void 0, i = n.getBBox(), { tx: a, ty: o } = vU(n, t), s = gU([...e.cssStyles || [], ...e.cssCompiledStyles || []]), c = $(s.fill || ""), l = $(s.stroke || ""), u = _U(s["stroke-width"]), d = $(s["stroke-dasharray"] || ""), f = Array.from(n.querySelectorAll("g.label")).map((e) => xU(e, t, s.color)).filter((e) => e !== null), p = f.find((e) => e.className.includes("name")) || f[0], m = f.filter((e) => e !== p), h = p?.text || M(e.alias || e.label || ""), g = {
		type: "rectangle",
		id: e.id,
		groupId: r,
		x: i.x + a,
		y: i.y + o,
		width: i.width,
		height: i.height,
		label: {
			text: h,
			fontSize: e.attributes.length ? hU : p?.fontSize || 16,
			color: p?.color,
			textAlign: "center",
			verticalAlign: e.attributes.length ? "top" : "middle"
		},
		metadata: {
			entityId: e.id,
			entityLabel: e.label,
			entityAlias: e.alias
		}
	};
	return uV(c) && c !== "none" && (g.bgColor = c), uV(l) && l !== "none" && (g.strokeColor = l), u && Number.isFinite(u) && u > 0 && (g.strokeWidth = u), d && d !== "none" && (g.strokeStyle = "dashed"), {
		container: g,
		lines: Array.from(n.querySelectorAll(".divider path, path.divider, line.divider")).map((n) => SU(n, t, r, e.id, g.strokeColor, g.strokeWidth, g.strokeStyle)).filter((e) => e !== null),
		text: m.map((t) => tH(t.x, t.y, t.text, {
			id: S(),
			groupId: r,
			width: t.width,
			height: t.height,
			fontSize: hU,
			color: t.color,
			metadata: { entityId: e.id }
		}))
	};
}, tW = (e, t) => {
	let n = TU(e, t);
	if (!n.length) throw Error(`ER relationship ${e.id} not found in rendered SVG`);
	let r = EU(n);
	if (r.length < 2) throw Error(`ER relationship ${e.id} is missing usable path points`);
	let i = r[0], a = r[r.length - 1], o = n[0], s = $(o.getAttribute("stroke") || getComputedStyle(o).stroke || ""), c = Number(o.getAttribute("stroke-width") || getComputedStyle(o).strokeWidth || 1), l = eH(i.x, i.y, a.x, a.y, {
		id: e.id,
		label: e.label ? {
			text: M(e.label),
			fontSize: 16,
			textAlign: "center"
		} : void 0,
		strokeStyle: wU(e.pattern),
		startArrowhead: CU(e.arrowTypeStart),
		endArrowhead: CU(e.arrowTypeEnd),
		start: {
			type: "rectangle",
			id: e.start
		},
		end: {
			type: "rectangle",
			id: e.end
		},
		points: r.map((e) => [e.x - i.x, e.y - i.y])
	});
	return uV(s) && s !== "none" && (l.strokeColor = s), Number.isFinite(c) && c > 0 && (l.strokeWidth = c), l;
}, nW = (e, t) => {
	let n = e.getData(), r = n.nodes, i = n.edges, a = [], o = [], s = [];
	r.forEach((e) => {
		let n = eW(e, t);
		a.push(n.container), o.push(...n.lines), s.push(...n.text);
	});
	let c = i.map((e) => tW(e, t));
	return {
		type: "erd",
		nodes: [a],
		lines: o,
		arrows: c,
		text: s
	};
}, 
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/state.js
rW = (e) => {
	let t = $(e || "");
	return !t || t === "none" || t === "transparent" || t === "rgba(0, 0, 0, 0)" || t === "rgba(0,0,0,0)" ? !1 : uV(t);
}, iW = (e, t, n) => {
	switch (t) {
		case c.FILL:
		case c.STROKE:
			rW(n) && (e[t] = $(n));
			break;
		case c.STROKE_WIDTH:
		case c.STROKE_DASHARRAY: $(n) && (e[t] = $(n));
	}
}, aW = (e, t, n) => {
	t === s.COLOR && rW(n) && (e[s.COLOR] = $(n));
}, oW = (e, t, n) => {
	e && lV(e).forEach(({ property: e, value: r }) => {
		iW(t, e, r), aW(n, e, r);
	});
}, sW = (e, t) => {
	e && lV(e).forEach(({ property: e, value: n }) => {
		e === c.FILL && rW(n) ? t[s.COLOR] = $(n) : aW(t, e, n);
	});
}, cW = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.filter(Boolean).forEach((e) => {
		lV(e || "").forEach(({ property: e }) => {
			t.add(e);
		});
	}), t;
}, lW = (e, t, n) => {
	e && [
		[c.FILL, e.getAttribute("fill")],
		[c.STROKE, e.getAttribute("stroke")],
		[c.STROKE_WIDTH, e.getAttribute("stroke-width")],
		[c.STROKE_DASHARRAY, e.getAttribute("stroke-dasharray")]
	].forEach(([e, r]) => {
		if (!n.has(e) || t[e]) return;
		let i = $(r || "");
		i && iW(t, e, i);
	});
}, uW = (e, t, n) => {
	if (!e) return;
	let r = [e, ...Array.from(e.querySelectorAll("text, foreignObject, div, span, p"))];
	for (let e of r) {
		if (t[s.COLOR] || (n.has(s.COLOR) || n.has(c.FILL)) && (sW(e.getAttribute("style"), t), t[s.COLOR])) break;
		let r = $(e.getAttribute("fill") || e.getAttribute("color") || "");
		(n.has(s.COLOR) || n.has(c.FILL)) && rW(r) && (t[s.COLOR] = r);
	}
}, dW = (e, t) => {
	let n = 0, r = 0, i = e;
	for (; i && i !== t;) {
		let { transformX: e, transformY: t } = at(i);
		n += e, r += t, i = i.parentElement;
	}
	return {
		tx: n,
		ty: r
	};
}, fW = (e, t) => {
	let n = e.getBBox(), { tx: r, ty: i } = dW(e, t);
	return {
		x: n.x + r,
		y: n.y + i,
		width: n.width,
		height: n.height
	};
}, pW = (e, t) => {
	let n = e.querySelector("line.divider");
	if (!n) return;
	let { tx: r, ty: i } = dW(n, t);
	return {
		startX: Number(n.getAttribute("x1")) + r,
		startY: Number(n.getAttribute("y1")) + i,
		endX: Number(n.getAttribute("x2")) + r,
		endY: Number(n.getAttribute("y2")) + i
	};
}, mW = (e) => {
	let t = e.getBBox();
	return Math.abs(t.width * t.height);
}, hW = (e, t) => {
	let n = e.getAttribute("style");
	if (!n) return;
	let r = lV(n).find((e) => e.property === t);
	if (r) return $(r.value);
}, gW = (e, t) => {
	let n = e.map((e) => ({
		element: e,
		area: mW(e)
	})).filter(({ area: e }) => Number.isFinite(e) && e > 0);
	return n.length === 0 ? null : n.sort((e, n) => t === "largest" ? n.area - e.area : e.area - n.area)[0].element;
}, _W = (e, t) => {
	if (!e || !t.has(c.FILL) && !t.has(c.STROKE)) return;
	let n = $(e.getAttribute("fill") || hW(e, c.FILL) || ""), r = $(e.getAttribute("stroke") || hW(e, c.STROKE) || "");
	if (rW(n)) return n;
	if (rW(r)) return r;
}, vW = (e) => {
	if (e.length < 2) return e;
	let t = e.slice(1), n = t.filter((e) => e.trim().length > 0).reduce((e, t) => {
		let n = t.match(/^\s*/)?.[0].length ?? 0;
		return Math.min(e, n);
	}, 1e400);
	return !Number.isFinite(n) || n <= 0 ? e.map((e) => e.trimEnd()) : [e[0].trimEnd(), ...t.map((e) => e.replace(RegExp(`^\\s{0,${n}}`), "").trimEnd())];
}, yW = (e) => {
	let t = /* @__PURE__ */ new Set(), n = (e) => (e && t.add(e), e), r = (e) => {
		let r = e.find((e) => !t.has(e));
		return n(r || null);
	};
	return (t) => {
		let i = [
			`[id='${t.domId}']`,
			`[id='${t.id}']`,
			`[data-id='${t.id}']`
		];
		for (let t of i) {
			let r = e.querySelector(t);
			if (r) return n(r);
		}
		switch (t.shape) {
			case "divider": return r(Array.from(e.querySelectorAll("g.statediagram-cluster-alt")));
			case "stateStart": return r(Array.from(e.querySelectorAll("g.node.default")).filter((e) => e.querySelector("circle.state-start")));
			case "stateEnd": return r(Array.from(e.querySelectorAll("g.node.default")).filter((e) => !e.querySelector("circle.state-start")));
			default: return null;
		}
	};
}, bW = (e, t) => {
	switch (t) {
		case "roundedWithTitle": return e.querySelector("rect.outer") || e.querySelector("rect") || e;
		case "divider": return e.querySelector("rect.divider") || e.querySelector("rect") || e;
		case "rectWithTitle": return e.querySelector("rect.outer") || e.querySelector("rect") || e;
		case "stateStart":
		case "stateEnd": return gW(Array.from(e.querySelectorAll("circle, ellipse, path")), "largest") || e;
		default: return e.querySelector("rect, path, circle, ellipse, polygon") || e;
	}
}, xW = (e, t, n) => {
	let r = n(e);
	if (!r) throw Error(`State node element not found for "${e.id}"`);
	let i = bW(r, e.shape), a = {}, o = {}, s = [
		e.labelStyle,
		...e.cssCompiledStyles || [],
		...e.cssStyles || []
	], c = cW(s);
	s.filter(Boolean).forEach((e) => {
		oW(e, a, o);
	}), lW(i, a, c), uW(r, o, c);
	let l = fW(i, t);
	return {
		id: e.id,
		shape: e.shape,
		text: vW(Array.isArray(e.label) ? e.label.map((e) => M(e)) : M(e.label || "").split("\n")).join("\n"),
		description: e.description ? (Array.isArray(e.description) ? e.description : [e.description]).map((e) => M(e)).filter((e) => e.length > 0) : [],
		x: l.x,
		y: l.y,
		width: l.width,
		height: l.height,
		parentId: e.parentId,
		position: e.position,
		containerStyle: a,
		labelStyle: o,
		dividerLine: e.shape === "rectWithTitle" ? pW(r, t) : void 0,
		endInnerColor: e.shape === "stateEnd" ? _W(gW(Array.from(r.querySelectorAll("circle, ellipse, path")), "smallest"), c) : void 0,
		isRenderable: e.shape !== "noteGroup"
	};
}, SW = (e, t) => {
	let n = t.querySelector(`[id='${e.id}']`);
	if (!n) return null;
	let { tx: r, ty: i } = dW(n, t), a = ft(n, {
		x: r,
		y: i
	}, "MCL");
	if (a.reflectionPoints.length < 2) return null;
	let o = {}, s = (e, t) => {
		switch (e) {
			case c.STROKE:
				rW(t) && (o.strokeColor = $(t));
				break;
			case c.STROKE_WIDTH: {
				let e = parseFloat($(t));
				Number.isFinite(e) && e > 0 && (o.strokeWidth = e);
				break;
			}
			case c.STROKE_DASHARRAY: $(t) && (o.strokeStyle = "dashed");
		}
	};
	[e.style].filter(Boolean).forEach((e) => {
		lV(e || "").forEach(({ property: e, value: t }) => {
			s(e, t);
		});
	});
	let l = e.arrowhead === "none" || e.classes?.includes("note-edge");
	return {
		id: e.id,
		start: e.start,
		end: e.end,
		text: M(e.label || ""),
		...a,
		strokeColor: o.strokeColor,
		strokeWidth: o.strokeWidth,
		strokeStyle: l ? "dashed" : o.strokeStyle,
		isNoteEdge: l
	};
}, CW = (e, t) => {
	let { nodes: n, edges: r } = e.getData(), i = yW(t);
	return {
		type: "state",
		nodes: n.map((e) => xW(e, t, i)),
		edges: r.map((e) => SW(e, t)).filter((e) => e !== null)
	};
}, 
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/mermaidExecutionQueue.js
wW = Promise.resolve(), TW = (e) => {
	let t = wW.then(e, e);
	return wW = t.then(() => void 0, () => void 0), t;
}, 
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parseMermaid.js
EW = null, eG = 0, tG = (e) => {
	let t = e.querySelector("svg");
	if (!t) throw Error("SVG element not found");
	let n = t.getBoundingClientRect(), r = n.width, i = n.height;
	t.setAttribute("width", `${r}`), t.setAttribute("height", `${i}`);
	let a = unescape(encodeURIComponent(t.outerHTML));
	return {
		type: "graphImage",
		mimeType: "image/svg+xml",
		dataURL: `data:image/svg+xml;base64,${btoa(a)}`,
		width: r,
		height: i
	};
}, nG = async (e, t = i) => TW(async () => {
	let n = t.themeVariables?.fontSize ?? i.themeVariables.fontSize, r = {
		...i,
		...t,
		fontSize: n,
		themeVariables: {
			...i.themeVariables,
			...t.themeVariables,
			fontSize: n
		}
	}, a = ((e) => JSON.stringify(e))(r);
	a !== EW && (sV.initialize(r), EW = a);
	let o = await sV.mermaidAPI.getDiagramFromText(ot(e)), s = `mermaid-to-excalidraw-${eG++}`, c = document.createElement("div");
	c.setAttribute("style", "opacity: 0; position: fixed; z-index: -1; left: -99999px; top: -99999px;");
	let l = `${s}-container`;
	c.id = l, document.getElementById(l)?.remove(), document.body.appendChild(c);
	try {
		let { svg: t } = await sV.render(s, e, c), n;
		c.innerHTML = t;
		try {
			switch (o.type) {
				case "flowchart-v2":
				case "graph":
					n = TV(o.db, c);
					break;
				case "sequence":
					n = _H(o, c);
					break;
				case "class":
				case "classDiagram":
					n = mU(o, c);
					break;
				case "er":
					n = nW(o.db, c);
					break;
				case "state":
				case "stateDiagram":
					n = CW(o.db, c);
					break;
				default: n = tG(c);
			}
		} catch (e) {
			console.error("Error processing Mermaid diagram:", e), n = tG(c);
		}
		return n;
	} finally {
		c.remove();
	}
}), 
// ../../node_modules/.pnpm/@excalidraw+mermaid-to-excalidraw@2.2.2/node_modules/@excalidraw/mermaid-to-excalidraw/dist/index.js
rG = /* @__PURE__ */ t({ parseMermaidToExcalidraw: () => iG }), iG = async (e, t) => {
	let n = t || {}, r = parseInt(n.themeVariables?.fontSize ?? "") || 20;
	return pt(await nG(e, {
		...n,
		themeVariables: { ...n.themeVariables }
	}), { fontSize: r });
};
export { fw as $, dl as $n, i_ as $t, SE as A, Sl as An, K as At, oE as B, tu as Bn, a0 as Bt, wO as C, ep as Cn, b7 as Ct, bO as D, H as Dn, y7 as Dt, xO as E, lp as En, C7 as Et, pE as F, es as Fn, T1 as Ft, cT as G, lc as Gn, _g as Gt, mT as H, xc as Hn, s0 as Ht, uE as I, El as In, o0 as It, eT as J, hc as Jn, gg as Jt, oT as K, wc as Kn, Cg as Kt, lE as L, wl as Ln, _1 as Lt, bE as M, sl as Mn, g4 as Mt, _E as N, ul as Nn, E1 as Nt, fD as O, wa as On, v7 as Ot, hE as P, au as Pn, w1 as Pt, pw as Q, eu as Qn, s_ as Qt, cE as R, _s as Rn, u0 as Rt, TO as S, eh as Sn, r9 as St, SO as T, op as Tn, T7 as Tt, dT as U, Ts as Un, S1 as Ut, hT as V, ao as Vn, y1 as Vt, uT as W, rl as Wn, d_ as Wt, vw as X, Cl as Xn, yg as Xt, Cw as Y, Tl as Yn, Tg as Yt, gw as Z, iu as Zn, o_ as Zt, rk as _, rg as _n, aS as _t, nP as a, pg as an, cn as ar, tw as at, ek as b, ah as bn, dS as bt, gA as c, vg as cn, F as cr, sC as ct, Tk as d, Eg as dn, ht as dr, tC as dt, a_ as en, su as er, uw as et, pA as f, e_ as fn, N as fr, eC as ft, ik as g, ag as gn, mS as gt, lk as h, ug as hn, hS as ht, EN as i, wg as in, ln as ir, nw as it, xE as j, _l as jn, d4 as jt, dD as k, il as kn, J as kt, Ck as l, t_ as ln, P as lr, oC as lt, dk as m, dg as mn, wS as mt, mP as n, bg as nn, L as nr, iw as nt, uA as o, xg as on, on as or, ew as ot, vk as p, iG as parseMermaidToExcalidraw, fg as pn, TS as pt, nT as q, ol as qn, Sg as qt, pP as r, hg as rn, I as rr, rw as rt, Q as s, mg as sn, rn as sr, fC as st, rG as t, r_ as tn, Sa as tr, lw as tt, cA as u, n_ as un, gt as ur, nC as ut, nk as v, eg as vn, x9 as vt, CO as w, vp as wn, S7 as wt, EO as x, U as xn, C9 as xt, tk as y, wh as yn, o9 as yt, sE as z, V as zn, h1 as zt };
