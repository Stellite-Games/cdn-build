var e = new Set([
	"area",
	"base",
	"br",
	"col",
	"embed",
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
]), t = new Set(["script", "style"]), n = /(?:<(\/?)([a-zA-Z][a-zA-Z0-9\:-]*)(?:\s([^>]*?))?((?:\s*\/)?)>|(<\!\-\-)([\s\S]*?)(\-\->)|(<\!)([\s\S]*?)(>))/gm, r = 64, i = 46, a = 45, o = 58, s = 95, c = 61, l = 34, u = 39, d = 92;
function f(e) {
	return e >= 97 && e <= 122 || e >= 65 && e <= 90 || e >= 48 && e <= 57 || e === r || e === i || e === a || e === o || e === s;
}
function p(e) {
	let t = {};
	if (e) {
		let n = "none", r, i = "", a;
		for (let o = 0; o < e.length; o++) {
			let s = e.charCodeAt(o);
			if (n === "none") f(s) ? (r && (t[r] = i, r = void 0, i = ""), a = o, n = "key") : s === c && r && (n = "value");
			else if (n === "key") f(s) || (r = e.substring(a, o), n = s === c ? "value" : "none");
			else if (s === l || s === u) {
				let t = s === l ? "\"" : "'", r = o + 1, a = e.indexOf(t, r);
				for (; a > 0 && e.charCodeAt(a - 1) === d;) a = e.indexOf(t, a + 1);
				if (a === -1) break;
				i = e.substring(r, a), o = a, n = "none";
			}
		}
		n === "key" && a != null && a < e.length && (r = e.substring(a, e.length)), r && (t[r] = i);
	}
	return t;
}
function m(r) {
	let i = typeof r == "string" ? r : r.value, a, o, s, c, l, u, d, f, m, h = [];
	n.lastIndex = 0, o = a = {
		type: 0,
		children: []
	};
	let g = 0;
	function _() {
		c = i.substring(g, n.lastIndex - s[0].length), c && o.children.push({
			type: 2,
			value: c,
			parent: o
		});
	}
	for (; s = n.exec(i);) if (u = s[5] || s[8], d = s[6] || s[9], f = s[7] || s[10], t.has(o.name) && s[2] !== o.name) l = n.lastIndex - s[0].length, o.children.length > 0 && (o.children[0].value += s[0]);
	else {
		if (u === "<!--") {
			if (l = n.lastIndex - s[0].length, t.has(o.name)) continue;
			m = {
				type: 3,
				value: d,
				parent: o,
				loc: [{
					start: l,
					end: l + u.length
				}, {
					start: n.lastIndex - f.length,
					end: n.lastIndex
				}]
			}, h.push(m), m.parent.children.push(m);
		} else if (u === "<!") l = n.lastIndex - s[0].length, m = {
			type: 4,
			value: d,
			parent: o,
			loc: [{
				start: l,
				end: l + u.length
			}, {
				start: n.lastIndex - f.length,
				end: n.lastIndex
			}]
		}, h.push(m), m.parent.children.push(m);
		else if (s[1] !== "/") {
			if (_(), t.has(o.name)) {
				g = n.lastIndex, _();
				continue;
			}
			m = {
				type: 1,
				name: s[2] + "",
				attributes: p(s[3]),
				parent: o,
				children: [],
				loc: [{
					start: n.lastIndex - s[0].length,
					end: n.lastIndex
				}]
			}, h.push(m), m.parent.children.push(m), s[4] && s[4].indexOf("/") > -1 || e.has(m.name) ? (m.loc[1] = m.loc[0], m.isSelfClosingTag = !0) : o = m;
		} else _(), s[2] + "" === o.name ? (m = o, o = m.parent, m.loc.push({
			start: n.lastIndex - s[0].length,
			end: n.lastIndex
		}), c = i.substring(m.loc[0].end, m.loc[1].start), m.children.length === 0 && m.children.push({
			type: 2,
			value: c,
			parent: o
		})) : s[2] + "" === h[h.length - 1].name && h[h.length - 1].isSelfClosingTag === !0 && (m = h[h.length - 1], m.loc.push({
			start: n.lastIndex - s[0].length,
			end: n.lastIndex
		}));
		g = n.lastIndex;
	}
	return c = i.slice(g), o.children.push({
		type: 2,
		value: c,
		parent: o
	}), a;
}
var h = class {
	constructor(e) {
		this.callback = e;
	}
	visit(e, t, n) {
		if (this.callback(e, t, n), Array.isArray(e.children)) for (let t = 0; t < e.children.length; t++) {
			let n = e.children[t];
			this.visit(n, e, t);
		}
	}
};
function g(e, t) {
	return new h(t).visit(e);
}
var _ = {
	lang: void 0,
	message: void 0,
	abortEarly: void 0,
	abortPipeEarly: void 0
};
function v(e) {
	return e ? {
		lang: e?.lang ?? void 0,
		message: e?.message,
		abortEarly: e?.abortEarly ?? void 0,
		abortPipeEarly: e?.abortPipeEarly ?? void 0
	} : _;
}
function y(e) {
	let t = typeof e;
	return t === "string" ? `"${e}"` : t === "number" || t === "bigint" || t === "boolean" ? `${e}` : t === "object" || t === "function" ? (e && Object.getPrototypeOf(e)?.constructor?.name) ?? "null" : t;
}
function b(e, t, n, r, i) {
	let a = i && "input" in i ? i.input : n.value, o = i?.expected ?? e.expects ?? null, s = i?.received ?? y(a), c = {
		kind: e.kind,
		type: e.type,
		input: a,
		expected: o,
		received: s,
		message: `Invalid ${t}: ${o ? `Expected ${o} but r` : "R"}eceived ${s}`,
		requirement: e.requirement,
		path: i?.path,
		issues: i?.issues,
		lang: r.lang,
		abortEarly: r.abortEarly,
		abortPipeEarly: r.abortPipeEarly
	}, l = e.kind === "schema", u = i?.message ?? e.message ?? (e.reference, c.lang, void 0) ?? (l ? (c.lang, void 0) : null) ?? r.message ?? (c.lang, void 0);
	u !== void 0 && (c.message = typeof u == "function" ? u(c) : u), l && (n.typed = !1), n.issues ? n.issues.push(c) : n.issues = [c];
}
function x(e, t) {
	let n = [...new Set(e)];
	return n.length > 1 ? `(${n.join(` ${t} `)})` : n[0] ?? "never";
}
function S(e) {
	return e["~standard"] = {
		version: 1,
		vendor: "valibot",
		validate: (t) => e["~run"]({ value: t }, v())
	}, e;
}
function C(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: C,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && b(this, "input", e, t), e;
		}
	};
}
function w(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: w,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = this.operation(e.value), e;
		}
	};
}
function T(e, t, n) {
	return typeof e.fallback == "function" ? e.fallback(t, n) : e.fallback;
}
function E(e, t, n) {
	return typeof e.default == "function" ? e.default(t, n) : e.default;
}
function D(e, t) {
	return S({
		kind: "schema",
		type: "array",
		reference: D,
		expects: "Array",
		async: !1,
		item: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				for (let r = 0; r < n.length; r++) {
					let i = n[r], a = this.item["~run"]({ value: i }, t);
					if (a.issues) {
						let o = {
							type: "array",
							origin: "value",
							input: n,
							key: r,
							value: i
						};
						for (let t of a.issues) t.path ? t.path.unshift(o) : t.path = [o], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.value.push(a.value);
				}
			} else b(this, "type", e, t);
			return e;
		}
	});
}
function O(e, t) {
	return S({
		kind: "schema",
		type: "object",
		reference: O,
		expects: "Object",
		async: !1,
		entries: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in this.entries) {
					let i = this.entries[r], a = r in n;
					if (a || (i.type === "exact_optional" || i.type === "optional" || i.type === "nullish") && i.default !== void 0) {
						let o = a ? n[r] : E(i), s = i["~run"]({ value: o }, t);
						if (s.issues) {
							let i = {
								type: "object",
								origin: "value",
								input: n,
								key: r,
								value: o
							};
							for (let t of s.issues) t.path ? t.path.unshift(i) : t.path = [i], e.issues?.push(t);
							if (e.issues ||= s.issues, t.abortEarly) {
								e.typed = !1;
								break;
							}
						}
						s.typed || (e.typed = !1), e.value[r] = s.value;
					} else if (i.fallback !== void 0) e.value[r] = T(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (b(this, "key", e, t, {
						input: void 0,
						expected: `"${r}"`,
						path: [{
							type: "object",
							origin: "key",
							input: n,
							key: r,
							value: n[r]
						}]
					}), t.abortEarly)) break;
				}
			} else b(this, "type", e, t);
			return e;
		}
	});
}
function k(e, t) {
	return S({
		kind: "schema",
		type: "optional",
		reference: k,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = E(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
function A(e, t) {
	return S({
		kind: "schema",
		type: "picklist",
		reference: A,
		expects: x(e.map(y), "|"),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : b(this, "type", e, t), e;
		}
	});
}
function j() {
	return S({
		kind: "schema",
		type: "unknown",
		reference: j,
		expects: "unknown",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
function M(...e) {
	return S({
		...e[0],
		pipe: e,
		"~run"(t, n) {
			for (let r of e) if (r.kind !== "metadata") {
				if (t.issues && (r.kind === "schema" || r.kind === "transformation")) {
					t.typed = !1;
					break;
				}
				t.issues && (n.abortEarly || n.abortPipeEarly) || (t = r["~run"](t, n));
			}
			return t;
		}
	});
}
function N(e, t, n) {
	let r = e["~run"]({ value: t }, v(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
export { A as a, w as c, g as d, k as i, j as l, C as n, M as o, O as r, N as s, D as t, m as u };
