import { n, r } from "./chunk-EIO257PC.js";
import "./chunk-SRAX5OIU.js";
// ../../node_modules/.pnpm/@excalidraw+excalidraw@0.18_786435c9dcfb0bb011c63efea81a5de8/node_modules/@excalidraw/excalidraw/dist/prod/subset-worker.chunk.js
var e = import.meta.url ? new URL(import.meta.url) : void 0;
typeof window > "u" && typeof self < "u" && (self.onmessage = async (e) => {
	switch (e.data.command) {
		case n.Subset:
			let t = await r(e.data.arrayBuffer, e.data.codePoints);
			self.postMessage(t, { transfer: [t] });
	}
});
export { e as WorkerUrl };
