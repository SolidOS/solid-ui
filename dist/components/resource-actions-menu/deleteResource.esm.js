import { error as e } from "../../lib/debug.esm.js";
import { showDialog as t } from "../../lib/dialogs/helpers.esm.js";
import "../../lib/dialogs/index.esm.js";
import n from "./DeleteResourceDialog.esm.js";
// src/components/resource-actions-menu/deleteResource.ts
var r = /* @__PURE__ */ new WeakMap();
function i({ logic: i, subject: a, resourceName: o, isContainer: s, eventTarget: c, onPendingChange: l, onSuccess: u, onError: d }) {
	let f = r.get(i);
	if (f || (f = /* @__PURE__ */ new Set(), r.set(i, f)), f.has(a.uri)) return;
	f.add(a.uri);
	let p = f;
	try {
		t(n, {
			props: {
				resourceName: o,
				isContainer: s,
				onConfirm: async () => {
					l?.(!0);
					try {
						await i.recursiveDelete(a), u?.(), c.dispatchEvent(new CustomEvent("solid-resource-deleted", {
							detail: { resource: a },
							bubbles: !0,
							composed: !0
						}));
					} catch (t) {
						throw e(`Failed to delete ${o}`, t), d?.(t), t;
					} finally {
						p.delete(a.uri), l?.(!1);
					}
				}
			},
			onClose: (e) => {
				e || p.delete(a.uri);
			}
		});
	} catch (e) {
		throw p.delete(a.uri), e;
	}
}
export { i as requestResourceDeletion };

//# sourceMappingURL=deleteResource.esm.js.map