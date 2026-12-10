var e = class extends Error {
	constructor(e) {
		let t = Error, n = t.stackTraceLimit;
		n !== void 0 && (t.stackTraceLimit = 0), super(), n !== void 0 && (t.stackTraceLimit = n), this.source = e;
	}
}, t = class extends Error {
	constructor(e, t) {
		try {
			var n = String(t instanceof Error ? t.message : t);
		} catch {}
		super(n, { cause: t }), this.source = e;
	}
};
function n(e) {
	return e instanceof t ? e.cause : e;
}
var r = class extends Error {
	constructor() {
		super("");
	}
}, i = class extends Error {
	constructor() {
		super("");
	}
}, a = 1024, o = 2048, s = 4096, c = 8192, l = 16384, u = 32768, d = 65536, f = 1 << 17, p = 1 << 18, m = 1 << 19, h = 1 << 21, g = 1 << 20, _ = 1 << 22, ee = 1 << 20, v = 1024, te = 2048, ne = 4096, re = 1 << 18, ie = 1 << 21, ae = 8192, oe = 32768, se = 16384, ce = 1 << 19, le = 1 << 17, ue = 65536, de = 1 << 22, y = 1 << 23, fe = 1 << 29, b = {}, pe = {}, me = typeof Proxy == "function", he = {}, ge = Symbol("refresh"), x = Set;
function _e(e) {
	let t = e.pe;
	for (; t;) t.R |= 32, _e(t), t = t.Ge;
}
function ve(e) {
	e.l &= -33, En(e);
}
var ye;
function be(e) {
	try {
		e();
	} catch (e) {
		ye ||= [e], j();
	}
}
function xe(e) {
	let t = ye;
	if (ye = void 0, t && !e) throw t[0];
}
function Se(e, t = !1, n) {
	let r = e.R;
	if (r & 64) return;
	t && (n || e.T === null || e.T.me === null && e.T.Le === null || Se(e, !1, !0), e.R = r | 64, e.X && (Mn(e), (e.m & 1 && e.T?.Re != null || r & 2048 || Yt.length) && j()));
	let i = n ? e.T.me : e.pe;
	for (n ? e.T.me = null : e.pe = null; i;) {
		let e = i;
		e.l &= -33, mn(e, k), Cn(e), i.Me = i, Se(i, !0), i = i.Ge;
	}
	if (n || (e.be = 0), t && !n && !(r & 32) && e._parent !== null && !(e._parent.R & 64)) {
		let t = e.Me, n = e.Ge;
		t === null ? e._parent.pe = n : t.Ge = n, n !== null && (n.Me = t), e.Me = null;
	}
	if (we(e, n), t && e.ze) {
		let t = e.ze;
		e.ze = void 0, be(t);
	}
}
function Ce(e, t) {
	let n = e.pe;
	t.Me = null, t.Ge = n, n !== null && (n.Me = t), e.pe = t;
}
function we(e, t) {
	let n = t ? e.T.Le : e.ke;
	if (n) {
		if (t ? e.T.Le = null : e.ke = null, Array.isArray(n)) for (let e = n.length - 1; e >= 0; e--) be(n[e]);
		else be(n);
	}
}
function Te(e, t) {
	let n = e;
	for (; n.l & 4 && n._parent;) n = n._parent;
	if (n.id != null) return ke(n.id, t ? n.be++ : n.be);
	throw Error();
}
function Ee(e) {
	return Te(e, !0);
}
function De(e, t, n) {
	return e?.id ?? (t ? n?.id : n?.id == null ? void 0 : Ee(n));
}
function Oe(e) {
	return Te(e, !1);
}
function ke(e, t) {
	let n = t.toString(36), r = n.length - 1;
	return e + (r ? String.fromCharCode(64 + r) : "") + n;
}
function Ae() {
	return F ? I : null;
}
function S() {
	return I;
}
function je(e, t = I) {
	return t && (t.ke ? Array.isArray(t.ke) ? t.ke.push(e) : t.ke = [t.ke, e] : t.ke = e), e;
}
function Me(e) {
	return !!(e.R & 64);
}
function Ne(e = !0) {
	Se(this, e), ye && !N.Y && xe();
}
function Pe(e) {
	let t = I, n = e?.transparent ?? !1, r = {
		id: De(e, n, t),
		l: n ? 4 : 0,
		R: 0,
		Qe: !0,
		Ke: t?.Qe ? t.Ke : t,
		pe: null,
		Ge: null,
		Me: null,
		ke: null,
		A: t?.A || he,
		be: 0,
		T: null,
		_parent: t,
		dispose: Ne
	};
	return t && Ce(t, r), r;
}
function Fe(e, t) {
	let n = Pe(t);
	return V(n, () => e(Ne.bind(n, !0)));
}
var Ie = null, C = null, Le = null, Re = null, ze = null, Be = null, Ve = null, He = null, Ue = null, We = null, Ge = null;
function Ke(e, t, n, r, i, a, o, s, c, l, u) {
	Ie = e, C = t, Le = n, Re = r, ze = i, Be = a, Ve = o, He = s, Ue = c, We = l, Ge = u;
}
var qe = null, Je = null, Ye = null, Xe = null, Ze = null;
function Qe(e, t, n, r, i) {
	qe = e, Je = t, Ye = n, Xe = r, Ze = i;
}
var $e = null, et = null;
function tt(e, t) {
	$e = e, et = t;
}
var nt = null, w = null, rt = null, it = null, at = null, ot = null, st = null;
function ct(e, t, n, r, i, a) {
	w = e, rt = t, it = n, at = r, ot = i, st = a;
}
var lt = void 0, ut = [];
function dt(e, t = null) {
	let n = {
		ln: [],
		rn: [[], []],
		fn: [],
		eo: null,
		_parent: t,
		P: e,
		Pe: null,
		tt: 0,
		nt: !1,
		nn: null,
		Ue: !1,
		un: !1,
		I: null
	};
	return e || ut.push(n), n;
}
var T = null;
function ft(e) {
	T = e;
}
var E = null, pt = null, mt = null;
function ht(e, t) {
	if (N.Y && !t || E !== null) return _t(e);
	mt === null ? mt = O(e) : vt(O(e), mt), j();
}
function D(e) {
	return e.T.Re = O(e.T.Re);
}
function gt(e) {
	return e = O(e), ut.indexOf(e) === -1 ? null : e;
}
function O(e) {
	for (; e.eo !== null;) e = e.eo;
	return e;
}
function _t(e) {
	if (C && e?.P) return;
	let t = E;
	t === null ? E = e === null ? dt(!1) : O(e) : e !== null && vt(O(e), t), N.Y || j();
}
function vt(e, t) {
	e = O(e), t = O(t), e === t || e.P || t.P || (e.eo = t, t.tt += e.tt, t.nt ||= e.nt, Jt(t.ln, e.ln), Jt(t.rn[0], e.rn[0]), Jt(t.rn[1], e.rn[1]), Jt(t.fn, e.fn), e.I !== null && Jt(t.I ??= [], e.I), ut.splice(ut.indexOf(e), 1));
}
function yt(e) {
	let t = bt;
	bt ??= e;
	let n = e.tt !== 0 || Ct(e.ln, e) || !!Ue?.(e);
	return bt = t, n;
}
var bt = null;
function xt(e) {
	return Ct(e.ln, e, !0);
}
function St(e, t) {
	let n = e.T?.se;
	if (n === void 0) return !0;
	for (let e of n) {
		let n = e.T?.Re;
		if (n == null || O(n) === t) return !0;
	}
	return !1;
}
function Ct(e, t, n = !1) {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (!(!(i.m & 1) || i.R & 64 || i.l & 8192 || i.T.Re !== null && D(i) !== t || n && !St(i, t))) {
			if (i.i === 1) {
				if (!(w && i.l & -2147483648 && !t.P) && wt(i, bt ?? t)) return !0;
			} else for (let e = i.o; e !== null; e = e.t) {
				let n = e.u;
				if ((n.i === 1 && n.m & 1 && !(w && n.l & -2147483648 && !t.P) || n.R & 2048 || n.l & 16384 && n.m === 1) && (e.Ne === n.de || n.T?.U != null) && !(n.R & 64) && wt(n, bt ?? t)) return !0;
			}
		}
	}
	return !1;
}
function wt(e, t) {
	return !(e.R & 32 && Tt(e, t)) && !Ye?.(e);
}
function Tt(e, t) {
	let n = e;
	for (; n?.R & 32;) n = n._parent;
	return n?.l & 256 && n.T?.Re != null && D(n) === O(t);
}
var Et = [];
function Dt(e) {
	Et.push(e);
}
var Ot = [];
function kt(e) {
	mn(e, k), e.R &= -4, Ot.push(e);
}
function At(e, t) {
	e.l |= 256, jt(e, t);
}
function jt(e, t) {
	let n = L(e);
	n.Re !== t && (n.Re = t, t.ln.push(e));
}
function Mt(e, t) {
	for (let n = e.pe; n !== null; n = n.Ge) n.T?.Re?.P || (n.X !== void 0 && (n.l & 256 || At(n, t), n.l |= ee), Mt(n, t));
}
function Nt(e, t, n) {
	for (let r = e.pe; r !== null; r = r.Ge) (r.l & 2304) == 256 && D(r) !== t && n(r), Nt(r, t, n);
}
function Pt(e) {
	e.T.Re = null, e.l &= -257;
}
var k = {
	et: Array(2e3).fill(void 0),
	p: !1,
	Fe: 0,
	Et: 0
}, A = 0, Ft = !1, It = !1, Lt = !1, Rt = 0, zt = 0, Bt = 0;
function Vt(e) {
	Bt = e;
}
function j() {
	It ? Wt() : Ft || (Ft = !0, !Rt && !N.Y && queueMicrotask(ln));
}
var Ht = Symbol.for("solid-js/root-error-hook");
function Ut(e) {
	if (It) return;
	It = !0, xe(!0);
	let t = e !== void 0 && globalThis.reportError;
	t && t(e);
}
function Wt() {
	Lt ||= !0;
}
var M = class e {
	rn = [[], []];
	Y = !1;
	flush() {
		if (!this.Y) {
			this.Y = !0, Pr(), T = null, mt = null;
			try {
				On(), _n(k, e._e), this.settle(), A++, Ft = k.Et >= k.Fe || Yt.length !== 0, this.run(1), this.run(2);
			} finally {
				this.Y = !1, mt = null;
			}
		}
	}
	settle() {
		Ve?.() && _n(k, e._e);
		let t = E;
		E = pt = null, ze?.(t);
		let n = t !== null && !t.P ? O(t) : null;
		if (n !== null) {
			let e = Yt.length;
			for (let t = 0; t < e; t++) {
				let e = Yt[t];
				if (!(e.l & 2304) && (e.T === null || e.T.Re === null || !e.T.Re.P)) {
					if (e.ue === b && e.m & 4 && e.i !== 1) continue;
					if (e.ue !== b && !(e.m & 5) && e.T?.me == null && e.T?.Le == null && Gr(e, e.le, e.ue)) {
						e.ue = b, e.l &= -129;
						continue;
					}
					At(e, n);
				}
				e.l & 128 && Mt(e, n);
			}
			Yt.length = 0, $e?.(n);
			let t = Ot.splice(0);
			if (w) {
				t.sort((e, t) => e.he - t.he);
				for (let e = 0; e < t.length; e++) (t[e].R & 96) == 32 && t[e].l & 32768 && sr(t[e]);
			}
		} else {
			cn();
			for (let e = 0; e < Et.length; e++) {
				let t = Et[e];
				t.T?.U == null && !t.Ae && Sn(t);
			}
		}
		Et.length &&= 0;
		let r = this.rn, i = null;
		Be && (this.rn = i = [[], []], Be(n), Xt.length &&= 0), this.rn = [[], []];
		for (let e = ut.length - 1; e >= 0; e--) {
			let t = ut[e];
			yt(t) || (ut.splice(e, 1), He?.(t), Kt(t), e = ut.length);
		}
		et?.();
		let a = n && gt(n);
		nt?.(a);
		let o = a !== null;
		for (let e = 0; e < 2; e++) o && Jt(a.rn[e], r[e]), this.rn[e] = o || i?.[e].length || this.rn[e].length ? (i ? i[e] : []).concat(o ? [] : r[e], this.rn[e]) : r[e];
		if (Ot.length !== 0) {
			let e = Ot.splice(0).sort((e, t) => e.he - t.he);
			for (let t = 0; t < e.length; t++) e[t].R & 64 || sr(e[t]);
		}
		Xe?.();
	}
	run(e) {
		let t = this.rn[e - 1];
		t.length && (this.rn[e - 1] = [], un(t, e));
	}
	enqueue(e, t, n = T) {
		e && (n?.P ? n : this).rn[e - 1].push(t), j();
	}
	notify(e, t, n, r) {
		return qe?.(e, n & t, r) ? !0 : t & 1 ? (n & 1 && T === null && _t(null), !0) : !1;
	}
};
function Gt(e) {
	let t;
	for (let n = 0; n < e.fn.length; n++) {
		let r = e.fn[n], i = r.T?.U?.source;
		if (!(r.R & 64 || r.m & 2 && (r.i || !(r.l & 8388608)) && i !== r && (i?.m ?? 2) & 2) && (r.R & 2048 || w && r.l & 32768)) {
			t ||= r.i || i === r || r.l & 256, e.P || (r.R &= ~o), r.Ae = !1;
			for (let e = r.pe; e !== null; e = e.Ge) e.i && (e.Ae = !1);
			We?.(r) || P(r);
		}
	}
	return e.fn.length = 0, t;
}
function Kt(e) {
	let t = Gt(e);
	for (let t = 0; t < e.ln.length; t++) {
		let n = e.ln[t];
		n.T.Re !== null && D(n) === e && (n.T.Re = null, sn(n));
	}
	E === e && (E = null), t ? N.rn[1].push(() => qt(e)) : qt(e);
}
function qt(e) {
	for (let t = 0; t < 2; t++) Jt(N.rn[t], e.rn[t]), e.rn[t] = [];
}
function Jt(e, t) {
	for (let n = 0; n < t.length; n++) e.push(t[n]);
}
var Yt = [], Xt = [];
function Zt(e, t) {
	e.R & 2048 || (e.R |= o, t.fn.push(e));
}
function Qt(e) {
	Yt.push(e), N.Y || kr();
}
var $t = 0;
function en() {
	$t++;
}
function tn(e) {
	e.we = $t;
	let t = !!(e.l & 512) && e.T?.De !== void 0;
	for (let n = e.o; n !== null; n = n.t) {
		let e = n.u;
		e.R & 4 && n.Ne === e.de && n !== e._ && (e.R |= s), t && e.l & 8 ? e.R |= 256 : P(e);
	}
}
function nn(e, t) {
	tn(e);
	for (let n = e.o; n !== null; n = n.t) {
		let r = n.u, i = r.T?.Re;
		i && !r.i && (r.l & 2304) == 256 && (r.m & 5) == 1 && (O(i) === O(t._parent) || [...r.T.se ?? [r]].every((e) => e.T.Ve)) && jt(r, i = t), r.i === 1 && e.l & 32768 && (r.l |= oe, r.R &= ~d), (i?.P ? an(i, t) : r.i) && (r.R |= d);
	}
}
function rn(e) {
	e.Ae = !0, N.enqueue(e.i, e.W ??= M.q.bind(null, e));
}
function an(e, t) {
	return e === t || e.nn !== null && e.nn === t.nn;
}
function on(e) {
	return e.ue !== b && (e.le = e.ue, e.ue = b);
}
function sn(e) {
	let t = e;
	if (!t.X) {
		e.l &= -385, on(e);
		return;
	}
	let n = e.ue === b && !!(t.m & 1), r = e.l & ie;
	if (!n && t.T && (t.T.Te = null), e.l = n ? e.l & -1048833 | v : e.l & -3147137, r) {
		let n = e.ue;
		e.ue = b, e.ie = A + 1, Yn(t, 2, n);
	} else on(e) && (t.m &= -5, t.T != null && (t.T.Ve = !1, t.T.je = b), e.i && e.i !== 3 && rn(e));
	t.Ie = !1, t.R &= ~a, t.T?.U ?? Sn(t), t.m & 1 || (t.m &= -5), n || t.T == null || t.T.me === null && t.T.Le === null || M.Ce(t, !1, !0);
}
function cn() {
	for (let e = 0; e < Yt.length; e++) {
		let t = Yt[e];
		t.l & 2304 || sn(t);
	}
	Yt.length = 0;
}
var N = new M();
function ln(e) {
	if (zt > 0) return e ? e() : void 0;
	if (e) {
		Rt++;
		try {
			return e();
		} finally {
			try {
				ln();
			} finally {
				Rt--;
			}
		}
	}
	if (!N.Y && !It) {
		for (; Ft;) N.flush();
		xe();
	}
}
function un(e, t) {
	for (let n = 0; n < e.length; n++) e[n](t);
}
function P(e) {
	k.Fe > e.he && (k.Fe = e.he), fn(e, k);
}
function dn(e, t) {
	let n = (e._parent?.Qe ? e._parent.Ke?.he : e._parent?.he) ?? -1;
	n >= e.he && (e.he = n + 1);
	let r = e.he, i = t.et[r];
	if (i === void 0) t.et[r] = e;
	else {
		let t = i.We;
		t.ve = e, e.We = t, i.We = e;
	}
	r > t.Et && (t.Et = r);
}
function fn(e, t) {
	let n = e.R;
	n & 12 || (n & 1 ? e.R = n & -4 | 10 : (e.R = n | 8, t.p && gn(e)), n & 16 || dn(e, t));
}
function pn(e, t) {
	let n = e.R;
	n & 28 || (e.R = n | 16, dn(e, t));
}
function mn(e, t) {
	let n = e.R;
	if (!(n & 24)) return;
	e.R = n & -25;
	let r = e.he;
	if (e.We === e) t.et[r] = void 0;
	else {
		let n = e.ve, i = t.et[r], a = n ?? i;
		e === i ? t.et[r] = n : e.We.ve = n, a.We = e.We;
	}
	e.We = e, e.ve = void 0;
}
function hn(e) {
	if (!e.p) {
		e.p = !0;
		for (let t = 0; t <= e.Et; t++) for (let n = e.et[t]; n !== void 0; n = n.ve) n.R & 8 && gn(n);
	}
}
function gn(e, t = 2) {
	let n = e.R;
	if (!((n & 3) >= t)) {
		e.R = n & -4 | t;
		for (let t = e.o; t !== null; t = t.t) gn(t.u, 1);
	}
}
function _n(e, t) {
	for (e.p = !1, e.Fe = 0; e.Fe <= e.Et; e.Fe++) {
		let n = e.et[e.Fe];
		for (; n !== void 0;) n.R & 8 ? t(n) : vn(n, e), n = e.et[e.Fe];
	}
	e.Et = 0;
}
function vn(e, t) {
	mn(e, t);
	let n = e.he;
	for (let t = e.C; t; t = t.G) {
		let e = t.S;
		e.X && e.he >= n && (n = e.he + 1);
	}
	if (e.he !== n) {
		e.he = n;
		for (let n = e.o; n !== null; n = n.t) pn(n.u, t);
	}
}
var yn;
function bn(e) {
	yn = e;
}
function xn(e) {
	let t = e.S, n = e.G, r = e.t, i = e.en;
	if (r === null ? t.Ze = i : r.en = i, i !== null) i.t = r;
	else if (t.o = r, r === null) {
		t.l & 4096 ? yn(t) : t.T?.Ye && be(t.T.Ye);
		let e = t;
		e.X && e.l & 32 && !(e.R & 32) && !(e.m & 1) && (wn ? wn.push(e) : En(e));
	}
	return n;
}
function Sn(e) {
	let t = e._, n = t === null ? e.C : t.G;
	if (n !== null) {
		do
			n = xn(n);
		while (n !== null);
		t === null ? e.C = null : t.G = null;
	}
}
function Cn(e) {
	e.C && (e._ = null, Sn(e));
}
var wn = null, Tn = (e) => wn = e;
function En(e) {
	mn(e, k), Cn(e), Se(e, !0);
}
var Dn = new x();
function On() {
	if (Dn.size !== 0) {
		for (let e of Dn) !e.o && e.l & 32 && !(e.m & 1) && !(e.R & 96) && En(e);
		Dn.clear();
	}
}
function kn(e, t) {
	let n = t._;
	if (n !== null && n.S === e) return;
	let r = null, i = t.R & 4;
	if (i && (r = n === null ? t.C : n.G, r !== null && r.S === e)) {
		r.Ne = t.de, t._ = r;
		return;
	}
	let a = e.Ze;
	if (a !== null && a.u === t && (!i || a.Ne === t.de)) return;
	let o = t._ = e.Ze = {
		S: e,
		u: t,
		G: r,
		en: a,
		t: null,
		Ne: t.de
	};
	n === null ? t.C = o : n.G = o, a === null ? e.o = o : a.t = o, en();
}
function An(e, t) {
	return !e.T?.se?.has(t) && ((L(e).se ??= new x()).add(t), !0);
}
function jn(e, t) {
	let n = e.T?.se;
	return n?.delete(t) ? (n.size || (e.T.se = void 0), !0) : !1;
}
function Mn(e) {
	e.T !== null && (e.T.Ee = null);
}
function Nn(e) {
	e.T !== null && (e.T.se = void 0);
}
function Pn(e, t) {
	for (let n = e.C; n; n = n.G) {
		let e = n.S;
		if (e === t || e.T?.se?.has(t)) return !0;
	}
	return !1;
}
function Fn(e, t) {
	L(e).fe = !0, t.source && An(e, t.source), e.m & 2 || In(e, t.source, t);
}
function In(t, n, r) {
	if (!n) {
		t.T !== null && (t.T.U = null);
		return;
	}
	let i = r instanceof e && r.source === n ? r : t.T?.U;
	L(t).U = i instanceof e && i.source === n ? i : new e(n);
}
function Ln(e, t) {
	for (let n = e.o; n !== null; n = n.t) t(n.u, n);
}
function Rn(e, t) {
	let n = new x(), r = (e) => {
		let i = n.has(e);
		t(e, i) !== !1 && !i && (n.add(e), Ln(e, r));
	};
	Ln(e, r);
}
function zn(e) {
	e.X && e.l & 32 && !e.o && !(e.R & 32) && !(e.m & 1) && (e.R & 8 ? e.R |= _ : En(e));
}
function Bn(e) {
	let t;
	if (Rn(e, (e, n) => {
		!n && !e.o && e.l & 32 && (t ??= []).push(e);
	}), t) for (let e of t) zn(e);
}
function Vn(e, n, r) {
	return !(e.l & 256 || r && e.R & 16384 && N.Y && !e.rr) || T ? !1 : (Nn(e), e.T && (e.T.fe = !1), (e.m &= 6) & 2 || In(e), e.ue = n instanceof t ? n : new t(e, n), e.l |= 128 | ie, Un(e), j(), !0);
}
function Hn(e, t) {
	let n = !1;
	Rn(e, (e, r) => {
		!r && e.T?.U === t && (P(e), n = !0);
	}), n && j();
}
function Un(e, t = e) {
	jn(e, t);
	let n = !1, r;
	if (Rn(e, (i, a) => {
		if (a || t !== e && Pn(i, t) || !jn(i, t)) return rt && (i.l & 32768 ? P(i) : it(i, e)), !1;
		i.ie = A;
		let o = i.T?.se?.values().next().value, s = i.m & 2;
		o ? s || In(i, o) : (i.m &= -2, s || In(i), i.l & 256 && _t(D(i)), i.T?.fe ? (P(i), n = !0) : $e && i.rr?.st(), i.T !== null && (i.T.fe = !1), !i.o && i.l & 32 && (r ??= []).push(i), it?.(i, e));
	}), r) for (let e of r) zn(e);
	n && j();
}
function Wn(e) {
	return typeof e == "object" && !!e && typeof e.then == "function";
}
function Gn(e) {
	let t = e.T?.Se;
	t != null && (e.T.Se = null, t());
}
function Kn(t, n, r, i) {
	let a = !1, o = !1;
	if (typeof n == "object" && n && z(() => {
		a = n[Symbol.asyncIterator], o = !a && Wn(n);
	}), !o && !a) return t.T !== null && (t.T.Ee = null, rt && (t.l &= ~fe)), t.Ie = !1, n;
	L(t).Ee = n, rt && !(t.R & 2097152) && (t.l |= fe), t.T.ce = Bt || 2147483647, t.T.se = void 0;
	let s, c = (r) => {
		if (t.T?.Ee !== n) return;
		let a = r instanceof e;
		a && t.Ie ? (Mn(t), Fn(t, r), t.ie = A) : ((a || !Vn(t, r)) && (Yn(t, a ? 1 : 2, r), a || Se(t, !1, !0)), a && Un(t), t.ie = A, a || Bn(t), i?.(r, a));
	}, l = (e, i) => {
		if (t.T?.Ee !== n || t.R & 2 && !(rt && t.m & 4)) return;
		let a = rt && Yt.some((e) => e.ue !== b), o = t.m & 4;
		if (Jn(t), r) {
			try {
				r(e);
			} catch (e) {
				c(e);
				return;
			}
			t.l & 256 || (t.T.Te = null, t.l &= ~v), o && Jn(t, !0);
		} else Kr(t, () => e);
		t.ue === b && (t.Ie = !1, Sn(t)), Un(t), j(), (i || !a) && ln(), i?.();
	}, u = () => t.l & 32 && !t.o && !(t.m & 1) ? (En(t), !0) : !1, d = (e, r) => {
		let i = e[Symbol.asyncIterator](), a = !1, o = !1, d = !r, f = () => {
			if (!o) {
				o = !0;
				try {
					let e = i.return?.();
					Wn(e) && e.then(void 0, () => {});
				} catch {}
			}
		};
		je(f, r), L(t).Se = f;
		let p = () => {
			try {
				u() || m();
			} catch (e) {
				c(e);
			}
		}, m = () => {
			let e, r, f = !1, h = !1, g = !0, _ = i.next();
			if ((Wn(_) ? _ : { then: (e) => void e(_) }).then((r) => {
				if (g && d) e = r, f = !0, r.done && (o = !0);
				else if (t.T?.Ee !== n) return;
				else r.done ? (o = !0, a ? (j(), ln()) : l(void 0), u()) : (a = !0, l(r.value, p));
			}, (e) => {
				g && d ? (r = e, h = !0) : t.T?.Ee === n && (o = !0, c(e), u());
			}), g = !1, h) {
				if (o = !0, c(r), d) throw r;
				return !0;
			}
			return f && !e.done ? (s = e.value, a = !0, m()) : f && e.done;
		}, h = m();
		return d = !1, a || h;
	}, f = null, p = (e, t) => {
		let n = !1;
		if (typeof e == "object" && e && z(() => {
			n = e[Symbol.asyncIterator];
		}), !n) return !1;
		s = void 0;
		let r = d(e, t);
		return t || (f = r), !0;
	};
	if (o) {
		let e = !1, r = !1, i, a = !0;
		if (n.then((r) => {
			if (a) s = r, e = !0;
			else {
				try {
					if (t.T?.Ee === n && !(t.R & 64) && p(r, t)) return;
					l(r);
				} catch (e) {
					c(e);
				}
				u();
			}
		}, (e) => {
			a ? (i = e, r = !0) : (c(e), u());
		}), a = !1, r) throw c(i), i;
		e ? p(s) || (t.Ie = !1) : f = !1;
	}
	if (a && p(n), f !== null) {
		if (!f) {
			if (t.Ie) return t.le;
			throw new e(I);
		}
		t.Ie = !1;
	}
	return s;
}
function qn(e, t = !1) {
	e.T?.se && Nn(e), e.T?.fe && (e.T.fe = !1), e.m = t ? 0 : e.m & 4, e.T?.U && In(e);
	let n = yr(e);
	n && n.call(e);
}
function Jn(e, t = !1) {
	let n = e.T?.se;
	n && (n.delete(e), n.size) ? (e.T.fe = !1, t && (e.m = 1), In(e, n.values().next().value)) : qn(e, t);
}
function Yn(n, r, i) {
	r === 2 && !(i instanceof t) && !(i instanceof e) && (i = new t(n, i));
	let a = r === 1 && i instanceof e && i.source;
	a ? (n.m & 2 && (n.T.Te = n.T.U), An(n, a)) : Nn(n), n.m = r | (r === 2 ? n.m & 12 ? 8 : 0 : r === 1 && n.m & 8 ? 4 : n.m & 4), a ? In(n, a, i) : L(n).U = i;
	let o = yr(n);
	o ? o.call(n) : Xn(n, r, i);
}
function Xn(t, n, r) {
	let i = n === 1 && r instanceof e && r.source;
	Ln(t, (e, a) => {
		e.ie = A, e.l & 16384 || rt && (e.l & 32768 || i && e.l & 2097152) && !(i && rt(e, t)) || n === 1 && a.Ne !== e.de ? (n !== 1 && jn(e, t), P(e), j()) : i && e.T?.se?.has(i) ? T === null && (e.l & 2304) == 256 && N.Y && !Je?.(e, i.ie === A) && _t(D(e)) : (i || n !== 1 && (e.T?.U !== r || e.T?.se)) && (C && T !== null ? C(e, T, !0, t) : (Qt(e), n === 1 && (e.l & 2304) == 256 && !e.i && _t(D(e))), Yn(e, n, r), e.rr?.st(n, r));
	});
}
M._e = (e) => {
	e.i === 3 ? (mn(e, k), e.Ae = !0, N.enqueue(2, e.Z)) : e.R & 32 && !(e.R & 65536) ? kt(e) : C && e.R & 32 && Zn(e) ? (mn(e, k), e.R &= -65540) : sr(e);
};
function Zn(e) {
	let t = e._parent;
	for (; t.R & 32;) t = t._parent;
	return (t.l & 10240) == 2048 || t.i && t.T?.Re?.P;
}
M.Ce = Se;
var F = !1, I = null, Qn = !1, $n, er = null;
function tr(e) {
	for (; e;) {
		if (e.Oe) return !0;
		e = e._parent;
	}
	return !1;
}
function nr(e) {
	Qn = e, e && !er && (er = new x());
}
function rr(e, t) {
	arguments.length < 2 ? e.Oe = !0 : Qn && e.T?.De === void 0 && Ur(e, t);
}
function ir(e) {
	e.Oe = !1, ar(e), j();
}
function ar(e) {
	let t = e.pe;
	for (; t;) if (t.Oe) t = t.Ge;
	else {
		if (t.X) {
			let e = t;
			e.l &= -9, e.R & 256 && (e.R &= -257, e.R |= 2, k.Fe > e.he && (k.Fe = e.he), fn(e, k));
		}
		ar(t), t = t.Ge;
	}
}
function or() {
	if (er) {
		for (let e of er) {
			let t = e.T;
			t != null && (t.De = void 0);
		}
		er = null;
	}
	Qn = !1;
}
function sr(t, n = !1) {
	en();
	let r = t.i, i, a = b, d = T, ee = $n, v = C && ($n = n && (d || ee));
	C && ft((t.R & 65536 || (t.l & 10240) == 2048) && t.T?.Re?.P ? t.T.Re : n && d?._parent.Pe != d && pr(I)?.R & 4 ? d : null);
	let te = t.l & ie;
	if (!n) {
		if (mn(t, k), C && !r && (t.m & 1 || (t.l & 536871168) == 536871168) && (t.l &= ~oe), t.T !== null) {
			let e = C && t.T.He;
			e && e !== t.T.Ee && (t.T.He = void 0), t.T.Ee = null, Gn(t);
		}
		if (t.l & 256) {
			let e = D(t);
			e.P || t.l & 524288 || (!(t.l & 8421376) || w && !(t.l & 1 << 23) && fr(t, e) ? ht(e, Je?.(t, t.m & 4)) : e !== E && !(t.m & 4 || t.l & 1048576) && ((a = t.ue) !== b && tn(t), t.ue = b, t.l &= -257));
		}
		if (r === 3 || t.l & 128) {
			let e = wn;
			Tn(i = []), Se(t), Tn(e);
		} else (t.pe !== null || t.ke !== null) && hr(t);
		t.l & 2097152 && (t.ue = b, t.l ^= ie);
	}
	let ne = t.m & 4, re = t.m & 2 && t.T?.U, ae = !!(t.m & 1) && t.T?.se, se = t.T?.se?.has(t), ce = !1, le = !!(t.R & 8192) && !(t.m & 1 && t.T !== null && !t.T.Ve), ue = I;
	I = t, t._ = null, t.de++;
	let de = t.R & _;
	t.R = 4 | t.R & (32 | c), t.ie = A;
	let y = t.ue === b ? t.l & 2048 && t.T.P !== b ? t.T.P : t.le : t.ue, pe = t.he, me = !1, he = !1, ge = F;
	F = !0;
	try {
		if (t.l & 64) y = t.X(y), t.T !== null && (t.T.Ee = null), t.Ie = !1;
		else {
			let e = t.T?.Ee, n = t.X(y), r = typeof n == "object" && !!n, i = t.T?.Ee !== e;
			y = i || !r ? n : Kn(t, n), !i && !r && (t.T !== null && (t.T.Ee = null, rt && (t.l &= ~fe)), t.Ie = !1);
		}
		(t.m !== 0 || t.T !== null) && qn(t, n);
	} catch (n) {
		let r = n instanceof e;
		if (rt && (!r || t.Ie) && (t.l &= ~fe), r && t.Ie) Fn(t, n);
		else if ((r || !(ce = Vn(t, n, !0))) && (r && (L(t).fe = !0), Yn(t, r ? 1 : 2, n), r && se && !t.T?.Ee && Un(t)), (r || ce) && ae) for (let e of ae) e !== t && !(t.T?.se?.has(e) && (e.m & 1 || Pn(t, e))) && Un(t, e);
	} finally {
		if (F = ge, C && ($n = ee), me = (t.R & s) !== 0, he = !!(t.R & (v ? d || r || !(t.m & 1) ? 128 | l : 0 : 128)), w && (t.l = t.l & 1073709055 | t.R & u | (t.R & h) << 9 | (t.R & g) << 11), t.R = t.R & (96 | o | l | f | p | m) | (n ? t.R & 256 : 0), I = ue, i) for (let e of i) zn(e);
		t.T !== null && (t.T.Ve = le && !!(t.m & 1));
	}
	if (t.R & 64) {
		Cn(t), Mn(t), C && ft(d);
		return;
	}
	let x = C ? T : null, _e = !!t.T?.U || ce;
	if (C && x !== null && (C(t, x, n, _e) ? ft(x) : x = null), !_e) {
		let e = t.ue === b, i = e ? t.l & 2048 && t.T.P !== b ? t.T.P : t.le : t.ue, a = e && ne && !r || !!t.T?.Te || !!te || !Gr(t, i, y);
		if (r && a && !(t.R & 262144 && !t.Ae && Object.is(t.ge, y)) && e && (t.Ae = !t.T?.U, n || N.enqueue(r, t.W ??= M.q.bind(null, t), x)), !(Le && !n && x === null && t.l & 8192 && Le(t, y, _e)) && !_e) {
			if (a) x === null ? (n ? !((E !== null || mt !== null) && (he || pr(ue)?.R & 128)) : r && t.ue === b) ? t.le = y : (t.ue = y, re && (t.T.Te = re), n && (At(t, E ?? mt), t.m |= 4, Je?.(t, !v && E))) : r && t.ue === b ? t.le = y : r || x.Ue ? t.ue = y : t.T.P = y, t.o !== null && (x === null ? tn(t) : nn(t, x));
			else if (t.he != pe) for (let e = t.o; e !== null; e = e.t) pn(e.u, k);
		}
		if (!a && !t.T?.U && (re && Hn(t, re), ae)) for (let e of ae) e !== t && Un(t, e);
		se && !(t.m & 5) && Un(t);
	}
	if (n && x === null && he && t.m & 1) {
		let e = E ?? mt;
		e && !e.P && (r && Je?.(t) === 2 || At(t, e));
	}
	!t.T?.U && t.ue === b && !(r && t.Ae) && (n || r === 3 ? Sn(t) : Dt(t)), (t.ue !== b || t.T !== null && (t.T.me !== null || t.T.Le !== null) || t.m & 5 && (!n || t.m & 1)) && (t.l |= 128, x === null && Qt(t)), C && ft(d), me && (P(t), j()), at && a !== b && Object.is(y, a) && at(t), de && zn(t);
}
function cr(e) {
	if (!(e.R & 68)) {
		if (e.R & 1) for (let t = e.C; t; t = t.G) {
			let n = t.S;
			if (n.X && cr(n), e.R & 2) break;
		}
		(e.R & 2 || e.T?.U && e.ie < A && !e.T?.Ee) && sr(e), e.R &= 376 | a | o | l | f | p | m;
	}
}
function lr(e, t) {
	let n = t?.transparent ?? !1, r = typeof t == "object" && !!t && "loadingValue" in t, i = {
		id: De(t, n, I),
		l: (n ? 4 : 0) | !!t?.ownedWrite | (!I || t?.lazy ? 32 : 0) | (t?.sync ? 64 : 0) | (t?.ae ? 2 : 0) | (t?.xe ?? 0) | (Qn && tr(I) ? 8 : 0),
		ye: t?.equals ?? R,
		ke: null,
		A: I?.A ?? he,
		be: 0,
		X: e,
		le: r ? t.loadingValue : void 0,
		he: 0,
		ve: void 0,
		We: null,
		C: null,
		_: null,
		de: 0,
		o: null,
		Ze: null,
		_parent: I,
		Ge: null,
		Me: null,
		pe: null,
		R: t?.lazy ? 512 : 0,
		m: r ? 0 : 4,
		ie: A,
		ue: b,
		we: -1,
		Ie: r,
		T: null
	};
	return t?.unobserved && (L(i).Ye = t.unobserved), xr(i, t), i;
}
function L(e) {
	return e.T ??= {
		Ee: null,
		Se: null,
		U: void 0,
		fe: void 0,
		se: void 0,
		Ye: void 0,
		De: void 0,
		me: null,
		Le: null,
		Re: null,
		Ve: !1,
		je: b,
		Be: -1,
		ce: 0,
		P: b,
		I: 0,
		Te: null
	};
}
function ur(e, t) {
	e.R |= 128, (t.m & 4 || e.i !== 1) && ht(D(t), !e.i && e.m & 4 || Je?.(e));
}
function dr(e, t) {
	let n = w && e.l & 32768, r = C && T !== null;
	if (!(n && st(e, t)) && !((!r || e.m & 4 && t.m & 1) && !n && (!(e.l & 1 << 23) || t.l & 1024))) {
		let i = D(t);
		if (r && T.over && O(T.over) === i && !n) return !1;
		if (!(!r && i === E && !n || fr(e, i))) return Zt(e, i), (r || n) && Ge(e, t), !0;
	}
	return ur(e, t), !1;
}
function fr(e, t) {
	return (e.m & 4 || e.l & 1048576) && e.l & 256 && D(e) === t;
}
function pr(e) {
	return e !== null && e.Qe ? e.Ke : e;
}
function mr(e, t) {
	return (e = pr(e._parent))?.R & 4 ? mr(e, t | e.R) : t & (128 | l);
}
function hr(e) {
	_e(e);
	let t = L(e);
	t.Le = e.ke, t.me = e.pe, e.ke = null, e.pe = null, e.be = 0;
}
function gr(e, t, n, r, i) {
	let a = i?.transparent ?? !1, o = {
		id: De(i, a, I),
		l: r << 23 | (a ? 4 : 0) | !!i?.ownedWrite | (i?.sync ? 64 : 0) | (i?.xe ?? 0) | (Qn && tr(I) ? 8 : 0),
		ye: !1,
		ke: null,
		A: I?.A ?? he,
		be: 0,
		X: e,
		le: void 0,
		he: 0,
		ve: void 0,
		We: null,
		C: null,
		_: null,
		de: 0,
		o: null,
		Ze: null,
		_parent: I,
		Ge: null,
		Me: null,
		pe: null,
		R: 512,
		m: 4,
		ie: A,
		ue: b,
		we: -1,
		Ie: !1,
		Ae: !1,
		ge: void 0,
		qe: t,
		Je: n,
		ze: void 0,
		i: r,
		T: null
	};
	return i?.unobserved && (L(o).Ye = i.unobserved), xr(o, br), o;
}
var _r = null;
function vr(e) {
	_r = e;
}
function yr(e) {
	return e.i ? _r : null;
}
var br = { lazy: !0 };
function xr(e, t) {
	e.We = e;
	let n = I?.Qe ? I.Ke : I;
	I && Ce(I, e), n && (e.he = n.he + 1), lt?.(e), !t?.lazy && sr(e, !0), Qn && !t?.lazy && !(e.m & 1) && !(e.l & 2) && Ur(e, e.le);
}
function Sr(e, t) {
	let n = {
		ye: t?.equals ?? R,
		l: +!!t?.ownedWrite | (t?.ae ? 2 : 0),
		le: e,
		o: null,
		Ze: null,
		ie: A,
		ue: b,
		we: -1,
		T: null
	};
	return t?.unobserved && (L(n).Ye = t.unobserved), Qn && !(n.l & 2) && Ur(n, e), n;
}
function R(e, t) {
	return e === t;
}
function Cr(e, t, n, r, i) {
	return {
		ye: t,
		l: 1 | ne,
		le: e,
		o: null,
		Ze: null,
		ie: A,
		ue: b,
		we: -1,
		T: null,
		O: n,
		Xe: r,
		acc: i,
		px: void 0,
		pxv: void 0
	};
}
var wr = null;
function Tr(e) {
	wr = e;
}
function z(e, t) {
	let n = F;
	F = !1;
	try {
		return e();
	} finally {
		F = n;
	}
}
function Er(e, t) {
	if (e.R & 512) e.R &= -513, sr(e, !0);
	else if (e.R & 64 && e.l & 32) {
		let t = e._parent;
		if (t !== null) {
			if (t.R & 64) {
				e.l &= -33;
				return;
			}
			e.R & 32 || Ce(t, e);
		}
		sr(e, !0);
	}
}
function Dr(e, t) {
	return !t || e.ue === b || t.l & 16;
}
var Or = !1;
function kr() {
	Or = !0;
}
function Ar(e) {
	return N.Y || e.ue === b || e.l & 4194304 ? b : e.l & 256 ? e.T.Be === A ? e.T.je : b : e.le;
}
function jr(e) {
	let t = e.T;
	t.Be !== A && (t.je = e.ue, t.Be = A, Or = !0);
}
var Mr = [];
function Nr(e) {
	return e.R |= s, !0;
}
function Pr() {
	if (Or = !1, Mr.length !== 0) {
		for (let e of Mr) e.l &= ~de;
		Mr.length = 0;
	}
}
function Fr(e, t) {
	e.he >= k.Fe ? (gn(t), hn(k), cr(e)) : t.l & 65536 && cr(e);
	let n = e.he;
	n >= t.he && e._parent !== t && (t.he = n + 1);
}
function Ir(e, t, n) {
	return T === null && e.m & n.m & 4 && t.ue !== b && !(t.l & 2097408) && !e.i && (e.R & 4096 || e.ue === b && e.T?.$e !== A && (!(e.m & 1) || e.T?.se?.delete(n.T.U.source)) && (L(e).$e = A, e.R |= 4096));
}
function B(e) {
	let t = I;
	t?.Qe && (t = t.Ke);
	let n = e, r = e;
	if (wr !== null) return wr(e, t);
	if (typeof n.X == "function" && Er(e), !n.X && e.T?.De === void 0 && !Qn && (!Or || e.ue === b) && !(e.l & 2048)) return t && (F && kn(e, t), e.l & 256 && !(t.l & 16) && dr(t, e)) || !t || e.ue === b || t.l & 16 || e.ue === e.le && Object.is(e.ue, e.le) || (w && t.l & 32768 || C && T?.folded) && Br(t, e) ? e.le : (zr(t), e.ue);
	let i = !1;
	if (t && (F && (kn(e, t), r.X && (Fr(r, t), w && t.i === 1 && r.l & 32768 && !(r.m & 5) && (t.m & 4 ? t.l & 256 || E : t.l & 1048576) && (t.R |= g), w && !t.i && (t.R |= r.l & oe & (r.m & 1 && (t.l & 128 || t.m & 4) ? t.l : -1)))), e.l & 256 && !(e.l & 2048) && !(t.l & 16) && (r.m & 4 ? ur(t, e) : i = dr(t, e))), Ie && e.l & 2048) {
		let n = Ie(t, e);
		if (n !== b) return n;
	}
	if (Qn && t && t.l & 8) {
		let n = e.T?.De;
		if (n !== void 0 && !(r.m & 2)) {
			let r = n === pe ? void 0 : n;
			return (e.ue === b ? e.le : e.ue) !== r && (t.R |= 256), r;
		}
	}
	if (C && r.m & 1 && !i && !(e.l & 2048) && !(r.m & 4) && (t !== null && t.l & 32768 ? i = w(t, r) : T !== null && !(t?.m & 4) && (i = !0)), r.m & 1 && !i) {
		if (t) {
			if (!(t.l & 16) || r.m & 4) {
				if (w && Ir(t, e, r)) return e.ue;
				throw !F && e !== t && kn(e, t), r.T?.U;
			}
		} else if (r.m & 4) throw r.T?.U;
	}
	if (r.X && r.m & 2) {
		if (F && r.ie < A) return sr(r), B(e);
		throw !i && e.l & 2097152 && Rr(e, t), r.T?.U;
	}
	(i || !t) && Lr(e);
	let a = Rr(e, i ? null : t);
	return !t && typeof n.X == "function" && e.l & 32 && !(r.m & 1) && !e.o && (Dn.add(e), j()), a;
}
function Lr(e) {
	if (e.T?.Te) throw e.T.Te;
}
function Rr(t, n) {
	if (t.ue !== b && t.m & 4 && (!n || n.l & 16)) throw new e(null);
	let r = n && Or ? Ar(t) : b;
	if (r !== b) return Nr(n), r;
	if (Dr(t, n) || w && n.l & 32768 && !(t.m & 4) && Br(n, t) && !Lr(t)) return t.le;
	if (zr(n, t), t.l & 2097152) throw t.ue;
	return t.ue;
}
function zr(e, t) {
	t?.m & 4 || (e.R |= l, Be && (T !== null || e.i && e.l & 32768) && Xt.push(e));
}
function Br(e, t) {
	return E === null || fr(e, E) || (t?.l & 2304) == 256 || w && st(e, t) ? !1 : w && E === pt && T === null && e.l & 32768 && !(e.m & 4) ? !Xt.push(e) : (Zt(e, E), !0);
}
function Vr(e) {
	N.Y || e.l & 4194304 || (e.l |= de, Mr.push(e));
}
function Hr(e, t) {
	e.l & 2 || e.X !== void 0 || e.T?.De !== void 0 || Ur(e, t);
}
function Ur(e, t) {
	L(e).De = t === void 0 ? pe : t, e.l |= 512, er.add(e);
}
var Wr = null;
function Gr(t, n, r) {
	if (t.ye === R) return n === r;
	try {
		return t.ye && t.ye(n, r);
	} catch (n) {
		if (!(n instanceof e)) return Yn(t, 2, n), !0;
	}
}
function Kr(e, t) {
	Wr !== null && Wr(e);
	let n = e.ue === b ? e.le : e.ue;
	if (typeof t == "function" && (t = t(n)), Re && e.l & 2048) return Re(e, t);
	e.l & 256 && _t(D(e));
	let r = w ? e.ye !== R : null;
	if (!(e.m & 4 || e.T?.Te || (r === !1 ? n !== t : !Gr(e, n, t)))) return t;
	Qn && Hr(e, n);
	let i = e.ue !== b;
	return i ? e.l & 256 && !N.Y && jr(e) : Qt(e), e.ue = r && i && !(e.m & 4 || e.T?.Te) && Gr(e, e.le, t) ? e.le : t, I !== null && Vr(e), e.X !== void 0 && (e.ie = A), i && e.we === $t || (tn(e), j()), t;
}
function qr(e, t) {
	let n = e.l & 256 && !(e.R & 1024) && D(e) !== E;
	if (n && typeof t == "function") {
		let n = t(e.le);
		t = () => n;
	}
	return e.m & 2 && (e.T.Te = e.T.U, Yn(e, 0)), t = Kr(e, t), e.l &= ~ie, n ? (e.R = e.R & -2 | 2, fn(e, k), j()) : e.ue !== b && (e.R |= a), t;
}
function V(e, t) {
	let n = I, r = F;
	I = e, F = !1;
	try {
		return t();
	} finally {
		I = n, F = r;
	}
}
function Jr(e, t = !0) {
	try {
		return e();
	} finally {}
}
function Yr(e) {
	typeof e.X == "function" && !(e.R & 64) && (e.R = e.R & -2 | 2 | (e.R & 11 ? 0 : c), fn(e, k), j());
}
function Xr(e) {
	if (!(e.l & 8192) && e.ue !== b) return e.ue;
	let t = e.T.P;
	return t !== b || e.m & 4 ? t : e.le;
}
function Zr(t) {
	if ($r(t)) return Xr(t);
	if (!(t.l & 8192)) throw new e(null);
	return t.ue === b ? t.le : t.ue;
}
function Qr(e) {
	for (let t = 0; t < e.ln.length; t++) for (let n = e.ln[t].o; n !== null; n = n.t) n.u.l & 131072 && P(n.u);
}
function $r(e) {
	if (e.l & 8192) return e.ue !== b && e.ye && e.ye(e.T.P, e.ue);
	if (e.ue === b) {
		if (e.l & 2048) {
			for (let t = e.C; t; t = t.G) if (!$r(t.S)) return;
		}
		return 1;
	}
}
var H = [], ei = -2;
function ti(e) {
	let t = dt(!0, e);
	return H.push(t), t;
}
function ni(e) {
	let t = e.T.P;
	return e.T.Re.Ue && t !== b ? t : e.m & 4 ? b : e.le;
}
var ri = [];
function ii(e) {
	return e.m & 1 || e.l & 4096 && M.k?.(e);
}
function ai(e) {
	let t = null;
	for (let n = 0; n < ri.length; n += 3) {
		let r = ri[n], i = ri[n + 1], a = !0, o = null;
		if (r.l & 2048) a = !r.ye || !r.ye(Xr(r), i), r.l & 8192 || (r.ue = b, r.l |= ae), r.T.P = i, o = D(r)._parent;
		else {
			let n;
			if (r.l & 256) n = ti(o = D(r));
			else {
				if (e === null && ii(r) && (e = dt(!1)), e === null) continue;
				n = t ??= ti(e);
			}
			L(r).P = i, r.l |= te | ae, jt(r, n);
		}
		e !== null && o !== null && vt(e, o), L(r).ce = ri[n + 2], a && nn(r, D(r));
	}
	ri.length = 0;
}
function oi(e, t) {
	let n = t.R |= f, r = T;
	if (r === null) {
		let r = si(e), i;
		r && (mr(t, t.i || n) || (i = O(e._parent), (t.l & 8947968) == 256 && D(t) !== i) || t.l & 1048576 && fr(t, i)) || (ft(e), n & 16384 && (r || n & 128) && zr(t));
	} else an(r, e) ? ft(e) : ci(r, e) || (ci(e, r) || li(r, e), ft(e));
}
function si(e) {
	return e?._parent?.Pe === e;
}
function ci(e, t) {
	for (let n = e._parent; n !== null && n.P; n = n._parent) if (n === t) return !0;
	return !1;
}
function li(e, t) {
	let n = e.nn ??= [e], r = t.nn;
	if (r !== n) {
		if (r === null) n.push(t), t.nn = n;
		else for (let e = 0; e < r.length; e++) n.push(r[e]), r[e].nn = n;
	}
}
function ui(e) {
	let t = e.nn;
	if (t !== null) for (let n = 0; n < t.length; n++) {
		let r = t[n];
		if (r !== e && (r.tt !== 0 || xt(r) || wi(r))) return !0;
	}
	return !1;
}
function di(e) {
	let t = e.nn;
	if (t === null) return;
	let n = t.indexOf(e);
	n !== -1 && t.splice(n, 1), e.nn = null;
}
function fi(e) {
	return e.Pe ??= ti(e);
}
function pi(e, t, n, r) {
	if (!(n || r || e.R & 131072 || e.l & 8192)) {
		let t = e.T;
		if (t !== null) {
			let n = t.Re;
			n?.P && (n.Ue && (!E || !yt(O(n._parent)) ? e.we = ei : e.le = ni(e)), t.Re = null), t.P = b;
		}
		return e.l &= -1050881, !1;
	}
	if (!e.i) e.l & 2048 || (e.ue = b, e.l = e.l & -1048833 | te, L(e)), r || (e.l &= ~ae);
	else if (r) {
		if (r !== !0 && !(r.m & 4) && (e.l & 256 || e.R & 4) && !e.T?.Re?.P) return Qt(e), !1;
		e.R |= d;
	}
	return jt(e, t), !0;
}
function mi(e, t, n) {
	let r = D(e), i = O(r._parent ?? r);
	n && e.l & 4096 && M.sn?.(e.T.P, t) && (n = !1), n ? (hi(r, i, e), r.Ue && (e.le = e.T.P), e.l &= -10241, e.T.P = b, At(e, i), e.o !== null && tn(e)) : (e.l |= 256, M.tn?.(r)), e.ue = t;
}
function hi(e, t, n) {
	let r = H.indexOf(e);
	r !== -1 && H.splice(r, 1), di(e);
	let i = e.Pe;
	i !== null && (e.Pe = null, H.indexOf(i) !== -1 && hi(i, null));
	let a = [];
	for (let r = 0; r < e.ln.length; r++) {
		let i = e.ln[r], o = i.T;
		if (i === n || o.Re !== e || i.R & 64) continue;
		let s = i.i, c = i.l & ae, l = o.P, u = e.Ue && !s ? l : i.le, d = Xr(i);
		o.P = b, i.l &= -10241, t === null ? (o.Re = null, !s && !c && (l === b && (i.m & 5) == 5 && (o.Ee || a.some((e) => o.se?.has(e))) ? a.push(i) : i.ue = d), sn(i), s || ((i.R & 11 || i.m & 1) && (i.l |= v), u === b || i.ye && i.ye(u, i.le) || tn(i)), i.R & 2048 && i.m & 2 && o.U.source === i && P(i)) : c ? (i.ue === b && (i.ue = _i(i)), e.Ue && (i.le = l), At(i, t), tn(i)) : (o.Re = null, s || (u !== b && e.Ue && (i.ue = u), i.m & 1 && (o.Ee = null, P(i))), e.Ue ? (sn(i), s || (i.l |= v)) : ((o.me !== null || o.Le !== null) && M.Ce(i, !1, !0), i.l &= -1048961));
	}
	t === null || e.Ue && !e.un ? qt(e) : e.rn[0].length = e.rn[1].length = 0;
}
function gi(t, n) {
	let r = n.l & ae, i = D(n), a = t !== null && i.folded;
	if (a) {
		let e = a(t, n);
		if (e !== b) return e;
	}
	if (t !== null && t.l & 131072) return M.En(n);
	let s = n.m;
	if (!r && s & 2) return b;
	if (t === null) return Xr(n);
	let c = !r && s & 1;
	if (!F || t.l & 16) {
		if (T === null || t.l & 16) return ni(n);
	} else if (t.i === 1) {
		let a = c && n.T.P === b, s = T;
		if (si(s) && (a || s !== i) && ft(null), T === null || !an(T, i)) {
			if (a && i.Ue) return b;
			if (!r && (!i.Ue || si(i)) && n.ue !== b && t.l & 256 && E !== null && O(E) === D(t)) return n.ue;
			if (i.un || c) {
				t.R & 262144 || (t.R |= o | p, i.fn.push(t));
				let r = ni(n);
				if (r === b) throw new e(null);
				return r;
			}
			t.l & 32768 && !si(i) && Li.push(t);
		}
	}
	return oi(i, t), c ? b : Xr(n);
}
function _i(e) {
	return e.l & 4096 && M.an !== void 0 ? M.an(e) : e.le;
}
function vi(e) {
	for (let t = 0; t < e.ln.length; t++) {
		let n = e.ln[t];
		if (n.l & 8192 && n.T.Re === e && ii(n)) return !0;
	}
	return !1;
}
function yi() {
	let e = !1, t = H.slice();
	for (let n = 0; n < t.length; n++) {
		let r = t[n];
		if (H.indexOf(r) === -1) continue;
		let i = O(r._parent);
		if (!(!i.nt || i.tt !== 0 || i.P || xt(i) || vi(r))) {
			e = !0;
			for (let e = 0; e < r.ln.length && H.indexOf(r) !== -1; e++) {
				let t = r.ln[e];
				if (t.l & 8192 && t.T.Re === r) {
					let e = t.ue === b ? _i(t) : t.ue;
					mi(t, e, !t.ye || !t.ye(t.T.P, e));
				}
			}
		}
	}
	return e;
}
function bi(e, t) {
	if (t || yt(e) || e.over && yt(gt(e.over) || e)) e.un = !0;
	else {
		e.un = !1, e.Ue = !0, Gt(e) && Ci.push(O(e._parent));
		for (let t = 0; t < e.ln.length; t++) {
			let n = e.ln[t];
			n.we === ei && tn(n);
			let r = n.T;
			r.Re === e && (!(n.l & 8192) && !n.i && n.ue !== b && (r.P = n.ue, n.ue = b), (r.me !== null || r.Le !== null) && M.Ce(n, !1, !0), n.l &= -129);
		}
		qt(e);
	}
}
function xi(e) {
	for (let t = H.length - 1; t >= 0; t--) {
		let n = H[t];
		O(n._parent) === e && (xi(n), hi(n, null));
	}
}
function Si(e) {
	return e.P && ui(e) || wi(e);
}
var Ci = [];
function wi(e) {
	if (Ci.indexOf(e) !== -1) return !0;
	for (let t = 0; t < H.length; t++) {
		let n = H[t];
		if (O(n._parent) === e && (yt(n) || vi(n))) return !0;
	}
	return !1;
}
function Ti(e, t) {
	if (e.l & 8192) {
		let n = Di(e, Bt);
		if (M.In?.(e, t, n) || n) return e.ue = t, e.l |= 256, j(), t;
		mi(e, t, !e.ye || !e.ye(e.T.P, t));
	} else {
		let n = D(e);
		if (e.ye && e.ye(Xr(e), t)) return t;
		n.Ue ? e.ue = t : e.T.P = t, e.X !== void 0 && (e.ie = A), nn(e, n);
	}
	return j(), t;
}
function Ei(e, t, n) {
	return n ? !0 : Di(e, Oi(e)) ? (e.ue = t, e.l |= 256, !0) : (mi(e, t, !e.ye || !e.ye(e.T.P, t)), !0);
}
function Di(e, t) {
	return t !== 0 && t < e.T.ce;
}
function Oi(e) {
	let t = 0;
	for (let n = e.C; n !== null; n = n.G) {
		let e = n.S;
		e.T !== null && e.T.ce > t && e.ie === A && (t = e.T.ce);
	}
	return t;
}
var ki = 0, Ai = (e) => {
	ki = H.length, ri.length !== 0 && ai(e);
};
function ji(e, t) {
	if (e.tt !== 0 || e.P && ui(e)) return !1;
	for (let n = -1, r = e; r; r = H[++n]) if (r === e || O(r._parent) === e) {
		if (r !== e && vi(r)) return !1;
		for (let e = 0; e < r.ln.length; e++) {
			let n = r.ln[e];
			if (n === t || !(n.m & 1) || n.T.Re !== null && D(n) !== r) continue;
			let i = n.T.se;
			if (n.i !== 1 || i?.size !== 1 || !i.has(t)) return !1;
		}
	}
	return !0;
}
function Mi(e) {
	for (let t = e.C; t; t = t.G) if (t.S.l & 256) return !0;
	return !1;
}
var Ni = (e) => {
	Ci.length &&= 0;
	for (let t of Ii.splice(0)) t.R & 2048 && (t.R ^= 2048, e?.fn.splice(e.fn.indexOf(t) >>> 0, 1));
	let t = [];
	if (e !== null) for (let n = 0; n < Xt.length; n++) {
		let r = Xt[n], i = r.T?.Re || (r.R & 16384 ? e : null);
		if (!(r.R & 64 || (i?.P ? si(i) && (r.l & 32768 ? !(r.R & 524288) : !yt(e) || ji(e, r)) || (i.nn || [i]).some((t) => t.over && gt(t.over) == e) : i && !(r.R & 524288 || (r.R & 16384 || Mi(r)) && yt(i) && !fr(r, i))))) {
			if (i?.P && r.i) r.R |= d;
			else if (!i?.P && r.R & 524288) {
				if (Wn(r.T?.Ee)) {
					if (!yt(e)) continue;
					r.T.He = r.T.Ee;
				} else if (yt(e)) for (let t = r.o, n; t; t = t.t) Wn((n = t.u).T?.Ee) && n.T.se?.has(n) && n.l & 256 && D(n) === e && (n.T.He = n.T.Ee);
				e?.Pe && t.indexOf(e.Pe) === -1 && t.push(e.Pe);
			}
			P(r), i?.P && t.indexOf(i) === -1 && t.push(i);
		}
	}
	for (let e = H.length - 1; e >= 0; e--) (e < ki || si(H[e])) && bi(H[e], t.indexOf(H[e]) !== -1);
	for (let e; e = Li.pop();) e.T.Re?.un && (e.R &= ~d, P(e));
}, Pi = (t) => {
	let n = t.T?.He;
	if (!n || t.R & 11) return !1;
	t.T.He = void 0, Gn(t);
	try {
		Kn(t, n.then());
	} catch {}
	return t.T.fe = !0, Yn(t, 1, new e(t)), !0;
}, Fi = (e, t) => {
	let n = t.T?.se;
	if (n && e.T?.se) for (let t of n) jn(e, t) && Un(e, t);
}, Ii = [], Li = [];
Ke(gi, pi, Ei, Ti, Ai, Ni, () => H.length !== 0 && yi(), xi, Si, Pi, Fi), M.J = fi;
function Ri(e, t = !1) {
	t && (e.R |= m), Xt.push(e);
}
function zi(e, t) {
	T || e.R & 16512 || e.l & 1048576 && fr(e, O(t)) || ft(fi(t)), e.R |= f;
}
function Bi(e, t) {
	return T && e.i && !(e.m & 4) ? !0 : t.l & 1024 || t.l & 256 && fr(e, D(t)) ? !1 : (N.Y && e.rr?.live.size !== 0 && (_t(null), t.l & 256 || Qt(t), Ii.splice(Ii.indexOf(e) >>> 0, 1), Ui(e, E, !0)), !0);
}
var Vi = !1, U = !1, Hi = !1;
function Ui(e, t, n) {
	zi(e, t), n ? Zt(e, t) : U && t.fn[t.fn.length - 1] !== e && t.fn.push(e);
}
function Wi(e, t) {
	E ? (U && t && (Hi = !0), Ui(e, E), U && e.R & 16384 && Ri(e)) : Ri(e, !U || t);
}
function Gi(e) {
	let t = e.T;
	if (!t) return !1;
	if (t.se) {
		for (let e of t.se) if (!e.T?.Ve) return !1;
		return !0;
	}
	return t.Ve;
}
function Ki(e) {
	return e.m & 1 && !Gi(e) ? !0 : e.ue !== b && !Vi && !e.T.Ve && (e.T.Te || !e.ye || !e.ye(e.le, e.ue));
}
function qi(e, t) {
	if (U && !Gi(t) && (Hi = !0), e && F) {
		if (t.l & 256) Ui(e, D(t));
		else if (N.Y) {
			if (!U) e.R & 131072 || Ii.push(e), E || (_t(null), E.latest = 1);
			else if (E?.latest) return zi(e, E);
			Wi(e, !1);
		}
	}
}
function Ji(e) {
	let t = pr(I);
	t && F && (t.l &= ~fe, t.R |= u | h | (mr(t, 0) || (t.l |= 32768, 0)));
}
function Yi(t) {
	Ji();
	let n = U, r = Hi, i = wr;
	U = !0, Hi = !1, Tr(Qi);
	try {
		return t(), Hi;
	} catch (t) {
		if (t instanceof e && !Hi && I !== null) throw t;
		return Hi;
	} finally {
		U = n, Hi = r, Tr(i);
	}
}
function Xi(e) {
	if (e.l & 2097152) throw e.ue;
	return e.ue;
}
function Zi(e, t) {
	let n = Ar(e);
	return n === b ? Xi(e) : (t && Nr(t), n);
}
function Qi(e, t) {
	let n = e, r = !!t && !(t.l & 16), i = r && F, a = U, o = Vi;
	U = !1, Vi = !1, Tr(null), Er(n), t && F && (kn(e, t), e.ue !== b && (L(e).Nt = e.l & 256 ? D(e) : E || A), e.X && Fr(n, t)), Tr(Qi), Vi = o, U = a;
	let s = Qn && t && t.l & 8 ? e.T?.De : void 0;
	if (s !== void 0 && !(n.m & 2)) {
		let n = s === pe ? void 0 : s;
		return (e.ue === b ? e.le : e.ue) !== n && (t.R |= 256), n;
	}
	if (U && M.p?.(n) && (Hi = !0, i && E && Ui(t, E)), e.l & 2048 && !(n.m & 2 && !(e.l & 8192))) {
		let r = D(e), a = !!(n.m & 1) && !Gi(n), o = e.l & ae, s = o ? 0 : Vi && !a ? Xr(e) : ni(e);
		if (s !== b) {
			if (i && Ui(t, r._parent ?? r), o) return U && (a || e.ue !== b && (!e.ye || !e.ye(e.T.P, e.ue))) && (Hi = !0), Vi && r.folded ? r.folded(null, e) : e.T.P;
			if (a && s === e.le && n.m & 4 && (Vi || !n.T.Te)) throw n.T.U;
			return U && a && (Hi = !0), s;
		}
	}
	let c = !!(n.m & 4);
	if (e.l & 256) {
		if (!c) {
			let a = D(e);
			if (i && !U && t.i === 1 && !T && a.Pe?.un && E !== a) return Zt(t, a.Pe), e.le;
			if (i && Ui(t, a), U) {
				if (t?.l & 256) {
					if (e.ue !== b && !yt(a)) return Ri(t), Xi(e);
					t.T.ce || Zt(t, a);
				} else Ki(n) && (Hi = !0), r && !i && !t.T?.ce && !(t.m & 4) && Ri(t);
			}
			return Vi && e.ue !== b ? (!i && E && !N.Y && _t(a), Zi(e, i ? t : null)) : e.le;
		}
		if (e.ue !== b && !(n.m & 1)) return U && r && ur(t, e), Xi(e);
	} else if (e.ue !== b) {
		if (n.m & 1 && (!c || U && !(e.l & 2097152)) ? qi(i ? t : null, n) : i && N.Y ? E && !e.X && e.ue === e.le && Object.is(e.ue, e.le) ? zi(t, E) : Wi(t, !Vi && !c) : i && U && Ri(t), Vi || c || r && !i) {
			if (N.Y) return Xi(e);
			t && Nr(t);
		}
		return e.le;
	}
	if (n.m & 1) {
		if (!c) return qi(i ? t : null, n), e.le;
		throw t && !F && e !== t && kn(e, t), n.T?.U;
	}
	if (e.X && n.m & 2) throw n.T.U;
	return e.le;
}
function $i(e, t) {
	if (e.l & 536870912 && (!(e.m & 1) || e.T.Re?.P || t.R & 8192)) return e.l &= ~oe;
}
function ea(e, t) {
	if (t.l & 2097152 && !(e.l & 27279360)) {
		for (let n = e.C; n; n = n.G) if (n.S.l & 2097152) return e.ue = t.ue, e.l |= ie, Qt(e), e.rr?.st(2), Un(e);
	}
}
function ta(e) {
	for (let t = e.o; t !== null; t = t.t) {
		let n = t.u;
		if ((n.l & 384) != 384 || n.i) continue;
		let r = n.C;
		for (; r !== null && (r.S === e || !(r.S.l & 256));) r = r.G;
		r === null && (mn(n, k), n.R &= -4, n.l &= -257, Qt(n), tn(n));
	}
}
function na(e) {
	for (let t = e?.pe ?? null; t !== null; t = t.Ge) {
		let e = t;
		if (e.R & 64 || Ye?.(e)) continue;
		if (e.i === 1 && e.m & 4 && e.l & 256 && e.ue !== b) {
			let t = D(e);
			if (!t.P && yt(t)) return t;
		}
		let n = na(t);
		if (n) return n;
	}
	return null;
}
function ra(e) {
	return typeof e != "object" || !e ? !1 : Array.isArray(e) ? e.some(ra) : e.nodeType > 0;
}
function ia(e) {
	if (e.i !== 1 || !(e.l & 32768 || e.T?.Re?.P) || !ra(e.ue === b ? e.le : e.ue)) return !1;
	let t = na(e);
	for (let n = e.C; n !== null && t === null && (t = na(n.S), n !== e._); n = n.G);
	return t !== null && (t.rn[0].push(e.W ??= M.q.bind(null, e)), !0);
}
function aa(e, t) {
	let n = t.T?.Nt;
	return !(e.l & 1082130432 || e.R & 2621440) && t.ue !== b && !(t.l & 536872960) && n !== A && (typeof n != "object" || O(n) !== O(t.l & 256 ? t.T.Re : E)) && (!T || T._parent.Pe === T && (ft(null), !0));
}
ct(Bi, $i, ea, ta, ia, aa), M.rt = () => {
	U && (Hi = !0);
};
var oa = null;
function sa(e, t = S()) {
	let n;
	if (t && (n = t.A[e.id]), n === void 0 && (n = e.defaultValue), n === void 0) throw new i();
	return n;
}
function ca(e, t, n = S()) {
	if (!n) throw new r();
	n.A = {
		...n.A,
		[e.id]: t === void 0 ? e.defaultValue : t
	};
}
function la(e, t, n, r) {
	let i = gr(e, t, n, r?.user ? 2 : 1, r);
	sr(i, !0), r?.defer ? on(i) : i.ue === b && (i.T?.Re?.P || i.i === 2 || r?.schedule ? N.enqueue(i.i, fa.bind(null, i), i.T?.Re) : fa(i, 0));
}
function ua() {
	let e = this.m, t = this.T?.U;
	if (e & 2) {
		if (N.notify(this, 1, 0), this.i === 2) {
			this.m & 2 && rn(this);
			return;
		}
		da(this, n(t));
	} else this.i === 1 && N.notify(this, 3, e, t);
}
function da(e, t, n) {
	if (!N.notify(e, 2, 2)) throw Ut(t), t;
}
function fa(e, r) {
	if (!e.Ae || e.R & 64 || r && Ze?.(e) || r && ot?.(e)) return;
	if (e.m & 2 && e.i === 2) {
		let t = n(e.T?.U);
		e.ge = e.le, e.Ae = !1;
		try {
			e.Je && e.Je(t, () => {
				let t = e.ze;
				e.ze = void 0, t?.();
			});
		} catch (t) {
			da(e, t);
		}
		return;
	}
	let i = e.T?.U == null, a = e.ze;
	e.ze = void 0;
	try {
		a?.(), e.ze = e.qe(e.le, e.ge);
	} catch (n) {
		L(e).U = new t(e, n), e.m |= 2, da(e, n);
	} finally {
		e.ge = e.le, e.Ae = !1, i && Sn(e);
	}
}
M.q = fa;
function pa(e, t) {
	let n = !1, r, i = () => {
		if (!a.Ae || a.R & 64 || Ze?.(a)) return;
		let e = $t;
		n = !1;
		try {
			a.Ae = !1, sr(a);
		} finally {}
		for (let t = a.C; t !== null; t = t.G) {
			let o = t.S;
			if (o.ue !== b && !(o.l & 2048) && (o.ue !== o.le || !Object.is(o.ue, o.le))) {
				if (o.l & 256) n || (n = !0, D(o).rn[1].push(r ||= () => {
					n && (a.Ae = !0, i());
				}));
				else if (o.we <= e || o.X) {
					P(a), j();
					break;
				}
			}
		}
	}, a = lr(() => {
		let t = a.ze;
		a.ze = void 0, t?.();
		let n = Jr(e);
		a.ze = n;
	}, {
		...t,
		lazy: !0
	});
	a.ze = void 0, a.l = a.l & -33 | 16, a.Ae = !0, a.i = 3, a.Z = i, P(a), j();
}
vr(ua);
var ma = new WeakSet();
function ha(e) {
	for (let t = e; t; t = t._parent) {
		let e = t[Ht];
		if (e !== void 0) return e;
	}
}
function ga(e) {
	let t = [];
	for (let n = e; n; n = n._parent) {
		let e = n._name;
		typeof e == "string" && e.length && t.push(e);
	}
	return t.length ? t.reverse() : void 0;
}
function _a(e, t, n) {
	if (e !== null && (typeof e == "object" || typeof e == "function")) {
		if (ma.has(e)) return;
		ma.add(e);
	}
	let r = ha(t);
	if (r === void 0) return;
	let i = {}, a = ga(t), o = ga(n) ?? a;
	o !== void 0 && (i.ownerPath = o), a !== void 0 && (i.boundaryPath = a);
	try {
		r(e, i);
	} catch {}
}
var va = Symbol(0), W = Symbol(0), G = Symbol(0), ya = Symbol(0), ba = new WeakSet(), xa = !1;
function Sa(e) {
	return xa && ba.has(e);
}
function Ca(e) {
	if (K(e)) {
		if (e[W] !== void 0) return;
		xa = !0, ba.add(e);
	}
}
function wa(e) {
	if (Array.isArray(e)) for (let t = 0, n = e.length; t < n; t++) Ca(e[t]);
	else for (let t in e) Ca(e[t]);
}
var Ta = Object.prototype, Ea = new WeakMap();
function K(e) {
	if (typeof e != "object" || !e || Object.isFrozen(e)) return !1;
	let t = Object.getPrototypeOf(e);
	if (t === Ta || t === null || Array.isArray(e)) return !0;
	let n = Ea.get(t);
	return n === void 0 && (n = Object.prototype.toString.call(e) === "[object Object]" && (typeof Node > "u" || !(e instanceof Node)), Ea.set(t, n)), n;
}
function Da(e) {
	return Reflect.ownKeys(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
}
var Oa = !1;
function ka(e) {
	Oa = e;
}
var Aa = null;
function ja(e) {
	Aa = e;
}
function Ma(e) {
	return je(e);
}
function Na(e) {
	let t = B.bind(null, e);
	return t[ge] = e, t;
}
function Pa(e, t) {
	if (typeof e == "function") {
		let n = lr(e, t);
		return n.l &= -33, [Na(n), qr.bind(null, n)];
	}
	let n = Sr(e, t);
	return oa !== null && oa(n), [Na(n), Kr.bind(null, n)];
}
function Fa(e, t) {
	return Na(lr(e, t));
}
function Ia(e, t, n) {
	la(e, t.effect || t, t.error, {
		user: !0,
		...n
	});
}
function La(e, t, n) {
	la(e, t, void 0, n);
}
function Ra(t, r, i, a = 0, o, s = E) {
	a & 131072 && (M.En = Zr, M.tn = Qr), lr(() => {
		let c, l = !1;
		try {
			c = t();
		} catch (t) {
			if (t instanceof e) throw t;
			c = n(t), l = !0;
		}
		let u = S(), d = a & 131072 && M.er?.(u);
		if (d) throw new e(d);
		let f = E ?? mt;
		if (u.R & 128 && f !== null && (s === null || O(s) !== O(f))) Zt(u, O(f));
		else {
			if (l) return void queueMicrotask(() => i(c));
			o?.(c), queueMicrotask(() => r(c));
		}
	}, { xe: a }).l |= se;
}
function za(e) {
	let t = e?.[ge];
	if (!t) return Promise.resolve(void 0);
	Yr(t);
	let n = E, r = new Promise((r, i) => {
		queueMicrotask(() => {
			let a = null;
			Fe(() => Ra(() => {
				a === null && (a = S());
				let e = B(t);
				if (t.l & 8192 && t.m & 3) throw t.T?.U;
				return e;
			}, (t) => {
				r(typeof e == "function" ? t : e), ve(a);
			}, (e) => {
				i(e), ve(a);
			}, ue | le, void 0, n));
		});
	});
	return r.catch(() => {}), r;
}
function Ba(e) {
	let t = S();
	t && !(t.l & 16) ? pa(() => z(e), void 0) : N.enqueue(2, function t() {
		if (k.Et >= k.Fe) return N.enqueue(2, t);
		e();
	});
}
function Va(e) {
	j(), queueMicrotask(e);
}
function Ha(e, t, n) {
	let r = typeof n?.keyed == "function" ? n.keyed : void 0, i = t.length > 1, a = t, o = {
		H: Pe(),
		it: 0,
		st: e,
		ot: [],
		ft: a,
		ht: [],
		ln: [],
		Xe: r,
		ct: r || n?.keyed === !1 ? [] : void 0,
		lt: i && n?.keyed !== !1 ? [] : void 0,
		ut: n?.keyed === !1,
		L: n?.fallback
	}, s = lr(Ya.bind(o), void 0);
	return s.l &= -33, Na(s);
}
var Ua = { ownedWrite: !0 };
function Wa(e, t, n, r) {
	let i = e.ot, a = e.it - 1, o = [], s = [], c = [], l = 256, u = r, d = r, f = !1;
	for (; u <= a && d <= n - 1;) {
		let e = i[u], r = t[d];
		if (e === r) {
			f ||= (c.push(u, d, 0), !0), c[c.length - 1]++, u++, d++;
			continue;
		}
		f = !1;
		let p = -1, m = Math.min(32 - o.length, a - u, l);
		for (let e = 1; e <= m; e++) if (i[u + e] === r) {
			p = e;
			break;
		}
		l -= p === -1 ? m : p;
		let h = -1;
		m = Math.min(32 - s.length, n - 1 - d, l);
		for (let n = 1; n <= m; n++) if (t[d + n] === e) {
			h = n;
			break;
		}
		if (l -= h === -1 ? m : h, p !== -1 && (h === -1 || p <= h)) for (; p-- > 0;) o.push(u++);
		else if (h !== -1) for (; h-- > 0;) s.push(d++);
		else {
			if (l <= 0 || o.length === 32 || s.length === 32) return !1;
			o.push(u++), s.push(d++);
		}
	}
	for (; u <= a; u++) {
		if (o.length === 32) return !1;
		o.push(u);
	}
	for (; d <= n - 1; d++) {
		if (s.length === 32) return !1;
		s.push(d);
	}
	return Ga(e, t, n, o, s, c);
}
function Ga(e, t, n, r, i, a) {
	let o = e.ot, s, c, l;
	if (i.length !== 0) for (l = Array(r.length), c = 0; c < i.length; c++) {
		let e = -1;
		for (s = 0; s < r.length; s++) if (!l[s] && o[r[s]] === t[i[c]]) {
			e = s;
			break;
		}
		if (e === -1) return !1;
		l[e] = !0, i[c] = i[c] << 6 | e;
	}
	if (r.length !== 0 || i.length !== 0) {
		let e = new Set();
		for (s = 0; s < r.length; s++) e.add(o[r[s]]);
		for (c = 0; c < i.length; c++) e.add(t[i[c] >> 6]);
		for (let t = 0; t < a.length; t += 3) {
			let n = a[t];
			for (let r = 0, i = a[t + 2]; r < i; r++) if (e.has(o[n + r])) return !1;
		}
	}
	let u = e.ht, d = e.ln, f = u.slice(0, n), p = d.slice(0, n);
	for (let e = 0; e < a.length; e += 3) {
		let t = a[e], n = a[e + 1];
		if (t !== n) for (let r = 0; r < a[e + 2]; r++) f[n + r] = u[t + r], p[n + r] = d[t + r];
	}
	for (c = 0; c < i.length; c++) {
		let e = i[c] >> 6, t = r[i[c] & 63];
		f[e] = u[t], p[e] = d[t];
	}
	for (e.ht = f, e.ln = p, e.it = n, e.ot = t.slice(0), s = 0; s < r.length; s++) l !== void 0 && l[s] || d[r[s]].dispose();
	return !0;
}
function Ka(e, t, n, r, i, a, o, s, c) {
	let l = e.Xe, u = e.ot, d = e.ln, f = [], p = n;
	for (let m = n; m <= i; p++, m++) {
		let i = l ? l(t[m]) : t[m];
		for (; p <= r && (l ? l(u[p]) : u[p]) !== i;) f.push(d[p++]);
		if (p > r) return o.fill(void 0), null;
		a[m] = e.ht[p], o[m - n] = d[p], s && (s[m - n] = e.ct[p]), c && (c[m - n] = e.lt[p]);
	}
	for (; p <= r; p++) f.push(d[p]);
	return f;
}
function qa(e, t, n, r, i, a, o, s, c) {
	let l = e.ln, u = e.ct, d = e.lt, f = e.it, p = n - f, m, h;
	if (p > 0) for (l.length = n, u && (u.length = n), d && (d.length = n), m = f - 1, h = n - 1; m > i; m--, h--) l[h] = l[m], u && (u[h] = u[m]), d && (d[h] = d[m]);
	else if (p < 0) {
		for (m = i + 1, h = a + 1; m < f; m++, h++) l[h] = l[m], u && (u[h] = u[m]), d && (d[h] = d[m]);
		l.length = n, u && (u.length = n), d && (d.length = n);
	}
	for (h = r; h <= a; h++) l[h] = o[h - r], u && Ja(u[h] = s[h - r], t[h]), d && Kr(d[h] = c[h - r], h);
	for (h = a + 1; h < n; h++) u && Ja(u[h], t[h]), d && p !== 0 && Kr(d[h], h);
}
var Ja = (e, t) => e.le === t && e.ue === b || Kr(e, t);
function Ya() {
	this.H.Ke = S();
	let e = this.st() || [];
	e[va], e = Aa?.(e[W]) ?? e;
	let t = e.length;
	return V(this.H, () => {
		let n, r, i, a, o, s = this.ct ? this.ut ? () => (a[i] = Sr(e[r], Ua), this.ft(Na(a[i]), r)) : () => (a[i] = Sr(e[r], Ua), o && (o[i] = Sr(r, Ua)), this.ft(Na(a[i]), o ? Na(o[i]) : void 0)) : this.lt ? () => {
			let t = e[r];
			return o[i] = Sr(r, Ua), this.ft(t, Na(o[i]));
		} : () => {
			let t = e[r];
			return this.ft(t);
		};
		if (t === 0) this.it !== 0 && (this.H.dispose(!1), this.ln = [], this.ot = [], this.ht = [], this.it = 0, this.ct &&= [], this.lt &&= []), this.L && !this.ht.length && (this.ln[0]?.dispose(), this.ht[0] = V(this.ln[0] = Pe(), this.L));
		else if (this.it === 0) {
			let c = Array(t), l = Array(t);
			a = this.ct && Array(t), o = this.lt && Array(t);
			try {
				for (r = 0; r < t; r++) i = r, c[r] = V(l[r] = Pe(), s);
			} catch (e) {
				for (n = 0; n <= r; n++) l[n]?.dispose();
				throw e;
			}
			this.ln[0] && this.ln[0].dispose(), this.ht = c, this.ln = l, a && (this.ct = a), o && (this.lt = o), this.ot = e.slice(0), this.it = t;
		} else {
			let c, l, u, d, f, p, m, h, g;
			for (c = 0, l = Math.min(this.it, t); c < l && (this.ot[c] === e[c] || this.ct && Xa(this.Xe, this.ot[c], e[c])); c++) this.ct && Ja(this.ct[c], e[c]);
			for (l = this.it - 1, u = t - 1; l >= c && u >= c && (this.ot[l] === e[u] || this.ct && Xa(this.Xe, this.ot[l], e[u])); l--, u--);
			if (c === t && this.it === t) {
				this.ot = e.slice(0);
				return;
			}
			if (t <= this.it && l - c > 64 && this.ct === void 0 && this.lt === void 0) {
				let n = c + (u - c >> 1), r = e[n], i = Math.min(l, n + 32), a = Math.max(c, n - 32);
				for (; a <= i && this.ot[a] !== r;) a++;
				if (a <= i && Wa(this, e, t, c)) return;
			}
			let _ = t - this.it, ee = u - c + 1, v = Array(t), te = Array(ee);
			a = this.ct ? Array(ee) : void 0, o = this.lt ? Array(ee) : void 0;
			let ne = _ < 0 ? Ka(this, e, c, l, u, v, te, a, o) : null;
			if (ne !== null) ne.length !== 0 && (h = ne);
			else {
				for (p = new Map(), m = Array(ee), r = u; r >= c; r--) d = e[r], f = this.Xe ? this.Xe(d) : d, n = p.get(f), m[r - c] = n === void 0 ? -1 : n, p.set(f, r);
				for (n = c; n <= l; n++) d = this.ot[n], f = this.Xe ? this.Xe(d) : d, r = p.get(f), r !== void 0 && r !== -1 ? (v[r] = this.ht[n], te[r - c] = this.ln[n], a && (a[r - c] = this.ct[n]), o && (o[r - c] = this.lt[n]), r = m[r - c], p.set(f, r)) : (h ??= []).push(this.ln[n]);
				try {
					for (r = c; r <= u; r++) te[r - c] === void 0 && ((g ??= []).push(te[r - c] = Pe()), i = r - c, v[r] = V(te[r - c], s));
				} catch (e) {
					if (g) for (n = 0; n < g.length; n++) g[n].dispose();
					throw e;
				}
			}
			for (n = 0; n < c; n++) v[n] = this.ht[n];
			for (r = u + 1; r < t; r++) v[r] = this.ht[r - _];
			if (qa(this, e, t, c, l, u, te, a, o), this.ht = v, this.it = t, this.ot = e.slice(0), h) for (n = 0; n < h.length; n++) h[n].dispose();
		}
	}), this.ht;
}
function Xa(e, t, n) {
	return !e || e(t) === e(n);
}
var q = Symbol(0), Za = new WeakMap();
function Qa(e, t) {
	(t.rr?.map ?? Za).set(e, t);
}
function $a(e) {
	return e[q] !== void 0;
}
function J(e, t) {
	let n = e[q];
	return n !== void 0 && n.rr === t ? n : (t?.map ?? Za).get(e);
}
function eo(e) {
	let t = e;
	for (; t && !t.d;) t.d = !0, t = t.u;
}
var to = null, no = null, ro = Symbol(0);
function io(e, t, n, r) {
	this.v = e, this.ch = e[W] !== void 0, this.pb = null, this.n = null, this.h = null, this.k = null, this.dk = null, this.u = t, this.pk = n, this.px = null, this.d = !1, this.a = !1, this.sc = 0, this.kc = 0, this.nc = 0, this.rr = r, this.s = !1, this.ovl = !1, this.del = null, this.wk = null;
}
function ao(e, t, n, r = t?.rr ?? null) {
	let i = new io(e, t, n, r);
	return i.px = new Proxy(Array.isArray(e) ? [] : {}, i), Qa(e, i), i;
}
function oo(e, t = null, n = null, r = t?.rr ?? null) {
	if (xa && Sa(e)) return e;
	let i = J(e, r);
	if (i !== void 0) return i.px;
	let a = e[W];
	return a?.px === e && (r === null || a.rr === r) ? e : ao(e, t, n, r).px;
}
function so(e) {
	if (typeof e != "object" || !e) return e;
	let t = e[W];
	return t !== void 0 && (t.px === e || J(e, t.rr) === t) && t.v !== void 0 ? (t.ovl && Ko(t), t.pb ?? t.v) : e;
}
var co = function(e, t) {
	return R(e, t) || ho(this.O, e, t);
}, lo = !1;
function uo(e, t) {
	return e === t || e !== e && t !== t;
}
var fo = class {
	rows;
	base;
	removed;
	constructor(e, t, n = null) {
		this.rows = e, this.base = t, this.removed = n;
	}
};
function po(e) {
	return e instanceof fo ? e.base : e;
}
var mo = function(e, t) {
	return e === t || !!to?.arrangement(this.O, e, t);
};
function ho(e, t, n) {
	if (typeof t != "object" || !t || typeof n != "object" || !n) return !1;
	let r = J(t, e.rr);
	return r !== void 0 && r === J(n, e.rr);
}
var go = new Set();
function _o(e) {
	let t = e.O, n = e.Xe;
	n === va ? t.k === e && (t.k = null) : n === ro ? t.dk === e && (t.dk = null) : t.n?.[n] === e ? (delete t.n[n], t.nc--) : t.h?.[n] === e && delete t.h[n], t.rr !== null && t.nc === 0 && t.k === null && t.dk === null && (t.h === null || Reflect.ownKeys(t.h).length === 0) && t.rr.live.delete(t);
}
function vo(e, t, n) {
	e.rr !== null && e.rr.live.add(e), eo(e), no !== null && no.ro(e, t, n);
}
var yo = (e) => e.ue !== b || e.l & 2048 || e.O.k?.l & 256;
bn((e) => {
	yo(e) ? go.add(e) : _o(e);
});
function bo(e, t, n, r) {
	if (t.ye && t.ye(t.le, n)) return;
	Qt(t), t.ue = n;
	let i = e.k;
	if (i !== null) {
		if (C && (i.l & 10240) == 2048) Gs(e, t, D(i));
		else if (i.l & 256 && Ns(e, r)) {
			let e = D(i);
			(!(i.l & 2048) || e.folded) && At(t, O(e._parent ?? e));
		}
		i.l & 4194304 && Vr(t);
	}
}
function xo(e, t, n = -1) {
	let r = e.n ??= Object.create(null), i = r[t];
	if (i === void 0) {
		let a = e.pb, o = i = Cr(As(e)[t], co, e, t, n === -1 ? Fo(a ?? e.v, t) : n === 1);
		a !== null && !o.acc && bo(e, o, e.del?.has(t) ? void 0 : a[t], t), r[t] = i, e.nc++, vo(e, o, t);
	}
	return i;
}
function So(e, t) {
	let n = e.h ??= Object.create(null), r = n[t];
	if (r === void 0) {
		let i = r = Cr(t in As(e), R, e, t, !1), a = e.pb;
		a !== null && bo(e, i, t in a && !e.del?.has(t), t), n[t] = r, vo(e, i, t);
	}
	return r;
}
function Co(e) {
	let t = e.k;
	return t === null && (t = e.k = Cr(e.v, mo, e, va, !1), vo(e, t, va), e.pb !== null && !ss && (t.le = as(e), t.ue = e.pb, Qt(t))), t;
}
function wo(e, t) {
	if (e.k === null && T === null && (I === null || N.Y) && !To(e)) return;
	let n = Co(e);
	n.ue === b && Qt(n), n.ue = t, I !== null && Vr(n), e.rr !== null && !ds && Gs(e, n);
}
function To(e) {
	let t = e.rr?.node;
	return t != null && !ds && !!(t.l & 256);
}
var Eo = (e) => {
	for (let t = 0; t < $o.length; t++) {
		let n = $o[t];
		n.k === null && n.pb !== null && At(Co(n), e);
	}
	to?.park(e);
};
function Do(e) {
	let t = e.dk;
	return t === null && (t = e.dk = Cr(0, lo, e, ro, !1), vo(e, t, ro)), t;
}
function Oo(e) {
	e.dk !== null && Kr(e.dk, 1);
}
function ko(e, t) {
	e.l & 2048 ? Kr(e, t) : (e.l & 256 && _t(D(e)), Qn && Hr(e, e.le), tn(e), j());
}
var Y = Object.prototype.hasOwnProperty, Ao = Object.getPrototypeOf, jo = Object.setPrototypeOf, Mo = Object.prototype.__lookupGetter__, No = Object.prototype.__lookupSetter__, Po = Object.prototype.propertyIsEnumerable;
function Fo(e, t) {
	return Y.call(e, t) && (Mo.call(e, t) !== void 0 || No.call(e, t) !== void 0);
}
function Io(e, t) {
	if (t.sc || zo(t), t.sc === 2) {
		let n = { ...e };
		return n[q] = t, n;
	}
	let n;
	if (!t.a && t.kc <= e.length + 1 && Ao(e) === Array.prototype) n = e.slice();
	else {
		let r = Object.getOwnPropertyDescriptors(e);
		for (let n of Reflect.ownKeys(r)) {
			let i = r[n];
			n === "length" && Array.isArray(e) || (i.configurable = !0, !i.get && !i.set ? i.writable = !0 : t.a = !0);
		}
		n = Object.defineProperties(Array.isArray(e) ? jo([], Ao(e)) : Object.create(Ao(e)), r);
	}
	return n[q] = t, n;
}
function Lo(e, t) {
	let n = Object.create(null);
	for (let t of Reflect.ownKeys(e)) n[t] = e[t];
	return jo(n, Object.prototype), n[q] = t, n;
}
function Ro(e, t, n) {
	let r = Object.getOwnPropertyDescriptor(t, n);
	r.get || r.set || !r.enumerable || !r.writable || !r.configurable ? Object.defineProperty(e, n, r) : e[n] = r.value;
}
function zo(e) {
	let t = e.v, n = Reflect.ownKeys(t), r = Ao(t) === Object.prototype;
	for (let i of n) {
		if (Fo(t, i)) {
			e.a = !0, r = !1;
			break;
		}
		r && !Po.call(t, i) && (r = !1);
	}
	return e.sc = r ? 2 : 1, e.kc = n.length, !e.a;
}
var Bo = 32, Vo = 1024, Ho = 16, Uo = new Set(), Wo = (e) => {
	let t = Ao(e);
	return t === Object.prototype || t === Array.prototype || t === null;
};
function Go(e, t) {
	if (e.kc > Vo) return !1;
	if (e.del?.size) return !0;
	let n = e.wk;
	if (n !== null && n !== Uo && n.u === void 0 && n.size <= Ho) return !1;
	let r = e.v, i = 0;
	for (let e of Reflect.ownKeys(t)) if (!Y.call(r, e) && ++i > Ho) return !0;
	return !1;
}
function Ko(e) {
	let t = e.pb;
	if (!e.ovl) return t;
	let n = Zo(e, e.sc === 2 ? Lo(e.v, e) : Io(e.v, e), t);
	return e.pb = n, e.k?.ue === t && (e.k.ue = n), n;
}
function qo(e) {
	let t = e.pb;
	if (t !== null && !$a(t)) {
		t = e.pb = Io(t, e);
		let n = e.k;
		n !== null && !(n.l & 256) && (n.ue = t);
	} else if (t === null) {
		let n = e.v;
		ss || is(e), !e.ch && !Array.isArray(n) && (e.sc === 0 ? zo(e) : !e.a) && e.kc > Bo && $a(n) ? (t = e.pb = Object.create(n), e.ovl = !0) : t = e.pb = Io(n, e), ss || wo(e, t);
	}
	return t;
}
function Jo(e) {
	if ($a(e.v)) return;
	let t = e.v;
	if (e.v = Io(t, e), e.ch = !1, e.u) {
		Jo(e.u);
		let n = e.u.v, r = Yo(e, t);
		n[r] === t && (n[r] = e.v);
	}
}
function Yo(e, t) {
	let n = e.pk, r = e.u.v;
	if (r[n] === t || r[n] === e.v || !Array.isArray(r)) return n;
	let i = r.indexOf(t);
	return i === -1 ? n : (e.pk = i, i);
}
function Xo(e, t) {
	Jo(e), Zo(e, e.v, t);
}
function Zo(e, t, n) {
	for (let r of Reflect.ownKeys(n)) e.sc === 2 ? t[r] = n[r] : Ro(t, n, r);
	if (e.del !== null) {
		for (let n of e.del) delete t[n];
		e.kc -= e.del.size, e.del = null;
	}
	return e.ovl = !1, t;
}
function Qo(e, t, n = !0) {
	ss || is(e);
	let r;
	e.pb === null ? r = e.v : (e.ovl && Ko(e), r = e.pb), ss ? (e.pb = null, e.k !== null && (e.k.le = t)) : (e.pb = t, wo(e, t)), e.v = t, e.ch = t[W] !== void 0, e.ovl = !1, e.del = null, e.sc = 0, e.a = !1, e.wk = null, t[q]?.rr === e.rr ? t[q] = e : Qa(t, e), n && r !== t && Cs(e, r, t);
}
var $o = [], es = [], ts = [], ns = [], rs = null;
function is(e) {
	e.pb === null && (j(), rs !== null && rs.set(e, $o.length), $o.push(e), es.push(e.v));
}
function as(e) {
	if (rs === null) {
		rs = new Map();
		for (let e = 0; e < $o.length; e++) rs.set($o[e], e);
	}
	let t = rs.get(e);
	return t === void 0 ? e.v : es[t];
}
function os() {
	if ($o.length !== 0) {
		let e = $o, t = es;
		$o = ts, es = ns, ts = e, ns = t, rs = null;
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (r.pb === null) continue;
			let i = r.k;
			i !== null && i.ue !== b ? ($o.push(r), es.push(t[n])) : ls(r, t[n]);
		}
		e.length = 0, t.length = 0;
	}
	if (go.size !== 0) for (let e of go) e.o === null && !yo(e) && (go.delete(e), _o(e));
}
M.k = (e) => !!((e.O?.rr)?.node?.m & 1), M.an = (e) => {
	let t = e.O;
	if (t.ch) {
		let n = e.Xe, r = t.v;
		t.h?.[n] === e ? e.le = z(() => n in r) : t.n?.[n] === e && (e.le = z(() => so(r[n])));
	}
	return e.le;
}, tt(Eo, () => {
	os(), to?.sweep();
}), M.so = xo, M.fo = K;
var ss = !1;
function cs(e) {
	let t = ss;
	ss = !0;
	try {
		e();
	} finally {
		ss = t;
	}
}
function ls(e, t) {
	{
		let n = e.k, r = e.pb;
		if (r !== null) {
			if (r !== e.v) {
				if (e.ovl && (e.v !== t || !Go(e, r) && n?.T?.De !== t)) Xo(e, r);
				else if (e.v !== t) {
					Jo(e);
					let n = e.v, i = e.wk;
					if (i !== null && i !== Uo) for (let e = i; e !== void 0; e = e.u) for (let t of e) Y.call(r, t) ? Ro(n, r, t) : delete n[t];
					else {
						for (let e of Reflect.ownKeys(r)) e !== q && Ro(n, r, e);
						for (let e of Reflect.ownKeys(t)) e !== q && !Y.call(r, e) && delete n[e];
					}
				} else e.v = e.ovl ? Ko(e) : r, e.ch = e.v[W] !== void 0;
			}
			e.pb = null, e.wk = null;
		}
		if (n !== null && (n.o === null ? e.k = null : n.le instanceof fo ? n.le.base = e.v : n.le = e.v), e.v !== t && e.u) {
			let n = Yo(e, t);
			e.u.v[n] === t && (Jo(e.u), e.u.v[n] = e.v);
		}
	}
}
var us = !1, ds = !1;
function fs(e, t, n) {
	if (e.rr === null || !ds) return !1;
	if (t !== void 0) return (t.l & 262400) == 256 && D(t) !== E;
	let r = e.k;
	return r !== null && !!(r.l & 256) && D(r) !== E && Ns(e, n);
}
function ps(e) {
	let t = e.pb;
	if (t === null) return;
	let n = e.v, r = e.n, i = e.wk, a = i === Uo || e.a === !0 || !Wo(e.ovl ? e.v : t) ? null : i;
	if (e.rr !== null && !us && a !== null) {
		for (let t of a) if (fs(e, r?.[t], t)) {
			us = !0;
			break;
		}
	}
	if (r !== null) {
		let i = a ?? Reflect.ownKeys(r);
		for (let a of i) {
			let i = r[a];
			if (i === void 0) continue;
			let o = !1;
			if (i.acc === !0 || (o = Y.call(t, a)) && Mo.call(t, a) !== void 0) {
				i.acc = Fo(t, a);
				let e = Object.getOwnPropertyDescriptor(n, a), r = Object.getOwnPropertyDescriptor(t, a);
				if (!r || r.get || r.set) {
					(e?.get !== r?.get || e?.set !== r?.set || e?.value !== r?.value) && Kr(i, () => ms);
					continue;
				}
				(e?.get || e?.set || !R(e?.value, r.value)) && Kr(i, () => r.value);
				continue;
			}
			let s = o || !(e.del?.has(a) || a === "__proto__") ? t[a] : void 0;
			Kr(i, () => s), e.rr !== null && (ds ? i.l |= re : (i.l &= ~re, Gs(e, i)));
		}
	}
	let o = e.h;
	if (o !== null) {
		let n = a ?? Reflect.ownKeys(o);
		for (let r of n) {
			let n = o[r];
			n !== void 0 && (Kr(n, r in t && !e.del?.has(r)), e.rr !== null && !ds && Gs(e, n));
		}
	}
	if (e.dk !== null) {
		if (e.del?.size) Oo(e);
		else for (let r of a ?? Reflect.ownKeys(t)) {
			if (r === q) continue;
			let i = t[r], a = n[r];
			if (typeof i == "object" && i ? !hs(a, i) : !R(a, i)) {
				Oo(e);
				break;
			}
		}
	}
	let s = e.k;
	if (s !== null && (s.o !== null || s.l & 2048)) {
		let r;
		if (e.ovl) {
			if (r = !!e.del?.size, !r) {
				for (let e of Reflect.ownKeys(t)) if (!Y.call(n, e)) {
					r = !0;
					break;
				}
			}
		} else r = Array.isArray(t) && Array.isArray(n) ? gs(n, t) : _s(n, t);
		r && ko(s, t);
	}
}
var ms = Symbol();
function hs(e, t) {
	if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
	let n = J(e, null);
	return n !== void 0 && n === J(t, null);
}
function gs(e, t) {
	if (e.length !== t.length) return !0;
	for (let n = 0; n < t.length; n++) {
		let r = e[n], i = t[n];
		if (!R(r, i) && !hs(r, i)) return !0;
	}
	return !1;
}
function _s(e, t) {
	let n = Reflect.ownKeys(t);
	if (Reflect.ownKeys(e).length - +$a(e) != n.length - +$a(t)) return !0;
	for (let t of n) if (t !== q && !(t in e)) return !0;
	return !1;
}
function vs(e, t) {
	Kr(e, t), T !== null && !ds && e.O.rr !== null && Gs(e.O, e);
}
function ys(e, t, n, r, i = !0) {
	if (e.acc === !0 || i && Y.call(r, t) && Mo.call(r, t) !== void 0) {
		e.acc = Fo(r, t);
		let i = Object.getOwnPropertyDescriptor(n, t), a = Object.getOwnPropertyDescriptor(r, t);
		if (!a || a.get || a.set) {
			(i?.get !== a?.get || i?.set !== a?.set || i?.value !== a?.value) && vs(e, () => ms);
			return;
		}
		let o = i?.value, s = a?.value;
		(i?.get || i?.set || !R(o, s) && !hs(o, s)) && vs(e, typeof s == "function" ? () => s : s);
	} else {
		let i = n[t], a = r[t];
		(n[W] || !R(i, a) && !hs(i, a)) && vs(e, typeof a == "function" ? () => a : a);
	}
}
function bs(e) {
	return e.acc === !0;
}
function xs(e, t, n, r, i, a) {
	e.acc === !0 ? ys(e, t, i, a, !1) : !R(n, r) && !hs(n, r) && vs(e, typeof r == "function" ? () => r : r);
}
function Ss(e, t, n) {
	let r = e.h, i = t[W];
	if (r !== null) for (let e of Reflect.ownKeys(r)) (i || e in t != e in n) && vs(r[e], e in n);
	let a = e.k;
	a !== null && (a.o !== null || a.l & 2048) && (i || (Array.isArray(n) && Array.isArray(t) ? gs(t, n) : _s(t, n))) && ko(a, n);
}
function Cs(e, t, n) {
	e.dk !== null && t !== n && Oo(e);
	let r = e.n;
	if (r !== null) for (let e of Reflect.ownKeys(r)) ys(r[e], e, t, n);
	Ss(e, t, n);
}
var ws = 0, Ts = null, Es = new Set();
function Ds(e) {
	if (e.rr !== null) return e.rr;
	let t = e;
	for (; t.u !== null;) t = t.u;
	return t;
}
function X(e) {
	return Ts !== null && Ts.has(Ds(e));
}
function Os(e, t, n) {
	return typeof n == "object" && n && n[W] !== void 0 ? ks(e, oo(n, e, t)) : n;
}
function ks(e, t) {
	if (Ts !== null && X(e)) {
		let e = t?.[W];
		e?.v !== void 0 && Ts.add(Ds(e));
	}
	return t;
}
function As(e) {
	let t = e.k;
	return t === null ? e.pb === null ? e.v : as(e) : t.ue === b ? e.v : po(t.le);
}
function js() {
	let e = I;
	return e === null ? null : (e.Qe && (e = e.Ke ?? null), e === null || e.l & 16 ? null : e);
}
function Ms(e, t, n = !1) {
	if (ds && e.rr?.opt === !0 && !Es.has(e) && X(e)) {
		let t = qo(e);
		return Es.add(e), t;
	}
	let r = e.pb;
	if (r === null) return e.v;
	if (X(e) || Oa) {
		if (Oa && !ds) {
			let n = t === void 0 ? void 0 : e.n?.[t];
			if (n !== void 0) (n.l & 2304) == 256 && ht(D(n));
			else {
				let n = e.k;
				n !== null && (n.l & 2304) == 256 && (t === void 0 || Ns(e, t)) && ht(D(n));
			}
		}
		return r;
	}
	let i = e.k;
	if (t !== void 0 && e.n?.[t]?.l & 2048) return As(e);
	let a = i !== null && !!(i.l & 256);
	if (a && t !== void 0 && !Ns(e, t, n)) return r;
	let o = js();
	if (o === null) return Ae() !== null || Rs(e) ? r : wr === null || !a && t !== void 0 && !zs(e, t, n) ? a ? po(i.le) : e.v : i === null ? As(e) : po(B(i));
	if (!a) {
		if (o.R & 16384 && !(o.l & 32784)) return r;
		if (t !== void 0 && !zs(e, t, n)) return As(e);
		if (i === null) return o.l & 32768 && Br(o) ? As(e) : (zr(o), r);
	}
	return po(z(() => B(i)));
}
function Ns(e, t, n = !0) {
	return Bs(e, e.k.le, e.k.ue, t, n) && !Ls(e, t);
}
var Ps = new WeakMap();
function Fs(e) {
	let t = Ps.get(e);
	return t === void 0 && Ps.set(e, t = new Set(Object.values(e))), t;
}
function Is(e, t, n) {
	return typeof e == "object" && !!e && typeof t == "object" && !!t && (n === null || uo(n(e), n(t)));
}
function Ls(e, t) {
	let n = e.k, r = po(n.le), i = r[t], a = n.ue[t], o = Array.isArray(r) ? e.rr?.key : null;
	if (e.s || o === void 0 || !Is(i, a, o) || !K(i) || !K(a) || Array.isArray(i) !== Array.isArray(a) || J(i, e.rr) !== void 0 || J(a, e.rr) !== void 0 || Fs(r).has(a) || Fs(n.ue).has(i)) return !1;
	let s = oo(i, e, t)[W];
	return s?.v === i && (Qo(s, a, !1), At(Co(s), D(n)), !0);
}
function Rs(e) {
	return e.rr !== null && I === null && !(e.k?.l & 256);
}
function zs(e, t, n = !0) {
	return Bs(e, As(e), e.pb, t, n);
}
function Bs(e, t, n, r, i) {
	if (e.ch || n[W] !== void 0 || Ao(n) !== Ao(t) || !Wo(t)) return !0;
	if (e.del?.has(r)) return r in t;
	let a = Y.call(n, r) || e.ovl && Y.call(e.v, r);
	if (a !== Y.call(t, r)) return !0;
	if (!a) return !1;
	if ((i || e.a) && (Fo(t, r) || Fo(n, r) || Po.call(t, r) !== Po.call(n, r))) return !0;
	let o = n[r], s = t[r];
	return !R(s, o) && !ho(e, s, o);
}
function Vs(e, t, n) {
	let r;
	return e.ue !== b && !(e.l & 256) && n.rr !== null && (I === null || n.rr.node?.m & 4) ? (I !== null && F && kn(e, I), r = e.ue) : r = B(e), r === ms ? t : r;
}
function Hs(e, t, n, r, i, a = -1) {
	let o = e.ch && r === e.v, s = n;
	if (!X(e) && !Oa && (i === void 0 && Ae() !== null && (i = xo(e, t, a)), i !== void 0)) {
		let t = Vs(i, n, e);
		o ? (i.le = n, i.l & 2048 && (s = t)) : s = t;
	}
	if (e.s) return Os(e, t, s);
	if (e.ch && !o && typeof s == "object" && s && s[W]?.px !== s && (s = Ks(e, t, s)), i !== void 0) {
		if (i.pxv === s && s !== void 0) return ks(e, i.px);
		if (!K(s)) return s;
		let n = oo(s, e, t);
		return i.px = n, i.pxv = s, ks(e, n);
	}
	return K(s) ? ks(e, oo(s, e, t)) : s;
}
function Us(e, t) {
	for (let n = t.o; n !== null; n = n.t) if (n.u === e) return !0;
	return !1;
}
function Ws(e) {
	let t = e.rr.node;
	if (!(t === null || Oa || X(e))) {
		if (t.m & 3 || t.l & 2097152) {
			if (wr === null && t.m & 1 && to?.stands(e)) return;
			let n = I;
			if (n !== null && n.i === 1 && t.m & 1 && t.l & 256 && E !== D(t) && !Us(n, t)) return;
			n && t.l & 2097152 && kn(t, n), B(t);
		} else if (z(() => B(t)), w && t.l & 32768 && !(t.R & 1 << 21) && F) {
			let n = e.rr;
			n.w = 0;
			for (let e = t.C; e; e = e.G) e.S.m & 1 && (n.w = 1, B(e.S));
		}
	}
}
function Gs(e, t, n = T) {
	let r = e.rr?.node;
	C && n !== null && t.ue !== b && !(t.l & 2048) ? (jt(t, n), t.T.P = t.ue, t.ue = b, t.l |= te) : r != null && r.l & 256 && t.ue !== b && !(t.l & 2304) && (At(t, D(r)), t.T.Ve = r.T.Ve);
}
function Ks(e, t, n) {
	let r = e.v[W];
	if (r.ch) {
		let e = Ks(r, t, n);
		return e === n ? n : oo(e, r, t);
	}
	let i = J(n, r.rr);
	return i === void 0 ? (r.v[t] === n || r.pb?.[t] === n) && K(n) ? oo(n, r, t) : n : i.px;
}
function qs(e) {
	return !X(e) && !Oa && Ae() !== null ? po(B(Co(e))) : Ms(e);
}
var Js = new Set([
	"__proto__",
	"prototype",
	"constructor"
]);
function Ys(e, t) {
	let n = e.wk;
	Es.has(e) || (Es.add(e), n !== null && n !== Uo && (n = new Set(), n.u = e.wk, e.wk = n)), n !== Uo && (e.wk ??= new Set()).add(t);
}
io.prototype = {
	get(e, t, n) {
		let r = this;
		if (typeof t != "string") {
			if (t === W) return r;
			if (t === G) return n;
			if (t === q || t === ya) return;
			if (t === ge) return r.rr?.node ?? void 0;
			if (t === va) {
				if (r.rr !== null && Ws(r), !X(r) && Ae() !== null) {
					B(Co(r));
					let e = Ms(r);
					e[W] !== void 0 && e[va];
				}
				return;
			}
		}
		wr !== null && no !== null && Ae() === null && no.io(r, t), r.rr !== null && Ws(r);
		let i = r.n?.[t];
		if (Ts === null && !Oa) {
			let e = i;
			if (e !== void 0 && e.acc !== !0 && (!r.ch || e.l & 2048)) {
				let n = Vs(e, void 0, r);
				if (typeof n != "object" || !n) return n;
				if (r.s) return Os(r, t, n);
				if (e.pxv === n) return e.px;
				if (K(n)) {
					let i = oo(n, r, t);
					return e.px = i, e.pxv = n, i;
				}
				return n;
			}
		}
		let a = Ms(r, t);
		if (a === r.pb && r.del?.has(t)) {
			!X(r) && Ae() !== null && B(xo(r, t));
			return;
		}
		let o = -1;
		{
			let e;
			if (i === void 0 ? !X(r) && Ae() !== null ? (e = Fo(a, t), a === (r.pb ?? r.v) && (o = +!!e)) : e = !1 : e = i.acc === !0, e) {
				!X(r) && Ae() !== null && B(i ?? xo(r, t, o));
				let e = Reflect.get(a, t, n);
				return r.s ? Os(r, t, e) : K(e) ? ks(r, oo(e, r, t)) : e;
			}
		}
		let s = r.ovl && a === r.pb;
		if ((t === "constructor" ? Oa || X(r) : t === "__proto__" || t === "prototype") && !Y.call(a, t) && !(s && Y.call(r.v, t))) return;
		let c = a[t];
		if (c === void 0 && !Y.call(a, t) && !(s && Y.call(r.v, t))) {
			if (c = Reflect.get(a, t, n), typeof c == "function") return c;
			if (r.ch && a === r.v) return Hs(r, t, c, a, i, o);
			if (c === void 0 && !X(r)) {
				Ae() !== null && xo(r, t, o);
				let e = r.n?.[t];
				if (e) {
					let n = Vs(e, void 0, r);
					return r.s ? Os(r, t, n) : K(n) ? ks(r, oo(n, r, t)) : n;
				}
			}
			return r.s ? Os(r, t, c) : K(c) ? ks(r, oo(c, r, t)) : c;
		}
		return typeof c == "function" && !Y.call(a, t) && !(s && Y.call(r.v, t)) ? c : Hs(r, t, c, a, i, o);
	},
	has(e, t) {
		let n = this;
		if (t === W || t === G || t === va) return !0;
		if (t === q || t === ya) return !1;
		wr !== null && no !== null && Ae() === null && no.io(n, t), n.rr !== null && Ws(n);
		let r = Ms(n, t);
		if (!X(n) && !Oa && Ae() !== null) {
			let e = So(n, t), i = B(e);
			if (!n.ch || r !== n.v) return !!i;
			let a = t in r;
			return e.le = a, e.l & 2048 ? !!i : a;
		}
		return t in r && !(r === n.pb && n.del?.has(t));
	},
	ownKeys() {
		let e = this;
		return wr !== null && no !== null && Ae() === null && no.io(e, void 0), e.rr !== null && Ws(e), $s(e, qs(e));
	},
	getOwnPropertyDescriptor(e, t) {
		let n = this;
		if (t === q || t === ya) return;
		let r = Ae();
		wr !== null && no !== null && r === null && no.io(n, t), n.rr !== null && Ws(n);
		let i = r !== null && !X(n) && !Oa, a = i && Xs(n, r), o;
		if (a) o = qs(n);
		else if (i) {
			let e = So(n, t), r = B(e);
			if (o = Ms(n, t, !0), !r && (!n.ch || e.l & 2048 || !(t in o))) return;
		} else o = Ms(n, t, !0);
		let s;
		if (s ??= ec(n, o, t), s !== void 0) return t === "length" && Array.isArray(e) || (s.configurable = !0), s;
	},
	set(e, t, n) {
		let r = this, i = X(r);
		if (!i && !Oa || t === "__proto__") return !0;
		let a = r.s ? n : so(n), o = qo(r);
		ds && r.k?.l & 256 && go.add(xo(r, t)), Array.isArray(o) ? (Ys(r, t), t === "length" ? r.wk = Uo : Ys(r, "length")) : (Ys(r, t), t in o || r.kc++);
		let s = Js.has(t);
		return s || r.ovl && r.sc !== 2 && !Y.call(o, t) ? Object.defineProperty(o, t, {
			value: a,
			writable: !0,
			enumerable: !0,
			configurable: !0
		}) : o[t] = a, r.del?.delete(t), s || (r.s && typeof a == "object" && a && Ca(a), i || ps(r)), !0;
	},
	defineProperty(e, t, n) {
		let r = this, i = X(r);
		if (!i && !Oa || t === "__proto__") return !0;
		(n.get || n.set) && (r.a = !0), "value" in n && (n = {
			...n,
			value: so(n.value)
		});
		let a = qo(r);
		return (r.a || !(n.enumerable && n.writable && n.configurable)) && (r.sc = 1), Ys(r, t), Object.defineProperty(a, t, n), r.del?.delete(t), i || ps(r), !0;
	},
	deleteProperty(e, t) {
		let n = this, r = X(n);
		if (!r && !Oa) return !0;
		let i = qo(n);
		Ys(n, t);
		let a = n.ovl && Y.call(n.v, t);
		return Y.call(i, t) && (delete i[t], a || n.kc--), a && (n.del ??= new Set()).add(t), r || ps(n), !0;
	},
	getPrototypeOf() {
		return Ao(this.v);
	},
	preventExtensions: () => !1,
	setPrototypeOf: () => !1
};
function Xs(e, t) {
	let n = e.k;
	if (n === null) return !1;
	let r = n.Ze;
	return r !== null && r.u === t && (!(t.R & 4) || r.Ne === t.de);
}
function Zs(e, t, n = !0) {
	Wr !== null && Wr(e);
	let r = e[W], i = Ts;
	Ts = new Set(), Ts.add(Ds(r));
	let a = ds;
	ds = n, ws === 0 && Es.size && Es.clear(), ws++;
	let o;
	try {
		o = t(e);
	} finally {
		if (ws--, Ts = i, ws === 0 && Es.size) {
			let e = [...Es];
			Es.clear();
			for (let t of e) ps(t);
			if (ss) for (let t of e) t.pb !== null && ls(t, t.v);
		}
		ds = a;
	}
	if (o !== void 0 && o !== e && K(o) && Qo(r, so(o)), n && us) {
		us = !1;
		let e = r.rr.node;
		e.R & 2 || (e.R = e.R & -2 | 2, fn(e, k), j());
	}
}
function Qs(e, t) {
	let n = t?.shallow === !0, r = oo(e);
	return oa !== null && oa(r[W]), n && (r[W].s = !0, wa(e)), [r, (e) => Zs(r, e)];
}
ja((e) => {
	if (e?.s && !(e.ch || e.a || Ts || Oa || e.rr?.opt)) return e.rr && Ws(e), Ms(e);
});
function $s(e, t) {
	let n;
	if (e.ovl && t === e.pb) {
		n = Reflect.ownKeys(e.v);
		let r = e.del;
		r?.size && (n = n.filter((e) => !r.has(e)));
		for (let r of Reflect.ownKeys(t)) Y.call(e.v, r) || n.push(r);
	} else n = Reflect.ownKeys(t);
	for (let e = n.length - 1; e >= 0 && typeof n[e] == "symbol"; e--) if (n[e] === q) {
		n.splice(e, 1);
		break;
	}
	return n;
}
function ec(e, t, n) {
	let r = Object.getOwnPropertyDescriptor(t, n);
	if (e.ovl && t === e.pb) {
		if (e.del?.has(n)) return;
		r === void 0 && (r = Object.getOwnPropertyDescriptor(e.v, n));
	}
	return r;
}
function tc(e) {
	let t = e?.[W];
	if (t?.px !== e) return e;
	let n = new Set(), r = (e, t, n) => {
		let r = J(t, e.rr);
		if (r === void 0) {
			if (!K(t)) return;
			oo(t, e, n), r = J(t, e.rr) ?? t[W];
		}
		return r;
	}, i = (e) => {
		e.rr !== null && Ws(e);
		let t = qs(e);
		if (!n.has(t)) {
			n.add(t), B(Do(e));
			for (let t = e; t.ch;) t = t.v[W], B(Co(t)), B(Do(t));
			for (let n of $s(e, t)) {
				let a = ec(e, t, n);
				if (a === void 0) continue;
				if (a.get || a.set) {
					e.a = !0;
					continue;
				}
				let o = a.value;
				if (typeof o != "object" || !o) continue;
				e.ch && o[W] === void 0 && (o = Ks(e, n, o));
				let s = r(e, o, n);
				s !== void 0 && i(s);
			}
		}
	}, a = new Map(), o = (e, t) => {
		if (e.rr !== null || e.ch || e.ovl || t !== e.px && J(t, null) !== e) return;
		let r = qs(e);
		if (!(r !== nc(e) || n.has(r) || a.has(r) || !K(r))) {
			if (r !== t) {
				let t = J(r, null);
				if (t !== void 0 && t !== e) return;
			}
			return n.add(r), B(Do(e)), r;
		}
	}, s = (e, t, n, c) => {
		let l = r(e, t, n), u = l && !c ? o(l, t) : void 0;
		if (u) return ic(u, a, null, l, s);
		if (l && i(l), !c) return rc(t, a, null);
	};
	try {
		let n = o(t, e);
		if (n) return ic(n, a, null, t, s);
	} catch (e) {
		throw n.clear(), i(t), e;
	}
	return i(t), rc(e, a, t.rr);
}
function nc(e) {
	let t = e.v, n = e.pb;
	if (n !== null) {
		let r = e.k;
		X(e) || Oa || r === null || !(r.l & 256) ? t = n : js() !== null && (t = po(z(() => B(r)))), t === n && (t = Ko(e));
	}
	return t;
}
function rc(e, t, n) {
	if (typeof e != "object" || !e) return e;
	let r = e;
	for (let e = !0;; e = !1) {
		let t = r?.[W]?.v !== void 0, i = t ? r[W] : void 0;
		if (i === void 0 && n !== null && (i = J(r, n)), i === void 0 && (i = J(r, null)), i === void 0) break;
		if (e && !t && n !== null && i.rr !== n) {
			let e = n.map.get(i.px);
			e !== void 0 && (i = e);
		}
		i.rr !== null && (n = i.rr);
		let a = nc(i);
		if (a === r) break;
		r = a;
	}
	if (!K(r)) return r;
	let i = t.get(r);
	return i === void 0 ? ic(r, t, n, null, null) : i;
}
function ic(e, t, n, r, i) {
	if ($a(e)) {
		let a = Array.isArray(e), o = a ? [] : Object.create(Ao(e));
		t.set(e, o);
		for (let s of Reflect.ownKeys(e)) {
			if (a && s === "length" || s === q) continue;
			let c = Object.getOwnPropertyDescriptor(e, s), l = c.value, u = typeof l == "object" && !!l;
			if (typeof s == "symbol" && !c.enumerable) {
				i && u && i(r, l, s, !0);
				continue;
			}
			if (c.get || c.set) {
				r && (r.a = !0), Object.defineProperty(o, s, c);
				continue;
			}
			let d = u ? i ? i(r, l, s) : rc(l, t, n) : l;
			c.enumerable && c.writable && c.configurable ? o[s] = d : Object.defineProperty(o, s, {
				...c,
				value: d
			});
		}
		return a && o.length !== e.length && (o.length = e.length), o;
	}
	t.set(e, e);
	let a = null;
	for (let o of Reflect.ownKeys(e)) {
		let s = Object.getOwnPropertyDescriptor(e, o);
		if (!s) continue;
		if (s.get || s.set) {
			r && (r.a = !0);
			continue;
		}
		let c = s.value;
		if (typeof c != "object" || !c) continue;
		let l = i ? i(r, c, o) : rc(c, t, n);
		l !== c && (a === null && (a = Array.isArray(e) ? [...e] : Object.create(Ao(e), Object.getOwnPropertyDescriptors(e)), t.set(e, a)), a[o] = l);
	}
	return a ?? e;
}
function ac(e, t, n, r = !1) {
	if (t == null) throw Error("");
	let i = t[W];
	if (i?.px !== t) throw Error("");
	let a = n === null ? null : typeof n == "string" ? (e) => e?.[n] : n;
	if (r && e !== t && e?.[W] !== void 0) {
		if ((i.pb ?? i.v) === e) return;
		Qo(i, e);
		return;
	}
	let o = so(e);
	if (a) {
		let e = i.pb ?? i.v, t = a(e);
		if (t !== void 0 && !uo(a(o), t)) {
			if (!r) throw Error("");
			$a(e) ? delete e[q] : (i.rr?.map ?? Za).delete(e), Qo(i, o);
			return;
		}
	}
	oc(i, o, a, r);
}
function oc(e, t, n, r = !1) {
	let i = e.ovl ? Ko(e) : e.pb ?? e.v;
	if (t === i && !$a(i)) return;
	let a = i, o = Array.isArray(t), s = e.s === !0;
	Qo(e, t, !1), s && wa(t);
	let c = e.dk === null;
	if (Array.isArray(a) !== o || i[W]) {
		Cs(e, i, t);
		return;
	}
	if (o) {
		let o = e.n, l = 0;
		if (n && !s) {
			let s = a.length, u = t.length, d = 0;
			for (let f = Math.min(s, u); d < f; d++) {
				let s = t[d], u = a[d];
				if (u !== s && !Is(u, s, n)) break;
				if (typeof s == "object" && s && (u !== s || $a(s)) && cc(so(u), s, n, r, e, d), !c && !(typeof s == "object" && s ? hs(u, s) : R(u, s)) && (Oo(e), c = !0), o !== null) {
					let e = o[d];
					e !== void 0 && (l++, xs(e, d, i[d], s, i, t));
				}
			}
			!c && d < t.length && Oo(e);
			let f = d, p = null;
			for (; d < t.length; d++) {
				let s = t[d];
				if (typeof s == "object" && s) {
					let t = n(s), i;
					if (t !== void 0) {
						if (p === null) {
							p = new Map();
							for (let e = f; e < a.length; e++) {
								let t = so(a[e]);
								if (typeof t == "object" && t) {
									let r = n(t);
									if (r === void 0) continue;
									let i = p.get(r);
									i === void 0 ? p.set(r, e) : Array.isArray(i) ? i.push(e) : p.set(r, [i, e]);
								}
							}
						}
						let e = p.get(t);
						e === void 0 ? i = void 0 : Array.isArray(e) ? (i = so(a[e.shift()]), e.length === 1 && p.set(t, e[0])) : (i = so(a[e]), p.delete(t));
					} else i = so(a[d]);
					cc(i, s, n, r, e, d);
				}
				if (o !== null) {
					let e = o[d];
					e !== void 0 && (l++, ys(e, d, i, t, !1));
				}
			}
		} else {
			let u = Math.min(a.length, t.length), d = t.length;
			for (let f = 0; f < d; f++) {
				let d = t[f];
				if (!s && f < u && typeof d == "object" && d && cc(so(a[f]), d, n, r, e, f), !c && !(typeof d == "object" && d ? hs(a[f], d) : R(a[f], d)) && (Oo(e), c = !0), o !== null) {
					let e = o[f];
					e !== void 0 && (l++, ys(e, f, i, t, !1));
				}
			}
		}
		if (o !== null && l < e.nc) for (let e of Reflect.ownKeys(o)) {
			let n = typeof e == "string" ? +e : NaN;
			n >= 0 && n < t.length || ys(o[e], e, i, t, !1);
		}
		Ss(e, i, t);
		return;
	}
	let l = e.n, u = 0;
	for (let o in t) {
		let d = t[o], f = i[o], p = typeof d == "object" && !!d;
		if (f === d && (!p || !$a(d)) && (l === null || l[o] === void 0 || !bs(l[o]))) l?.[o] !== void 0 && u++;
		else if (p && !s && cc(so(a[o]), d, n, r, e, o), !c && !(p ? hs(f, d) : R(f, d)) && (Oo(e), c = !0), l !== null) {
			let e = l[o];
			e !== void 0 && (u++, xs(e, o, f, d, i, t));
		}
	}
	let d = Object.getOwnPropertySymbols(t);
	for (let a = 0; a < d.length; a++) {
		let o = d[a];
		if (o === q) continue;
		let c = t[o];
		if (!s && typeof c == "object" && c && cc(so(i[o]), c, n, r, e, o), l !== null) {
			let e = l[o];
			e !== void 0 && (u++, xs(e, o, i[o], c, i, t));
		}
	}
	if (l !== null && u < e.nc) for (let e of Reflect.ownKeys(l)) sc.call(t, e) || ys(l[e], e, i, e === "__proto__" ? Object.create(null) : t, !1);
	Ss(e, i, t);
}
var sc = Object.prototype.hasOwnProperty;
function cc(e, t, n, r, i, a) {
	if (typeof e != "object" || !e) return;
	let o = i.rr;
	t = so(t);
	let s = J(e, o), c = J(t, o);
	if (s !== void 0 && s.pk !== a && (s.pk != a && i.v[s.pk] === s.v ? s = void 0 : s.u === i && (s.pk = a)), c !== void 0 && c !== s) {
		if (c.v === t) {
			c.u === i && (c.pk = a);
			return;
		}
		(o?.map ?? Za).delete(t);
	}
	if (s !== void 0 && K(t) && !(xa && Sa(t)) && Array.isArray(e) === Array.isArray(t)) {
		if (typeof a != "number" && n) {
			let r = n(e), i = n(t);
			if (r !== void 0 && i !== void 0 && !uo(r, i)) return;
		}
		(r || n === null || s.d) && oc(s, t, n, r);
	}
}
function lc(e, t, n, r, i, a) {
	let o = (e) => {
		if (!t()) return !0;
		ka(!0);
		let r = Bt;
		a !== void 0 && Vt(a());
		try {
			n ? n(e) : e();
		} finally {
			ka(!1), Vt(r);
		}
		return i && i(), !0;
	}, s = (e) => {
		ka(!0);
		try {
			return e();
		} finally {
			ka(!1);
		}
	}, c = new Proxy(Array.isArray(e) ? [] : {}, {
		get(o, c) {
			let l = s(() => e[c]);
			return !r && typeof l == "object" && l && c !== W ? lc(l, t, n, !1, i, a) : l;
		},
		has: (t, n) => s(() => n in e),
		set: (t, n, r) => o(() => {
			e[n] = r;
		}),
		deleteProperty: (t, n) => o(() => {
			delete e[n];
		}),
		ownKeys: () => s(() => Reflect.ownKeys(e)),
		getPrototypeOf: () => Ao(e),
		getOwnPropertyDescriptor(t, n) {
			let r = s(() => Reflect.getOwnPropertyDescriptor(e, n));
			return r && (r.configurable = !0), r;
		},
		defineProperty: (t, n, r) => o(() => {
			Reflect.defineProperty(e, n, r);
		})
	}), l = e[W];
	return l !== void 0 && Qa(c, l), c;
}
function uc(e, t) {
	return t ? Array.isArray(e) ? e.slice() : { ...e } : JSON.parse(JSON.stringify(e));
}
function dc(t) {
	let n = t.node, r = new e(n);
	t.Tt = !0;
	let i = to?.ask(t);
	hc(t, (e) => {
		e.o === null || i?.(e) || (An(e, n), Xn(e, 1, r));
	});
}
function fc(e, t) {
	hc(e, (e) => {
		e.o !== null && Ln(e, (e) => {
			e.m & 2 && e.T.U === t || P(e);
		});
	}), j();
}
function pc(e) {
	if (!e.Tt) return;
	e.Tt = !1;
	let t = e.node;
	hc(e, (e) => {
		e.o !== null && Un(e, t);
	}), tn(t);
}
function mc(e, t) {
	e & 1 ? dc(this) : e ? e & 2 && fc(this, t) : pc(this);
}
function hc(e, t) {
	for (let n of e.live) {
		let e = n.n;
		if (e !== null) for (let n of Reflect.ownKeys(e)) t(e[n]);
		let r = n.h;
		if (r !== null) for (let e of Reflect.ownKeys(r)) t(r[e]);
		n.k !== null && t(n.k), n.dk !== null && t(n.dk);
	}
}
function gc(t, n, r, i, a) {
	let o = S(), s = t[W], c = s.rr, l = c.run = (c.run || 0) + 1;
	w && (c.Tt || c.w) && (c.w = 0, o.l &= ~oe);
	let u, d = o.Ie ? uc(s.v, s.s) : null, f = () => Bt || (o.T !== null && o.T.Ee !== null ? o.T.ce : 0), p = lc(t, () => c.run === l && !Me(o), a, s.s, () => {
		!(o.m & 1) && !o.Ie && j();
	}, f), m = l === 1, h = () => Zs(p, (e) => {
		u = n(d ?? e);
		let a = (n, a = 1) => {
			if (d && (n === void 0 || n === d) && (n = uc(d, s.s)), n !== e && n !== void 0) {
				let e = () => {
					let e = Bt;
					Vt(f());
					try {
						Zs(t, (e) => ac(n, e, r, !0), !1);
					} finally {
						Vt(e);
					}
				};
				i ? i(e, n) : e();
			}
			m && o.m & 4 || pc(c), a && tn(o);
		}, l = Kn(o, u, a, (e, t) => {
			m && o.m & 4 || (t ? dc(c) : fc(c, e));
		});
		o.Ie || a(l, o.m & 3);
	}, !1);
	try {
		m ? cs(h) : h();
	} catch (t) {
		throw m || (t instanceof e ? dc(c) : fc(c, t)), t;
	}
	return o.m & 1 && o.T.Ee !== null && !o.Ie && !m && dc(c), o;
}
function _c(e, t, n, r) {
	t ||= {};
	let i = n?.key === void 0 ? "id" : n.key, a = {
		map: new WeakMap(),
		node: null,
		live: new Set(),
		st: mc,
		It: !!n?.shallow,
		opt: r,
		key: typeof i == "function" ? i : i === null ? null : (e) => K(e) ? e[i] : void 0
	}, o = oo(t, null, null, a);
	a.It && (o[W].s = !0, wa(t));
	let s;
	if (n?.seedLoadingValue && (s = { loadingValue: void 0 }), e) {
		let t = lr(() => {
			a.node ||= S(), gc(o, e, i);
		}, s);
		t.l &= -33, a.node = t, t.rr = a;
	}
	return o;
}
function vc(e, t, n) {
	let r = _c(e, t, n);
	return [r, (e) => Zs(r, e)];
}
function yc(e, t, n) {
	return typeof e == "function" ? vc(e, t, n) : Qs(e, t);
}
function bc(e, t = "id") {
	return (n) => ac(e, n, t);
}
function xc(e) {
	return tc(e);
}
var Sc = 0;
function Cc(e, t = new Set(), n = oe | le) {
	for (let r = e.o; r !== null; r = r.t) {
		let e = r.u;
		if (t.has(e)) continue;
		t.add(e), e.l & n && P(e), e.i || Cc(e, t, n);
		let i = e.rr;
		if (i) {
			for (let e of i.live) for (let n of [
				e.n,
				e.h,
				{
					k: e.k,
					d: e.dk
				}
			]) if (n) for (let e of Reflect.ownKeys(n)) n[e] && Cc(n[e], t, 32768);
		}
	}
}
function wc(e, t) {
	if (e.T !== null && e.T.I !== 0) return !0;
	let n = e;
	if (n.m & 2 || t.has(e)) return !1;
	if (t.add(e), n.l & 4096) {
		let e = n.O?.rr?.node;
		return e != null && wc(e, t);
	}
	let r = n.R & 4 ? n._ : void 0;
	if (r !== null) for (let e = n.C ?? null; e !== null; e = e.G) {
		if (wc(e.S, t)) return !0;
		if (e === r) break;
	}
	return !1;
}
function Tc(e) {
	L(e).I++, Sc++;
}
function Ec(e) {
	return Sc--, --e.T.I === 0 && (Cc(e), !0);
}
M.p = (e) => Sc !== 0 && wc(e, new Set()), M.N = Tc;
var Dc = new Set();
function Oc(e, t) {
	if (Dc.has(e)) return e;
	if (t.has(e)) return;
	if (t.add(e), e.l & 4096) return Oc(e.O?.rr?.node ?? e, t);
	let n = e.R & 4 ? e._ : void 0;
	if (n !== null) for (let r = e.C ?? null; r !== null; r = r.G) {
		let e = Oc(r.S, t);
		if (e) return e;
		if (r === n) break;
	}
}
M.er = (e) => Dc.size === 0 ? void 0 : Oc(e, new Set());
function kc(t, n) {
	let r, i = null, a = !1, o = !1, s = (e, t) => {
		if (e !== null && i === e) {
			if (i = null, Dc.delete(r), t) {
				for (let e = r.C; e !== null; e = e.G) if (e.S.l & 256) {
					At(r, D(e.S));
					break;
				}
			}
			a && (a = !1, Ec(r), j());
		}
	}, c = (e) => {
		i = e, Dc.add(r), !a && !(r.R & 8192) && (a = !0, Tc(r), Cc(r));
	}, l = (e) => {
		let t = Kn(r, e);
		return r.l & 256 && r.ue !== b ? r.ue : t;
	}, u = () => r.R & 64 && s(i);
	return Na(lr((n) => {
		r = S(), r.l |= se, je(u);
		let a = o ||= !(r.m & 4) && !r.Ie;
		a && (r.Ie = !0, r.l |= ce);
		try {
			let e = t(n);
			if (a && typeof e == "object" && e) {
				if (Wn(e)) {
					c(e);
					let t = () => s(e, !0);
					return e.then(t, t), l(e);
				}
				let t = e[Symbol.asyncIterator];
				if (t) {
					let n = t.call(e), r = !0, i = () => s(a, !0), a = {
						next: (e) => {
							let t = n.next(e);
							return r && (r = !1, Wn(t) ? t.then(i, i) : i()), t;
						},
						return: (e) => n.return?.(e) ?? Promise.resolve({
							done: !0,
							value: e
						})
					};
					return c(a), l({ [Symbol.asyncIterator]: () => a });
				}
			}
			return s(i), e;
		} catch (t) {
			throw a && t instanceof e ? c(t) : s(i), t;
		}
	}, n));
}
function Ac(e, t) {
	if (typeof e == "function" && !e.length) {
		if (t?.doNotUnwrap) return e;
		do
			e = e();
		while (typeof e == "function" && !e.length);
	}
	if (!t?.skipNonRendered || e != null && e !== !0 && e !== !1 && e !== "") {
		if (Array.isArray(e)) {
			let n = [];
			return jc(e, n, t) ? () => {
				let e = [];
				return jc(n, e, {
					...t,
					doNotUnwrap: !1
				}), e;
			} : n;
		}
		return e;
	}
}
function jc(t, n = [], r) {
	let i = null, a = !1;
	for (let o = 0; o < t.length; o++) try {
		let e = t[o];
		if (typeof e == "function" && !e.length) {
			if (r?.doNotUnwrap) {
				n.push(e), a = !0;
				continue;
			}
			do
				e = e();
			while (typeof e == "function" && !e.length);
		}
		Array.isArray(e) ? a = jc(e, n, r) || a : r?.skipNonRendered && (e == null || e === !0 || e === !1 || e === "") || n.push(e);
	} catch (t) {
		if (!(t instanceof e)) throw t;
		i = t;
	}
	if (i) throw i;
	return a;
}
var Mc = Symbol(""), Nc = Symbol(""), Pc = null, Fc = new Set(), Ic = (e) => e.A[Mc], Lc = (e) => !!e && (e.i === 2 && e.L || Lc(e._parent)), Rc = (e) => e.i === 2 || !e.D || e.h || Lc(e._parent);
function zc(e, t, n = t) {
	e.F.set(t, n), Fc.add(e);
}
function Bc(e, t, r, i = t) {
	if (e.i === 2) {
		r ??= t.T?.U, i = r?.source ?? t, i.R & 64 && (i = t);
		let a = n(r);
		Kr(e.U, a), _a(a, e.H, i);
	} else e.D = !1;
	zc(e, t, i), e.h && Vc(e), e.L || Hc(e);
}
function Vc(e) {
	e.D = !1, e.P = e.B;
	let t = e.j;
	!e.P && t.l & 256 && D(t) !== E && Pt(t), C && e.P !== null && e.j !== null && C(e.j, e.P, !0, !1);
}
function Hc(e) {
	e.j !== null && !(e.j.R & 96) && (P(e.j), j());
}
function Uc(e, t, n) {
	if (t === 0) {
		if (Fc.size) for (let t = Ic(e); t; t = t._parent) !(t.F.get(e)?.m & (t.i | 1)) && t.F.delete(e) && !Xc(t, 0) && t.L && Hc(t);
		return !1;
	}
	for (let r = Ic(e); r; r = r._parent) if (!(r.i & t)) r.L && r.i > t && zc(r, e);
	else {
		if (Rc(r)) return Bc(r, e, n), !r.h || 2;
		zc(r, e);
	}
	return !1;
}
function Wc(e) {
	for (let t = Ic(e); t; t = t._parent) if (t.i & 1 && Rc(t)) return t.h;
}
function Gc(e, t) {
	for (let t = Ic(e); t; t = t._parent) if (t.L) return t;
	let n, r = e.o;
	if (t || e.l & 16384) for (t ||= new Set(), n = e.i != 1; r && (n = t.size == t.add(r.u).size || Gc(r.u, t));) r = r.t;
	return n;
}
function Kc(e) {
	let t = Gc(e);
	return t !== void 0 && ((t.M ??= new Set()).add(e), !0);
}
function qc(e) {
	if (e.M !== null) {
		for (let t of e.M) {
			let e = t.i;
			N.enqueue(e === 3 ? 2 : e, e === 3 ? t.Z : t.W ??= M.q.bind(null, t));
		}
		e.M = null;
	}
}
function Jc(e, t, n) {
	if (!(n.m & 3 || t.m & 2)) {
		for (let n = Ic(t); n && n !== e; n = n._parent) if (n.i & 1 && Rc(n)) return !(n.j.l & 256);
	}
	return !1;
}
function Yc(e, t, n) {
	for (let r = e.C, i; r; r = r.G) if ((i = r.S) === t || (n ||= new Set()).size < n.add(i).size && Yc(i, t, n)) return 1;
}
function Xc(e, t) {
	let n = e.i | 1;
	for (let [r, i] of e.F) {
		if (!((r.R | i.R) & 64)) {
			if ((r.m & n || i.m & n && Yc(r, i)) && !(n & 2 && Jc(e, r, i)) || n & 2 && i.l & 2097152 || r.l & 32768 && r.R & 8) {
				if (t === 0) break;
				continue;
			}
			if ((i !== e.K || e.h) && (i.l & 2304) == 256) {
				if (!t || !e.D) continue;
				_t(D(i));
			}
		}
		e.F.delete(r);
	}
	return e.F.size;
}
function Zc() {
	for (let e of Fc) {
		let t = e.j.R;
		if (t & 64) {
			Fc.delete(e);
			continue;
		}
		if (t & 32) continue;
		if (!e.D) {
			for (let [t] of e.F) for (let n of t.m & 1 ? t.T?.se || [] : [t]) if (!(n.l & 256)) for (let r = n.C; r; r = r.G) {
				let i = r.S;
				i.l & 256 && (n === t || !D(i).tt) && zc(e, i);
			}
		}
		Xc(e);
		let n = e.j;
		e.i & 1 && !e.D && n.l & 256 && [...e.F].every(([, e]) => !(e.m & 1) && e.l & 256 && D(e) === D(n)) && (e.F.clear(), e.D = !0), e.h = !1, e.F.size === 0 && (Fc.delete(e), e.L && Hc(e));
	}
}
function Qc(e) {
	if (!e.D) {
		e.L && e.P === null && e.B === null && T !== null && (e.B = T, Vc(e), Hc(e));
		return;
	}
	e.h = !0, e.j.l &= ~y;
	let t = T;
	t === null && N.Y && S().l & 32768 && (_t(null), t = M.J(E)), e.B = t, Fc.add(e);
	let n = e.F.size;
	Nt(e.H, E, (t) => zc(e, t));
	for (let [t] of e.F) if (e.F.size !== n || t.m & 1 && !(t.R & 64)) {
		for (let t = e._parent; t !== null; t = t._parent) if (t.i & 1) for (let [n] of e.F) t.F.delete(n);
		Vc(e), Hc(e);
		return;
	}
}
function $c(e) {
	for (let t of new Set(e.F.values())) t.X !== void 0 && !(t.R & 64) && sr(t);
	j();
}
function el(t, n, r, i) {
	let a = Pe(), o = {
		i: t,
		_parent: Ic(a) ?? null,
		H: a,
		K: null,
		j: null,
		F: new Map(),
		D: t === 2,
		h: !1,
		B: null,
		P: null,
		L: !1,
		M: null,
		v: null,
		$: !1,
		ee: !1,
		U: t === 2 ? Sr(void 0, nl) : null,
		ne: r,
		re: null
	};
	if (t === 1 && a.A[Nc], S() && je(() => {
		Fc.delete(o);
	}), i) {
		let t = !1;
		V(a, () => lr(() => {
			try {
				i();
			} catch (t) {
				if (!(t instanceof e)) {
					if (!N.notify(S(), 2, 2, t)) throw Ut(t), t;
					return;
				}
			}
			t ? Qc(o) : t = !0;
		})).l |= se;
	}
	let s = {
		...a.A,
		[Mc]: o
	};
	Pc !== null && (s[Nc] = null), a.A = s;
	let c = V(a, () => {
		let e = lr(n);
		return lr(() => Ac(B(e)));
	});
	o.K = c;
	let l = lr(() => {
		let n = S();
		if (!o.h && !(n.l & 256) && (n.l |= y), o.$ && (kn(c, n), o.$)) {
			if (o.ee) {
				o.L = !0;
				return;
			}
			return tl(o);
		}
		let r = c.m & 3;
		if (r !== 0) {
			if (kn(c, n), r & t) {
				if (Rc(o)) return Bc(o, c, void 0), tl(o);
				zc(o, c);
			}
			throw c.T.U;
		}
		if (Rc(o) && (o.F.size !== 0 && n.m & 4 && !(n.l & 256) || Xc(o, !0) !== 0)) return tl(o);
		let i;
		try {
			i = B(c);
		} catch (n) {
			if (n instanceof e ? t === 1 : t === 2) {
				if (Rc(o)) return Bc(o, c, n), tl(o);
				zc(o, c);
			}
			throw n;
		}
		if (Rc(o) && o.F.size !== 0) return tl(o);
		o.D = !0, o.L = !1;
		let a = o.re, s = () => {
			!o.L && o.re === a && (a.m & 2 && j(), ve(a), o.re = null);
		};
		return a !== null && (o.j.le === a.le ? N.enqueue(1, s) : s()), qc(o), i;
	}, { ae: !0 });
	return l.l |= se, c.l |= y, o.j = l, Na(l);
}
function tl(e) {
	let t = S();
	e.P !== null && (ft(e.P), t.R |= f, e.P = null), e.L = !0, e.re === null && (e.re = V(t._parent, () => lr(() => e.ne(e), {
		id: t.id,
		lazy: 1
	})));
	let n = T, r = t.R, i = B(e.re);
	return ft(n), t.R ^= (t.R ^ r) & (u | f), i;
}
var nl = {
	ownedWrite: !0,
	ae: !0
};
function rl(e, t, n) {
	return el(1, e, () => t(), n?.on);
}
function il(e, t) {
	return el(2, e, (e) => t(Na(e.U), () => $c(e)));
}
Qe(Uc, (e, t) => !t && (e.m & 4 ? Uc(e, 1) : Wc(e)), Gc, Zc, Kc);
function al() {
	return !0;
}
var ol = Object.freeze({});
function sl(e, t) {
	return t === 3 ? (e = e()) ?? ol : e;
}
var cl = class {
	source;
	kind;
	hidden;
	table = 0;
	keys = void 0;
	descs = void 0;
	constructor(e, t, n) {
		this.source = e, this.kind = t, this.hidden = n;
	}
};
function ll(e, t) {
	let n = e.hidden;
	return typeof n == "function" ? n(t) : n.includes(t);
}
function ul(e, t) {
	if (typeof e != "function" && typeof t != "function") {
		let n = e.slice();
		for (let e = 0; e < t.length; e++) n.push(t[e]);
		return n;
	}
	return (n) => (typeof e == "function" ? e(n) : e.includes(n)) || (typeof t == "function" ? t(n) : t.includes(n));
}
function dl(e) {
	return sl(e.source, e.kind);
}
function fl(e) {
	return e[ya];
}
function pl(e, t) {
	return t === 0 ? Object.keys(e) : t === 2 || e[G] === e ? Reflect.ownKeys(e) : Object.keys(e);
}
function ml(e, t) {
	if (t === 1) {
		if (e.kind === 4) return Ul(e.source, !1, e);
		let t = pl(dl(e), e.kind), n = [];
		for (let r = 0; r < t.length; r++) ll(e, t[r]) || n.push(t[r]);
		return n;
	}
	return pl(sl(e, t), t);
}
function hl(e, t, n) {
	return t === 1 ? ll(e, n) ? !1 : e.kind === 4 ? Vl(e.source, n) : n in dl(e) : n in sl(e, t);
}
function gl(e, t, n) {
	return t === 1 ? ll(e, n) ? void 0 : e.kind === 4 ? Bl(e.source, n) : dl(e)[n] : sl(e, t)[n];
}
function _l(e, t) {
	return t === 0 ? !0 : t === 1 ? e.kind === 0 || e.kind === 4 && vl(e.source) : !1;
}
function vl(e) {
	let t = e.sources, n = e.kinds;
	for (let e = 0; e < t.length; e++) if (!_l(t[e], n[e])) return !1;
	return !0;
}
function yl(e) {
	if (!(G in e)) return !0;
	let t = fl(e);
	return t instanceof Cl ? vl(t) : t !== void 0 && _l(t, 1);
}
function bl(e, t = !0) {
	return {
		configurable: !0,
		enumerable: t,
		get: e,
		set: al
	};
}
function xl(e, t, n, r = !1) {
	if (t === 1) return ll(e, n) ? void 0 : xl(e.source, e.kind, n, r);
	if (t === 4) return Hl(e, n);
	if (t === 3) return r || n in sl(e, t) ? bl(() => sl(e, t)[n]) : void 0;
	if (t === 2) return fl(e) === void 0 ? r || n in e ? bl(() => e[n]) : void 0 : Reflect.getOwnPropertyDescriptor(e, n);
	let i = Reflect.getOwnPropertyDescriptor(e, n);
	if (i !== void 0) return i.get !== void 0 || i.set !== void 0 ? bl(() => e[n], i.enumerable) : i.configurable ? i : {
		configurable: !0,
		enumerable: i.enumerable,
		writable: !0,
		value: i.value
	};
}
function Sl(e, t) {
	{
		if (e.kind === 4) return Kl(e.source, e);
		let t = Da(dl(e)), n = [];
		for (let r = 0; r < t.length; r++) ll(e, t[r]) || n.push(t[r]);
		return n;
	}
}
var Cl = class {
	sources;
	kinds;
	table = 0;
	keys = void 0;
	descs = void 0;
	constructor(e, t) {
		this.sources = e, this.kinds = t;
	}
};
function wl(e) {
	return e != null && G in e ? e[ya] : void 0;
}
function Tl(e) {
	if (e == null || !(G in e)) return;
	let t = fl(e);
	return t instanceof cl ? Al(t) : t === void 0 ? void 0 : El(t);
}
function El(e) {
	let t = e.table;
	if (typeof t != "object") {
		let n = e.sources, r = e.kinds;
		for (let t = 0; t < n.length; t++) if (!_l(n[t], r[t])) {
			e.table = null;
			return;
		}
		t = new Map(), Dl(t, e, void 0), e.table = t;
	}
	return t === null ? void 0 : t;
}
function Dl(e, t, n) {
	let r = t.sources, i = t.kinds;
	for (let t = 0; t < r.length; t++) {
		let a = r[t];
		if (i[t] === 1) {
			if (a.kind === 4) {
				n === void 0 ? n = [a] : n.push(a), Dl(e, a.source, n), n.pop();
				continue;
			}
			let t = a.source, r = Reflect.ownKeys(t);
			for (let i = 0; i < r.length; i++) {
				let o = r[i];
				!ll(a, o) && !Ol(n, o) && kl(e, o, t);
			}
		} else {
			let t = Reflect.ownKeys(a);
			for (let r = 0; r < t.length; r++) {
				let i = t[r];
				Ol(n, i) || kl(e, i, a);
			}
		}
	}
}
function Ol(e, t) {
	if (e !== void 0) {
		for (let n = e.length - 1; n >= 0; n--) if (ll(e[n], t)) return !0;
	}
	return !1;
}
function kl(e, t, n) {
	e.has(t) && e.delete(t), e.set(t, n);
}
function Al(e) {
	let t = e.table;
	if (typeof t != "object") {
		let n = e.source;
		if (e.kind === 4) {
			if (!vl(n)) {
				e.table = null;
				return;
			}
			t = new Map(), Dl(t, n, [e]);
		} else if (e.kind === 0) {
			t = new Map();
			let r = Reflect.ownKeys(n);
			for (let i = 0; i < r.length; i++) {
				let a = r[i];
				ll(e, a) || t.set(a, n);
			}
		} else {
			e.table = null;
			return;
		}
		e.table = t;
	}
	return t === null ? void 0 : t;
}
var jl = Object.prototype.propertyIsEnumerable;
function Ml(e, t) {
	let n = e.keys;
	if (n === void 0) {
		n = e.keys = [];
		for (let [e, r] of t) jl.call(r, e) && n.push(e);
	}
	return n;
}
function Nl(e, t, n) {
	let r = t.get(n);
	if (r === void 0) return;
	let i = e.descs;
	i === void 0 && (i = e.descs = new Map());
	let a = i.get(n);
	return a === void 0 ? (a = xl(r, 0, n), a === void 0 ? void 0 : (i.set(n, a), a)) : a.get === void 0 ? {
		configurable: !0,
		enumerable: a.enumerable,
		writable: a.writable,
		value: r[n]
	} : a;
}
var Pl = 16;
function Fl(e) {
	let t = e.table;
	if (typeof t == "object") return t === null ? void 0 : t;
	if (t + 1 < Pl) e.table = t + 1;
	else return El(e);
}
function Il(e) {
	let t = e.table;
	if (typeof t == "object") return t === null ? void 0 : t;
	if (t + 1 < Pl) e.table = t + 1;
	else return Al(e);
}
function Ll(e) {
	let t = e.table;
	return typeof t == "object" && t ? t : void 0;
}
var Rl = Symbol();
function zl(e, t) {
	let n = Ll(e);
	if (n !== void 0) {
		let e = n.get(t);
		return e === void 0 ? Rl : e[t];
	}
	let r = e.sources, i = e.kinds;
	for (let e = r.length - 1; e >= 0; e--) {
		let n = i[e];
		if (n === 0) {
			let n = r[e];
			if (t in n) return n[t];
		} else if (n === 1) {
			let n = r[e];
			if (ll(n, t)) continue;
			if (n.kind === 4) {
				let e = zl(n.source, t);
				if (e !== Rl) return e;
				continue;
			}
			let i = dl(n);
			if (t in i) return i[t];
		} else {
			let i = sl(r[e], n);
			if (t in i) return i[t];
		}
	}
	return Rl;
}
function Bl(e, t) {
	let n = zl(e, t);
	return n === Rl ? void 0 : n;
}
function Vl(e, t) {
	let n = Ll(e);
	if (n !== void 0) return n.has(t);
	let r = e.sources, i = e.kinds;
	for (let e = r.length - 1; e >= 0; e--) if (hl(r[e], i[e], t)) return !0;
	return !1;
}
function Hl(e, t) {
	let n = Ll(e);
	if (n !== void 0) return Nl(e, n, t);
	let r = e.sources, i = e.kinds;
	for (let n = r.length - 1; n >= 0; n--) if (hl(r[n], i[n], t)) return xl(r[n], i[n], t, !0) ?? bl(() => Bl(e, t));
}
function Ul(e, t, n) {
	let r = [];
	return Wl(e, n === void 0 ? void 0 : [n], t, r, null), r;
}
function Wl(e, t, n, r, i) {
	let a = e.sources, o = e.kinds;
	for (let e = 0; e < a.length; e++) {
		let s = a[e], c = o[e], l;
		if (c === 1) {
			if (s.kind === 4) {
				t === void 0 ? t = [s] : t.push(s), Wl(s.source, t, n, r, i), t.pop();
				continue;
			}
			l = s, c = s.kind, s = s.source;
		}
		s = sl(s, c);
		let u = n ? Da(s) : pl(s, c);
		for (let e = 0; e < u.length; e++) {
			let n = u[e];
			l !== void 0 && ll(l, n) || Ol(t, n) || Gl(r, i, n, s);
		}
	}
}
function Gl(e, t, n, r) {
	let i = e.indexOf(n);
	i !== -1 && (e.splice(i, 1), t !== null && t.splice(i, 1)), e.push(n), t !== null && t.push(r);
}
function Kl(e, t) {
	let n = El(e);
	if (n === void 0) return Ul(e, !0, t);
	let r = Ml(e, n);
	if (t === void 0) return r;
	let i = [];
	for (let e = 0; e < r.length; e++) ll(t, r[e]) || i.push(r[e]);
	return i;
}
var ql = {
	get(e, t, n) {
		if (typeof t == "symbol") {
			if (t === G) return n;
			if (t === ya) return e;
			if (t === W) return;
		}
		let r = e.table, i;
		if (typeof r != "object") {
			if (r + 1 < Pl) {
				e.table = r + 1;
				let n = e.sources, i = e.kinds;
				for (let r = n.length - 1; r >= 0; r--) {
					if (i[r] !== 0) return Bl(e, t);
					let a = n[r][t];
					if (a !== void 0 || t in n[r]) return a;
				}
				return;
			}
			if (i = El(e), i === void 0) return Bl(e, t);
		} else if (r === null) return Bl(e, t);
		else i = r;
		let a = i.get(t);
		return a === void 0 ? void 0 : a[t];
	},
	has(e, t) {
		if (t === G) return !0;
		if (t === W || t === ya) return !1;
		let n = Fl(e);
		return n === void 0 ? Vl(e, t) : n.has(t);
	},
	set: al,
	deleteProperty: al,
	getOwnPropertyDescriptor(e, t) {
		if (t === G || t === W || t === ya) return;
		let n = Fl(e);
		return n === void 0 ? Hl(e, t) : Nl(e, n, t);
	},
	ownKeys(e) {
		return Kl(e);
	}
}, Jl = {
	get(e, t, n) {
		if (t === G) return n;
		if (t === ya) return e;
		if (t !== W) {
			if (e.kind === 4) {
				let n = Il(e);
				if (n !== void 0) {
					let e = n.get(t);
					return e === void 0 ? void 0 : e[t];
				}
				return ll(e, t) ? void 0 : Bl(e.source, t);
			}
			if (!ll(e, t)) return dl(e)[t];
		}
	},
	has(e, t) {
		if (t === G) return !0;
		if (t === W || t === ya) return !1;
		if (e.kind === 4) {
			let n = Il(e);
			return n === void 0 ? !ll(e, t) && Vl(e.source, t) : n.has(t);
		}
		return !ll(e, t) && t in dl(e);
	},
	set: al,
	deleteProperty: al,
	getOwnPropertyDescriptor(e, t) {
		if (t !== G && t !== W && t !== ya) {
			if (e.kind === 4) {
				let n = Il(e);
				if (n !== void 0) return Nl(e, n, t);
			}
			return xl(e, 1, t);
		}
	},
	ownKeys(e) {
		if (e.kind === 4) {
			let t = Al(e);
			return t === void 0 ? Sl(e) : Ml(e, t);
		}
		let t = Reflect.ownKeys(dl(e)), n = [];
		for (let r = 0; r < t.length; r++) ll(e, t[r]) || n.push(t[r]);
		return n;
	}
};
function Yl(...e) {
	if (e.length === 1 && typeof e[0] != "function") return e[0];
	let t = Array(e.length), n = Array(e.length), r = 0, i, a = 0;
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		if (s) {
			if (a++, i = s, typeof s == "function") t[r] = Fa(s), n[r++] = 3;
			else if (G in s) {
				let e = fl(s);
				if (e instanceof Cl) for (let i = 0; i < e.sources.length; i++) t[r] = e.sources[i], n[r++] = e.kinds[i];
				else e === void 0 ? (t[r] = s, n[r++] = 2) : (t[r] = e, n[r++] = 1);
			} else t[r] = s, n[r++] = 0;
		}
	}
	if (r !== t.length && (t.length = r, n.length = r), me) return a === 1 && typeof i != "function" ? i : new Proxy(new Cl(t, n), ql);
	let o = Object.create(null), s = !1, c = t.length - 1;
	for (let e = c; e >= 0; e--) {
		let n = t[e];
		if (!n) {
			e === c && c--;
			continue;
		}
		let r = Object.getOwnPropertyNames(n);
		for (let t = r.length - 1; t >= 0; t--) {
			let i = r[t];
			if (i !== "__proto__" && i !== "constructor" && !o[i]) {
				s ||= e !== c;
				let t = Object.getOwnPropertyDescriptor(n, i);
				o[i] = t.get ? {
					enumerable: !0,
					configurable: !0,
					get: t.get.bind(n)
				} : t;
			}
		}
	}
	if (!s) return t[c];
	let l = {}, u = Object.keys(o);
	for (let e = u.length - 1; e >= 0; e--) {
		let t = u[e], n = o[t];
		n.get ? Object.defineProperty(l, t, n) : l[t] = n.value;
	}
	return l;
}
function Xl(e, ...t) {
	let n = t.length === 1 && typeof t[0] == "function" ? t[0] : t;
	if (me) {
		let t = e, r = 0;
		if (typeof e == "function") r = 3;
		else if (G in e) {
			r = 2;
			let i = fl(e);
			i instanceof cl ? (t = i.source, r = i.kind, n = ul(i.hidden, n)) : i !== void 0 && (t = i, r = 4);
		}
		return new Proxy(new cl(t, r, n), Jl);
	}
	let r = {}, i = Object.getOwnPropertyNames(e), a = typeof n == "function" ? n : n.length > 4 && i.length > n.length ? ((e) => (t) => e.has(t))(new Set(n)) : (e) => n.includes(e);
	for (let t of i) if (!a(t)) {
		let n = Object.getOwnPropertyDescriptor(e, t);
		!n.get && !n.set && n.enumerable && n.writable && n.configurable ? r[t] = n.value : n.get || n.set ? Object.defineProperty(r, t, {
			enumerable: n.enumerable,
			configurable: !0,
			get: n.get && n.get.bind(e),
			set: n.set && n.set.bind(e)
		}) : Object.defineProperty(r, t, n);
	}
	return r;
}
var Zl = !1;
function Ql(e, t) {
	let n = Symbol(t && t.name || "");
	function r(e) {
		return Fe(() => (ca(r, e.value), eu(() => e.children)));
	}
	return r.id = n, r.defaultValue = e, r;
}
function $l(e) {
	return sa(e);
}
function eu(e) {
	let t = Fa(e, { lazy: !0 }), n = Fa(() => Ac(t()), {
		lazy: !0,
		sync: !0
	});
	return n.toArray = () => {
		let e = n();
		return Array.isArray(e) ? e : e == null ? [] : [e];
	}, n;
}
function tu(e, t) {
	let n = t ? Array.isArray(e) ? e.slice() : { ...e } : JSON.parse(JSON.stringify(e)), r = !0;
	return {
		proxy: new Proxy(n, {
			get(t, i) {
				return r ? n[i] : e[i];
			},
			set(t, i, a) {
				return r ? (n[i] = a, !0) : Reflect.set(e, i, a);
			},
			deleteProperty(t, i) {
				return r ? (delete n[i], !0) : Reflect.deleteProperty(e, i);
			},
			has(t, i) {
				return i in (r ? n : e);
			},
			ownKeys() {
				return Reflect.ownKeys(r ? n : e);
			},
			getOwnPropertyDescriptor(t, i) {
				return Object.getOwnPropertyDescriptor(r ? n : e, i);
			}
		}),
		activate() {
			r = !1;
		}
	};
}
function nu(e) {
	let t = 0;
	return { [Symbol.asyncIterator]() {
		return { next() {
			return t === 0 ? (t = 1, Ru({
				done: !1,
				value: void 0
			})) : t === 1 ? (t = 2, e.then((e) => ({
				done: !1,
				value: e
			}))) : Promise.resolve({
				done: !0,
				value: void 0
			});
		} };
	} };
}
function ru(e, t, n, r) {
	let i = Oe(S());
	if (!Z.has(i)) return null;
	let a = Z.load(i);
	if (!od(a)) return null;
	let o = a[Symbol.asyncIterator](), s = nd(r), c = !0, l = null, u = !1, d = (e) => {
		throw u = !0, e;
	};
	return e((e) => {
		if (u) return t(e);
		let { proxy: n } = tu(e, r?.shallow);
		Lu(t, n);
		let i = (t) => {
			if (t.done) return u = !0, {
				done: !0,
				value: void 0
			};
			if (c) {
				c = !1, nr(!1);
				try {
					if (Array.isArray(t.value)) {
						for (let n = 0; n < t.value.length; n++) e[n] = t.value[n];
						e.length = t.value.length;
					} else {
						for (let n of Object.keys(e)) n in t.value || delete e[n];
						Object.assign(e, t.value);
					}
				} finally {
					nr(!0);
				}
			} else ad(e, t.value);
			return {
				done: !1,
				value: void 0
			};
		};
		return { [Symbol.asyncIterator]() {
			return {
				next() {
					if (c) {
						let e = o.next();
						return e && typeof e.then == "function" ? { then(t, n) {
							e.then((e) => {
								let r;
								try {
									r = i(e);
								} catch (e) {
									u = !0, n(e);
									return;
								}
								t(r);
							}, (e) => {
								u = !0, n(e);
							});
						} } : s ? new Promise((t) => {
							bu(() => t(i(e)));
						}) : Ru(i(e));
					}
					if (l) {
						let e = l;
						return l = null, e.then(i, d);
					}
					let e = o.next();
					return e && typeof e.then == "function" ? e.then(i, d) : new Promise((t) => {
						bu(() => {
							let n = i(e);
							for (; !e.done;) {
								let t = o.next();
								if (t && typeof t.then == "function") {
									l = t;
									break;
								}
								e = t, e.done || (n = i(e));
							}
							t(n);
						});
					});
				},
				return(e) {
					return l = null, rd(o, e);
				}
			};
		} };
	}, n, r);
}
function iu(e, t) {
	return (n) => Hu(() => e(n), n, t);
}
function au(e, t, n, r, i) {
	if (i === "client") return dd((i) => e((e) => i() ? t(e) : Wu, n, r));
	if (i === "hybrid") {
		let i = Oe(S());
		if (!Z.has(i)) return e(t, n, r);
		let a = Z.load(i), o, s = (e) => {
			let n = t(e);
			return o = od(n), n;
		}, [c, l] = Pa(!1, { ownedWrite: !0 }), u = !1, d = () => {
			u || l(!0);
		}, f = !1, p = !0, m = !1, h = e((e) => {
			if (u) return t(e);
			if (o === !1) return Hu(() => t(e), e, r);
			if (c()) {
				u = !0;
				let { proxy: n, activate: i } = tu(e, r?.shallow), a = t(n);
				return od(a) ? cd(a, i) : a != null && typeof a.then == "function" ? nu(a) : a;
			}
			if (f) return u = !0, t(e);
			Lu(s, e);
			let n;
			try {
				n = Bu(a, () => {}, r);
			} catch (e) {
				throw o && (u = !0), e;
			}
			return o ? (f = !0, n != null && typeof n.then == "function" ? ld(n, d, () => u = !0) : (p ? m = !0 : queueMicrotask(d), n)) : n;
		}, n, r);
		return p = !1, m && d(), h;
	}
	let a = ru(e, t, n, r);
	return a === null ? e(iu(t, r), n, r) : a;
}
function ou(e, t, n, r) {
	return sd() ? e(t, n, r) : (_u(), au(e, t, n, r, r?.ssrSource));
}
var su = {
	id: Symbol("NoHydrateContext"),
	defaultValue: !1
}, Z = {
	hydrating: !1,
	registry: void 0,
	done: !1
};
function cu() {
	let e = S();
	if (!e) throw Error("getNextContextId cannot be used under non-hydrating context");
	if (!sa(su)) return Ee(e);
}
var lu = () => {}, uu = null, du = 0, fu = !1, pu = null, mu = null, hu;
function gu(e) {
	for (let t = S(); t; t = t._parent) if (t === mu || t._nc && !e) return t === mu;
	return !mu;
}
function _u() {
	if (pu) return;
	let e = S();
	if (e) {
		for (; e._parent;) e = e._parent;
		rr(e), ed(e), pu = e;
	}
}
function vu() {
	return !fu && (Z.hydrating || du > 0);
}
function yu() {
	return Z.hydrating && (!Z.isClaiming || Z.isClaiming());
}
function bu(e) {
	fu || !Z.hydrating && du === 0 ? queueMicrotask(e) : (uu ||= [], uu.push(e));
}
function xu() {
	if (fu) return;
	fu = !0, wu = !0, or(), nr(!1), ln();
	let e = uu;
	if (uu = null, e) for (let t of e) t();
	setTimeout(() => {
		globalThis._$HY && (globalThis._$HY.done = !0), Z.registry?.clear();
	});
}
function Su() {
	!Cu && du === 0 && xu();
}
var Cu = !1, wu = !1, Tu, Eu, Du, Ou, ku, Au, ju, Mu, Nu, Pu, Fu = (() => {
	class e {
		catch() {
			return new e();
		}
		then() {
			return new e();
		}
		finally() {
			return new e();
		}
	}
	for (let t of [
		"all",
		"allSettled",
		"any",
		"race",
		"reject",
		"resolve",
		"try"
	]) e[t] = () => new e();
	return e.withResolvers = () => ({
		promise: new e(),
		resolve() {},
		reject() {}
	}), e;
})(), Iu = 0;
function Lu(e, t) {
	let n = fetch, r = Promise;
	Iu++;
	try {
		window.fetch = () => new Fu(), Promise = Fu;
		let n = e(t);
		if (n && typeof n.next == "function" && typeof n[Symbol.asyncIterator] == "function") {
			let e = n[Symbol.asyncIterator]();
			e === n && e.next();
		}
		return n && typeof n.then == "function" && n.then(void 0, lu), n;
	} finally {
		window.fetch = n, Promise = r, Iu--;
	}
}
function Ru(e) {
	return { then(t) {
		t(e);
	} };
}
var zu = (e, t) => (n) => {
	ln(), Cu = pu = !!t, mu = ~A, t && rr(t);
	try {
		e(n), ln();
	} finally {
		mu = Cu = pu = null, t && ir(t), Su();
	}
};
function Bu(e, t, n) {
	if (t(), typeof e == "object" && e) {
		if (!nd(n)) {
			if (e.s === 2) throw e.then?.(void 0, lu), e.v;
			if (e.s === 1) return e.v;
		}
		if (typeof e.then == "function") return { then: (t, n) => e.then(zu(t), zu(n)) };
	}
	return e;
}
var Vu = new WeakSet();
function Hu(e, t, n, r) {
	let i = S(), a = Xu.get(i);
	if (a && (Z.done || a())) return Uu(i, a, e, t);
	if (Z.done) return e(t);
	if (!Z.has(i.id)) {
		let r = e(t);
		return n?.ssrSource !== "hybrid" && typeof r == "object" && r && r[Gu] && r[qu] !== void 0 ? ($u(i), r[qu]) : r;
	}
	let o = Z.load(i.id);
	if (Vu.has(i)) {
		if (n?.ssrSource !== "hybrid" && mu !== ~A && (o?.s !== 2 || hu !== A)) {
			let n = i;
			for (; n && !n._hp;) n = n._parent;
			if (!n && !(Z.hydrating && gu(1))) return e(t);
			$u(i);
		}
	} else Vu.add(i), r && o?.then && o.then((e) => rr(i, e), lu);
	return Bu(o, () => {
		let r = Lu(e, t);
		return n?.ssrSource !== "hybrid" && r != null && r[Gu] && $u(i, !nd(n) && o?.then && !o.s), r;
	}, n);
}
function Uu(e, t, n, r) {
	let i = n(r);
	return t !== Zu && (Xu.set(e, Zu), typeof i == "object" && i && i[Gu] && (i[Ku] = r)), i;
}
var Wu = { then() {} }, Gu = Symbol.for("solid.LiveSource"), Ku = Symbol.for("solid.LiveResumeFrom"), qu = Symbol.for("solid.LiveLocal"), Ju = new Set(), Yu = new Map(), Xu = new WeakMap(), Zu = () => !0;
function Qu(e) {
	if (Ju.size === 0) return null;
	let t = e;
	for (; t;) {
		if (Ju.has(t)) return t;
		t = t._parent;
	}
	return null;
}
function $u(e, t) {
	let n = Xu.get(e);
	if (!n) {
		let r = t ? null : Qu(e), i = Yu.get(r);
		i || (i = Pa(!1), Yu.set(r, i), r === null && bu(() => {
			Yu.delete(null), i[1](!0);
		})), n = i[0], Xu.set(e, n);
	}
	n();
}
function ed(e) {
	Ju.add(e);
}
function td(e) {
	Ju.delete(e);
	let t = Yu.get(e);
	t && (Yu.delete(e), t[1](!0));
}
function nd(e) {
	return typeof e == "object" && !!e && ("loadingValue" in e || e.seedLoadingValue === !0);
}
function rd(e, t) {
	let n = e.return?.(t);
	return n && typeof n.then == "function" ? n : Ru(n ?? {
		done: !0,
		value: t
	});
}
function id(e, t) {
	let n = !0, r = null;
	return {
		next() {
			if (n) {
				n = !1;
				let r = e.next();
				return r && typeof r.then == "function" ? r : t ? Promise.resolve(r) : Ru(r);
			}
			if (r) {
				let e = r;
				return r = null, e;
			}
			let i = e.next();
			if (i && typeof i.then == "function") return i;
			let a = i;
			for (; !i.done;) {
				let t = e.next();
				if (t && typeof t.then == "function") {
					r = t;
					break;
				}
				i = t, i.done ? a !== i && (r = Promise.resolve(i)) : a = i;
			}
			return Promise.resolve(a);
		},
		return(t) {
			return r = null, rd(e, t);
		}
	};
}
function ad(e, t) {
	for (let n of t) {
		let t = n[0], r = e;
		for (let e = 0; e < t.length - 1; e++) r = r[t[e]];
		let i = t[t.length - 1];
		n.length === 1 ? Array.isArray(r) ? r.splice(i, 1) : delete r[i] : n.length === 3 ? r.splice(i, 0, n[1]) : r[i] = n[1];
	}
}
function od(e) {
	return e != null && typeof e[Symbol.asyncIterator] == "function";
}
function sd() {
	let e = S();
	return !e || e.id == null;
}
function cd(e, t, n) {
	let r = e[Symbol.asyncIterator](), i = 0;
	return { [Symbol.asyncIterator]() {
		return {
			next() {
				if (i === 0) return i = 1, Ru({
					done: !1,
					value: n
				});
				let e = r.next();
				return i === 1 ? (i = 2, e.then((e) => (t?.(), e.done ? e : {
					done: !1,
					value: n
				}))) : e;
			},
			return(e) {
				return rd(r, e);
			}
		};
	} };
}
function ld(e, t, n) {
	let r = !1;
	return { [Symbol.asyncIterator]() {
		return { next() {
			return r ? (t(), Promise.resolve({
				done: !0,
				value: void 0
			})) : (r = !0, { then(t, r) {
				e.then((e) => t({
					done: !1,
					value: e
				}), (e) => {
					n(), r(e);
				});
			} });
		} };
	} };
}
function ud(e, t, n) {
	let r = Oe(S());
	if (!Z.has(r)) return null;
	let i = Z.load(r);
	if (!od(i)) return null;
	let a = id(i[Symbol.asyncIterator](), nd(n)), o = !1, s = {
		next() {
			let e = a.next();
			return { then(t, n) {
				return e.then((e) => (e.done && (o = !0), t(e)), (e) => {
					if (o = !0, n) return n(e);
					throw e;
				});
			} };
		},
		return(e) {
			return a.return(e);
		}
	}, c = { [Symbol.asyncIterator]() {
		return s;
	} };
	return e((e) => o ? t(e) : (Lu(t, e), c), n);
}
function dd(e) {
	let [t, n] = Pa(!1, { ownedWrite: !0 }), r = e(t);
	return n(!0), r;
}
function fd(e, t, n) {
	if (n?.transparent || sd()) return e(t, n);
	_u();
	let r = n?.ssrSource;
	if (r === "client") return dd((r) => e((e) => r() ? t(e) : Wu, n));
	if (r === "hybrid" && Z.has(Oe(S()))) {
		let r, i = (e) => {
			let n = t(e);
			return r = od(n), n;
		}, [a, o] = Pa(!1, { ownedWrite: !0 }), s = !1, c = () => {
			s || o(!0);
		}, l = !1, u = !0, d = !1, f = e((e) => {
			if (s) return t(e);
			if (a()) {
				s = !0;
				let n = t(e);
				return od(n) ? cd(n, void 0, e) : n;
			}
			if (l) return s = !0, t(e);
			let o;
			try {
				o = Hu(i, e, n);
			} catch (e) {
				throw r && (s = !0), e;
			}
			return r ? (l = !0, o != null && typeof o.then == "function" ? ld(o, c, () => s = !0) : (u ? d = !0 : queueMicrotask(c), o)) : o;
		}, n);
		return u = !1, d && c(), f;
	}
	let i = ud(e, t, n);
	return i === null ? e((e) => Hu(t, e, n, !0), n) : i;
}
function pd(e, t) {
	return Z.hydrating ? fd(Fa, e, t) : Fa(e, t);
}
function md(e, t) {
	return typeof e != "function" || !Z.hydrating ? Pa(e, t) : fd(Pa, e, t);
}
function hd(e, t) {
	if (Z.hydrating && !sd()) {
		_u();
		let n = Oe(S()), r;
		if (Z.has(n) && (r = Z.load(n)) !== void 0) {
			let n, i = il(() => Cu ? Ad(0, e, 0, (n = S(), n._parent._nc = 1, ~A)) : e(), (e, r) => (n = 0, t(e, r)));
			return n && V(n, () => La(() => {
				if (n) throw n = 0, r;
			}, lu)), i;
		}
	}
	return il(e, t);
}
function gd(e, t) {
	return Fe(Z.hydrating ? (t) => (_u(), e(t)) : e, t);
}
function _d(e, t, n, r) {
	if (!Z.hydrating || r?.transparent || sd()) return e(t, n, r);
	if (r?.ssrSource === "client") {
		let i = !1;
		dd((a) => e((e) => a() ? (i = !0, t(e)) : e, (e, t) => {
			if (i) return n(e, t);
		}, r));
	} else _u(), e((e) => Hu(t, e), n, r);
}
function vd(e, t, n) {
	return _d(La, e, t, n);
}
function yd(e, t, n) {
	return _d(Ia, e, t, n);
}
function bd(e, t, n) {
	let r = S(), i = r && r.id != null ? Oe(r) : void 0, a = i == null ? void 0 : globalThis._$HY?.modules?.[i];
	if (a) {
		let e = n ? a[n] : a.default;
		return () => e;
	}
	if (!e && t) throw Error(`lazy() module "${t}" (hydration id "${i}") was not preloaded before hydration.`);
	return e;
}
function xd() {
	Tu = gd, Eu = pd, Du = md, Ou = hd, Mu = fd, Nu = ou, ku = vd, Au = yd, ju = ef, Pu = bd, Z.getNextContextId = cu, Z.isHydrationInProgress = vu, Z.onHydrationEnd = bu, Z.isClaiming = gu;
	let e = globalThis._$HY;
	if (e && !e.f) {
		e.f = Rd;
		let t = e.fe;
		e.fe = (e, n) => {
			t && t(e, n);
			for (let t of Fd) t(e, n);
		}, Gd(e);
	}
	Cu = Z.hydrating, wu = Z.done, Object.defineProperty(Z, "hydrating", {
		get() {
			return Cu;
		},
		set(e) {
			let t = Cu;
			Cu = e, !t && e ? (fu = !1, wu = !1, nr(!0), pu = null) : t && !e && (pu &&= (ir(pu), td(pu), null), Su());
		},
		configurable: !0,
		enumerable: !0
	}), Object.defineProperty(Z, "done", {
		get() {
			return wu;
		},
		set(e) {
			wu = e, e && xu();
		},
		configurable: !0,
		enumerable: !0
	});
}
var Q = (...e) => (Eu || Fa)(...e), Sd = (...e) => (Du || Pa)(...e), Cd = (...e) => (Ou || il)(...e), wd = (e, t) => Z.hydrating ? Mu(kc, e, t) : kc(e, t), Td = (...e) => typeof e[0] == "function" && Z.hydrating ? Nu(yc, e[0], e[1] ?? {}, e[2]) : yc(...e), Ed = (...e) => (Tu || Fe)(...e), Dd = (...e) => (ku || La)(...e), Od = (...e) => (Au || Ia)(...e);
function kd() {
	nr(!1);
	let [e, t] = Pa(void 0, { equals: !1 });
	return e(), nr(!0), t;
}
function Ad(e, t, n, r = S()) {
	let i = Z.registry, a = Z.gather, o = Cu, s = mu, c = !pu && r, l = c && fu;
	n && (Z.registry = n.registry, Z.gather = n.gather);
	try {
		return e && Z.gather?.(e), Cu = !0, mu = r, hu = A, c && (l && nr(!0), rr(c), ed(c), pu = c), t();
	} finally {
		Cu = o, mu = s, n && (Z.registry = i, Z.gather = a), c && (pu = null, ir(c), td(c), l && or());
	}
}
function jd(e, t, n, r, i = !0) {
	let a = Z.boundaryScopes?.get(t);
	r() && (Me(e) || (Cu = !1, i ? Ad(t, () => {
		n(), ln();
	}, a, e) : zu(n, i === 0 && e)(), ln()), Su());
}
function Md(e, t) {
	du++, e._hp = 1, Z.captureBoundaryScope?.(t);
	let n = !1, r = () => {
		if (n) return !1;
		n = !0, du--, e._hp = 0, Z.boundaryScopes?.delete(t);
		let r = Nd.get(t);
		return r && (r.claimed = !1), !0;
	};
	Ma(() => {
		Me(e) && (Z.cleanupFragment?.(t), r() && Su());
	});
	let i = kd();
	return [
		i,
		(n) => jd(e, t, i, r, n),
		r
	];
}
var Nd = new Map(), Pd = new Set(), Fd = new Set(), Id = new Map();
function Ld(e) {
	let t = Nd.get(e);
	return t || Nd.set(e, t = {}), t;
}
function Rd(e) {
	let t = Ld(e);
	return !fu || t.claimed ? globalThis.$dfr(e) : (t.held = !0, 0);
}
function zd(e) {
	let t = Nd.get(e);
	t && t.held && (t.held = !1, globalThis.$dfr(e));
}
function Bd(e) {
	Ld(e).claimed = !0, zd(e);
}
function Vd(e) {
	let t = globalThis._$HY;
	return t && t.v && t.v[e] || document.getElementById(e) ? !1 : !!document.getElementById("pl-" + e);
}
function Hd(e) {
	let t = globalThis._$HY;
	return t && t.v && t.v[e] ? !1 : !!document.getElementById(e) && !!document.getElementById("pl-" + e);
}
function Ud(e, t) {
	if (!Hd(e)) return t();
	let n = Wd((r) => {
		r === e && (n(), queueMicrotask(t));
	});
}
function Wd(e) {
	return Fd.add(e), () => Fd.delete(e);
}
function Gd(e) {
	let t = () => {
		if (!e.r) return;
		let t = Kd(e);
		for (let t in e.r) {
			if (t.length <= 3 || !t.endsWith("_fr")) continue;
			let n = e.r[t];
			n && typeof n == "object" && !n.s && Jd(e, t.slice(0, -3));
		}
		setTimeout(() => qd(t));
	};
	typeof document < "u" && (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", t, { once: !0 }) : e.s && t());
}
function Kd(e) {
	let t = [], n = globalThis.$R;
	if (!n || typeof n != "object") return t;
	let r, i = (n) => {
		if (!n || typeof n != "object" || typeof n.f != "function" || !n.p || typeof n.p.then != "function" || n.p.s) return;
		if (!r) {
			r = new Map();
			for (let t in e.r) r.set(e.r[t], t);
		}
		let i = r.get(n.p);
		i === void 0 ? t.push(n) : i.endsWith("_fr") || delete e.r[i];
	};
	for (let e in n) {
		let t = n[e];
		if (Array.isArray(t)) for (let e of t) i(e);
		else i(t);
	}
	return t;
}
function qd(e) {
	for (let t of e) {
		if (t.p.s) continue;
		let e = Error("Hydration value was truncated: the stream ended before it settled.");
		t.f(e), t.p.s = 2, t.p.v = e, t.p.then(void 0, lu);
	}
}
function Jd(e, t) {
	if (Pd.has(t)) return;
	Pd.add(t);
	let n = Error(`Hydration fragment "${t}" was truncated: the stream ended before its content arrived.`), r = e.r[t + "_fr"];
	r && typeof r == "object" && (r.s = 2, r.v = n);
	let i = Id.get(t);
	i && (Id.delete(t), i(n));
	for (let e of Fd) e(t);
}
function Yd(e) {
	return new Promise((t, n) => Id.set(e, n));
}
function Xd(e, t, n, r = !0, i) {
	let a = (i ? Promise.race([Promise.resolve(e), i]) : Promise.resolve(e)).then(() => (e && typeof e == "object" && (e.s = 1), !0), (t) => (e && typeof e == "object" && (e.s = 2, e.v = t), r));
	if (!n) {
		a.then((e) => t(e));
		return;
	}
	let o = n.then(() => !0, (e) => !1);
	Promise.all([a, o]).then(([e, n]) => t(n ? e : !1));
}
function Zd(e, t, n) {
	Z.gather?.(e);
	let r = () => queueMicrotask(t);
	return n ? (n.then(r, (e) => {
		queueMicrotask(() => t(!1));
	}), !0) : (r(), !1);
}
var Qd = (e, t, n) => (ju || rl)(e, t, n), $d = (e) => Z.loadModuleAssets?.(Z.load(e + "_assets"));
function ef(t, n, r) {
	if (!Z.hydrating || sd()) return rl(t, n, r);
	let i = !1;
	return Fa(() => {
		let a = S(), o = a.id, s = Z.hydrating ? $d(o) : void 0;
		if (Z.hydrating && Z.has(o)) {
			let c = Z.load(o), l;
			if (c && (typeof c != "object" || c.s == null ? l = c : c.s === 1 || c.s === 2 ? Z.gather?.(o) : l = c), c && typeof c == "object" && c.s === 1 && l == null && !i) {
				if (s) {
					i = !0;
					let [, e] = Md(a, o);
					Zd(o, e, s);
					return;
				}
				return rl(t, n, r);
			}
			if (l) {
				let [, i, c] = Md(a, o);
				if (l !== "$$f") Xd(l, i, s);
				else {
					let [i, a] = Pa();
					return Xd(1, () => {
						c() && (a(1), Su());
					}, s), rl(() => {
						if (!i()) throw new e(S());
						return t();
					}, () => Fe(n, { id: o }), r);
				}
				return n();
			}
		}
		if (Z.hydrating && Z.has(o + "_fr") && !i) {
			let e = Z.load(o + "_fr");
			zd(o);
			let c = e && typeof e == "object" ? e.s === 1 && Hd(o) ? 0 : e.s : 0, l = !gu();
			if ((c === 2 || l) && e.catch?.(lu), l || c === 1 && !s && !Vd(o)) return Z.gather?.(o), rl(t, n, r);
			i = !0;
			let [, u] = Md(a, o);
			if (c === 1 && Vd(o)) return Xd(1, () => u(!1), s), n();
			if (c === 1 || c === 2) {
				if (c === 2) {
					Xd(1, () => u(0), s);
					return;
				}
				Zd(o, u, s);
				return;
			}
			Bd(o);
			let d = globalThis._$HY, f = d.v?.[o];
			return Xd(e, (e) => e ? Ud(o, () => {
				let e = $d(o);
				e ? Xd(!0, u, e) : u(!0);
			}) : (f || d.v?.[o]?.forEach?.((e) => e.remove()), u(e)), s, 0, Yd(o)), f ? void 0 : n();
		}
		if (s && !Z.has(o)) {
			let [, e] = Md(a, o);
			s.then(() => e(), (t) => {
				e(!1);
			});
		} else return rl(t, n, r);
	});
}
function tf(e, t, n, r) {
	return z(() => e(t || {}));
}
function nf(e, t, n) {
	let r = t?.export, i, a, o = () => {
		if (a) return a;
		let t = a = e();
		return Iu && (a = void 0), t.then((e) => {
			i = () => r ? e[r] : e.default;
		}, () => {
			a === t && (a = void 0);
		}), t;
	}, s = (e) => {
		Z.hydrating && (i = Pu(i, n, r));
		let t = i;
		t ||= (o(), Fa(() => o().then((e) => r ? e[r] : e.default)));
		let a;
		return Fa(() => (a = (i || t)()) ? tf(a, e) : "", { sync: !0 });
	};
	return s.preload = o, s.moduleUrl = n, s;
}
var rf = 0;
function af() {
	return Z.hydrating ? Z.getNextContextId() : `cl-${rf++}`;
}
var of = (e) => {
	throw `Stale read from <${e}>.`;
};
function sf(e) {
	let t = "fallback" in e ? {
		keyed: e.keyed,
		fallback: () => e.fallback
	} : { keyed: e.keyed }, n = S(), r, i = () => V(n, () => Ha(() => e.each, e.children, t));
	return Z.hydrating && (r = i()), () => (r ??= i())();
}
function cf(e) {
	let t = e.keyed, n = Fa(() => e.when, void 0), r = t ? n : Fa(n, {
		equals: (e, t) => !e == !t,
		sync: !0
	}), i;
	return Fa(() => {
		let a = r(), o = i = {};
		if (a) {
			let s = e.children;
			return typeof s == "function" && s.length > 0 ? z(t ? () => s(a) : () => s(() => (wr && i === o || r() || of("Show"), n())), Zl) : s;
		}
		return e.fallback;
	}, { sync: !0 });
}
function lf(e) {
	let t = eu(() => e.children), n = Fa(() => {
		let e = t.toArray(), n = () => void 0;
		for (let t = 0; t < e.length; t++) {
			let r = t, i = e[t];
			if (i == null) continue;
			let a = n, o = Fa(() => a() ? void 0 : i.when, void 0), s = i.keyed ? o : Fa(o, {
				equals: (e, t) => !e == !t,
				sync: !0
			});
			n = () => {
				let e = a();
				if (e) return e;
				let t = s();
				return t ? [
					r,
					t,
					o,
					i
				] : void 0;
			};
		}
		return n;
	}, { sync: !0 }), r;
	return Fa(() => {
		let t = r = n()();
		if (!t) return e.fallback;
		let [i, a, o, s] = t, c = s.children;
		return typeof c == "function" && c.length > 0 ? s.keyed ? z(() => c(a), Zl) : z(() => c(() => (wr && r === t || z(n)()?.[0] === i || of("Match"), o())), Zl) : c;
	}, { sync: !0 });
}
function uf(e) {
	return e;
}
function df(e) {
	return Cd(() => e.children, (t, n) => {
		let r = e.fallback;
		return typeof r == "function" ? r(t, n) : r;
	});
}
function ff(e) {
	return Qd(() => e.children, () => e.fallback, "on" in e ? { on: () => e.on } : void 0);
}
var $ = Z, pf = {
	INPUT: {
		value: 1,
		defaultValue: 2,
		checked: 1,
		defaultChecked: 2
	},
	SELECT: { value: 1 },
	OPTION: {
		value: 1,
		selected: 1,
		defaultSelected: 2
	},
	TEXTAREA: {
		value: 1,
		defaultValue: 2
	},
	VIDEO: {
		muted: 1,
		defaultMuted: 2
	},
	AUDIO: {
		muted: 1,
		defaultMuted: 2
	}
}, mf = new Set([
	"innerHTML",
	"textContent",
	"innerText",
	"children"
]), hf = Symbol("slot"), gf = Symbol("host"), _f = new Set([
	"beforeinput",
	"click",
	"dblclick",
	"contextmenu",
	"focusin",
	"focusout",
	"input",
	"keydown",
	"keyup",
	"mousedown",
	"mousemove",
	"mouseout",
	"mouseover",
	"mouseup",
	"pointerdown",
	"pointermove",
	"pointerout",
	"pointerover",
	"pointerup",
	"touchend",
	"touchmove",
	"touchstart"
]), vf = {
	svg: "http://www.w3.org/2000/svg",
	mathml: "http://www.w3.org/1998/Math/MathML",
	xlink: "http://www.w3.org/1999/xlink",
	xml: "http://www.w3.org/XML/1998/namespace"
}, yf = {
	transparent: !0,
	sync: !0
}, bf = { sync: !0 };
function xf(e, t, n) {
	Dd(e, t, n ? {
		sync: !0,
		...n,
		transparent: !n.scope
	} : yf);
}
function Sf(e) {
	return Q(() => e(), bf);
}
function Cf(e, t, n, r) {
	let i = e.moveBefore && e.isConnected && document.activeElement;
	i === document.body && (i = null);
	let a = r || e, o = (t, n) => {
		i && t.isConnected && t.contains(i) ? e.moveBefore(t, n) : e.insertBefore(t, n), (r || t[hf]) && (t[hf] = a);
	};
	if (!t.length) {
		for (let e of n) o(e, r);
		return;
	}
	let s = (t) => {
		if (!t) return !1;
		let n = t[hf];
		return t.parentNode === e && (!n || n === a);
	}, c = n.length, l = t.length, u = c, d = 0, f = 0, p = t[l - 1], m = s(p) ? p.nextSibling : r || null, h = null, g, _;
	for (; d < l || f < u;) if (t[d] === n[f]) d++, f++;
	else {
		for (; l > d && u > f && t[l - 1] === n[u - 1];) l--, u--;
		if (l === d) {
			let e = u;
			for (; e < c && !s(n[e]);) e++;
			let t = e < c ? n[e] : m;
			for (; f < u;) o(n[f++], t);
		} else if (u === f) for (; d < l;) {
			let e = t[d++];
			h && h.has(e) || !s(e) || e.remove();
		}
		else if ((g = t[d]) === n[u - 1] && n[f] === t[l - 1] && g.parentNode === e && (!(_ = g[hf]) || _ === a)) do
			if (o(t[--l], g), f++, d >= l - 1 || f >= u) break;
		while (t[d] === n[u - 1] && n[f] === t[l - 1]);
		else {
			if (!s(t[d])) {
				d++;
				continue;
			}
			if (!h) {
				h = new Map();
				let e = f;
				for (; e < u;) h.set(n[e], e++);
			}
			let c = h.get(t[d]);
			if (c != null) {
				if (f < c && c < u) {
					let s = d, p = 1, m;
					for (; ++s < l && s < u && (m = h.get(t[s])) != null && m === c + p;) p++;
					if (p > c - f) {
						let e = t[d];
						for (; f < c;) o(n[f++], e);
					} else {
						let s = n[f++], c = t[d++];
						i && e.contains(i) ? o(s, c) : e.replaceChild(s, c), (r || s[hf]) && (s[hf] = a);
					}
				} else d++;
			} else t[d++].remove();
		}
	}
}
var wf = "_$$", Tf = "_$SOLID_EVENT_OWNER", Ef = Symbol(), Df = Object.prototype.hasOwnProperty, Of = {}, kf = new Set(), Af = new Map();
function jf() {
	let e = globalThis._$HY && globalThis._$HY.r;
	return !!e && e.links === 1;
}
function Mf(e, t, n, r = {}) {
	let i;
	If(t);
	try {
		Ed((a) => {
			i = a, r.onError && (S()[Ht] = r.onError);
			let o = e();
			t === document ? xf(() => Ac(o), () => {}) : wp(t, () => o, t.firstChild ? null : void 0, n, {
				...r.insertOptions,
				schedule: !0
			});
		}, { id: r.renderId }), ln();
	} catch (e) {
		throw i && i(), Lf(t), e;
	}
	return () => {
		i(), Lf(t), t.textContent = "";
	};
}
function Nf(e, t, n) {
	let r = document.createElement("template");
	r.innerHTML = e;
	let i = r.content.firstChild;
	return n === 2 ? i.firstChild : i;
}
function Pf(e, t) {
	let n;
	return t === 1 ? (r) => document.importNode(n ||= Nf(e, r, t), !0) : (r) => (n ||= Nf(e, r, t)).cloneNode(!0);
}
function Ff(e) {
	for (let t of e) kf.has(t) || (kf.add(t), Af.forEach((e, n) => Bf(t, n, e)));
}
function If(e) {
	let t = Rf(e, e);
	t && (t.roots = (t.roots || 0) + 1);
}
function Lf(e) {
	let t = Af.get(e);
	t && (t.roots > 1 ? t.roots-- : delete t.roots), zf(e, e);
}
function Rf(e, t = e) {
	if (!e || !t) return;
	let n = Af.get(e);
	return n || Af.set(e, n = {
		owners: new Map(),
		handlers: new Map()
	}), n.owners.set(t, (n.owners.get(t) || 0) + 1), kf.forEach((t) => Bf(t, e, n)), n;
}
function zf(e, t = e) {
	let n = Af.get(e);
	if (!n) return;
	let r = n.owners.get(t);
	r > 1 ? n.owners.set(t, r - 1) : n.owners.delete(t), n.owners.size || (n.handlers.forEach((t, n) => e.removeEventListener(n, t)), Af.delete(e));
}
function Bf(e, t, n) {
	if (n.handlers.has(e)) return;
	let r = (e) => Ip(e, t, n);
	n.handlers.set(e, r), t.addEventListener(e, r);
}
function Vf(e, t) {
	return t();
}
function Hf(e) {
	for (; e;) {
		if (Af.get(e)?.roots) return e;
		e = Uf(e);
	}
}
var Uf = (e) => e._$host || e.parentNode || e.host;
function Wf(e, t) {
	let n = e, r = 0;
	for (; n;) {
		if (t.owners.has(n)) return {
			owner: n,
			distance: r
		};
		r++, n = Uf(n);
	}
}
function Gf(e, t, n) {
	if (jp(e)) return;
	let r = e.nodeName;
	t === "value" && r === "SELECT" ? zp(e, n) : (t === "value" || t === "defaultValue") && (r === "INPUT" || r === "TEXTAREA") ? n == null && /^(checkbox|radio)$/.test(e.type) ? e.removeAttribute("value") : e[t] = n ?? "" : e[t] = n, Zf(e, t);
}
var Kf = null, qf = [], Jf = Symbol.for("solid.element-claims");
function Yf(e, t) {
	return (Kf ||= globalThis[Jf] = []).push(e), qf.push(t?.attributes || ["href", "action"]), () => {
		let t = Kf.indexOf(e);
		t > -1 && (Kf.splice(t, 1), qf.splice(t, 1));
	};
}
function Xf(e, t) {
	for (let n = 0; n < e.length; n++) e[n](t);
}
function Zf(e, t) {
	Kf !== null && e._$claimed && qf.some((e) => e.includes(t.slice(t.indexOf(":") + 1))) && Xf(Kf, e);
}
function Qf(e, t) {
	return Kf !== null && !e._$claimed && (e._$claimed = !0, t === void 0 ? Xf(Kf, e) : V(t, () => Xf(Kf, e))), e;
}
function $f(e, t, n) {
	if (jp(e)) return;
	let r = t === "multiple" && e.localName === "select";
	if (n == null || n === !1) e.removeAttribute(t);
	else if (e.setAttribute(t, n === !0 ? "" : n), r && !e._$multiple) {
		let t = e.options;
		for (let e = 0; e < t.length; e++) t[e].defaultSelected && (t[e].selected = !0);
	}
	r && (e._$multiple = !0), Zf(e, t);
}
function ep(e, t, n, r) {
	jp(e) || (r == null || r === !1 ? e.removeAttributeNS(t, n.indexOf(":") > -1 ? n.split(":").pop() : n) : e.setAttributeNS(t, n, r === !0 ? "" : r), Zf(e, n));
}
function tp(e, t, n) {
	if (typeof t == "number" && (t = "" + t), typeof n == "number" && (n = "" + n), jp(e)) {
		e._$classes = t && typeof t == "object" ? Np(t) : void 0;
		return;
	}
	if (t == null || t === !1) {
		(n || e._$classes) && (e.removeAttribute("class"), e._$classes = void 0);
		return;
	}
	if (typeof t == "string") {
		e._$classes = void 0, t !== n && e.setAttribute("class", t);
		return;
	}
	let r;
	typeof n == "string" ? (r = {}, e.removeAttribute("class")) : r = e._$classes || Np(n || {}), t = Np(t);
	let i = Object.keys(t), a = Object.keys(r), o, s;
	for (o = 0, s = a.length; o < s; o++) {
		let n = a[o];
		n && n !== "undefined" && !t[n] && e.classList.remove(n);
	}
	for (o = 0, s = i.length; o < s; o++) {
		let n = i[o], a = !!t[n];
		n && n !== "undefined" && r[n] !== a && a && e.classList.add(n);
	}
	e._$classes = t;
}
function np(e, t, n, r) {
	if (r) {
		let r = wf + t, i;
		Array.isArray(n) ? (i = n[1], e[r] = n[0]) : e[r] = n, e[`${r}Data`] = i;
	} else {
		if (Array.isArray(n)) {
			let r = n[0], i = (t) => r.call(e, n[1], t);
			return i[Ef] = n, e.addEventListener(t, i), i;
		}
		return e.addEventListener(t, n, typeof n != "function" && n), n;
	}
}
function rp(e, t, n) {
	if (jp(e)) return;
	if (!t) {
		(n || e._$styles) && ($f(e, "style"), e._$styles = void 0);
		return;
	}
	let r = e.style;
	if (typeof t == "string") return e._$styles = void 0, r.cssText = t;
	typeof n == "string" && (r.cssText = "", n = void 0);
	let i = e._$styles;
	i ||= e._$styles = n ? { ...n } : {};
	let a, o;
	for (o in i) Df.call(t, o) && t[o] != null || (r.removeProperty(o), delete i[o]);
	for (o in t) Df.call(t, o) && (a = t[o], a != null && a !== i[o] && (r.setProperty(o, a), i[o] = a));
}
function ip(e) {
	if (typeof e != "object" || !e) return e;
	if (Array.isArray(e)) return e.map(ip);
	if (e[G] !== e) return e;
	let t = Reflect.ownKeys(e), n = {};
	for (let r = 0; r < t.length; r++) {
		let i = t[r];
		typeof i == "string" && (n[i] = e[i]);
	}
	return n;
}
function ap(e, t, n) {
	jp(e) || (n == null ? e.style.removeProperty(t) : e.style.setProperty(t, n));
}
function op(e, t, n, r, i, a) {
	let o = {}, s = Kf !== null && (e.localName === "a" || e.localName === "form") ? S() : void 0, c = (t) => {
		let n = t.ref;
		n !== o.ref && (typeof n == "function" || Array.isArray(n)) && hp(() => n, e), Tp(e, t, !0, o, !0), s !== void 0 && Qf(e, s);
	};
	if (Array.isArray(t)) return xf(() => dp({}, t, void 0, r), c), !n && !(r !== void 0 && r("children")) && wp(e, () => {
		for (let e = t.length - 1; e >= 0; e--) {
			let n = cp(t[e]);
			if (n != null && lp(n, "children")) return up(n, "children");
		}
	}), o;
	if (xf(() => {
		let e = cp(t), n = {}, i = Tl(e);
		if (i !== void 0) return sp(n, i, r);
		if (e != null) {
			let t = wl(e);
			t instanceof cl ? pp(n, t, 1, r) : t === void 0 ? pp(n, e, G in e ? 2 : 0, r) : dp(n, t.sources, t.kinds, r);
		}
		return n;
	}, c), !n && !(r !== void 0 && r("children"))) {
		if (typeof t != "function" && t != null && yl(t)) {
			let n = Object.getOwnPropertyDescriptor(t, "children");
			n !== void 0 && (n.get === void 0 ? wp(e, n.value) : wp(e, () => t.children));
		} else wp(e, () => {
			let e = cp(t);
			return e != null && lp(e, "children") ? up(e, "children") : void 0;
		});
	}
	return o;
}
function sp(e, t, n) {
	for (let [r, i] of t) {
		if (typeof r != "string" || r === "children" || n !== void 0 && n(r)) continue;
		let t = i[r];
		e[r] = r === "style" || r === "class" ? ip(t) : t;
	}
	return e;
}
function cp(e) {
	return typeof e == "function" ? e() : e;
}
function lp(e, t) {
	let n = wl(e);
	return n instanceof cl ? hl(n, 1, t) : t in e;
}
function up(e, t) {
	let n = wl(e);
	return n instanceof cl ? gl(n, 1, t) : e[t];
}
function dp(e, t, n, r) {
	let i = [], a = [];
	for (let e = 0; e < t.length; e++) fp(i, a, t[e], n === void 0 ? 3 : n[e]);
	for (let t = 0; t < i.length; t++) pp(e, i[t], a[t], r, i, a, t + 1);
	return e;
}
function fp(e, t, n, r) {
	if (r !== 3) {
		e.push(n), t.push(r);
		return;
	}
	if (n = cp(n), n == null) return;
	let i = wl(n);
	if (i instanceof cl) e.push(i), t.push(1);
	else if (i !== void 0) {
		let n = i.sources, r = i.kinds;
		for (let i = 0; i < n.length; i++) fp(e, t, n[i], r[i]);
	} else e.push(n), t.push(G in n ? 2 : 0);
}
function pp(e, t, n, r, i, a, o) {
	let s = ml(t, n);
	outer: for (let c = 0; c < s.length; c++) {
		let l = s[c];
		if (typeof l != "string" || l === "children" || r !== void 0 && r(l)) continue;
		if (i !== void 0) {
			for (let e = o; e < i.length; e++) if (hl(i[e], a[e], l)) continue outer;
		}
		let u = gl(t, n, l);
		e[l] = l === "style" || l === "class" ? ip(u) : u;
	}
}
function mp(e, t) {
	Array.isArray(e) ? e.flat(1 / 0).forEach((e) => e && e(t)) : e(t);
}
function hp(e, t) {
	let n = z(e);
	V(null, () => mp(n, t));
}
function gp(e) {
	return e.$s = !0, e;
}
var _p = { scope: !0 }, vp = null, yp = null;
function bp() {
	vp = {
		claimInitial(e, t, n) {
			return jp(e) && (!t && n === void 0 && e ? n = Sp(e) : Array.isArray(n) && xp(n)), n;
		},
		reclaimRegion(e, t, n) {
			if (!$.hydrating || e == null || !t.isConnected) return e;
			let r = Array.isArray(e) ? e[0] : e;
			if (r == null || r.isConnected) return e;
			let i;
			if (n) {
				i = [];
				let e = n.previousSibling, t = 0;
				for (; e;) {
					if (e.nodeType === 8) {
						let n = e.nodeValue;
						if (n === "/") t++;
						else if (n === "$") {
							if (t === 0) break;
							t--;
						}
					}
					i.unshift(e), e = e.previousSibling;
				}
			} else return Sp(t);
			return xp(i);
		},
		dedupEvent(e) {
			return !!($.registry && $.events && $.events.find(([t, n]) => n === e));
		}
	};
}
function xp(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = r.nodeType;
		i === 8 && r.nodeValue === "!$" ? r.remove() : Cp(r, i) || (e[t++] = r);
	}
	return e.length = t, e;
}
function Sp(e) {
	let t = e.childNodes, n = [];
	for (let e = 0, r = t.length; e < r; e++) {
		let i = t[e], a = i.nodeType;
		a === 8 && i.nodeValue === "!$" ? (i.remove(), e--, r--) : Cp(i, a) || n.push(i);
	}
	return n;
}
function Cp(e, t) {
	return t === 8 ? e.nodeValue.startsWith("pl-") : t === 1 && e.localName === "template" && e.id.startsWith("pl-");
}
function wp(e, t, n, r, i) {
	let a = n !== void 0, o = i && i.host;
	if (a && !r && (r = []), vp !== null && (r = vp.claimInitial(e, a, r)), typeof t != "function" && (t = Vp(t, r, a, !0), typeof t != "function")) {
		Lp(e, t, r, n), o && Hp(t, o);
		return;
	}
	if (a && r.length === 0) {
		let t = document.createTextNode("");
		e.insertBefore(t, n), r = [t];
	}
	let s = r, c = !1;
	xf(() => {
		vp !== null && (s = vp.reclaimRegion(s, e, n));
		let r = Vp(t(), s, a, !0), l = c;
		return c = !0, typeof r == "function" ? (xf(() => (vp !== null && (s = vp.reclaimRegion(s, e, n)), Vp(r, s, a)), (t) => {
			s = Lp(e, t, s, n), o && Hp(s, o);
		}, l && !(i && i.schedule) ? {
			...i,
			schedule: !0
		} : i), Of) : r;
	}, (t) => {
		t !== Of && (s = Lp(e, t, s, n), o && Hp(s, o));
	}, t.$s ? i ? {
		...i,
		scope: !0
	} : _p : i);
}
function Tp(e, t, n, r = {}, i = !1) {
	let a = e.nodeName;
	t ||= {};
	for (let n in r) if (!(n in t)) {
		if (n === "children") continue;
		r[n] = Fp(e, n, null, r[n], i, a);
	}
	for (let o in t) o === "children" ? n || Lp(e, Vp(t.children, void 0, !1)) : r[o] = Fp(e, o, t[o], r[o], i, a);
}
function Ep(e) {
	let t = globalThis._$HY;
	if (!t) return;
	let n = [];
	for (let r in e) {
		if (t.modules[r]) continue;
		let i = new URL(e[r], document.baseURI).href;
		t.loading[r] || (t.loading[r] = import(i).then((e) => {
			t.modules[r] = e;
		}, (e) => {
			throw delete t.loading[r], e;
		})), n.push(t.loading[r]);
	}
	return n.length ? Promise.all(n).then(() => {}) : void 0;
}
function Dp(e, t, n = {}) {
	xd(), bp();
	let r = globalThis._$HY, i = n.renderId || "";
	if (r.s && !r.s[i] && !r.s[""] && !r.done && document.readyState === "loading") {
		let a, o, s = () => a || (a = !0, o = Dp(e, t, n));
		return (r.sp ||= []).push([i, s]), r.sw = (e) => r.sp.forEach(([t, n]) => (!e || t === e) && queueMicrotask(n)), document.addEventListener("DOMContentLoaded", s, { once: !0 }), () => {
			a = !0, o && o();
		};
	}
	if (r.done) return Mf(e, t, [...t.childNodes], n);
	let a = (t.nodeType === 9 ? t : t.ownerDocument).head;
	if (a && t.contains(a)) {
		let e = a.firstChild;
		for (; e && e.nodeType === 1 && e.hasAttribute("data-dh") && !e.hasAttribute("data-dhf");) {
			let t = e.nextSibling;
			a.appendChild(e), e = t;
		}
	}
	n.renderId ||= "", globalThis._$HY.modules || (globalThis._$HY.modules = {}), globalThis._$HY.loading || (globalThis._$HY.loading = {}), $.completed = globalThis._$HY.completed, $.events = globalThis._$HY.events, $.load = (e) => globalThis._$HY.r[e], $.has = (e) => e in globalThis._$HY.r, $.gather = (e) => Kp(t, e), $.loadModuleAssets = Ep, $.cleanupFragment = (e) => {
		let t = document.getElementById("pl-" + e);
		if (t) {
			let n = t.nextSibling;
			for (; n;) {
				let t = n.nextSibling;
				if (n.nodeType === 8 && n.nodeValue === "pl-" + e) {
					n.remove();
					break;
				}
				n.remove(), n = t;
			}
			t.remove();
		}
	}, $.registry = new Map(), $.boundaryScopes ||= new Map(), $.captureBoundaryScope = (e) => {
		$.registry && $.boundaryScopes.set(e, {
			registry: $.registry,
			gather: $.gather
		});
	}, $.hydrating = !0;
	let o = globalThis._$HY.r, s = o && (o[n.renderId + "_assets"] || o._assets);
	if (s && typeof s == "object") {
		let r = Ep(s);
		if (r) {
			Kp(t, n.renderId);
			let i = $.registry, a = $.gather, o;
			return r.then(() => {
				$.registry = i, $.gather = a, $.hydrating = !0;
				try {
					o = Mf(e, t, [...t.childNodes], n);
				} finally {
					$.hydrating = !1;
				}
			}, (r) => {
				$.hydrating = !1, $.registry = void 0, t.nodeType === 9 ? (globalThis.reportError || new Proxy({}, { get: () => () => {} }).error)(r) : o = Mf(e, t, [...t.childNodes], n);
			}), () => o && o();
		}
	}
	try {
		return Kp(t, n.renderId), Mf(e, t, [...t.childNodes], n);
	} finally {
		$.hydrating = !1;
	}
}
function Op(e) {
	let t = $.hydrating && qp(), n = jp() && $.registry.get(t);
	if (!n) {
		if (!e) throw Error(`Hydration Mismatch. Unable to find DOM nodes for hydration key: ${t}`);
		return e(!0);
	}
	return $.completed && $.completed.add(n), $.registry.delete(t), n;
}
function kp(e) {
	let t = e, n = 0, r = [];
	if (jp(e)) for (; t;) {
		if (t.nodeType === 8) {
			let e = t.nodeValue;
			if (e === "$") n++;
			else if (e === "/") {
				if (n === 0) return [t, r];
				n--;
			}
		}
		r.push(t), t = t.nextSibling;
	}
	return [t, r];
}
function Ap() {
	$.events && !$.events.queued && (queueMicrotask(() => {
		let { completed: e, events: t } = $;
		if (t) {
			for (t.queued = !1; t.length;) {
				let [n, r] = t[0];
				if (!e.has(n)) return;
				t.shift();
				let i, a, o, s;
				for (let [e, t] of Af) {
					if (!t.handlers.has(r.type)) continue;
					let n = Wf(r.target, t);
					n && (i ? (s ||= [{
						container: i,
						state: a,
						distance: o
					}], s.push({
						container: e,
						state: t,
						distance: n.distance
					})) : (i = e, a = t, o = n.distance));
				}
				if (s) {
					s.sort((e, t) => e.distance - t.distance);
					for (let e = 0; e < s.length; e++) Ip(r, s[e].container, s[e].state);
				} else i && Ip(r, i, a);
				ln();
			}
			$.done && ($.events = _$HY.events = null, $.completed = _$HY.completed = null);
		}
	}), $.events.queued = !0);
}
function jp(e) {
	return !$.hydrating || $.isClaiming && !$.isClaiming() ? !1 : !e || e.isConnected ? !0 : Mp !== null && Mp.claimed(e);
}
var Mp = null;
function Np(e) {
	if (Array.isArray(e)) {
		let t = {};
		Pp(e, t), e = t;
	}
	if (e && typeof e == "object") {
		let t = {}, n = Object.keys(e);
		for (let r = 0, i = n.length; r < i; r++) {
			let i = n[r];
			if (!e[i]) continue;
			let a = i.trim().split(/\s+/);
			for (let e = 0, n = a.length; e < n; e++) a[e] && (t[a[e]] = !0);
		}
		return t;
	}
	return e;
}
function Pp(e, t) {
	for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n];
		Array.isArray(r) ? Pp(r, t) : typeof r == "object" && r ? Object.assign(t, r) : typeof r != "boolean" && (r || r === 0) && (t[r] = !0);
	}
}
function Fp(e, t, n, r, i, a) {
	if (t === "style") return rp(e, n, r), n;
	if (t === "class") return tp(e, n, r), n;
	if (n === r && pf[a]?.[t] !== 1) return r;
	if (t === "ref") return !i && n && hp(() => n, e), n;
	let o, s = t.indexOf(":") > -1;
	if (!s && t.startsWith("on") && (o = t.charCodeAt(2)) > 64 && o < 91) {
		let i = t.slice(2).toLowerCase(), a = _f.has(i);
		if (!a && r) {
			if (Array.isArray(n) && typeof r == "function" && r[Ef] === n) return r;
			e.removeEventListener(i, r, typeof r != "function" && r);
		}
		if (a || n) {
			let t = np(e, i, n, a);
			if (a && Ff([i]), !a) return t;
		}
	} else if (s && t.slice(0, 5) === "prop:" || mf.has(t) || pf[a]?.[t]) {
		if (s) t = t.slice(5);
		else if (jp(e)) return n;
		t === "value" && a === "SELECT" ? zp(e, n) : (t === "value" || t === "defaultValue") && (a === "INPUT" || a === "TEXTAREA") ? n == null && /^(checkbox|radio)$/.test(e.type) ? e.removeAttribute("value") : e[t] = n ?? "" : e[t] = n, Zf(e, t);
	} else {
		let r = s && vf[t.split(":")[0]];
		r ? ep(e, r, t, n) : $f(e, t, n);
	}
	return n;
}
function Ip(e, t, n) {
	if (vp !== null && vp.dedupEvent(e)) return;
	let r = e[Tf], i;
	if (r) {
		if (r === !0 || r === t || !t.contains(r)) return;
		i = r;
	}
	let a = n.owners.size === 1 && n.owners.has(t) ? t : Wf(e.target, n)?.owner;
	if (!a || a === i) return;
	e[Tf] = a;
	let o = i || e.target, s = wf + e.type, c = (t) => Object.defineProperty(e, "target", {
		configurable: !0,
		value: t
	}), l = () => {
		let t = o[s];
		if (t && !o.disabled) {
			let n = o[`${s}Data`];
			if (n === void 0 ? typeof t == "function" ? t.call(o, e) : t.handleEvent(e) : t.call(o, n, e), e.cancelBubble) return;
		}
		return o.host && typeof o.host != "string" && !o.host._$host && o.contains(e.target) && c(o.host), !0;
	}, u = () => o === a || o.parentNode === a, d = () => {
		for (; o && l() && !u();) o = Uf(o);
	};
	if (Object.defineProperty(e, "currentTarget", {
		configurable: !0,
		get() {
			return o || a;
		}
	}), i) i === e.target && (o = Uf(i)), o && o !== a && d();
	else if (e.composedPath) {
		let t = e.composedPath();
		if (t.length) {
			c(t[0]);
			for (let e = 0; e < t.length && (o = t[e], l()); e++) {
				if (o._$host) {
					o = o._$host, d();
					break;
				}
				if (u()) break;
			}
		} else d();
	} else d();
	delete e.target, delete e.currentTarget;
}
function Lp(e, t, n, r) {
	if (vp !== null && jp(e)) {
		if (t && t !== n) {
			let e = Array.isArray(t);
			for (let r of e ? t : [t]) if (r && r.nodeType) {
				if (!jp(r)) return n;
			} else if (e && (typeof r == "string" || typeof r == "number")) return n;
		}
		return t;
	}
	if (t === n) return t;
	if (vp !== null && $.hydrating && t && t.length !== 0) {
		let r = [].concat(n ?? []);
		if ([].concat(t).every((t) => (t === r[0] && r.shift(), t?.parentNode === e)) && !r.length) return t;
	}
	let i = typeof t, a = r !== void 0;
	if (i === "string" || i === "number") {
		let r = typeof n;
		r === "string" || r === "number" ? e.firstChild.data = t : Up(e, n) ? e.textContent = t : (Wp(e, n), e.insertBefore(document.createTextNode(t), e.firstChild));
	} else if (t === void 0) Gp(e, n, r);
	else if (t.nodeType) Array.isArray(n) ? Gp(e, n, a ? r : null, t) : n != null && n.nodeType ? n.parentNode === e ? e.replaceChild(t, n) : e.appendChild(t) : n != null && e.firstChild ? e.replaceChild(t, e.firstChild) : e.appendChild(t), (r || t[hf]) && (t[hf] = r || e);
	else if (Array.isArray(t)) {
		let i = Array.isArray(n);
		for (let e = 0, r = t.length; e < r; e++) {
			let r = t[e], a = typeof r;
			if (a === "string" || a === "number") {
				let a = i ? n[e] : void 0;
				a && a.nodeType === 3 ? (a.data !== "" + r && (a.data = r), t[e] = a) : t[e] = document.createTextNode(r);
			}
		}
		t.length === 0 ? Gp(e, n, r) : i ? Cf(e, n, t, r) : (n != null && Gp(e, n), Cf(e, [], t));
	}
	return yp && yp(e), t;
}
function Rp(e) {
	(e = e.currentTarget || e)._$v = null, e.removeEventListener("change", Rp, !0);
}
function zp(e, t) {
	let n = e._$v && e._$v.map;
	if (t != null && t.map ? n || e.addEventListener("change", Rp, !0) : n && e.removeEventListener("change", Rp, !0), t == null) return e._$v = null, queueMicrotask(() => e.value = t) || (e.value = t);
	e._$v = t, (yp ||= Bp)(e), queueMicrotask(() => yp(e));
}
function Bp(e) {
	e && e._$v == null && (e = e.parentNode);
	let t = e && e._$v;
	if (t != null) {
		if (t.map) {
			let n = [...e.options];
			for (let e = 0; e < n.length; e++) n[e].selected = t.some((t) => t == n[e].value);
			t.every((e) => n.some((t) => t.value == e)) && Rp(e);
		} else e.value = t, e.selectedIndex > -1 && e.value == t && (e._$v = null);
	}
}
function Vp(e, t, n, r) {
	if (e = Ac(e, {
		skipNonRendered: !0,
		doNotUnwrap: r
	}), r && typeof e == "function") return e;
	if (n && !Array.isArray(e) && (e = [e ?? ""]), vp !== null && $.hydrating && Array.isArray(e)) for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n], i = t && t[n], a = typeof r;
		(a === "string" || a === "number") && i && i.nodeType === 3 && jp(i) && (e[n] = i);
	}
	return e;
}
function Hp(e, t) {
	if (Array.isArray(e)) for (let n = 0, r = e.length; n < r; n++) Hp(e[n], t);
	else e && e.nodeType && e[gf] !== t && (e[gf] = t, Object.defineProperty(e, "_$host", {
		get: t,
		configurable: !0
	}));
}
function Up(e, t) {
	if (t == null) return !0;
	if (Array.isArray(t)) return t.length ? e.firstChild === t[0] && e.lastChild === t[t.length - 1] : e.firstChild === null;
	if (t === "") return e.firstChild === null;
	if (t.nodeType) return e.firstChild === t && e.lastChild === t;
	let n = e.firstChild;
	return n !== null && n.nodeType === 3 && e.lastChild === n;
}
function Wp(e, t) {
	if (Array.isArray(t)) for (let n = 0; n < t.length; n++) {
		let r = t[n];
		r.parentNode === e && r.remove();
	}
	else if (t.nodeType) t.parentNode === e && t.remove();
	else {
		let t = e.firstChild;
		t && t.nodeType === 3 && t.remove();
	}
}
function Gp(e, t, n, r) {
	if (n === void 0) return Up(e, t) ? e.textContent = "" : Wp(e, t);
	if (t.length) {
		let i = !1;
		for (let a = t.length - 1; a >= 0; a--) {
			let o = t[a];
			if (r !== o) {
				let t = o[hf], s = o.parentNode === e && (!t || t === (n || e));
				r && !i && !a ? s ? e.replaceChild(r, o) : e.insertBefore(r, n) : s && o.remove();
			} else i = !0;
		}
	} else r && e.insertBefore(r, n);
	r && (n || r[hf]) && (r[hf] = n || e);
}
function Kp(e, t) {
	let n = e.querySelectorAll(t ? `[_hk^="${t.replace(/["\\]/g, "\\$&")}"]` : "*[_hk]"), r = t || Mp === null ? void 0 : Mp.inFrame(e), i = $.registry;
	for (let e = 0; e < n.length; e++) {
		let t = n[e];
		if (r !== void 0 && r(t)) continue;
		let a = t.getAttribute("_hk");
		i.has(a) || i.set(a, t);
	}
}
function qp() {
	return $.getNextContextId();
}
function Jp(e) {
	return V(Pe(), () => Yp(e));
}
function Yp(e) {
	let t = document.createTextNode(""), n = document.createTextNode(""), r = document.createTextNode(""), i = () => e.mount || document.body, a = Q(() => [n, e.children], {
		ssrSource: "client",
		loadingValue: void 0
	});
	return Dd(() => [
		i(),
		a(),
		S()
	], ([, e, a]) => {
		let o = z(i);
		o.appendChild(r);
		let s = V(a, () => Ed((n) => (wp(o, e, r, void 0, { host: () => t.parentNode }), n)));
		return () => {
			s();
			let e = n;
			for (; e;) {
				let t = e.nextSibling;
				if (o.removeChild(e), e === r) break;
				e = t;
			}
		};
	}, {
		schedule: !0,
		ssrSource: "client"
	}), Od(i, () => {
		let e = z(i), n = Hf(t);
		if (n && !n.contains(e)) return Rf(e, n), () => zf(e, n);
	}, { ssrSource: "client" }), $.hydrating ? Q(() => t, {
		ssrSource: "client",
		loadingValue: void 0
	}) : t;
}
function Xp(e, t, n) {
	e().then((e) => t(() => n ? e[n] : e.default));
}
function Zp(e, t = {}, n) {
	let [r, i] = Sd(), a = !t.lazy;
	return a && Xp(e, i, t.export), (n) => {
		let o, s, c = Xl(n, "fallback");
		if (a || (a = !0, Xp(e, i, t.export)), (o = z(r)) && !$.hydrating) return o(c);
		let [l, u] = Sd(!$.hydrating), d = Q(() => (o = r(), s = l(), z(() => o && s ? o(c) : n.fallback))), f = $.onHydrationEnd, p = () => u(!0);
		return f ? f(p) : queueMicrotask(p), d;
	};
}
var Qp = "modulepreload", $p = function(e, t) {
	return new URL(e, t).href;
}, em = {}, tm = function(e) {
	return e.pathname.endsWith(".css");
}, nm = function(e, t, n) {
	if (t in e) return e[t];
	let r = n();
	if (!r) {
		e[t] = void 0;
		return;
	}
	let i = r.then(() => {
		e[t] = void 0;
	}, (n) => {
		throw e[t] = void 0, n;
	});
	return e[t] = i, i;
}, rm = function(e, t, n) {
	let r = Promise.resolve();
	if (t && t.length > 0) {
		let e = function(e) {
			return Promise.all(e.map((e) => Promise.resolve(e).then((e) => ({
				status: "fulfilled",
				value: e
			}), (e) => ({
				status: "rejected",
				reason: e
			}))));
		}, i = function(e) {
			return new URL(e, import.meta.url);
		}, a, o = document.querySelector("meta[property=csp-nonce]"), s = o?.nonce || o?.getAttribute("nonce");
		r = e(t.map((e) => {
			e = $p(e, n);
			let t = i(e), r = tm(t);
			return nm(em, t.href, () => {
				if (a === void 0) {
					a = {
						all: new Set(),
						styles: new Set()
					};
					let e = document.getElementsByTagName("link");
					for (let t = e.length - 1; t >= 0; t--) {
						let n = e[t];
						a.all.add(n.href), n.rel === "stylesheet" && a.styles.add(n.href);
					}
				}
				if ((r ? a.styles : a.all).has(t.href)) return;
				let e = document.createElement("link");
				if (e.rel = r ? "stylesheet" : Qp, r || (e.as = "script"), e.crossOrigin = "", e.href = t.href, s && e.setAttribute("nonce", s), document.head.appendChild(e), r) return new Promise((n, r) => {
					let i = (a) => {
						e.removeEventListener("load", i), e.removeEventListener("error", i), a.type === "error" ? r(Error(`Unable to preload CSS for ${t}`)) : n(a);
					};
					e.addEventListener("load", i), e.addEventListener("error", i);
				});
			});
		}).filter((e) => e !== void 0));
	}
	function i(e) {
		let t = new Event("vite:preloadError", { cancelable: !0 });
		if (t.payload = e, window.dispatchEvent(t), !t.defaultPrevented) throw e;
	}
	return r.then((t) => {
		for (let e of t || []) e.status === "rejected" && i(e.reason);
		return e().catch(i);
	});
}, im = /^(?:[a-z0-9]+:)?\/\//i, am = /^\/+|(\/)\/+$/g, om = "http://sr";
function sm(e, t = !1) {
	let n = e.replace(am, "$1");
	return n ? t || /^[?#]/.test(n) ? n : "/" + n : "";
}
var cm = (e) => {
	let t = sm(e.split(/[?#]/, 1)[0]);
	return new URL(om + t).pathname.toLowerCase().replace(/\/$/, "");
};
function lm(e, t) {
	let n = t.toLowerCase().replace(/\/+$/, ""), r = e.split(/[?#]/, 1)[0].toLowerCase();
	return !n || !r || r === n || r.startsWith(n + "/");
}
var um = (e) => {
	let t = new URLSearchParams(e);
	return t.sort(), t.toString();
};
function dm({ pathname: e, search: t }, n, r) {
	let i = cm(e), a = cm(n);
	return (e, n = e === void 0 ? "" : cm(e)) => {
		if (e === void 0) return {
			active: !1,
			current: !1
		};
		if (i !== n) return {
			active: !r && n !== "" && n !== a && i.startsWith(n + "/"),
			current: !1
		};
		let o = e.split("#", 1)[0], s = o.indexOf("?");
		return {
			active: !0,
			current: um(t) === um(s < 0 ? "" : o.slice(s))
		};
	};
}
function fm(e, t, n) {
	if (im.test(t)) return;
	let r = sm(e), i = n && sm(n), a = t.startsWith("/") ? "" : i ? i.toLowerCase().indexOf(r.toLowerCase()) === 0 ? i : r + i : r;
	return (a || "/") + sm(t, !a);
}
function pm(e, t) {
	if (e == null) throw Error(t);
	return e;
}
function mm(e, t) {
	return sm(e).replace(/\/*(\*.*)?$/g, "") + sm(t);
}
function hm(e, t) {
	let n = e["~standard"].validate(t);
	if (n instanceof Promise) throw Error("Async Standard Schema validation is not supported for search params");
	return n;
}
function gm(e) {
	let t = Object.create(null);
	return e.searchParams.forEach((e, n) => {
		n in t ? Array.isArray(t[n]) ? t[n].push(e) : t[n] = [t[n], e] : t[n] = e;
	}), { ...t };
}
function _m(e, t, n) {
	let [r, i] = e.split("/*", 2), a = r.split("/").filter(Boolean), o = a.length;
	return (e) => {
		let r = e.split("/");
		if (r[0] === "" && r.shift(), r.length && r[r.length - 1] === "" && r.pop(), r.includes("")) return null;
		let s = r.length - o;
		if (s < 0 || s > 0 && i === void 0 && !t) return null;
		let c = {
			path: o ? "" : "/",
			params: {}
		}, l = n;
		for (let e = 0; e < o; e++) {
			let t = a[e], n = t[0] === ":", i = n ? r[e] : r[e].toLowerCase(), o = n ? t.slice(1) : t.toLowerCase(), s;
			if (n && ym(s = vm(i), l?.[o])) c.params[o] = s;
			else if (n || !ym(i, o)) return null;
			c.path += `/${i}`;
		}
		if (i) {
			let e = s ? r.slice(-s).map(vm).join("/") : "";
			if (ym(e, l?.[i])) c.params[i] = e;
			else return null;
		}
		return c;
	};
}
var vm = (e) => {
	try {
		return decodeURIComponent(e);
	} catch {
		return e;
	}
}, ym = (e, t) => t === void 0 || (typeof t == "function" ? t(e) : Array.isArray(t) ? t.includes(e) : t instanceof RegExp ? t.test(e) : t === e);
function bm(e) {
	let [t, n] = e.pattern.split("/*", 2), r = t.split("/").filter(Boolean);
	return r.reduce((e, t) => e + (t.startsWith(":") ? 2 : 3), r.length - (n === void 0 ? 0 : 1));
}
function xm(e) {
	let t = new Map(), n = S();
	return new Proxy({}, {
		get(r, i) {
			return t.has(i) || V(n, () => t.set(i, Q(() => e()[i]))), t.get(i)();
		},
		getOwnPropertyDescriptor() {
			return {
				enumerable: !0,
				configurable: !0
			};
		},
		ownKeys() {
			return Reflect.ownKeys(e());
		},
		has(t, n) {
			return n in e();
		}
	});
}
function Sm(e, t) {
	let n = new URLSearchParams(e);
	Object.entries(t).forEach(([e, t]) => {
		t == null || t === "" || t instanceof Array && !t.length ? n.delete(e) : t instanceof Array ? (n.delete(e), t.forEach((t) => {
			n.append(e, String(t));
		})) : n.set(e, String(t));
	});
	let r = n.toString();
	return r ? `?${r}` : "";
}
function Cm(e) {
	let t = /(\/?\:[^\/]+)\?/.exec(e);
	if (!t) return [e];
	let n = e.slice(0, t.index), r = e.slice(t.index + t[0].length), i = [n, n += t[1]];
	for (; t = /^(\/\:[^\/]+)\?/.exec(r);) i.push(n += t[1]), r = r.slice(t[0].length);
	return Cm(r).reduce((e, t) => [...e, ...i.map((e) => e + t)], []);
}
var wm;
function Tm(e, t, n) {
	let r = e.base.path(), i = n && n(e, r), a = jf(), o = new WeakMap(), s = new Set();
	function c(e) {
		return e.namespaceURI === "http://www.w3.org/2000/svg";
	}
	function l(e) {
		if (t && !e.hasAttribute("link")) return;
		let n = c(e);
		return Em({
			href: n ? e.href.baseVal : e.getAttribute("href"),
			target: n ? e.target.baseVal : e.target,
			rel: e.getAttribute("rel"),
			download: e.hasAttribute("download"),
			link: !0
		}, !1, document.baseURI, window.location.origin, r);
	}
	let u = Dm(e, r);
	function d(t) {
		e.location;
		let n = i && i.track(), r = l(t), a = r && r.pathname + r.search, { active: o, current: s } = u(a);
		return {
			active: o,
			pending: !!n && i.pending(a),
			current: s
		};
	}
	function f(e, t, { active: n, pending: r, current: a }) {
		n ? e.setAttribute("data-active", "") : e.removeAttribute("data-active"), i && (r ? e.setAttribute("data-pending", "") : e.removeAttribute("data-pending"));
		let o = e.getAttribute("aria-current");
		t.owned && o !== null && o !== "page" ? t.owned = !1 : a ? o === null && (e.setAttribute("aria-current", "page"), t.owned = !0) : t.owned &&= (o !== null && e.removeAttribute("aria-current"), !1);
	}
	let p = (e, t) => z(() => f(e, t, d(e)));
	Dd(() => (e.location.pathname, e.location.search, i && i.track()), () => s.forEach((e) => p(e, o.get(e))), { transparent: !0 }), Ma(Yf((e) => {
		let t = e.nodeName.toUpperCase();
		if (t === "FORM") return wm;
		if (t !== "A") return;
		let n = e, r = o.get(n);
		if (r) return p(n, r);
		let i = a && yu(), c = { owned: (i || a && n.isConnected) && n.getAttribute("aria-current") === "page" && n.hasAttribute("data-active") };
		o.set(n, c), S() && (s.add(n), Ma(() => s.delete(n))), (!i || !c.owned && n.getAttribute("aria-current") !== null) && p(n, c);
	}));
}
function Em(e, t, n, r, i) {
	if (t && !e.link || e.target || !e.href || e.download || e.rel && e.rel.split(/\s+/).includes("external")) return;
	let a;
	if (!a) {
		let t;
		try {
			t = new URL(e.href, n);
		} catch {
			return;
		}
		if (t.origin !== r) return;
		a = t;
	}
	if (lm(a.pathname, i)) return a;
}
function Dm(e, t) {
	let n, r;
	return (i, a) => {
		let o = e.location, s = o.pathname + o.search;
		return s !== n && (n = s, r = dm(o, t)), r(i, a);
	};
}
var Om;
function km(e) {
	Om = e;
}
function Am({ preload: e, explicitLinks: t = !1, actionBase: n = "/_server" } = {}) {
	return (r) => {
		let i = r.base.path(), a = r.navigatorFactory(r.base);
		function o(e) {
			return e.namespaceURI === "http://www.w3.org/2000/svg";
		}
		function s(e) {
			if (!(e.defaultPrevented || e.button !== 0 || e.metaKey || e.altKey || e.ctrlKey || e.shiftKey)) return c(e);
		}
		function c(e) {
			let t = e.composedPath().find((e) => e instanceof Node && e.nodeName.toUpperCase() === "A"), n = t && l(t);
			return n && [t, n];
		}
		function l(e) {
			if (t && !e.hasAttribute("link")) return;
			let n = o(e), r = n ? e.href.baseVal : e.href;
			if ((n ? e.target.baseVal : e.target) || !r && !e.hasAttribute("state")) return;
			let a = (e.getAttribute("rel") || "").split(/\s+/);
			if (e.hasAttribute("download") || a.includes("external")) return;
			let s = new URL(r, document.baseURI);
			if ((s.protocol === "https:" || s.protocol === "http:") && s.origin === window.location.origin && lm(s.pathname, i)) return s;
		}
		function u(e) {
			let t = s(e);
			if (!t) return;
			let [n, i] = t, o = r.parsePath(i.pathname + i.search + i.hash), c = n.getAttribute("state");
			e.preventDefault(), Vf(e, () => a(o, {
				resolve: !1,
				replace: n.hasAttribute("replace"),
				scroll: !n.hasAttribute("noscroll"),
				state: c ? JSON.parse(c) : void 0
			}));
		}
		function d(e) {
			if (e.defaultPrevented) return;
			let t = e.target, i = e.submitter && e.submitter.hasAttribute("formaction") ? e.submitter.getAttribute("formaction") : t.getAttribute("action");
			if (!i || i.startsWith("https://action/")) return;
			let a = new URL(i, document.baseURI);
			r.parsePath(a.pathname + a.search).startsWith(n) && t.method.toUpperCase();
		}
		let f = (e) => Vf(e, () => d(e));
		Ff(["click", "submit"]), document.addEventListener("click", u), document.addEventListener("submit", f), Ma(() => {
			document.removeEventListener("click", u), document.removeEventListener("submit", f);
		}), e && e !== !0 && [].concat(e).forEach((e) => e({
			anchor: c,
			url: l,
			preload: (e, t) => Om(r, e, t)
		}));
	};
}
var jm = (e) => String(e).split("/").map(encodeURIComponent).join("/"), Mm = Symbol.for("solid.Href");
function Nm(e = (e) => e, t = "") {
	let n = (t, n = "") => e(t || "/") + n;
	function r(e) {
		return new Proxy((...t) => {
			let i = e;
			for (let e = 0; e < t.length; e++) {
				let r = t[e];
				if (typeof r == "object" && r) {
					let a = typeof t[e + 1] == "string" ? `#${t[e + 1]}` : "";
					return n(i, Sm("", r) + a);
				}
				i += `/${jm(r)}`;
			}
			return t.length ? r(i) : n(i);
		}, { get(t, i) {
			return i === "toString" || i === Symbol.toPrimitive ? () => n(e) : typeof i == "symbol" ? i === Mm ? e || "/" : void 0 : r(`${e}/${i}`);
		} });
	}
	return r(sm(t));
}
var Pm = Symbol("solid-router.serverRoute");
function Fm(e) {
	return e?.[Pm];
}
function Im(e, t, n) {
	let r = e.key?.search;
	if (r) {
		let e = { ...n }, i = hm(r, e);
		return {
			params: { ...t },
			search: i.issues ? e : i.value
		};
	}
	return { params: { ...t } };
}
var Lm = (e, t) => e === t || !!e && !!t && typeof e == "object" && typeof t == "object" && Object.keys(e).length === Object.keys(t).length && Object.keys(e).every((n) => e[n] === t[n]);
function Rm(e, t) {
	return Lm(e.params, t.params) && Lm(e.search, t.search);
}
var zm = new WeakMap();
function Bm(t) {
	let n = zm.get(t);
	if (!n) {
		let { location: r, matches: i, _source: a } = t, o = V(t._owner, () => Q(() => Yi(() => {
			try {
				i();
			} catch (t) {
				if (t instanceof e) throw t;
			}
			r.search, r.hash;
		}), { transparent: !0 }));
		n = () => o() || Yi(a), zm.set(t, n);
	}
	return n;
}
var Vm = 100;
function Hm(e, t) {
	let n = typeof t.value == "function" ? t.value(e) : t.value;
	if (!(n === void 0 || n === e.value && t.state === e.state)) return {
		...t,
		value: n
	};
}
var Um = Ql(), Wm = Ql();
function Gm(e) {
	try {
		return $l(e);
	} catch {
		return;
	}
}
var Km = () => pm($l(Um), "<A> and 'use' router primitives can be only used inside a Route."), qm = () => Gm(Wm) || Km().base, Jm = () => Km().navigatorFactory(), Ym = () => Km().location, Xm = () => Bm(Km());
function Zm(e) {
	return qm().params;
}
function Qm(e) {
	let t = Km(), n = t.location, r = Jm();
	return [e ? xm(Q(() => {
		let e = { ...n.query }, r;
		for (let n of t.matches()) {
			let t = n.route.key.search;
			if (!t) continue;
			let i = hm(t, e);
			i.issues || (r = Object.assign(r || { ...e }, i.value));
		}
		return r || e;
	})) : n.query, (e, t) => {
		r((t) => {
			let n = new URL(t.value[0] === "/" ? om + t.value : t.value, om);
			return n.pathname + Sm(n.search, e) + n.hash;
		}, {
			scroll: !1,
			resolve: !1,
			...t
		});
	}];
}
var $m = (e) => encodeURIComponent(e).replace(/%(2B|40|3A|24|26|2C|3B|3D)/g, (e) => decodeURIComponent(e)), eh = new WeakMap(), th = 0, [nh, rh] = Sd(0);
function ih() {
	return nh();
}
function ah(e) {
	let t = eh.get(e);
	return t || eh.set(e, t = { thunk: e }), t;
}
function oh(e) {
	if (e.resolved) return e.resolved;
	if (e.error !== void 0) throw e.sweep || (e.sweep = !0, queueMicrotask(() => e.error = e.sweep = void 0)), e.error;
	return e.promise ||= Promise.resolve(e.thunk()).then((t) => (e.resolved = Array.isArray(t) ? t : t.default || t.routes || [], th++, rh(th), e.resolved), (t) => {
		throw e.error = t ?? Error(), e.sweep = !0, queueMicrotask(() => e.error = e.sweep = void 0), e.promise = void 0, t;
	});
}
function sh(e) {
	let t = [];
	for (let n of e) n.route.lazy && !n.route.lazy.resolved && t.push(n.route.lazy);
	return t;
}
function ch(e, t) {
	let n = e + "/*";
	return {
		key: t,
		originalPath: "*",
		pattern: n,
		matcher: _m(n),
		lazy: t
	};
}
function lh(e, t = "") {
	let { component: n, preload: r, children: i, info: a } = e, o = !i || Array.isArray(i) && !i.length, s = {
		key: e,
		component: n,
		preload: r,
		info: a
	};
	return dh(e.path).reduce((n, r) => {
		for (let i of Cm(r)) {
			let a = mm(t, i), c = o ? a : a.split("/*", 1)[0];
			c = c.split("/").map((e) => /^[:*]/.test(e) ? e : $m(e)).join("/"), n.push({
				...s,
				originalPath: r,
				pattern: c,
				matcher: _m(c, !o, e.matchFilters)
			});
		}
		return n;
	}, []);
}
function uh(e, t = 0) {
	return {
		routes: e,
		score: bm(e[e.length - 1]) * 1e4 - t,
		matcher(t) {
			let n = [];
			for (let r = e.length - 1; r >= 0; r--) {
				let i = e[r], a = i.matcher(t);
				if (!a) return null;
				n.unshift({
					...a,
					route: i
				});
			}
			return n;
		}
	};
}
function dh(e) {
	return Array.isArray(e) ? e : [e];
}
function fh(e, t = "", n = [], r = []) {
	let i = dh(e);
	for (let e = 0, a = i.length; e < a; e++) {
		let a = i[e];
		if (a && typeof a == "object") {
			a.path === void 0 && (a.path = "");
			let e = lh(a, t);
			for (let t of e) {
				n.push(t);
				let e = a.children;
				if (typeof e == "function") {
					let i = ah(e);
					if (i.resolved) e = i.resolved;
					else {
						n.push(ch(t.pattern, i)), r.push(uh([...n], r.length)), n.pop(), n.pop();
						continue;
					}
				}
				let i = Array.isArray(e) && e.length === 0;
				if (e && !i) fh(e, t.pattern, n, r);
				else {
					let e = uh([...n], r.length);
					r.push(e);
				}
				n.pop();
			}
		}
	}
	return n.length ? r : r.sort((e, t) => t.score - e.score);
}
function ph(e, t) {
	for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n].matcher(t);
		if (r) return r;
	}
	return [];
}
function mh(e) {
	let t = {};
	for (let n = 0; n < e.length; n++) Object.assign(t, e[n].params);
	return t;
}
function hh(e, t, n) {
	let r = Q((t = new URL(om)) => {
		let n = e();
		try {
			return new URL(n[0] === "/" ? om + n : n, om);
		} catch {
			return t;
		}
	}, { equals: (e, t) => e.href === t.href }), i = Q(() => r().pathname), a = Q(() => r().search), o = Q(() => r().hash), s = Q(() => gm(new URL(a(), om)));
	return {
		get pathname() {
			return i();
		},
		get search() {
			return a();
		},
		get hash() {
			return o();
		},
		get state() {
			return t();
		},
		get key() {
			return "";
		},
		query: n ? n(s) : xm(s)
	};
}
var gh;
function _h() {
	return gh || Gm(Um)?.intent?.();
}
function vh(e) {
	let t = gh;
	return gh = e, t;
}
var yh = !1;
function bh() {
	return yh;
}
function xh(e) {
	yh = e;
}
function Sh(e, t, n, r = {}) {
	let { signal: [i, a], utils: o = {} } = e, s = o.parsePath || ((e) => e), c = o.renderPath || ((e) => e), l = o.beforeLeave || {}, u = fm("", r.base || ""), d = z(i);
	if (u === void 0) throw Error(`${u} is not a valid base path`);
	u && !d.value && a({
		value: u,
		replace: !0,
		scroll: !1,
		_navigation: 1
	});
	let f = d, p = hh(() => (f = i()).value, () => i().state, o.queryWrapper), m, h = S(), g = new WeakMap(), _ = (e) => {
		let t = g.get(e);
		return t || (t = V(h, () => Q(() => {
			let t = oh(e);
			return t instanceof Promise ? t.then(() => void 0) : void 0;
		}, { transparent: !0 })), g.set(e, t)), t();
	}, ee = (e) => ph(t(), r.transformUrl ? r.transformUrl(e) : e), v = Q(() => {
		let e = ee(p.pathname), t = sh(e);
		if (t.length) for (let e of t) _(e);
		return e;
	}, void 0), te = () => f, ne = (t) => t._navigation !== void 0 && !!e.settled && !e.settled(t), re = () => {
		let e = te();
		if (!ne(e)) return;
		let t = e._navigation;
		return t === -1 ? "native" : t && t > 0 ? "navigate" : void 0;
	}, ie = () => mh(v()), ae = o.paramsWrapper ? (e) => o.paramsWrapper(e, t) : (e) => xm(e), oe = ae(ie), se = {
		pattern: u,
		params: oe,
		path: () => u,
		outlet: () => null,
		resolvePath(e) {
			return fm(u, e);
		}
	};
	return {
		base: se,
		location: p,
		params: oe,
		wrapParams: ae,
		intent: re,
		_source: i,
		_owner: h,
		_routeOwner: n,
		_match: ee,
		renderPath: c,
		parsePath: s,
		navigatorFactory: le,
		matches: v,
		beforeLeave: l,
		singleFlight: r.singleFlight === void 0 || r.singleFlight,
		get submissions() {
			return m ||= Sd([], { ownedWrite: !0 });
		}
	};
	function ce(e, t, n) {
		z(() => {
			if (typeof t == "number") {
				t && o.go && o.go(t);
				return;
			}
			let { replace: r, resolve: i, scroll: c, state: d } = {
				replace: !1,
				resolve: !0,
				scroll: !0,
				...n
			}, f = (t) => {
				if (t[0] === "#" && (t = s(t)), !i) return fm((!t || t[0] === "?") && p.pathname || "", t);
				if (t[0] === "/") return e.resolvePath(t);
				let n = new URL(t, om + p.pathname + p.search + p.hash);
				return n.origin === "http://sr" ? n.pathname + n.search + n.hash : void 0;
			}, m = (e) => Error(`Path '${e}' is not a routable path`), h = te(), g, _, ee = typeof t == "string" ? void 0 : t[Mm];
			if (ee === void 0 && typeof t == "function") {
				let e = t;
				g = (t) => {
					let n = e(t), r = f(n);
					if (r === void 0) throw m(n);
					return r;
				}, _ = g(h);
			} else if (typeof t != "string" && (t = ee || t.toString()), _ = f(t), _ === void 0) throw m(t);
			let v = h._navigation !== void 0 && h._navigation > 0 && ne(h) ? h._navigation : 0;
			if (v >= Vm) throw Error("Too many redirects");
			lm(_, u) ? (!l.current || l.current.confirm(_, n)) && V(null, () => a({
				value: g || _,
				state: d,
				replace: v ? h.replace : r,
				scroll: v ? h.scroll : c,
				_navigation: v + 1
			})) : window.location.href = _;
		});
	}
	function le(e) {
		return e = e || Gm(Wm) || se, ((t, n) => ce(e, t, n));
	}
}
function Ch(e, t, n, r, i = () => [r()]) {
	let { base: a, location: o, wrapParams: s } = e, { pattern: c, component: l, preload: u } = r().route, d = Q(() => r().path), f = s(() => mh(i()));
	l?.preload?.();
	let p = yh;
	yh = !0;
	let m;
	try {
		m = u ? u({
			params: f,
			location: o,
			intent: e.intent?.() || "initial"
		}) : void 0;
	} finally {
		yh = p;
	}
	return {
		parent: t,
		pattern: c,
		params: f,
		path: d,
		outlet: () => {
			if (!l) return n();
			let e = {
				params: f,
				location: o,
				data: m,
				get children() {
					return n();
				}
			}, t = Fm(l);
			if (t) {
				let n = Q(() => Im(r().route, r().params, o.query), { equals: Rm });
				return t.render(n, e);
			}
			return tf(l, e);
		},
		resolvePath(e) {
			return fm(a.path(), e, d());
		}
	};
}
function wh(e) {
	let t = e.routerState.location, n = e.routerState.params, r = Q(() => e.preload && z(() => {
		xh(!0);
		try {
			return e.preload({
				params: n,
				location: t,
				intent: _h() || "initial"
			});
		} finally {
			xh(!1);
		}
	})), i = e.root;
	return i ? tf(i, {
		params: n,
		location: t,
		get data() {
			return r();
		},
		get children() {
			return e.children;
		}
	}) : e.children;
}
function Th(e) {
	let t = [], n, r;
	Ma(() => t.forEach((e) => e()));
	let i = Ed(() => S()), a = Q((o) => {
		let s = e.routerState.matches(), c = r, l = c && s.length === c.length, u = [];
		for (let n = 0, r = s.length; n < r; n++) {
			let r = c && c[n], d = s[n];
			o && r && d.route.key === r.route.key ? u[n] = o[n] : (l = !1, t[n]?.(), V(i, () => Ed((r) => {
				t[n] = r;
				let i = d.route.key, o = Q((t) => {
					let r = e.routerState.matches(), a = r[n];
					return a && a.route.key === i ? r : t || s;
				});
				u[n] = Ch(e.routerState, u[n - 1] || e.routerState.base, Eh(() => a()?.[n + 1]), () => o()[n], o);
			})));
		}
		return t.splice(s.length).forEach((e) => e()), o && l ? (r = s, o) : (n = u[0], r = s, u);
	});
	return Sf(Eh(() => a() && n));
}
var Eh = (e) => () => tf(cf, {
	get when() {
		return e();
	},
	keyed: !0,
	children: (e) => tf(Wm, {
		value: e,
		get children() {
			return e.outlet();
		}
	})
});
function Dh(e, t, n) {
	return e.addEventListener(t, n), () => e.removeEventListener(t, n);
}
var Oh;
function kh() {
	let e = window.history, t = e.state?._depth;
	t ?? (t = Oh == null ? e.length - 1 : Oh + 1, e.replaceState({
		...e.state,
		_depth: t
	}, "")), Oh = e.state?._depth ?? t;
}
function Ah(e) {
	return {
		...e,
		_depth: window.history.state && window.history.state._depth
	};
}
function jh(e) {
	return {
		...e,
		_depth: (Oh ?? window.history.length - 1) + 1
	};
}
function Mh(e, t) {
	let n = !1;
	return () => {
		let r = Oh;
		kh();
		let i = r == null ? null : Oh - r;
		n ? n = !1 : i && t(i) ? (n = !0, window.history.go(-i)) : e();
	};
}
function Nh(e, t) {
	let n = e && document.getElementById(e);
	n ? n.scrollIntoView() : t && window.scrollTo(0, 0);
}
function Ph() {
	let e = () => {
		let e = window.history.state;
		return {
			value: window.location.pathname + window.location.search + window.location.hash,
			state: e && e._depth && Object.keys(e).length === 1 ? void 0 : e
		};
	}, t = {};
	return kh(), {
		get: e,
		set({ value: e, replace: t, scroll: n, state: r }) {
			t ? window.history.replaceState(Ah(r), "", e) : window.history.pushState(jh(r), "", e), Nh(decodeURIComponent(window.location.hash.slice(1)), n), kh();
		},
		init: (n) => Dh(window, "popstate", Mh(n, (n) => {
			let r = t.current;
			if (!r) return !1;
			if (n) return !r.confirm(n);
			{
				let t = e();
				return !r.confirm(t.value, { state: t.state });
			}
		})),
		utils: {
			go: (e) => window.history.go(e),
			beforeLeave: t
		}
	};
}
function Fh(e) {
	let t = e.replace(/^.*?#/, "");
	if (!t.startsWith("/")) {
		let [, e = "/"] = window.location.hash.split("#", 2);
		return `${e}#${t}`;
	}
	return t;
}
function Ih() {
	let e = () => window.location.hash.slice(1), t = {};
	return kh(), {
		get: e,
		set({ value: e, replace: t, scroll: n, state: r }) {
			t ? window.history.replaceState(Ah(r), "", "#" + e) : window.history.pushState(jh(r), "", "#" + e);
			let i = e.indexOf("#");
			Nh(i >= 0 ? e.slice(i + 1) : "", n), kh();
		},
		init: (n) => Dh(window, "hashchange", Mh(n, (n) => {
			let r = t.current;
			return !!r && !r.confirm(n && n < 0 ? n : e());
		})),
		utils: {
			go: (e) => window.history.go(e),
			renderPath: (e) => `#${e}`,
			parsePath: Fh,
			beforeLeave: t
		}
	};
}
var Lh = "solid-router:scroll", Rh = "solid-router:scroll-auto";
function zh(e) {
	let t = window.history;
	kh();
	let n = () => window.history.state && window.history.state._depth, r = {}, i = {};
	try {
		r = JSON.parse(sessionStorage.getItem(Lh)) || {}, i = JSON.parse(sessionStorage.getItem(Rh)) || {};
	} catch {}
	let a = () => {
		t.scrollRestoration = "manual";
		let e = n();
		e != null && delete i[e];
	}, o = n(), s = !!e && (t.scrollRestoration === "auto" || o != null && !!i[o]);
	s || a();
	let c = () => {
		s && (s = !1, a());
	}, l, u = !1, d, f = [
		Dh(window, "scroll", () => {
			let e = n();
			e != null && (r[e] = window.scrollY), u || (d = void 0);
		}),
		Dh(window, "pagehide", () => {
			t.scrollRestoration = "auto";
			let e = n();
			e != null && (i[e] = 1);
			try {
				sessionStorage.setItem(Lh, JSON.stringify(r)), sessionStorage.setItem(Rh, JSON.stringify(i));
			} catch {}
		}),
		Dh(window, "pageshow", (e) => {
			e.persisted && a();
		}),
		Dh(window, "load", () => s && (l = setTimeout(c))),
		() => clearTimeout(l)
	], p = () => {
		if (d == null) return;
		let e = r[d];
		d = void 0, e != null && (u = !0, window.scrollTo(0, e), u = !1);
	};
	return {
		onPop() {
			c(), d = n(), V(null, () => Ba(p));
		},
		settled: () => p(),
		beforeWrite: c,
		onPush() {
			let e = n();
			if (e != null) {
				for (let t in r) +t >= e && delete r[t];
				for (let t in i) +t >= e && delete i[t];
			}
		},
		create() {
			if (Ma(() => f.forEach((e) => e())), s) {
				document.readyState === "complete" && c();
				return;
			}
			let [e] = performance.getEntriesByType?.("navigation");
			e && e.type !== "navigate" && (d = n());
		}
	};
}
function Bh(e, t) {
	return {
		...e,
		set(n) {
			t.beforeWrite(), e.set(n), n.replace || t.onPush();
		},
		init: e.init && ((n) => e.init((e) => {
			t.onPop(), n(e);
		}))
	};
}
function Vh(e, t) {
	let n = !1, r = new WeakSet(), i = (e) => typeof e == "string" ? { value: e } : e, [a, o] = Sd(i(e.get()), {
		equals: (e, t) => e.value === t.value && e.state === t.state && e._navigation === t._navigation,
		ownedWrite: !0
	}), s = [a, (t) => {
		let i;
		z(a).value, (() => {
			if (o((e) => (i = Hm(e, t)) || e), i && i._navigation) {
				let t = i;
				V(null, () => Ba(() => {
					if (r.add(t), !(t._navigation < 0 || a() !== t)) {
						n = !0;
						try {
							e.set(t);
						} finally {
							n = !1;
						}
					}
				}));
			}
		})();
	}];
	return e.init && Ma(e.init((t = e.get()) => {
		n || s[1]({
			...i(t),
			_navigation: -1
		});
	})), {
		signal: s,
		settled: (e) => r.has(e),
		utils: e.utils
	};
}
function Hh(e) {
	let t = (e.base || "").replace(/\/+$/, ""), n, r = -1, i = () => {
		let i = ih();
		return n && r === i || (n = fh(e.routes, t), r = i), n;
	}, a = e.history && e.history.utils && e.history.utils.renderPath || void 0, o = (t) => ph(i(), e.transformUrl ? e.transformUrl(t) : t), s = (e) => typeof e == "string" ? new URL(e, om).pathname : e[Mm];
	function c(n) {
		let r = z(() => n.children), a, s = e.history;
		(e.scrollRestoration ?? !s) && (a = zh(yu()), s = Bh(s || Ph(), a));
		let c = Vh(s || Ph(), o), l, u = Sh(c, i, () => l, {
			base: t,
			singleFlight: e.singleFlight,
			transformUrl: e.transformUrl
		});
		return Am({
			preload: e.preloadLinks,
			explicitLinks: e.explicitLinks,
			actionBase: e.actionBase
		})(u), Tm(u, e.explicitLinks, e.links), a && a.create(), Ba(() => a && a.settled()), tf(Um, {
			value: u,
			get children() {
				return tf(wh, {
					routerState: u,
					root: r,
					get preload() {
						return e.preload;
					},
					get children() {
						return [Sf(() => (l = S()) && null), tf(Th, {
							routerState: u,
							branches: i
						})];
					}
				});
			}
		});
	}
	let l = Object.assign(c, {
		routes: e.routes,
		config: e,
		match(e) {
			return o(s(e)).map(({ route: e, path: t, params: n }) => ({
				path: e.originalPath,
				pattern: e.pattern,
				match: t,
				params: n,
				info: e.info
			}));
		},
		keysFor(e) {
			let t = [];
			for (let { route: n } of o(s(e))) {
				let e = Fm(n.component)?.call?.key;
				typeof e == "string" && e && !t.includes(e) && t.push(e);
			}
			return t;
		}
	}), u;
	return Object.defineProperty(l, "paths", { get: () => u ||= Nm(a, t) }), l;
}
function Uh() {
	let e = new Set();
	function t(t) {
		return e.add(t), () => e.delete(t);
	}
	let n = !1;
	function r(t, r) {
		if (n) return !(n = !1);
		let i = {
			to: t,
			options: r,
			defaultPrevented: !1,
			preventDefault: () => i.defaultPrevented = !0
		};
		for (let a of e) a.listener({
			to: t,
			options: r,
			get defaultPrevented() {
				return i.defaultPrevented;
			},
			preventDefault: i.preventDefault,
			from: a.location,
			retry: (e) => {
				e && (n = !0), a.navigate(t, {
					...r,
					resolve: !1
				});
			}
		});
		return !i.defaultPrevented;
	}
	return {
		subscribe: t,
		confirm: r
	};
}
var Wh = (e) => {
	let t = Km().beforeLeave;
	Ma((t.current ||= Uh()).subscribe({
		listener: e,
		location: Ym(),
		navigate: Jm()
	}));
};
function Gh(e, t, n) {
	let r = e._match(t.pathname), i = r.find((e) => e.route.lazy && !e.route.lazy.resolved);
	if (i) try {
		oh(i.route.lazy).then(() => Gh(e, t, n), () => {});
	} catch {}
	let a;
	try {
		a = z(e.matches);
	} catch {}
	let { location: o } = e, s = gm(t), c = (e, t, n, r) => {
		let i = Im(r, e, t);
		return i.search === void 0 && (i.search = n), i;
	}, l = vh("preload"), u = bh();
	try {
		for (let i in r) {
			let { route: l, params: d } = r[i], { preload: f, component: p } = l;
			p?.preload?.();
			let m = a && a[i], h = m && m.route.key === l.key && Rm(c(d, s, t.search, l), c(m.params, o.query, o.search, l));
			xh(!0), n && !h && V(e._routeOwner(), () => {
				let e = Fm(p);
				e && e.call(Im(l, d, s)), f && f({
					params: d,
					location: {
						pathname: t.pathname,
						search: t.search,
						hash: t.hash,
						query: s,
						state: null,
						key: ""
					},
					intent: "preload"
				});
			}), xh(u);
		}
	} finally {
		xh(u), vh(l);
	}
}
var Kh = ({ delay: e = 20, data: t = !0 } = {}) => (n) => {
	let r, i;
	km(Gh);
	let a = (a) => {
		let o = a.type === "mousemove";
		o && clearTimeout(r);
		let s = n.anchor(a), c = s && s[0].getAttribute("preload") !== "false" ? s : void 0;
		if (!c) return i = void 0;
		let [l, u] = c;
		if (i !== l) {
			if (!o) return clearTimeout(r), i = l, n.preload(u, t);
			r = setTimeout(() => {
				n.preload(u, t), i = l;
			}, e);
		}
	}, o = { passive: !0 };
	document.addEventListener("focusin", a, o), document.addEventListener("touchstart", a, o), document.addEventListener("mousemove", a, o), Ma(() => {
		clearTimeout(r), document.removeEventListener("focusin", a), document.removeEventListener("touchstart", a), document.removeEventListener("mousemove", a);
	});
};
export { Xl as $, Gf as A, lf as B, Sf as C, Ap as D, Mf as E, df as F, Q as G, tf as H, sf as I, Sd as J, Dd as K, ff as L, op as M, rp as N, gp as O, Pf as P, Yl as Q, uf as R, wp as S, hp as T, wd as U, eu as V, Od as W, af as X, Td as Y, nf as Z, Ff as _, Xm as a, za as at, kp as b, Zm as c, z as ct, Jp as d, xc as et, np as f, Zp as g, tp as h, Ih as i, Ba as it, ap as j, $f as k, Qm as l, ln as lt, Qf as m, Wh as n, Ma as nt, Ym as o, Yi as ot, mp as p, Ed as q, Hh as r, Va as rt, Jm as s, V as st, Kh as t, bc as tt, rm as u, S as ut, xf as v, ip as w, Dp as x, Op as y, cf as z };
