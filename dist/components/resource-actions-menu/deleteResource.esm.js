import { error as e } from "../../lib/debug.esm.js";
import { showDialog as t } from "../../lib/dialogs/helpers.esm.js";
import "../../lib/dialogs/index.esm.js";
import n from "./DeleteResourceDialog.esm.js";
import r from "../message-dialog/MessageDialog.esm.js";
import "../message-dialog/index.esm.js";
// src/components/resource-actions-menu/deleteResource.ts
var i = /* @__PURE__ */ new WeakMap();
function a({ logic: a, subject: o, resourceName: s, isContainer: c, eventTarget: l, onPendingChange: u, onSuccess: d, onError: f }) {
	let p = i.get(a);
	if (p || (p = /* @__PURE__ */ new Set(), i.set(a, p)), p.has(o.uri)) return;
	p.add(o.uri);
	let m = p;
	try {
		t(n, {
			props: {
				resourceName: s,
				isContainer: c,
				onConfirm: async () => {
					u?.(!0);
					try {
						await a.recursiveDelete(o), d?.(), l.dispatchEvent(new CustomEvent("solid-resource-deleted", {
							detail: { resource: o },
							bubbles: !0,
							composed: !0
						}));
					} catch (t) {
						throw e(`Failed to delete ${s}`, t), f?.(t), t;
					} finally {
						m.delete(o.uri), u?.(!1);
					}
				}
			},
			onClose: (e) => {
				e ? t(r, { props: {
					title: "Resource deleted",
					message: `Deleted "${s}"${c ? " and all of its contents" : ""}.`
				} }) : m.delete(o.uri);
			}
		});
	} catch (e) {
		throw m.delete(o.uri), e;
	}
}
export { a as requestResourceDeletion };

//# sourceMappingURL=deleteResource.esm.js.map