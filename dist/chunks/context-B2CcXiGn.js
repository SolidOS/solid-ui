import { v as e } from "./components-DUjPuwq2.js";
// src/lib/file-explorer/context.ts
var t = e(Symbol("file-explorer")), n = function(e) {
	let t = () => {
		throw Error(`Context '${e}' is missing. Is the component inside its provider?`);
	};
	return new Proxy({}, {
		get: t,
		set: t,
		has: t,
		ownKeys: t,
		getOwnPropertyDescriptor: t,
		defineProperty: t,
		deleteProperty: t
	});
}("file-explorer");
export { t as n, n as t };

//# sourceMappingURL=context-B2CcXiGn.js.map