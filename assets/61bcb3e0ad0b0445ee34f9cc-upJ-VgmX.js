const __vite__mapDeps = (i, m = __vite__mapDeps, d = m.f ||= ["./b2cafe904e8e7fe8f4a58dbf-9g4loyPM.js", "./2960cedd684f9b7a1ce39351-BCiCTKAo.js"]) => i.map((i) => d[i]);
import { o as e } from "./2960cedd684f9b7a1ce39351-BCiCTKAo.js";
import { u as t } from "./aa4eef75b0409f175518f958-DtDVYtdM.js";
var n = 0, r = 1, i = 3, a = 6, o = 7, s = 9, c = 10, l = 11, u = 13, d = 17, f = 22, p = 1, m = 2, h = 4, ee = 1024, g = [
	Int8Array,
	Uint8Array,
	Uint8ClampedArray,
	Int16Array,
	Uint16Array,
	Int32Array,
	Uint32Array,
	Float32Array,
	Float64Array,
	BigInt64Array,
	BigUint64Array
], _ = [], v = class {
	scopes = [];
	referenceId = 1;
	references = new Map();
	deferred = [null];
	wrappedObjects = new WeakMap();
	externalObjects = new WeakMap();
	buffers = new Map();
	instanceData = 0;
	pendingException = null;
	constructor(e) {
		this.id = _.length, _.push(this), this.instance = e, this.table = e.exports.__indirect_function_table, this.exports = {}, this.pushScope();
		let t = this.scopes[this.scopes.length - 1], n = t.length;
		t.push(this.exports);
		try {
			this.instance.exports.napi_register_module_v1 && this.instance.exports.napi_register_module_v1(this.id, n), this.instance.exports.napi_register_wasm_v1 && this.instance.exports.napi_register_wasm_v1(this.id, n);
		} finally {
			if (this.popScope(), this.pendingException) {
				let e = this.pendingException;
				throw this.pendingException = null, e;
			}
		}
	}
	destroy() {
		_[this.id] = void 0;
	}
	getString(e, t = re(this.memory, e)) {
		return y.decode(this.memory.subarray(e, Math.max(0, e + t)));
	}
	pushScope() {
		let e = this.scopes.length;
		return this.scopes.push(e ? [...this.scopes[e - 1]] : [
			void 0,
			null,
			globalThis,
			!0,
			!1
		]), e;
	}
	popScope() {
		this.scopes.pop();
		for (let [e, t] of this.buffers) e.byteLength && t.byteLength && e.set(t);
		this.buffers.clear();
	}
	get(e) {
		return this.scopes[this.scopes.length - 1][e];
	}
	set(e, t) {
		this.scopes[this.scopes.length - 1][e] = t;
	}
	pushValue(e, t = this.scopes.length - 1) {
		let n = this.scopes[t], r = n.length;
		return n.push(e), r;
	}
	createValue(e, t, r) {
		if (typeof e == "boolean") return this.setPointer(t, e ? 3 : 4), n;
		if (e === void 0) return this.setPointer(t, 0), n;
		if (e === null) return this.setPointer(t, 1), n;
		if (e === globalThis) return this.setPointer(t, 2), n;
		let i = this.pushValue(e, r);
		return this.setPointer(t, i), n;
	}
	setPointer(e, t) {
		return this.u32[e >> 2] = t, n;
	}
	_u32 = new Uint32Array();
	get u32() {
		return this._u32.byteLength === 0 && (this._u32 = new Uint32Array(this.instance.exports.memory.buffer)), this._u32;
	}
	_i32 = new Int32Array();
	get i32() {
		return this._i32.byteLength === 0 && (this._i32 = new Int32Array(this.instance.exports.memory.buffer)), this._i32;
	}
	_u16 = new Uint16Array();
	get u16() {
		return this._u16.byteLength === 0 && (this._u16 = new Uint16Array(this.instance.exports.memory.buffer)), this._u16;
	}
	_u64 = new BigUint64Array();
	get u64() {
		return this._u64.byteLength === 0 && (this._u64 = new BigUint64Array(this.instance.exports.memory.buffer)), this._u64;
	}
	_i64 = new BigInt64Array();
	get i64() {
		return this._i64.byteLength === 0 && (this._i64 = new BigInt64Array(this.instance.exports.memory.buffer)), this._i64;
	}
	_f64 = new Float64Array();
	get f64() {
		return this._f64.byteLength === 0 && (this._f64 = new Float64Array(this.instance.exports.memory.buffer)), this._f64;
	}
	_buf = new Uint8Array();
	get memory() {
		return this._buf.byteLength === 0 && (this._buf = new Uint8Array(this.instance.exports.memory.buffer)), this._buf;
	}
	getBufferInfo(e, t) {
		if (this.buffers.has(e)) {
			let n = this.buffers.get(e);
			return this.setPointer(t, n.byteOffset), n.byteLength;
		}
		if (e instanceof ArrayBuffer) {
			let n = this.copyBuffer(new Uint8Array(e));
			return this.setPointer(t, n.byteOffset), n.byteLength;
		}
		if (e.buffer === this.instance.exports.memory.buffer) return this.setPointer(t, e.byteOffset), e.byteLength;
		let n = this.copyBuffer(new Uint8Array(e.buffer, e.byteOffset, e.byteLength));
		return this.setPointer(t, n.byteOffset), n.byteLength;
	}
	copyBuffer(e) {
		let t = this.instance.exports.napi_wasm_malloc(e.byteLength), n = this.memory;
		n.set(e, t);
		let r = n.subarray(t, t + e.byteLength);
		return C.register(r, new S(this.id, (e, t) => {
			this.instance.exports.napi_wasm_free && this.instance.exports.napi_wasm_free(t);
		}, 0, t)), this.buffers.set(e, r), r;
	}
	createFunction(e, t) {
		let n = this, r = n.table.get(e);
		return function(...e) {
			let i = n.pushScope();
			try {
				let a = n.scopes[i], o = a.length;
				a.push({
					thisArg: this,
					args: e,
					data: t,
					newTarget: new.target
				});
				let s = r(n.id, o);
				return n.get(s);
			} finally {
				if (n.popScope(), n.pendingException) {
					let e = n.pendingException;
					throw n.pendingException = null, e;
				}
			}
		};
	}
	readPropertyDescriptor(e) {
		let t = this.u32, n = t[e++], r = t[e++], i = t[e++], a = t[e++], o = t[e++], s = t[e++], c = t[e++], l = t[e++], u = n ? this.getString(n) : this.get(r), d = !!(c & p), f = !!(c & m), g = !!(c & h), _ = !!(c & ee), v = a ? this.createFunction(a, l) : void 0, y = o ? this.createFunction(o, l) : void 0, b = i ? this.createFunction(i, l) : s ? this.get(s) : void 0, x = {
			name: u,
			static: _,
			configurable: g,
			enumerable: f
		};
		return v || y ? (x.get = v, x.set = y) : b && (x.writable = d, x.value = b), x;
	}
}, y = new TextDecoder("utf-8", {
	ignoreBOM: !0,
	fatal: !0
}), b = new TextDecoder("latin1"), x = new TextDecoder("utf-16"), te = new TextEncoder(), S = class {
	constructor(e, t, n, r) {
		this.env = e, this.finalize = t, this.hint = n, this.data = r;
	}
}, C = new FinalizationRegistry((e) => {
	e.finalize && e.finalize(e.env, e.data, e.hint);
}), w = class {}, T = [], E = class {
	constructor(e, t, n, r) {
		this.env = e, this.fn = t, this.nativeFn = n, this.context = r, this.id = T.length, T.push(this);
	}
}, D = [null], ne = class {
	constructor(e, t, n, r) {
		this.env = e, this.execute = t, this.complete = n, this.data = r, this.id = D.length, D.push(this);
	}
}, O = {
	napi_open_handle_scope(e, t) {
		let n = _[e], r = n.pushScope();
		return n.setPointer(t, r);
	},
	napi_close_handle_scope(e, t) {
		let r = _[e];
		return t === r.scopes.length - 1 ? (r.popScope(), n) : u;
	},
	napi_open_escapable_handle_scope(e, t) {
		let n = _[e], r = n.pushScope();
		return n.setPointer(t, r);
	},
	napi_close_escapable_handle_scope(e, t) {
		let r = _[e];
		return t === r.scopes.length - 1 ? (r.popScope(), n) : u;
	},
	napi_escape_handle(e, t, n, r) {
		let i = _[e], a = i.get(n);
		return i.createValue(a, r, t - 1);
	},
	napi_create_object(e, t) {
		return _[e].createValue({}, t);
	},
	napi_set_property(e, t, r, i) {
		let a = _[e], o = a.get(t), s = a.get(r);
		return o[s] = a.get(i), n;
	},
	napi_get_property(e, t, n, r) {
		let i = _[e], a = i.get(t), o = i.get(n);
		return i.createValue(a[o], r);
	},
	napi_delete_property(e, t, r, i) {
		let a = _[e], o = a.get(t), s = a.get(r), c = !1;
		try {
			c = delete o[s];
		} catch {}
		return i && (a.memory[i] = +!!c), n;
	},
	napi_has_property(e, t, r, i) {
		let a = _[e], o = a.get(t), s = a.get(r);
		return a.memory[i] = +(s in o), n;
	},
	napi_has_own_property(e, t, r, i) {
		let a = _[e], o = a.get(t), s = a.get(r);
		return a.memory[i] = +!!o.hasOwnProperty(s), n;
	},
	napi_set_named_property(e, t, r, i) {
		let a = _[e], o = a.get(t), s = a.get(i), c = a.getString(r);
		return o[c] = s, n;
	},
	napi_get_named_property(e, t, n, r) {
		let i = _[e], a = i.get(t), o = i.getString(n);
		return i.createValue(a[o], r);
	},
	napi_has_named_property(e, t, r, i) {
		let a = _[e], o = a.get(t), s = a.getString(r);
		return a.memory[i] = +(s in o), n;
	},
	napi_get_property_names(e, t, n) {
		let r = _[e], i = r.get(t), a = Object.keys(i);
		return r.createValue(a, n);
	},
	napi_get_all_property_names(e, t, n, r, i, a) {
		throw Error("not implemented");
	},
	napi_define_properties(e, t, r, i) {
		let a = _[e], o = a.get(t), s = i >> 2;
		for (let e = 0; e < r; e++) {
			let e = a.readPropertyDescriptor(s);
			Object.defineProperty(o, e.name, e), s += 8;
		}
		return n;
	},
	napi_object_freeze(e, t) {
		let r = _[e].get(t);
		return Object.freeze(r), n;
	},
	napi_object_seal(e, t) {
		let r = _[e].get(t);
		return Object.seal(r), n;
	},
	napi_get_prototype(e, t, n) {
		let r = _[e], i = r.get(t);
		return r.createValue(Object.getPrototypeOf(i), n);
	},
	napi_define_class(e, t, n, r, i, a, o, s) {
		let c = _[e], l = c.createFunction(r, i);
		Object.defineProperty(l, "name", {
			value: c.getString(t, n),
			configurable: !0
		});
		let u = o >> 2;
		for (let e = 0; e < a; e++) {
			let e = c.readPropertyDescriptor(u);
			e.static ? Object.defineProperty(l, e.name, e) : Object.defineProperty(l.prototype, e.name, e), u += 8;
		}
		return c.createValue(l, s);
	},
	napi_create_reference(e, t, n, r) {
		let i = _[e], a = i.referenceId++;
		return i.references.set(a, {
			value: i.get(t),
			refcount: n
		}), i.setPointer(r, a);
	},
	napi_delete_reference(e, t) {
		return _[e].references.delete(t), n;
	},
	napi_get_reference_value(e, t, n) {
		let r = _[e], i = r.references.get(t);
		return r.createValue(i.value, n);
	},
	napi_reference_ref(e, t, n) {
		let r = _[e], i = r.references.get(t);
		return i.refcount++, r.setPointer(n, i.refcount);
	},
	napi_reference_unref(e, t, n) {
		let r = _[e], i = r.references.get(t);
		return i.refcount === 0 ? s : (i.refcount--, r.setPointer(n, i.refcount));
	},
	napi_add_env_cleanup_hook() {
		return n;
	},
	napi_remove_env_cleanup_hook() {
		return n;
	},
	napi_add_async_cleanup_hook() {
		return n;
	},
	napi_remove_async_cleanup_hook() {
		return n;
	},
	napi_set_instance_data(e, t, r, i) {
		let a = _[e];
		return a.instanceData = t, n;
	},
	napi_get_instance_data(e, t) {
		let n = _[e];
		return n.setPointer(t, n.instanceData);
	},
	napi_get_boolean(e, t, n) {
		return _[e].setPointer(n, t ? 3 : 4);
	},
	napi_get_value_bool(e, t, r) {
		let i = _[e], a = i.get(t);
		return typeof a == "boolean" ? (i.memory[r] = +!!a, n) : o;
	},
	napi_create_int32(e, t, n) {
		return _[e].createValue(t, n);
	},
	napi_get_value_int32(e, t, r) {
		let i = _[e], o = i.get(t);
		return typeof o == "number" ? (i.i32[r >> 2] = o, n) : a;
	},
	napi_create_uint32(e, t, n) {
		return _[e].createValue(t, n);
	},
	napi_get_value_uint32(e, t, n) {
		let r = _[e], i = r.get(t);
		return typeof i == "number" ? r.setPointer(n, i) : a;
	},
	napi_create_int64(e, t, n) {
		return _[e].createValue(Number(t), n);
	},
	napi_get_value_int64(e, t, r) {
		let i = _[e], o = i.get(t);
		return typeof o == "number" ? (i.i64[r >> 3] = o, n) : a;
	},
	napi_create_double(e, t, n) {
		return _[e].createValue(t, n);
	},
	napi_get_value_double(e, t, r) {
		let i = _[e], o = i.get(t);
		return typeof o == "number" ? (i.f64[r >> 3] = o, n) : a;
	},
	napi_create_bigint_int64(e, t, n) {
		return _[e].createValue(BigInt.asIntN(64, t), n);
	},
	napi_get_value_bigint_int64(e, t, r, i) {
		let a = _[e], o = a.get(t);
		return typeof o == "bigint" ? (a.i64[r >> 3] = o, i && (a.memory[i] = +(BigInt.asIntN(64, o) === o)), n) : d;
	},
	napi_create_bigint_uint64(e, t, n) {
		return _[e].createValue(BigInt.asUintN(64, t), n);
	},
	napi_get_value_bigint_uint64(e, t, r, i) {
		let a = _[e], o = a.get(t);
		return typeof o == "bigint" ? (a.u64[r >> 3] = o, i && (a.memory[i] = +(BigInt.asUintN(64, o) === o)), n) : d;
	},
	napi_create_bigint_words(e, t, n, r, i) {
		let a = _[e], o = a.u64, s = r >> 3, c = 0n, l = 0n;
		for (let e = 0; e < n; e++) {
			let e = o[s++];
			c += e << l, l += 64n;
		}
		return c *= BigInt((-1) ** t), a.createValue(c, i);
	},
	napi_get_value_bigint_words(e, t, n, r, i) {
		let a = _[e], o = a.get(t);
		if (typeof o != "bigint") return d;
		let s = a.u32[r >> 2];
		n && (a.i32[n] = +(o < 0n));
		let c = 0;
		if (i) {
			let e = (1n << 64n) - 1n, t = a.u64, n = i >> 3;
			for (o < 0n && (o = -o); c < s && o !== 0n; c++) t[n++] = o & e, o >>= 64n;
		}
		for (; o > 0n;) c++, o >>= 64n;
		return a.setPointer(r, c);
	},
	napi_get_null(e, t) {
		return _[e].setPointer(t, 1);
	},
	napi_create_array(e, t) {
		return _[e].createValue([], t);
	},
	napi_create_array_with_length(e, t, n) {
		return _[e].createValue(Array(t), n);
	},
	napi_set_element(e, t, r, i) {
		let a = _[e], o = a.get(t);
		return o[r] = a.get(i), n;
	},
	napi_get_element(e, t, n, r) {
		let i = _[e], a = i.get(t)[n];
		return i.createValue(a, r);
	},
	napi_has_element(e, t, r, i) {
		let a = _[e], o = a.get(t);
		return a.memory[i] = +!!o.hasOwnProperty(r), n;
	},
	napi_delete_element(e, t, r, i) {
		let a = _[e], o = a.get(t), s = !1;
		try {
			s = delete o[r];
		} catch {}
		return i && (a.memory[i] = +!!s), n;
	},
	napi_get_array_length(e, t, n) {
		let r = _[e], i = r.get(t);
		return r.setPointer(n, i.length);
	},
	napi_get_undefined(e, t) {
		return _[e].setPointer(t, 0);
	},
	napi_create_function(e, t, n, r, i, a) {
		let o = _[e], s = o.createFunction(r, i);
		return Object.defineProperty(s, "name", {
			value: o.getString(t, n),
			configurable: !0
		}), o.createValue(s, a);
	},
	napi_call_function(e, t, n, r, i, a) {
		let o = _[e], s = o.get(t), l = o.get(n), u = Array(r), d = o.u32;
		for (let e = 0; e < r; e++) u[e] = o.get(d[i >> 2]), i += 4;
		try {
			let e = l.apply(s, u);
			return o.createValue(e, a);
		} catch (e) {
			return o.pendingException = e, c;
		}
	},
	napi_new_instance(e, t, n, r, i) {
		let a = _[e], o = a.get(t), s = Array(n), l = a.u32;
		for (let e = 0; e < n; e++) s[e] = a.get(l[r >> 2]), r += 4;
		try {
			let e = new o(...s);
			return a.createValue(e, i);
		} catch (e) {
			return a.pendingException = e, c;
		}
	},
	napi_get_cb_info(e, t, r, i, a, o) {
		let s = _[e], c = s.get(t);
		s.setPointer(r, c.args.length);
		for (let e = 0; e < c.args.length; e++) s.createValue(c.args[e], i), i += 4;
		return s.createValue(c.thisArg, a), s.setPointer(o, c.data), n;
	},
	napi_get_new_target(e, t, n) {
		let r = _[e], i = r.get(t);
		return r.createValue(i.newTarget, n);
	},
	napi_create_threadsafe_function(e, t, r, i, a, o, s, c, l, u, d) {
		let f = _[e], p = new E(f, t ? f.get(t) : void 0, u ? f.table.get(u) : void 0, l);
		if (c) {
			let t = f.table.get(c);
			C.register(p, new S(e, t, 0, p.id));
		}
		return f.setPointer(d, p.id), n;
	},
	napi_ref_threadsafe_function() {
		return n;
	},
	napi_unref_threadsafe_function() {
		return n;
	},
	napi_acquire_threadsafe_function() {
		return n;
	},
	napi_release_threadsafe_function(e, t) {
		return T[e] = void 0, n;
	},
	napi_call_threadsafe_function(e, t, n) {
		let r = T[e];
		r.env.pushScope();
		try {
			if (r.nativeFn) {
				let e = r.fn ? r.env.pushValue(r.fn) : 0;
				r.nativeFn(r.env.id, e, r.context, t);
			} else r.fn && r.fn();
		} finally {
			r.env.popScope();
		}
	},
	napi_get_threadsafe_function_context(e, t) {
		let r = T[e];
		return r.env.setPointer(t, r.context), n;
	},
	napi_create_async_work(e, t, r, i, a, o, s) {
		let c = _[e], l = new ne(c, i ? c.table.get(i) : void 0, a ? c.table.get(a) : void 0, o);
		return c.setPointer(s, l.id), n;
	},
	napi_delete_async_work(e, t) {
		return D[t] = void 0, n;
	},
	napi_queue_async_work(e, t) {
		return queueMicrotask(() => {
			let r = D[t];
			r && (r.execute(e, r.data), r.complete(e, n, r.data));
		}), n;
	},
	napi_cancel_async_work() {
		let e = D[work];
		return e.complete(env, l, e.data), D[work] = void 0, n;
	},
	napi_throw(e, t) {
		let r = _[e];
		return r.pendingException = r.get(t), n;
	},
	napi_throw_error(e, t, r) {
		let i = _[e], a = Error(i.getString(r));
		return a.code = t, i.pendingException = a, n;
	},
	napi_throw_type_error(e, t, r) {
		let i = _[e], a = TypeError(i.getString(r));
		return a.code = t, i.pendingException = a, n;
	},
	napi_throw_range_error(e, t, r) {
		let i = _[e], a = RangeError(i.getString(r));
		return a.code = t, i.pendingException = a, n;
	},
	napi_create_error(e, t, n, r) {
		let i = _[e], a = Error(i.get(n));
		return a.code = i.get(t), i.createValue(a, r);
	},
	napi_create_type_error(e, t, n, r) {
		let i = _[e], a = TypeError(i.get(n));
		return a.code = i.get(t), i.createValue(a, r);
	},
	napi_create_range_error(e, t, n, r) {
		let i = _[e], a = RangeError(i.get(n));
		return a.code = i.get(t), i.createValue(a, r);
	},
	napi_get_and_clear_last_exception(e, t) {
		let n = _[e], r = n.pendingException;
		return n.pendingException = null, n.createValue(r, t);
	},
	napi_is_exception_pending(e, t) {
		let r = _[e];
		return r.memory[t] = +!!r.pendingException, n;
	},
	napi_fatal_exception(e, t) {
		throw Error("not implemented");
	},
	napi_fatal_error(e, t, n, r) {
		throw Error("not implemented");
	},
	napi_get_global(e, t) {
		return _[e].setPointer(t, 2);
	},
	napi_create_buffer(e, t, n, r) {
		let i = _[e], a = i.instance.exports.napi_wasm_malloc(t);
		n && i.setPointer(n, a);
		let o = globalThis.Buffer === void 0 ? i.memory.subarray(a, a + t) : globalThis.Buffer.from(i.memory.buffer, a, t);
		return C.register(o, new S(e, (e, t) => {
			i.instance.exports.napi_wasm_free && i.instance.exports.napi_wasm_free(t);
		}, 0, a)), i.createValue(o, r);
	},
	napi_create_buffer_copy(e, t, n, r, i) {
		let a = _[e], o = a.instance.exports.napi_wasm_malloc(t);
		a.memory.set(a.memory.subarray(n, n + t), o), r && a.setPointer(r, o);
		let s = globalThis.Buffer === void 0 ? a.memory.subarray(o, o + t) : globalThis.Buffer.from(a.memory.buffer, o, t);
		return C.register(buf, new S(e, (e, t) => {
			a.instance.exports.napi_wasm_free && a.instance.exports.napi_wasm_free(t);
		}, 0, o)), a.createValue(s, i);
	},
	napi_create_external_buffer(e, t, n, r, i, a) {
		let o = _[e], s = globalThis.Buffer === void 0 ? o.memory.subarray(n, n + t) : globalThis.Buffer.from(o.memory.buffer, n, t);
		if (r) {
			let t = o.table.get(r);
			C.register(s, new S(e, t, i, n));
		}
		return o.createValue(s, a);
	},
	napi_get_buffer_info(e, t, n, r) {
		let i = _[e], a = i.get(t), o = i.getBufferInfo(a, n);
		return i.setPointer(r, o);
	},
	napi_create_arraybuffer(e, t, n, r) {
		let i = _[e], a = new ArrayBuffer(t);
		return n && i.getBufferInfo(a, n), i.createValue(a, r);
	},
	napi_create_external_arraybuffer(e, t, n, r, i, a) {
		return f;
	},
	napi_get_arraybuffer_info(e, t, n, r) {
		let i = _[e], a = i.getBufferInfo(i.get(t), n);
		return i.setPointer(r, a);
	},
	napi_detach_arraybuffer(e, t) {
		let r = _[e].get(t);
		return typeof structuredClone == "function" && structuredClone(r, { transfer: [r] }), n;
	},
	napi_is_detached_arraybuffer(e, t, r) {
		let i = _[e], a = i.get(t);
		return i.memory[r] = +(a.byteLength === 0), n;
	},
	napi_create_typedarray(e, t, n, r, i, a) {
		let o = _[e], s = g[t], c = new s(o.get(r), i, n);
		return o.createValue(c, a);
	},
	napi_create_dataview(e, t, n, r, i) {
		let a = _[e], o = a.get(n), s = new DataView(o, r, t);
		return a.createValue(s, i);
	},
	napi_get_typedarray_info(e, t, n, r, i, a, o) {
		let s = _[e], c = s.get(t);
		return s.setPointer(n, g.findIndex((e) => c instanceof e)), s.setPointer(r, c.length), s.getBufferInfo(c, i), s.createValue(c.buffer, a), s.setPointer(o, c.byteOffset);
	},
	napi_get_dataview_info(e, t, n, r, i, a) {
		let o = _[e], s = o.get(t);
		return o.setPointer(n, s.byteLength), o.getBufferInfo(s, r), o.createValue(s.buffer, i), o.setPointer(a, s.byteOffset);
	},
	napi_create_string_utf8(e, t, n, r) {
		let i = _[e], a = y.decode(i.memory.subarray(t, t + n));
		return i.createValue(a, r);
	},
	napi_get_value_string_utf8(e, t, n, r, a) {
		let o = _[e], s = o.get(t);
		if (typeof s != "string") return i;
		if (n == 0) return o.setPointer(a, k(s));
		let c = te.encodeInto(s, o.memory.subarray(n, n + r - 1));
		return o.memory[n + c.written] = 0, o.setPointer(a, c.written);
	},
	napi_create_string_latin1(e, t, n, r) {
		let i = _[e], a = b.decode(i.memory.subarray(t, t + n));
		return i.createValue(a, r);
	},
	napi_get_value_string_latin1(e, t, n, r, a) {
		let o = _[e], s = o.get(t);
		if (typeof s != "string") return i;
		if (n == 0) return o.setPointer(a, s.length);
		let c = o.memory, l = Math.min(s.length, r - 1);
		for (let e = 0; e < l; e++) {
			let t = s.charCodeAt(e);
			c[n++] = t;
		}
		return c[n] = 0, o.setPointer(a, l);
	},
	napi_create_string_utf16(e, t, n, r) {
		let i = _[e], a = x.decode(i.memory.subarray(t, t + n * 2));
		return i.createValue(a, r);
	},
	napi_get_value_string_utf16(e, t, n, r, a) {
		let o = _[e], s = o.get(t);
		if (typeof s != "string") return i;
		if (n == 0) return o.setPointer(a, s.length);
		let c = o.u16, l = n >> 1, u = Math.min(s.length, r - 1);
		for (let e = 0; e < u; e++) {
			let t = s.charCodeAt(e);
			c[l++] = t;
		}
		return c[l] = 0, o.setPointer(a, u);
	},
	napi_create_date(e, t, n) {
		return _[e].createValue(new Date(t), n);
	},
	napi_get_date_value(e, t, n) {
		let r = _[e], i = r.get(t);
		r.f64[n >> 3] = i.valueOf();
	},
	napi_create_symbol(e, t, n) {
		let r = _[e], i = r.get(t);
		return r.createValue(Symbol(i), n);
	},
	napi_coerce_to_bool(e, t, n) {
		let r = _[e];
		return r.createValue(!!r.get(t), n);
	},
	napi_coerce_to_number(e, t, n) {
		let r = _[e];
		return r.createValue(Number(r.get(t)), n);
	},
	napi_coerce_to_object(e, t, n) {
		let r = _[e];
		return r.createValue(Object(r.get(t)), n);
	},
	napi_coerce_to_string(e, t, n) {
		let r = _[e];
		return r.createValue(String(r.get(t)), n);
	},
	napi_typeof(e, t, n) {
		let r = _[e], i = r.get(t);
		return r.setPointer(n, (() => {
			switch (typeof i) {
				case "undefined": return 0;
				case "boolean": return 2;
				case "number": return 3;
				case "string": return 4;
				case "symbol": return 5;
				case "object": return i === null ? 1 : i instanceof w ? 8 : 6;
				case "function": return 7;
				case "bigint": return 9;
			}
		})());
	},
	napi_instanceof(e, t, r, i) {
		let a = _[e], o = a.get(t), s = a.get(r);
		return a.memory[i] = +(o instanceof s), n;
	},
	napi_is_array(e, t, r) {
		let i = _[e], a = i.get(t);
		return i.memory[r] = +!!Array.isArray(a), n;
	},
	napi_is_buffer(e, t, r) {
		let i = _[e], a = i.get(t);
		return i.memory[r] = (globalThis.Buffer === void 0 ? a instanceof Uint8Array : globalThis.Buffer.isBuffer(a)) ? 1 : 0, n;
	},
	napi_is_date(e, t, r) {
		let i = _[e], a = i.get(t);
		return i.memory[r] = +(a instanceof Date), n;
	},
	napi_is_error(e, t, r) {
		let i = _[e], a = i.get(t);
		return i.memory[r] = +(a instanceof Error), n;
	},
	napi_is_typedarray(e, t, r) {
		let i = _[e], a = i.get(t);
		return i.memory[r] = ArrayBuffer.isView(a) && !(a instanceof DataView) ? 1 : 0, n;
	},
	napi_is_dataview(e, t, r) {
		let i = _[e], a = i.get(t);
		return i.memory[r] = +(a instanceof DataView), n;
	},
	napi_strict_equals(e, t, r, i) {
		let a = _[e];
		return a.memory[i] = +(a.get(t) === a.get(r)), n;
	},
	napi_wrap(e, t, r, i, a, o) {
		let s = _[e], c = s.get(t);
		if (s.wrappedObjects.set(c, r), i) {
			let t = s.table.get(i);
			C.register(c, new S(e, t, a, r));
		}
		return o ? O.napi_create_reference(e, t, 1, o) : n;
	},
	napi_unwrap(e, t, r) {
		let i = _[e], a = i.get(t), o = i.wrappedObjects.get(a);
		return i.setPointer(r, o), n;
	},
	napi_remove_wrap(e, t, n) {
		let r = _[e], i = r.get(t), a = r.wrappedObjects.get(i);
		return C.unregister(i), r.wrappedObjects.delete(i), r.setPointer(n, a);
	},
	napi_type_tag_object(e, t, n) {
		throw Error("not implemented");
	},
	napi_check_object_type_tag(e, t, n) {
		throw Error("not implemented");
	},
	napi_add_finalizer(e, t, r, i, a, o) {
		let s = _[e], c = s.get(t), l = s.table.get(i);
		return C.register(c, new S(e, l, a, r)), o ? O.napi_create_reference(e, t, 1, o) : n;
	},
	napi_create_promise(e, t, n) {
		let r = _[e], i = new Promise((e, n) => {
			let i = r.deferred.length;
			r.deferred.push({
				resolve: e,
				reject: n
			}), r.setPointer(t, i);
		});
		return r.createValue(i, n);
	},
	napi_resolve_deferred(e, t, r) {
		let i = _[e], { resolve: a } = i.deferred[t];
		return a(i.get(r)), i.deferred[t] = void 0, n;
	},
	napi_reject_deferred(e, t, r) {
		let i = _[e], { reject: a } = i.deferred[t];
		return a(i.get(r)), i.deferred[t] = void 0, n;
	},
	napi_is_promise(e, t, r) {
		let i = _[e], a = i.get(t);
		return i.memory[r] = +(a instanceof Promise), n;
	},
	napi_run_script(e, t, n) {
		let r = _[e], i = r.get(t), a = (0, eval)(i);
		return r.createValue(a, n);
	},
	napi_create_external(e, t, n, r, i) {
		let a = _[e], o = new w();
		if (a.externalObjects.set(o, t), n) {
			let i = a.table.get(n);
			C.register(o, new S(e, i, r, t));
		}
		return a.createValue(o, i);
	},
	napi_get_value_external(e, t, n) {
		let i = _[e], a = i.get(t), o = i.externalObjects.get(a);
		return o ? i.setPointer(n, o) : r;
	},
	napi_adjust_external_memory() {
		return n;
	}
};
function re(e, t) {
	let n = 0;
	for (; e[t] !== 0;) n++, t++;
	return n;
}
function k(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e.charCodeAt(n);
		if (r >= 55296 && r <= 56319 && n < e.length - 1) {
			let t = e.charCodeAt(++n);
			(t & 64512) == 56320 ? r = ((r & 1023) << 10) + (t & 1023) + 65536 : n--;
		}
		r & 4294967168 ? r & 4294965248 ? r & 4294901760 ? r & 4292870144 || (t += 4) : t += 3 : t += 2 : t++;
	}
	return t;
}
var A;
function j(e, t, n) {
	A(e, t, n);
}
var M = {
	None: 0,
	Unwinding: 1,
	Rewinding: 2
};
function N(e) {
	let { instance: t, exports: n } = e, { asyncify_get_state: r, asyncify_start_unwind: i, asyncify_stop_unwind: a, asyncify_start_rewind: o, asyncify_stop_rewind: s } = t.exports, c = t.exports.napi_wasm_malloc(4104), l = c + 8, u = c + 8 + 4096;
	new Int32Array(e.memory.buffer, c).set([l, u]);
	function d() {
		if (r() !== M.None) throw Error(`Invalid async state ${r()}, expected 0.`);
	}
	let f, p, m;
	return A = (t, n, a) => {
		r() === M.Rewinding ? (s(), p != null && e.createValue(p, n), m != null && e.createValue(m, a), f = p = m = null) : (d(), f = e.get(t), i(c));
	}, async function(e) {
		d();
		let t = n.bundle(e);
		for (; r() === M.Unwinding;) {
			a();
			try {
				p = await f;
			} catch (e) {
				m = e;
			}
			d(), o(c), t = n.bundle(e);
		}
		return d(), t;
	};
}
var P = {
	and_chr: "chrome",
	and_ff: "firefox",
	ie_mob: "ie",
	op_mob: "opera",
	and_qq: null,
	and_uc: null,
	baidu: null,
	bb: null,
	kaios: null,
	op_mini: null
};
function F(e) {
	let t = {};
	for (let n of e) {
		let [e, r] = n.split(" ");
		if (P[e] === null) continue;
		let i = ie(r);
		i != null && (t[e] == null || i < t[e]) && (t[e] = i);
	}
	return t;
}
function ie(e) {
	let [t, n = 0, r = 0] = e.split("-")[0].split(".").map((e) => parseInt(e, 10));
	return isNaN(t) || isNaN(n) || isNaN(r) ? null : t << 16 | n << 8 | r;
}
var ae = {
	Nesting: 1,
	NotSelectorList: 2,
	DirSelector: 4,
	LangSelectorList: 8,
	IsSelector: 16,
	TextDecorationThicknessPercent: 32,
	MediaIntervalSyntax: 64,
	MediaRangeSyntax: 128,
	CustomMediaQueries: 256,
	ClampFunction: 512,
	ColorFunction: 1024,
	OklabColors: 2048,
	LabColors: 4096,
	P3Colors: 8192,
	HexAlphaColors: 16384,
	SpaceSeparatedColorNotation: 32768,
	FontFamilySystemUi: 65536,
	DoublePositionGradients: 131072,
	VendorPrefixes: 262144,
	LogicalProperties: 524288,
	LightDark: 1048576,
	Selectors: 31,
	MediaQueries: 448,
	Colors: 1113088
};
function I(e) {
	if (e.length === 1) return e[0];
	if (e.some((e) => typeof e == "function")) return (t) => I(e.map((e) => typeof e == "function" ? e(t) : e));
	let t = {};
	return K(t, e, "StyleSheet"), K(t, e, "StyleSheetExit"), H(t, e, "Rule", z, L), H(t, e, "RuleExit", z, L), H(t, e, "Declaration", B, R), H(t, e, "DeclarationExit", B, R), K(t, e, "Url"), K(t, e, "Color"), K(t, e, "Image"), K(t, e, "ImageExit"), K(t, e, "Length"), K(t, e, "Angle"), K(t, e, "Ratio"), K(t, e, "Resolution"), K(t, e, "Time"), K(t, e, "CustomIdent"), K(t, e, "DashedIdent"), q(t, e, "MediaQuery"), q(t, e, "MediaQueryExit"), K(t, e, "SupportsCondition"), K(t, e, "SupportsConditionExit"), q(t, e, "Selector"), U(t, e, "Token", "token", !1), U(t, e, "Function", "function", !1), U(t, e, "FunctionExit", "function", !0), U(t, e, "Variable", "var", !1), U(t, e, "VariableExit", "var", !0), U(t, e, "EnvironmentVariable", "env", !1), U(t, e, "EnvironmentVariableExit", "env", !0), t;
}
function L(e, t) {
	return e === "unknown" ? ((e) => t({
		type: "unknown",
		value: e
	})) : e === "custom" ? ((e) => t({
		type: "custom",
		value: e
	})) : t;
}
function R(e, t) {
	return e === "custom" ? ((e) => t({
		property: "custom",
		value: e
	})) : t;
}
function z(e, t) {
	if (typeof e == "object") {
		if (t.type === "unknown") {
			let n = e.unknown;
			return typeof n == "object" && (n = n[t.value.name]), n?.(t.value);
		}
		if (t.type === "custom") {
			let n = e.custom;
			return typeof n == "object" && (n = n[t.value.name]), n?.(t.value);
		}
		return e[t.type]?.(t);
	}
	return e?.(t);
}
function B(e, t) {
	if (typeof e == "object") {
		let n = t.property;
		if (t.property === "unparsed") n = t.value.propertyId.property;
		else if (t.property === "custom") {
			let n = e.custom;
			return typeof n == "object" && (n = n[t.value.name]), n?.(t.value);
		}
		return e[n]?.(t);
	}
	return e?.(t);
}
function V(e, t) {
	let n = [], r = !1, i = new Set();
	for (let a of e) {
		let e = a[t];
		if (e) {
			if (typeof e == "function") r = !0;
			else for (let t in e) i.add(t);
			n.push(e);
		}
	}
	return [
		n,
		r,
		i
	];
}
function H(e, t, n, r, i) {
	let [a, o, s] = V(t, n);
	if (a.length === 0) return;
	if (a.length === 1) {
		e[n] = a[0];
		return;
	}
	let c = J(t, (e, t) => r(e[n], t));
	if (o) e[n] = c;
	else {
		let t = {};
		for (let e of s) t[e] = i(e, c);
		e[n] = t;
	}
}
function U(e, t, n, r, i) {
	let [a, o, s] = V(t, n);
	if (a.length === 0) return;
	if (a.length === 1) {
		e[n] = a[0];
		return;
	}
	let c = W(t, r, i);
	if (o) e[n] = c;
	else {
		let t = {};
		for (let e of s) t[e] = c;
		e[n] = t;
	}
}
function W(e, t, n) {
	let r = J(e, (e, t) => {
		let r;
		switch (t.type) {
			case "token":
				r = e.Token, typeof r == "object" && (r = r[t.value.type]);
				break;
			case "function":
				r = n ? e.FunctionExit : e.Function, typeof r == "object" && (r = r[t.value.name]);
				break;
			case "var":
				r = n ? e.VariableExit : e.Variable;
				break;
			case "env":
				if (r = n ? e.EnvironmentVariableExit : e.EnvironmentVariable, typeof r == "object") {
					let e;
					switch (t.value.name.type) {
						case "ua":
						case "unknown":
							e = t.value.name.value;
							break;
						case "custom": e = t.value.name.ident;
					}
					r = r[e];
				}
				break;
			case "color":
				r = e.Color;
				break;
			case "url":
				r = e.Url;
				break;
			case "length":
				r = e.Length;
				break;
			case "angle":
				r = e.Angle;
				break;
			case "time":
				r = e.Time;
				break;
			case "resolution":
				r = e.Resolution;
				break;
			case "dashed-ident": r = e.DashedIdent;
		}
		if (!r) return;
		let i = r(t.value);
		switch (t.type) {
			case "color":
			case "url":
			case "length":
			case "angle":
			case "time":
			case "resolution":
			case "dashed-ident": Array.isArray(i) ? i = i.map((e) => ({
				type: t.type,
				value: e
			})) : i &&= {
				type: t.type,
				value: i
			};
		}
		return i;
	});
	return (e) => r({
		type: t,
		value: e
	});
}
function G(e, t) {
	let n = [];
	for (let r of e) {
		let e = r[t];
		e && n.push(e);
	}
	return n;
}
function K(e, t, n) {
	let r = G(t, n);
	r.length !== 0 && (e[n] = r.length === 1 ? r[0] : (e) => {
		let t = !1;
		for (let n of r) {
			let r = n(e);
			r && (e = r, t = !0);
		}
		return t ? e : void 0;
	});
}
function q(e, t, n) {
	let r = G(t, n);
	r.length !== 0 && (e[n] = r.length === 1 ? r[0] : J(r, (e, t) => e(t)));
}
function J(e, t) {
	let n = new oe(e.length);
	return (r) => {
		let i = [r], a = !1;
		n.clear();
		for (let r = 0; r < i.length; r++) for (let o = 0; o < e.length && r < i.length;) {
			if (n.get(o)) {
				o++;
				continue;
			}
			let s = i[r], c = e[o], l = t(c, s);
			Array.isArray(l) ? (l.length === 0 ? i.splice(r, 1) : l.length === 1 ? i[r] = l[0] : i.splice(r, 1, ...l), a = !0, n.set(o), o = 0) : l ? (i[r] = l, a = !0, n.set(o), o = 0) : o++;
		}
		if (a) return i.length === 1 ? i[0] : i;
	};
}
var oe = class {
	constructor(e = 32) {
		this.bits = 0, this.more = e > 32 ? new Uint32Array(Math.ceil((e - 32) / 32)) : null;
	}
	get(e) {
		if (e >= 32 && this.more) {
			let t = Math.floor((e - 32) / 32), n = e % 32;
			return !!(this.more[t] & 1 << n);
		}
		return !!(this.bits & 1 << e);
	}
	set(e) {
		if (e >= 32 && this.more) {
			let t = Math.floor((e - 32) / 32), n = e % 32;
			this.more[t] |= 1 << n;
		} else this.bits |= 1 << e;
	}
	clear() {
		this.bits = 0, this.more && this.more.fill(0);
	}
}, Y, X, Z;
async function se(e) {
	if (Y) return;
	if (X) {
		await X;
		return;
	}
	e ??= void 0, (typeof e == "string" || typeof Request == "function" && e instanceof Request || typeof URL == "function" && e instanceof URL) && (e = fe(e));
	let t;
	X = e.then((e) => de(e, { env: {
		...O,
		await_promise_sync: j,
		__getrandom_v03_custom: (e, n) => {
			let r = t.memory.subarray(e, e + n);
			crypto.getRandomValues(r);
		}
	} })).then(({ instance: e }) => {
		e.exports.register_module(), t = new v(e), Z = N(t), Y = t.exports;
	}), await X;
}
function ce(e) {
	return $(Y.transform, e);
}
function le(e) {
	return $(Y.transformStyleAttribute, e);
}
function ue(e) {
	return $(Y.bundle, e);
}
function Q(e) {
	return $(Z, e);
}
function $(e, t) {
	if (typeof t.visitor == "function") {
		let n = [];
		t.visitor = t.visitor({ addDependency(e) {
			n.push(e);
		} });
		let r = e(t);
		return r instanceof Promise ? r = r.then((e) => (n.length && (e.dependencies ??= [], e.dependencies.push(...n)), e)) : n.length && (r.dependencies ??= [], r.dependencies.push(...n)), r;
	}
	return e(t);
}
async function de(e, t) {
	if (typeof Response == "function" && e instanceof Response) {
		if (typeof WebAssembly.instantiateStreaming == "function") try {
			return await WebAssembly.instantiateStreaming(e, t);
		} catch (t) {
			if (e.headers.get("Content-Type") == "application/wasm") throw t;
		}
		let n = await e.arrayBuffer();
		return await WebAssembly.instantiate(n, t);
	}
	{
		let n = await WebAssembly.instantiate(e, t);
		return n instanceof WebAssembly.Instance ? {
			instance: n,
			module: e
		} : n;
	}
}
async function fe(n) {
	try {
		return (await t(() => import("./b2cafe904e8e7fe8f4a58dbf-9g4loyPM.js").then((t) => e(t.default, 1)), __vite__mapDeps([0, 1]), import.meta.url)).readFileSync(n);
	} catch {
		return fetch(n);
	}
}
export { ae as Features, F as browserslistToTargets, ue as bundle, Q as bundleAsync, I as composeVisitors, se as default, ce as transform, le as transformStyleAttribute };
