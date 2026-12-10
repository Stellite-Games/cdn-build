import { r as e } from "./2960cedd684f9b7a1ce39351-BCiCTKAo.js";
var t = typeof globalThis > "u" ? window : globalThis, n = t.WebSocket;
t.crypto;
var r = e({
	ClosePayload: () => p,
	ConnectPayload: () => u,
	ContinuePayload: () => f,
	DataPayload: () => d,
	InfoPayload: () => m,
	WispBuffer: () => c,
	WispPacket: () => l,
	close_reasons: () => v,
	packet_classes: () => h,
	packet_types: () => g,
	stream_types: () => _
}), i = new TextEncoder(), a = i.encode.bind(i), o = new TextDecoder(), s = o.decode.bind(o), c = class e {
	constructor(e) {
		if (e instanceof Uint8Array) this.from_array(e);
		else if (typeof e == "number") this.from_array(new Uint8Array(e));
		else if (typeof e == "string") this.from_array(a(e));
		else throw "invalid data type passed to wisp buffer constructor";
	}
	from_array(e) {
		this.size = e.length, this.bytes = e, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength);
	}
	concat(t) {
		let n = new e(this.size + t.size);
		return n.bytes.set(this.bytes, 0), n.bytes.set(t.bytes, this.size), n;
	}
	slice(t, n) {
		let r = this.bytes.slice(t, n == null ? void 0 : t + n);
		return new e(r);
	}
	get_string() {
		return o.decode(this.bytes);
	}
}, l = class e {
	static min_size = 5;
	constructor({ type: e, stream_id: t, payload: n, payload_bytes: r }) {
		this.type = e, this.stream_id = t, this.payload_bytes = r, this.payload = n;
	}
	static parse(t) {
		return new e({
			type: t.view.getUint8(0),
			stream_id: t.view.getUint32(1, !0),
			payload_bytes: t.slice(5)
		});
	}
	static parse_all(t) {
		if (t.size < e.min_size) throw TypeError("packet too small");
		let n = e.parse(t), r = h[n.type];
		if (r === void 0) throw TypeError("invalid packet type");
		if (n.payload_bytes.size < r.min_payload_size) throw TypeError("payload too small");
		return n.payload = r.parse(n.payload_bytes), n;
	}
	serialize() {
		let e = new c(5);
		return e.view.setUint8(0, this.type), e.view.setUint32(1, this.stream_id, !0), e = e.concat(this.payload.serialize()), e;
	}
}, u = class e {
	static min_payload_size = 3;
	static type = 1;
	static name = "CONNECT";
	constructor({ stream_type: e, port: t, hostname: n }) {
		this.stream_type = e, this.port = t, this.hostname = n;
	}
	static parse(t) {
		return new e({
			stream_type: t.view.getUint8(0),
			port: t.view.getUint16(1, !0),
			hostname: s(t.slice(3).bytes)
		});
	}
	serialize() {
		let e = new c(3);
		return e.view.setUint8(0, this.stream_type), e.view.setUint16(1, this.port, !0), e = e.concat(new c(this.hostname)), e;
	}
}, d = class e {
	static min_payload_size = 0;
	static type = 2;
	static name = "DATA";
	constructor({ data: e }) {
		this.data = e;
	}
	static parse(t) {
		return new e({ data: t });
	}
	serialize() {
		return this.data;
	}
}, f = class e {
	static min_payload_size = 4;
	static type = 3;
	static name = "CONTINUE";
	constructor({ buffer_remaining: e }) {
		this.buffer_remaining = e;
	}
	static parse(t) {
		return new e({ buffer_remaining: t.view.getUint32(0, !0) });
	}
	serialize() {
		let e = new c(4);
		return e.view.setUint32(0, this.buffer_remaining, !0), e;
	}
}, p = class e {
	static min_payload_size = 1;
	static type = 4;
	static name = "CLOSE";
	constructor({ reason: e }) {
		this.reason = e;
	}
	static parse(t) {
		return new e({ reason: t.view.getUint8(0) });
	}
	serialize() {
		let e = new c(1);
		return e.view.setUint8(0, this.reason), e;
	}
}, m = class e {
	static min_payload_size = 2;
	static type = 5;
	static name = "INFO";
	constructor({ major_ver: e, minor_ver: t, extensions: n }) {
		this.major_ver = e, this.minor_ver = t, this.extensions = n;
	}
	static parse(t) {
		return new e({
			major_ver: t.view.getUint8(0),
			minor_ver: t.view.getUint8(1),
			extensions: t.slice(2)
		});
	}
	serialize() {
		let e = new c(2);
		return e.view.setUint8(0, this.major_ver), e.view.setUint8(1, this.minor_ver), e.concat(this.extensions);
	}
}, h = {
	1: u,
	2: d,
	3: f,
	4: p,
	5: m
}, g = {
	CONNECT: 1,
	DATA: 2,
	CONTINUE: 3,
	CLOSE: 4,
	INFO: 5
}, _ = {
	TCP: 1,
	UDP: 2
}, v = {
	Unknown: 1,
	Voluntary: 2,
	NetworkError: 3,
	IncompatibleExtensions: 4,
	InvalidInfo: 65,
	UnreachableHost: 66,
	NoResponse: 67,
	ConnRefused: 68,
	TransferTimeout: 71,
	HostBlocked: 72,
	ConnThrottled: 73,
	ClientError: 129,
	AuthBadPassword: 192,
	AuthBadSignature: 193,
	AuthMissingCredentials: 194
}, y = e({
	BaseExtension: () => x,
	MOTDExtension: () => w,
	PasswordAuthExtension: () => C,
	UDPExtension: () => S,
	extensions_map: () => D,
	parse_extensions: () => T,
	serialize_extensions: () => E
}), b = class e {
	constructor() {}
	static parse() {
		return new e();
	}
	serialize() {
		return new c(0);
	}
}, x = class {
	static id = 0;
	static name = "";
	static Server = b;
	static Client = b;
	constructor({ server_config: e, client_config: t } = {}) {
		this.id = this.constructor.id, this.name = this.constructor.name, e ? this.payload = new this.constructor.Server(e) : t && (this.payload = new this.constructor.Client(t));
	}
	static parse(e, t, n) {
		let r = new e({});
		if (n === "client") r.payload = e.Client.parse(t.slice(5));
		else if (n === "server") r.payload = e.Server.parse(t.slice(5));
		else throw TypeError("invalid role");
		return r;
	}
	serialize() {
		let e = new c(5), t = this.payload.serialize();
		return e.view.setInt8(0, this.constructor.id), e.view.setUint32(1, t.size, !0), e.concat(t);
	}
}, S = class extends x {
	static id = 1;
	static name = "UDP";
}, C = class e extends x {
	static id = 2;
	static name = "Password Authentication";
	static Server = class {
		constructor({ required: e = 1 }) {
			this.required = +!!e;
		}
		static parse(t) {
			return new e.Server({ required: t.view.getUint8(0) });
		}
		serialize() {
			let e = new c(1);
			return e.view.setUint8(0, this.required), e;
		}
	};
	static Client = class {
		constructor({ username: e, password: t }) {
			this.username = e, this.password = t;
		}
		static parse(t) {
			let n = t.view.getUint8(0), r = t.view.getUint16(1, !0), i = n + 3;
			return new e.Client({
				username: t.slice(3, n).get_string(),
				password: t.slice(i, r).get_string()
			});
		}
		serialize() {
			let e = new c(this.username), t = new c(this.password), n = new c(3);
			return n.view.setUint8(0, e.size), n.view.setUint16(1, t.size, !0), n.concat(e).concat(t);
		}
	};
}, w = class e extends x {
	static id = 4;
	static name = "Server MOTD";
	static Server = class {
		constructor({ message: e }) {
			this.message = e;
		}
		static parse(t) {
			return new e.Server({ message: t.get_string() });
		}
		serialize() {
			return new c(this.message);
		}
	};
	static Client = b;
};
function T(e, t, n) {
	let r = [];
	for (; e.size;) {
		let i = e.view.getUint8(0), a = e.view.getUint32(1, !0), o = e.slice(0, 5 + a), s;
		for (let e of t) if (e.id === i) {
			s = e.constructor;
			break;
		}
		if (s) {
			let e = x.parse(s, o, n);
			r.push(e);
		}
		e = e.slice(5 + a);
	}
	return r;
}
function E(e) {
	{
		let t = new c(0);
		for (let n of e) t = t.concat(n.serialize());
		return t;
	}
}
var D = {
	1: S,
	2: C,
	4: w
}, O = class {
	constructor(e, t, n, r, i, a, o) {
		this.hostname = e, this.port = t, this.ws = n, this.connection = r, this.stream_id = i, this.stream_type = a, this.buffer_size = o, this.send_buffer = [], this.open = !0, this.onopen = () => {}, this.onclose = () => {}, this.onmessage = () => {};
	}
	send(e) {
		if (!this.open) throw Error("cannot send when stream is closed");
		if (this.buffer_size > 0 || this.stream_type === _.UDP) {
			let t = new l({
				type: g.DATA,
				stream_id: this.stream_id,
				payload: new d({ data: new c(e) })
			});
			this.ws.send(t.serialize().bytes), this.stream_type === _.TCP && this.buffer_size--;
		} else this.send_buffer.push(e);
	}
	continue_received(e) {
		for (this.buffer_size = e; this.buffer_size > 0 && this.send_buffer.length > 0;) this.send(this.send_buffer.shift());
	}
	close_buffers() {
		this.open = !1, this.send_buffer = [];
	}
	close(e = 1) {
		this.connection.close_stream(this, e);
	}
}, k = class {
	constructor(e, { wisp_version: t, wisp_extensions: n } = {}) {
		if (!e.endsWith("/")) throw TypeError("wisp endpoints must end with a trailing forward slash");
		this.wisp_url = e, this.wisp_version = t || 2, this.wisp_extensions = n || null, this.max_buffer_size = null, this.active_streams = {}, this.connected = !1, this.connecting = !1, this.next_stream_id = 1, this.server_exts = {}, this.client_exts = {}, this.info_received = !1, this.server_motd = null, this.udp_enabled = !0, this.onopen = () => {}, this.onclose = () => {}, this.onerror = () => {}, this.onmessage = () => {}, this.wisp_version === 2 && this.wisp_extensions === null && this.add_extensions(), this.connect_ws();
	}
	add_extensions() {
		this.wisp_extensions = [], this.wisp_extensions.push(new S({ client_config: {} })), this.wisp_extensions.push(new w({ client_config: {} }));
	}
	connect_ws() {
		let e = this.wisp_version === 2 ? "wisp-v2" : void 0;
		this.ws = new n(this.wisp_url, e), this.ws.binaryType = "arraybuffer", this.connecting = !0, this.ws.onmessage = (e) => {
			this.on_ws_msg(e), this.connected && this.connecting && (this.connecting = !1, this.onopen());
		}, this.ws.onclose = () => {
			this.cleanup(), this.onclose();
		}, this.ws.onerror = () => {
			this.wisp_version === 2 && !this.connected ? (this.ws.onclose = null, this.cleanup(), this.wisp_version = 1, this.connect_ws()) : (this.cleanup(), this.onerror());
		};
	}
	on_ws_msg(e) {
		let t = new c(new Uint8Array(e.data));
		if (t.size < l.min_size) return;
		let n = l.parse_all(t), r = this.active_streams[n.stream_id];
		if (n.stream_id === 0 && this.connecting) {
			if (n.type === g.CONTINUE && (this.max_buffer_size = n.payload.buffer_remaining, this.connected = !0, this.info_received || (this.wisp_version = 1)), n.type === g.INFO && this.wisp_version === 2) {
				let e = T(n.payload.extensions, this.wisp_extensions, "server");
				for (let t of e) for (let e of this.wisp_extensions) t.id === e.id && (this.server_exts[t.id] = t, this.client_exts[e.id] = e);
				this.info_received = !0, this.server_motd = this.server_exts[w.id]?.payload?.message, this.udp_enabled = !!this.server_exts[S.id];
				let t = E(this.wisp_extensions), r = new l({
					type: m.type,
					stream_id: 0,
					payload: new m({
						major_ver: this.wisp_version,
						minor_ver: 0,
						extensions: t
					})
				});
				this.ws.send(r.serialize().bytes);
			}
		} else r !== void 0 && (n.type === g.DATA ? r.onmessage(n.payload_bytes.bytes) : n.type === g.CONTINUE ? r.continue_received(n.payload.buffer_remaining) : n.type === g.CLOSE && this.close_stream(r, n.payload.reason, !1));
	}
	close() {
		this.ws.close();
	}
	cleanup() {
		this.connected = !1, this.connecting = !1;
		for (let e of Object.keys(this.active_streams)) this.close_stream(this.active_streams[e], 3, !1);
	}
	create_stream(e, t, n = 1) {
		let r = n;
		if (typeof r == "string" && (r = _[n.toUpperCase()]), r !== _.TCP && r !== _.UDP) throw Error("invalid stream type");
		if (r == _.UDP && !this.udp_enabled) throw Error("udp is not enabled for this wisp connection");
		if (!Number.isInteger(t) || t < 1 || t >= 2 ** 16) throw Error("invalid or disallowed port number");
		if (typeof e != "string" || e.trim().length === 0) throw Error("invalid hostname or hostname empty");
		e = e.trim();
		let i = this.next_stream_id++, a = new O(e, t, this.ws, this, i, r, this.max_buffer_size);
		this.active_streams[i] = a, a.open = this.connected;
		let o = new l({
			type: g.CONNECT,
			stream_id: i,
			payload: new u({
				stream_type: r,
				port: t,
				hostname: e
			})
		});
		return this.ws.send(o.serialize().bytes), a;
	}
	close_stream(e, t = null, n = !0) {
		if (!this.active_streams[e.stream_id] || (delete this.active_streams[e.stream_id], e.close_buffers(), e.onclose(t), !t || !n)) return;
		let r = new l({
			type: g.CLOSE,
			stream_id: e.stream_id,
			payload: new p({ reason: t })
		});
		this.ws.send(r.serialize().bytes);
	}
}, A = t.CloseEvent || Event, j = {}, M = class e extends EventTarget {
	static CONNECTING = 0;
	static OPEN = 1;
	static CLOSING = 2;
	static CLOSED = 3;
	constructor(t, n = null, r = {}) {
		super(), this.url = t, this.protocols = n, this.options = r, this.binaryType = "blob", this.stream = null, this.connection = null, this.onopen = null, this.onmessage = null, this.onclose = null, this.onerror = null, this.CONNECTING = e.CONNECTING, this.OPEN = e.OPEN, this.CLOSING = e.CLOSING, this.CLOSED = e.CLOSED, this._ready_state = this.CONNECTING;
		let i = this.url.split("/"), a = i.pop().split(":");
		this.host = a[0], this.port = parseInt(a[1]), this.real_url = i.join("/") + "/", this.init_connection();
	}
	fake_event_send(e) {
		this["on" + e.type]?.(e), this.dispatchEvent(e);
	}
	init_connection() {
		if (this.connection = j[this.real_url], !this.connection) this.connection = new k(this.real_url, this.options), this.connection.onopen = () => {
			this.init_stream();
		}, this.connection.onclose = () => {
			this.on_conn_close(!1);
		}, this.connection.onerror = () => {
			this.on_conn_close(!0);
		}, j[this.real_url] = this.connection;
		else if (this.connection.connected) this.connection = j[this.real_url], this.init_stream();
		else {
			let e = this.connection.onopen, t = this.connection.onclose, n = this.connection.onerror;
			this.connection.onopen = () => {
				e(), this.init_stream();
			}, this.connection.onclose = () => {
				t(), this.on_conn_close(!1);
			}, this.connection.onerror = () => {
				n(), this.on_conn_close(!0);
			};
		}
	}
	on_conn_close(e = !1) {
		this._ready_state !== this.CLOSED && (this._ready_state = this.CLOSED, e && this.fake_event_send(new Event("error")), this.fake_event_send(new A("close", { code: 1e3 })), delete j[this.real_url]);
	}
	init_stream() {
		this._ready_state !== this.CLOSED && (this._ready_state = this.OPEN, this.stream = this.connection.create_stream(this.host, this.port), this.stream.onmessage = (e) => {
			let t;
			if (this.binaryType == "blob") t = new Blob([e]);
			else if (this.binaryType == "arraybuffer") t = e.slice().buffer;
			else throw TypeError("invalid binaryType string");
			this.fake_event_send(new MessageEvent("message", { data: t }));
		}, this.stream.onclose = (e) => {
			this._ready_state !== this.CLOSED && (this._ready_state = this.CLOSED, e !== v.Voluntary && this.fake_event_send(new Event("error")), this.fake_event_send(new A("close", { code: e })));
		}, this.fake_event_send(new Event("open")));
	}
	send(e) {
		let t;
		if (e instanceof Uint8Array) t = e;
		else if (typeof e == "string") t = new TextEncoder().encode(e);
		else if (e instanceof Blob) {
			e.arrayBuffer().then((e) => {
				this.send(e);
			});
			return;
		} else if (e instanceof ArrayBuffer) t = new Uint8Array(e);
		else if (ArrayBuffer.isView(e)) t = new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
		else throw TypeError("invalid data type to be sent");
		if (!this.stream) throw TypeError("websocket is not ready");
		this.stream.send(t);
	}
	close() {
		if (this.stream) this.stream.close(v.Voluntary);
		else {
			if (this._ready_state === this.CLOSED) return;
			this._ready_state = this.CLOSED, this.fake_event_send(new A("close", { code: 1e3 }));
		}
	}
	get bufferedAmount() {
		if (!this.stream) return 0;
		let e = 0;
		for (let t of this.stream.send_buffer) e += t.length;
		return e;
	}
	get extensions() {
		return "";
	}
	get protocol() {
		return "binary";
	}
	get readyState() {
		return this._ready_state;
	}
}, N = e({
	ClientConnection: () => k,
	WispWebSocket: () => M,
	_wisp_connections: () => j
});
export { N as client, y as extensions, r as packet };
