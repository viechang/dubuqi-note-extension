import { n as e, r, t } from "./chunk-SVP7TREG.js";
import { t as n } from "./chunk-JWPE2WC7.js";
import { fr as i, lr as a } from "./dist.js";
import { g as o, t as s } from "./mermaid-parser.core.js";
// ../../node_modules/.pnpm/mermaid@11.17.2/node_modules/mermaid/dist/chunks/mermaid.core/railroadDiagram-O6MQD6OU.mjs
var c = o().Railroad.parser.LangiumParser, l = /* @__PURE__ */ i((e) => {
	switch (e.$type) {
		case "RailroadTerminalExpr": return {
			type: "terminal",
			value: e.value
		};
		case "RailroadNonTerminalExpr": return {
			type: "nonterminal",
			name: e.name
		};
		case "RailroadSpecialExpr": return {
			type: "special",
			text: e.text
		};
		case "RailroadSequenceExpr": {
			let r = e.elements.map(l);
			return r.length === 1 ? r[0] : {
				type: "sequence",
				elements: r
			};
		}
		case "RailroadChoiceExpr": {
			let r = e.alternatives.map(l);
			return r.length === 1 ? r[0] : {
				type: "choice",
				alternatives: r
			};
		}
		case "RailroadOptionalExpr": return {
			type: "optional",
			element: l(e.element)
		};
		case "RailroadOneOrMoreExpr": return {
			type: "repetition",
			element: l(e.element),
			min: 1,
			max: 1e400
		};
		case "RailroadZeroOrMoreExpr": return {
			type: "repetition",
			element: l(e.element),
			min: 0,
			max: 1e400
		};
		default: throw Error(`Unsupported railroad expression: ${e.$type}`);
	}
}, "transformExpression"), u = /* @__PURE__ */ i((e) => ({
	name: e.name,
	definition: l(e.definition)
}), "transformRule"), d = /* @__PURE__ */ i((e) => {
	n(e, t), e.title && t.setTitle(e.title), e.rules.map((e) => t.addRule(u(e)));
}, "populateDb"), f = {
	parser: {
		parse: /* @__PURE__ */ i((e) => {
			t.clear(), a.debug("[Railroad Parser] Starting Langium parse");
			let r = c.parse(e);
			if (r.lexerErrors.length > 0 || r.parserErrors.length > 0) throw new s(r);
			let n = r.value;
			a.debug("[Railroad Parser] Parsed rules:", n.rules.length), d(n), a.debug("[Railroad Parser] Parse complete");
		}, "parse"),
		parser: { yy: t }
	},
	db: t,
	renderer: r,
	styles: e
};
export { f as diagram };
