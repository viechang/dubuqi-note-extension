import { n as e, r, t } from "./chunk-SVP7TREG.js";
import { t as n } from "./chunk-JWPE2WC7.js";
import { fr as i, lr as a } from "./dist.js";
import { t as o, u } from "./mermaid-parser.core.js";
// ../../node_modules/.pnpm/mermaid@11.17.2/node_modules/mermaid/dist/chunks/mermaid.core/pegDiagram-XKGWAZYB.mjs
var c = u().RailroadPeg.parser.LangiumParser, l = /* @__PURE__ */ i((e) => {
	let r = e.alternatives.map(s);
	return r.length === 1 ? r[0] : {
		type: "choice",
		alternatives: r
	};
}, "transformOrderedChoice"), s = /* @__PURE__ */ i((e) => {
	let r = e.elements.map(d);
	return r.length === 1 ? r[0] : {
		type: "sequence",
		elements: r
	};
}, "transformSequence"), d = /* @__PURE__ */ i((e) => {
	let r = p(e.suffix);
	return e.operator ? {
		type: "special",
		text: e.operator === "&" ? `&${f(r)}` : `!${f(r)}`
	} : r;
}, "transformPrefix"), f = /* @__PURE__ */ i((e) => {
	switch (e.type) {
		case "terminal": return `"${e.value}"`;
		case "nonterminal": return e.name;
		case "special": return e.text;
		default: return "(...)";
	}
}, "nodeToLabel"), p = /* @__PURE__ */ i((e) => {
	let r = m(e.primary);
	if (!e.operator) return r;
	switch (e.operator) {
		case "?": return {
			type: "optional",
			element: r
		};
		case "*": return {
			type: "repetition",
			element: r,
			min: 0,
			max: 1e400
		};
		case "+": return {
			type: "repetition",
			element: r,
			min: 1,
			max: 1e400
		};
		default: throw Error(`Unsupported PEG suffix operator: ${e.operator}`);
	}
}, "transformSuffix"), m = /* @__PURE__ */ i((e) => {
	switch (e.$type) {
		case "PegLiteral": return {
			type: "terminal",
			value: e.value
		};
		case "PegIdentifier": return {
			type: "nonterminal",
			name: e.name
		};
		case "PegGroup": return l(e.element);
		case "PegAny": return {
			type: "special",
			text: e.dot
		};
		default: throw Error(`Unsupported PEG primary node: ${e.$type}`);
	}
}, "transformPrimary"), h = /* @__PURE__ */ i((e) => ({
	name: e.name,
	definition: l(e.definition)
}), "transformRule"), g = /* @__PURE__ */ i((e) => {
	n(e, t), e.title && t.setTitle(e.title), e.rules.map((e) => t.addRule(h(e)));
}, "populateDb"), _ = {
	parser: {
		parse: /* @__PURE__ */ i((e) => {
			t.clear(), a.debug("[PEG Parser] Starting Langium parse");
			let r = c.parse(e);
			if (r.lexerErrors.length > 0 || r.parserErrors.length > 0) throw new o(r);
			let n = r.value;
			a.debug("[PEG Parser] Parsed rules:", n.rules.length), g(n), a.debug("[PEG Parser] Parse complete");
		}, "parse"),
		parser: { yy: t }
	},
	db: t,
	renderer: r,
	styles: e
};
export { _ as diagram };
