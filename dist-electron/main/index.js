var uw = Object.defineProperty;
var Nh = (e) => {
  throw TypeError(e);
};
var fw = (e, t, r) => t in e ? uw(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var Ji = (e, t, r) => fw(e, typeof t != "symbol" ? t + "" : t, r), Oh = (e, t, r) => t.has(e) || Nh("Cannot " + r);
var De = (e, t, r) => (Oh(e, t, "read from private field"), r ? r.call(e) : t.get(e)), Qi = (e, t, r) => t.has(e) ? Nh("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), Zi = (e, t, r, n) => (Oh(e, t, "write to private field"), n ? n.call(e, r) : t.set(e, r), r);
import Cr, { shell as iy, BrowserWindow as tr, screen as As, ipcMain as hr, app as ft, session as Ah, protocol as dw } from "electron";
import { fileURLToPath as sy } from "node:url";
import pe from "node:path";
import Ou from "node:os";
import hw from "node:http";
import Ue from "node:process";
import { promisify as st, isDeepStrictEqual as pw } from "node:util";
import fe from "node:fs";
import es from "node:crypto";
import mw from "node:assert";
import "node:events";
import "node:stream";
import fn from "fs";
import gw from "constants";
import Ks from "stream";
import Au from "util";
import oy from "assert";
import Me from "path";
import za from "child_process";
import ay from "events";
import Ys from "crypto";
import cy from "tty";
import Wa from "os";
import dn from "url";
import ly from "zlib";
import yw from "http";
const jn = (e) => {
  const t = typeof e;
  return e !== null && (t === "object" || t === "function");
}, Bc = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]), vw = new Set("0123456789");
function Ka(e) {
  const t = [];
  let r = "", n = "start", i = !1;
  for (const s of e)
    switch (s) {
      case "\\": {
        if (n === "index")
          throw new Error("Invalid character in an index");
        if (n === "indexEnd")
          throw new Error("Invalid character after an index");
        i && (r += s), n = "property", i = !i;
        break;
      }
      case ".": {
        if (n === "index")
          throw new Error("Invalid character in an index");
        if (n === "indexEnd") {
          n = "property";
          break;
        }
        if (i) {
          i = !1, r += s;
          break;
        }
        if (Bc.has(r))
          return [];
        t.push(r), r = "", n = "property";
        break;
      }
      case "[": {
        if (n === "index")
          throw new Error("Invalid character in an index");
        if (n === "indexEnd") {
          n = "index";
          break;
        }
        if (i) {
          i = !1, r += s;
          break;
        }
        if (n === "property") {
          if (Bc.has(r))
            return [];
          t.push(r), r = "";
        }
        n = "index";
        break;
      }
      case "]": {
        if (n === "index") {
          t.push(Number.parseInt(r, 10)), r = "", n = "indexEnd";
          break;
        }
        if (n === "indexEnd")
          throw new Error("Invalid character after an index");
      }
      default: {
        if (n === "index" && !vw.has(s))
          throw new Error("Invalid character in an index");
        if (n === "indexEnd")
          throw new Error("Invalid character after an index");
        n === "start" && (n = "property"), i && (i = !1, r += "\\"), r += s;
      }
    }
  switch (i && (r += "\\"), n) {
    case "property": {
      if (Bc.has(r))
        return [];
      t.push(r);
      break;
    }
    case "index":
      throw new Error("Index was not closed");
    case "start": {
      t.push("");
      break;
    }
  }
  return t;
}
function Iu(e, t) {
  if (typeof t != "number" && Array.isArray(e)) {
    const r = Number.parseInt(t, 10);
    return Number.isInteger(r) && e[r] === e[t];
  }
  return !1;
}
function uy(e, t) {
  if (Iu(e, t))
    throw new Error("Cannot use string index");
}
function $w(e, t, r) {
  if (!jn(e) || typeof t != "string")
    return r === void 0 ? e : r;
  const n = Ka(t);
  if (n.length === 0)
    return r;
  for (let i = 0; i < n.length; i++) {
    const s = n[i];
    if (Iu(e, s) ? e = i === n.length - 1 ? void 0 : null : e = e[s], e == null) {
      if (i !== n.length - 1)
        return r;
      break;
    }
  }
  return e === void 0 ? r : e;
}
function Ih(e, t, r) {
  if (!jn(e) || typeof t != "string")
    return e;
  const n = e, i = Ka(t);
  for (let s = 0; s < i.length; s++) {
    const o = i[s];
    uy(e, o), s === i.length - 1 ? e[o] = r : jn(e[o]) || (e[o] = typeof i[s + 1] == "number" ? [] : {}), e = e[o];
  }
  return n;
}
function _w(e, t) {
  if (!jn(e) || typeof t != "string")
    return !1;
  const r = Ka(t);
  for (let n = 0; n < r.length; n++) {
    const i = r[n];
    if (uy(e, i), n === r.length - 1)
      return delete e[i], !0;
    if (e = e[i], !jn(e))
      return !1;
  }
}
function ww(e, t) {
  if (!jn(e) || typeof t != "string")
    return !1;
  const r = Ka(t);
  if (r.length === 0)
    return !1;
  for (const n of r) {
    if (!jn(e) || !(n in e) || Iu(e, n))
      return !1;
    e = e[n];
  }
  return !0;
}
const Xr = Ou.homedir(), Cu = Ou.tmpdir(), { env: ui } = Ue, Ew = (e) => {
  const t = pe.join(Xr, "Library");
  return {
    data: pe.join(t, "Application Support", e),
    config: pe.join(t, "Preferences", e),
    cache: pe.join(t, "Caches", e),
    log: pe.join(t, "Logs", e),
    temp: pe.join(Cu, e)
  };
}, bw = (e) => {
  const t = ui.APPDATA || pe.join(Xr, "AppData", "Roaming"), r = ui.LOCALAPPDATA || pe.join(Xr, "AppData", "Local");
  return {
    // Data/config/cache/log are invented by me as Windows isn't opinionated about this
    data: pe.join(r, e, "Data"),
    config: pe.join(t, e, "Config"),
    cache: pe.join(r, e, "Cache"),
    log: pe.join(r, e, "Log"),
    temp: pe.join(Cu, e)
  };
}, Sw = (e) => {
  const t = pe.basename(Xr);
  return {
    data: pe.join(ui.XDG_DATA_HOME || pe.join(Xr, ".local", "share"), e),
    config: pe.join(ui.XDG_CONFIG_HOME || pe.join(Xr, ".config"), e),
    cache: pe.join(ui.XDG_CACHE_HOME || pe.join(Xr, ".cache"), e),
    // https://wiki.debian.org/XDGBaseDirectorySpecification#state
    log: pe.join(ui.XDG_STATE_HOME || pe.join(Xr, ".local", "state"), e),
    temp: pe.join(Cu, t, e)
  };
};
function Pw(e, { suffix: t = "nodejs" } = {}) {
  if (typeof e != "string")
    throw new TypeError(`Expected a string, got ${typeof e}`);
  return t && (e += `-${t}`), Ue.platform === "darwin" ? Ew(e) : Ue.platform === "win32" ? bw(e) : Sw(e);
}
const xr = (e, t) => {
  const { onError: r } = t;
  return function(...i) {
    return e.apply(void 0, i).catch(r);
  };
}, br = (e, t) => {
  const { onError: r } = t;
  return function(...i) {
    try {
      return e.apply(void 0, i);
    } catch (s) {
      return r(s);
    }
  };
}, Tw = 250, Vr = (e, t) => {
  const { isRetriable: r } = t;
  return function(i) {
    const { timeout: s } = i, o = i.interval ?? Tw, a = Date.now() + s;
    return function c(...u) {
      return e.apply(void 0, u).catch((l) => {
        if (!r(l) || Date.now() >= a)
          throw l;
        const f = Math.round(o * Math.random());
        return f > 0 ? new Promise((d) => setTimeout(d, f)).then(() => c.apply(void 0, u)) : c.apply(void 0, u);
      });
    };
  };
}, qr = (e, t) => {
  const { isRetriable: r } = t;
  return function(i) {
    const { timeout: s } = i, o = Date.now() + s;
    return function(...c) {
      for (; ; )
        try {
          return e.apply(void 0, c);
        } catch (u) {
          if (!r(u) || Date.now() >= o)
            throw u;
          continue;
        }
    };
  };
}, fi = {
  /* API */
  isChangeErrorOk: (e) => {
    if (!fi.isNodeError(e))
      return !1;
    const { code: t } = e;
    return t === "ENOSYS" || !Rw && (t === "EINVAL" || t === "EPERM");
  },
  isNodeError: (e) => e instanceof Error,
  isRetriableError: (e) => {
    if (!fi.isNodeError(e))
      return !1;
    const { code: t } = e;
    return t === "EMFILE" || t === "ENFILE" || t === "EAGAIN" || t === "EBUSY" || t === "EACCESS" || t === "EACCES" || t === "EACCS" || t === "EPERM";
  },
  onChangeError: (e) => {
    if (!fi.isNodeError(e))
      throw e;
    if (!fi.isChangeErrorOk(e))
      throw e;
  }
}, Eo = {
  onError: fi.onChangeError
}, Dt = {
  onError: () => {
  }
}, Rw = Ue.getuid ? !Ue.getuid() : !1, ot = {
  isRetriable: fi.isRetriableError
}, ct = {
  attempt: {
    /* ASYNC */
    chmod: xr(st(fe.chmod), Eo),
    chown: xr(st(fe.chown), Eo),
    close: xr(st(fe.close), Dt),
    fsync: xr(st(fe.fsync), Dt),
    mkdir: xr(st(fe.mkdir), Dt),
    realpath: xr(st(fe.realpath), Dt),
    stat: xr(st(fe.stat), Dt),
    unlink: xr(st(fe.unlink), Dt),
    /* SYNC */
    chmodSync: br(fe.chmodSync, Eo),
    chownSync: br(fe.chownSync, Eo),
    closeSync: br(fe.closeSync, Dt),
    existsSync: br(fe.existsSync, Dt),
    fsyncSync: br(fe.fsync, Dt),
    mkdirSync: br(fe.mkdirSync, Dt),
    realpathSync: br(fe.realpathSync, Dt),
    statSync: br(fe.statSync, Dt),
    unlinkSync: br(fe.unlinkSync, Dt)
  },
  retry: {
    /* ASYNC */
    close: Vr(st(fe.close), ot),
    fsync: Vr(st(fe.fsync), ot),
    open: Vr(st(fe.open), ot),
    readFile: Vr(st(fe.readFile), ot),
    rename: Vr(st(fe.rename), ot),
    stat: Vr(st(fe.stat), ot),
    write: Vr(st(fe.write), ot),
    writeFile: Vr(st(fe.writeFile), ot),
    /* SYNC */
    closeSync: qr(fe.closeSync, ot),
    fsyncSync: qr(fe.fsyncSync, ot),
    openSync: qr(fe.openSync, ot),
    readFileSync: qr(fe.readFileSync, ot),
    renameSync: qr(fe.renameSync, ot),
    statSync: qr(fe.statSync, ot),
    writeSync: qr(fe.writeSync, ot),
    writeFileSync: qr(fe.writeFileSync, ot)
  }
}, Nw = "utf8", Ch = 438, Ow = 511, Aw = {}, Iw = Ue.geteuid ? Ue.geteuid() : -1, Cw = Ue.getegid ? Ue.getegid() : -1, Dw = 1e3, kw = !!Ue.getuid;
Ue.getuid && Ue.getuid();
const Dh = 128, Lw = (e) => e instanceof Error && "code" in e, kh = (e) => typeof e == "string", Gc = (e) => e === void 0, Fw = Ue.platform === "linux", fy = Ue.platform === "win32", Du = ["SIGHUP", "SIGINT", "SIGTERM"];
fy || Du.push("SIGALRM", "SIGABRT", "SIGVTALRM", "SIGXCPU", "SIGXFSZ", "SIGUSR2", "SIGTRAP", "SIGSYS", "SIGQUIT", "SIGIOT");
Fw && Du.push("SIGIO", "SIGPOLL", "SIGPWR", "SIGSTKFLT");
class jw {
  /* CONSTRUCTOR */
  constructor() {
    this.callbacks = /* @__PURE__ */ new Set(), this.exited = !1, this.exit = (t) => {
      if (!this.exited) {
        this.exited = !0;
        for (const r of this.callbacks)
          r();
        t && (fy && t !== "SIGINT" && t !== "SIGTERM" && t !== "SIGKILL" ? Ue.kill(Ue.pid, "SIGTERM") : Ue.kill(Ue.pid, t));
      }
    }, this.hook = () => {
      Ue.once("exit", () => this.exit());
      for (const t of Du)
        try {
          Ue.once(t, () => this.exit(t));
        } catch {
        }
    }, this.register = (t) => (this.callbacks.add(t), () => {
      this.callbacks.delete(t);
    }), this.hook();
  }
}
const Uw = new jw(), Mw = Uw.register, lt = {
  /* VARIABLES */
  store: {},
  // filePath => purge
  /* API */
  create: (e) => {
    const t = `000000${Math.floor(Math.random() * 16777215).toString(16)}`.slice(-6), i = `.tmp-${Date.now().toString().slice(-10)}${t}`;
    return `${e}${i}`;
  },
  get: (e, t, r = !0) => {
    const n = lt.truncate(t(e));
    return n in lt.store ? lt.get(e, t, r) : (lt.store[n] = r, [n, () => delete lt.store[n]]);
  },
  purge: (e) => {
    lt.store[e] && (delete lt.store[e], ct.attempt.unlink(e));
  },
  purgeSync: (e) => {
    lt.store[e] && (delete lt.store[e], ct.attempt.unlinkSync(e));
  },
  purgeSyncAll: () => {
    for (const e in lt.store)
      lt.purgeSync(e);
  },
  truncate: (e) => {
    const t = pe.basename(e);
    if (t.length <= Dh)
      return e;
    const r = /^(\.?)(.*?)((?:\.[^.]+)?(?:\.tmp-\d{10}[a-f0-9]{6})?)$/.exec(t);
    if (!r)
      return e;
    const n = t.length - Dh;
    return `${e.slice(0, -t.length)}${r[1]}${r[2].slice(0, -n)}${r[3]}`;
  }
};
Mw(lt.purgeSyncAll);
function dy(e, t, r = Aw) {
  if (kh(r))
    return dy(e, t, { encoding: r });
  const i = { timeout: r.timeout ?? Dw };
  let s = null, o = null, a = null;
  try {
    const c = ct.attempt.realpathSync(e), u = !!c;
    e = c || e, [o, s] = lt.get(e, r.tmpCreate || lt.create, r.tmpPurge !== !1);
    const l = kw && Gc(r.chown), f = Gc(r.mode);
    if (u && (l || f)) {
      const p = ct.attempt.statSync(e);
      p && (r = { ...r }, l && (r.chown = { uid: p.uid, gid: p.gid }), f && (r.mode = p.mode));
    }
    if (!u) {
      const p = pe.dirname(e);
      ct.attempt.mkdirSync(p, {
        mode: Ow,
        recursive: !0
      });
    }
    a = ct.retry.openSync(i)(o, "w", r.mode || Ch), r.tmpCreated && r.tmpCreated(o), kh(t) ? ct.retry.writeSync(i)(a, t, 0, r.encoding || Nw) : Gc(t) || ct.retry.writeSync(i)(a, t, 0, t.length, 0), r.fsync !== !1 && (r.fsyncWait !== !1 ? ct.retry.fsyncSync(i)(a) : ct.attempt.fsync(a)), ct.retry.closeSync(i)(a), a = null, r.chown && (r.chown.uid !== Iw || r.chown.gid !== Cw) && ct.attempt.chownSync(o, r.chown.uid, r.chown.gid), r.mode && r.mode !== Ch && ct.attempt.chmodSync(o, r.mode);
    try {
      ct.retry.renameSync(i)(o, e);
    } catch (p) {
      if (!Lw(p) || p.code !== "ENAMETOOLONG")
        throw p;
      ct.retry.renameSync(i)(o, lt.truncate(e));
    }
    s(), o = null;
  } finally {
    a && ct.attempt.closeSync(a), o && lt.purge(o);
  }
}
var vt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function hy(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Kl = { exports: {} }, py = {}, Sr = {}, _n = {}, Xs = {}, le = {}, Is = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.regexpCode = e.getEsmExportName = e.getProperty = e.safeStringify = e.stringify = e.strConcat = e.addCodeArg = e.str = e._ = e.nil = e._Code = e.Name = e.IDENTIFIER = e._CodeOrName = void 0;
  class t {
  }
  e._CodeOrName = t, e.IDENTIFIER = /^[a-z$_][a-z$_0-9]*$/i;
  class r extends t {
    constructor(E) {
      if (super(), !e.IDENTIFIER.test(E))
        throw new Error("CodeGen: name must be a valid identifier");
      this.str = E;
    }
    toString() {
      return this.str;
    }
    emptyStr() {
      return !1;
    }
    get names() {
      return { [this.str]: 1 };
    }
  }
  e.Name = r;
  class n extends t {
    constructor(E) {
      super(), this._items = typeof E == "string" ? [E] : E;
    }
    toString() {
      return this.str;
    }
    emptyStr() {
      if (this._items.length > 1)
        return !1;
      const E = this._items[0];
      return E === "" || E === '""';
    }
    get str() {
      var E;
      return (E = this._str) !== null && E !== void 0 ? E : this._str = this._items.reduce((T, k) => `${T}${k}`, "");
    }
    get names() {
      var E;
      return (E = this._names) !== null && E !== void 0 ? E : this._names = this._items.reduce((T, k) => (k instanceof r && (T[k.str] = (T[k.str] || 0) + 1), T), {});
    }
  }
  e._Code = n, e.nil = new n("");
  function i(g, ...E) {
    const T = [g[0]];
    let k = 0;
    for (; k < E.length; )
      a(T, E[k]), T.push(g[++k]);
    return new n(T);
  }
  e._ = i;
  const s = new n("+");
  function o(g, ...E) {
    const T = [d(g[0])];
    let k = 0;
    for (; k < E.length; )
      T.push(s), a(T, E[k]), T.push(s, d(g[++k]));
    return c(T), new n(T);
  }
  e.str = o;
  function a(g, E) {
    E instanceof n ? g.push(...E._items) : E instanceof r ? g.push(E) : g.push(f(E));
  }
  e.addCodeArg = a;
  function c(g) {
    let E = 1;
    for (; E < g.length - 1; ) {
      if (g[E] === s) {
        const T = u(g[E - 1], g[E + 1]);
        if (T !== void 0) {
          g.splice(E - 1, 3, T);
          continue;
        }
        g[E++] = "+";
      }
      E++;
    }
  }
  function u(g, E) {
    if (E === '""')
      return g;
    if (g === '""')
      return E;
    if (typeof g == "string")
      return E instanceof r || g[g.length - 1] !== '"' ? void 0 : typeof E != "string" ? `${g.slice(0, -1)}${E}"` : E[0] === '"' ? g.slice(0, -1) + E.slice(1) : void 0;
    if (typeof E == "string" && E[0] === '"' && !(g instanceof r))
      return `"${g}${E.slice(1)}`;
  }
  function l(g, E) {
    return E.emptyStr() ? g : g.emptyStr() ? E : o`${g}${E}`;
  }
  e.strConcat = l;
  function f(g) {
    return typeof g == "number" || typeof g == "boolean" || g === null ? g : d(Array.isArray(g) ? g.join(",") : g);
  }
  function p(g) {
    return new n(d(g));
  }
  e.stringify = p;
  function d(g) {
    return JSON.stringify(g).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  }
  e.safeStringify = d;
  function $(g) {
    return typeof g == "string" && e.IDENTIFIER.test(g) ? new n(`.${g}`) : i`[${g}]`;
  }
  e.getProperty = $;
  function m(g) {
    if (typeof g == "string" && e.IDENTIFIER.test(g))
      return new n(`${g}`);
    throw new Error(`CodeGen: invalid export name: ${g}, use explicit $id name mapping`);
  }
  e.getEsmExportName = m;
  function w(g) {
    return new n(g.toString());
  }
  e.regexpCode = w;
})(Is);
var Yl = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.ValueScope = e.ValueScopeName = e.Scope = e.varKinds = e.UsedValueState = void 0;
  const t = Is;
  class r extends Error {
    constructor(u) {
      super(`CodeGen: "code" for ${u} not defined`), this.value = u.value;
    }
  }
  var n;
  (function(c) {
    c[c.Started = 0] = "Started", c[c.Completed = 1] = "Completed";
  })(n || (e.UsedValueState = n = {})), e.varKinds = {
    const: new t.Name("const"),
    let: new t.Name("let"),
    var: new t.Name("var")
  };
  class i {
    constructor({ prefixes: u, parent: l } = {}) {
      this._names = {}, this._prefixes = u, this._parent = l;
    }
    toName(u) {
      return u instanceof t.Name ? u : this.name(u);
    }
    name(u) {
      return new t.Name(this._newName(u));
    }
    _newName(u) {
      const l = this._names[u] || this._nameGroup(u);
      return `${u}${l.index++}`;
    }
    _nameGroup(u) {
      var l, f;
      if (!((f = (l = this._parent) === null || l === void 0 ? void 0 : l._prefixes) === null || f === void 0) && f.has(u) || this._prefixes && !this._prefixes.has(u))
        throw new Error(`CodeGen: prefix "${u}" is not allowed in this scope`);
      return this._names[u] = { prefix: u, index: 0 };
    }
  }
  e.Scope = i;
  class s extends t.Name {
    constructor(u, l) {
      super(l), this.prefix = u;
    }
    setValue(u, { property: l, itemIndex: f }) {
      this.value = u, this.scopePath = (0, t._)`.${new t.Name(l)}[${f}]`;
    }
  }
  e.ValueScopeName = s;
  const o = (0, t._)`\n`;
  class a extends i {
    constructor(u) {
      super(u), this._values = {}, this._scope = u.scope, this.opts = { ...u, _n: u.lines ? o : t.nil };
    }
    get() {
      return this._scope;
    }
    name(u) {
      return new s(u, this._newName(u));
    }
    value(u, l) {
      var f;
      if (l.ref === void 0)
        throw new Error("CodeGen: ref must be passed in value");
      const p = this.toName(u), { prefix: d } = p, $ = (f = l.key) !== null && f !== void 0 ? f : l.ref;
      let m = this._values[d];
      if (m) {
        const E = m.get($);
        if (E)
          return E;
      } else
        m = this._values[d] = /* @__PURE__ */ new Map();
      m.set($, p);
      const w = this._scope[d] || (this._scope[d] = []), g = w.length;
      return w[g] = l.ref, p.setValue(l, { property: d, itemIndex: g }), p;
    }
    getValue(u, l) {
      const f = this._values[u];
      if (f)
        return f.get(l);
    }
    scopeRefs(u, l = this._values) {
      return this._reduceValues(l, (f) => {
        if (f.scopePath === void 0)
          throw new Error(`CodeGen: name "${f}" has no value`);
        return (0, t._)`${u}${f.scopePath}`;
      });
    }
    scopeCode(u = this._values, l, f) {
      return this._reduceValues(u, (p) => {
        if (p.value === void 0)
          throw new Error(`CodeGen: name "${p}" has no value`);
        return p.value.code;
      }, l, f);
    }
    _reduceValues(u, l, f = {}, p) {
      let d = t.nil;
      for (const $ in u) {
        const m = u[$];
        if (!m)
          continue;
        const w = f[$] = f[$] || /* @__PURE__ */ new Map();
        m.forEach((g) => {
          if (w.has(g))
            return;
          w.set(g, n.Started);
          let E = l(g);
          if (E) {
            const T = this.opts.es5 ? e.varKinds.var : e.varKinds.const;
            d = (0, t._)`${d}${T} ${g} = ${E};${this.opts._n}`;
          } else if (E = p == null ? void 0 : p(g))
            d = (0, t._)`${d}${E}${this.opts._n}`;
          else
            throw new r(g);
          w.set(g, n.Completed);
        });
      }
      return d;
    }
  }
  e.ValueScope = a;
})(Yl);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.or = e.and = e.not = e.CodeGen = e.operators = e.varKinds = e.ValueScopeName = e.ValueScope = e.Scope = e.Name = e.regexpCode = e.stringify = e.getProperty = e.nil = e.strConcat = e.str = e._ = void 0;
  const t = Is, r = Yl;
  var n = Is;
  Object.defineProperty(e, "_", { enumerable: !0, get: function() {
    return n._;
  } }), Object.defineProperty(e, "str", { enumerable: !0, get: function() {
    return n.str;
  } }), Object.defineProperty(e, "strConcat", { enumerable: !0, get: function() {
    return n.strConcat;
  } }), Object.defineProperty(e, "nil", { enumerable: !0, get: function() {
    return n.nil;
  } }), Object.defineProperty(e, "getProperty", { enumerable: !0, get: function() {
    return n.getProperty;
  } }), Object.defineProperty(e, "stringify", { enumerable: !0, get: function() {
    return n.stringify;
  } }), Object.defineProperty(e, "regexpCode", { enumerable: !0, get: function() {
    return n.regexpCode;
  } }), Object.defineProperty(e, "Name", { enumerable: !0, get: function() {
    return n.Name;
  } });
  var i = Yl;
  Object.defineProperty(e, "Scope", { enumerable: !0, get: function() {
    return i.Scope;
  } }), Object.defineProperty(e, "ValueScope", { enumerable: !0, get: function() {
    return i.ValueScope;
  } }), Object.defineProperty(e, "ValueScopeName", { enumerable: !0, get: function() {
    return i.ValueScopeName;
  } }), Object.defineProperty(e, "varKinds", { enumerable: !0, get: function() {
    return i.varKinds;
  } }), e.operators = {
    GT: new t._Code(">"),
    GTE: new t._Code(">="),
    LT: new t._Code("<"),
    LTE: new t._Code("<="),
    EQ: new t._Code("==="),
    NEQ: new t._Code("!=="),
    NOT: new t._Code("!"),
    OR: new t._Code("||"),
    AND: new t._Code("&&"),
    ADD: new t._Code("+")
  };
  class s {
    optimizeNodes() {
      return this;
    }
    optimizeNames(h, _) {
      return this;
    }
  }
  class o extends s {
    constructor(h, _, N) {
      super(), this.varKind = h, this.name = _, this.rhs = N;
    }
    render({ es5: h, _n: _ }) {
      const N = h ? r.varKinds.var : this.varKind, B = this.rhs === void 0 ? "" : ` = ${this.rhs}`;
      return `${N} ${this.name}${B};` + _;
    }
    optimizeNames(h, _) {
      if (h[this.name.str])
        return this.rhs && (this.rhs = D(this.rhs, h, _)), this;
    }
    get names() {
      return this.rhs instanceof t._CodeOrName ? this.rhs.names : {};
    }
  }
  class a extends s {
    constructor(h, _, N) {
      super(), this.lhs = h, this.rhs = _, this.sideEffects = N;
    }
    render({ _n: h }) {
      return `${this.lhs} = ${this.rhs};` + h;
    }
    optimizeNames(h, _) {
      if (!(this.lhs instanceof t.Name && !h[this.lhs.str] && !this.sideEffects))
        return this.rhs = D(this.rhs, h, _), this;
    }
    get names() {
      const h = this.lhs instanceof t.Name ? {} : { ...this.lhs.names };
      return ee(h, this.rhs);
    }
  }
  class c extends a {
    constructor(h, _, N, B) {
      super(h, N, B), this.op = _;
    }
    render({ _n: h }) {
      return `${this.lhs} ${this.op}= ${this.rhs};` + h;
    }
  }
  class u extends s {
    constructor(h) {
      super(), this.label = h, this.names = {};
    }
    render({ _n: h }) {
      return `${this.label}:` + h;
    }
  }
  class l extends s {
    constructor(h) {
      super(), this.label = h, this.names = {};
    }
    render({ _n: h }) {
      return `break${this.label ? ` ${this.label}` : ""};` + h;
    }
  }
  class f extends s {
    constructor(h) {
      super(), this.error = h;
    }
    render({ _n: h }) {
      return `throw ${this.error};` + h;
    }
    get names() {
      return this.error.names;
    }
  }
  class p extends s {
    constructor(h) {
      super(), this.code = h;
    }
    render({ _n: h }) {
      return `${this.code};` + h;
    }
    optimizeNodes() {
      return `${this.code}` ? this : void 0;
    }
    optimizeNames(h, _) {
      return this.code = D(this.code, h, _), this;
    }
    get names() {
      return this.code instanceof t._CodeOrName ? this.code.names : {};
    }
  }
  class d extends s {
    constructor(h = []) {
      super(), this.nodes = h;
    }
    render(h) {
      return this.nodes.reduce((_, N) => _ + N.render(h), "");
    }
    optimizeNodes() {
      const { nodes: h } = this;
      let _ = h.length;
      for (; _--; ) {
        const N = h[_].optimizeNodes();
        Array.isArray(N) ? h.splice(_, 1, ...N) : N ? h[_] = N : h.splice(_, 1);
      }
      return h.length > 0 ? this : void 0;
    }
    optimizeNames(h, _) {
      const { nodes: N } = this;
      let B = N.length;
      for (; B--; ) {
        const G = N[B];
        G.optimizeNames(h, _) || (L(h, G.names), N.splice(B, 1));
      }
      return N.length > 0 ? this : void 0;
    }
    get names() {
      return this.nodes.reduce((h, _) => K(h, _.names), {});
    }
  }
  class $ extends d {
    render(h) {
      return "{" + h._n + super.render(h) + "}" + h._n;
    }
  }
  class m extends d {
  }
  class w extends $ {
  }
  w.kind = "else";
  class g extends $ {
    constructor(h, _) {
      super(_), this.condition = h;
    }
    render(h) {
      let _ = `if(${this.condition})` + super.render(h);
      return this.else && (_ += "else " + this.else.render(h)), _;
    }
    optimizeNodes() {
      super.optimizeNodes();
      const h = this.condition;
      if (h === !0)
        return this.nodes;
      let _ = this.else;
      if (_) {
        const N = _.optimizeNodes();
        _ = this.else = Array.isArray(N) ? new w(N) : N;
      }
      if (_)
        return h === !1 ? _ instanceof g ? _ : _.nodes : this.nodes.length ? this : new g(V(h), _ instanceof g ? [_] : _.nodes);
      if (!(h === !1 || !this.nodes.length))
        return this;
    }
    optimizeNames(h, _) {
      var N;
      if (this.else = (N = this.else) === null || N === void 0 ? void 0 : N.optimizeNames(h, _), !!(super.optimizeNames(h, _) || this.else))
        return this.condition = D(this.condition, h, _), this;
    }
    get names() {
      const h = super.names;
      return ee(h, this.condition), this.else && K(h, this.else.names), h;
    }
  }
  g.kind = "if";
  class E extends $ {
  }
  E.kind = "for";
  class T extends E {
    constructor(h) {
      super(), this.iteration = h;
    }
    render(h) {
      return `for(${this.iteration})` + super.render(h);
    }
    optimizeNames(h, _) {
      if (super.optimizeNames(h, _))
        return this.iteration = D(this.iteration, h, _), this;
    }
    get names() {
      return K(super.names, this.iteration.names);
    }
  }
  class k extends E {
    constructor(h, _, N, B) {
      super(), this.varKind = h, this.name = _, this.from = N, this.to = B;
    }
    render(h) {
      const _ = h.es5 ? r.varKinds.var : this.varKind, { name: N, from: B, to: G } = this;
      return `for(${_} ${N}=${B}; ${N}<${G}; ${N}++)` + super.render(h);
    }
    get names() {
      const h = ee(super.names, this.from);
      return ee(h, this.to);
    }
  }
  class M extends E {
    constructor(h, _, N, B) {
      super(), this.loop = h, this.varKind = _, this.name = N, this.iterable = B;
    }
    render(h) {
      return `for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})` + super.render(h);
    }
    optimizeNames(h, _) {
      if (super.optimizeNames(h, _))
        return this.iterable = D(this.iterable, h, _), this;
    }
    get names() {
      return K(super.names, this.iterable.names);
    }
  }
  class W extends $ {
    constructor(h, _, N) {
      super(), this.name = h, this.args = _, this.async = N;
    }
    render(h) {
      return `${this.async ? "async " : ""}function ${this.name}(${this.args})` + super.render(h);
    }
  }
  W.kind = "func";
  class X extends d {
    render(h) {
      return "return " + super.render(h);
    }
  }
  X.kind = "return";
  class oe extends $ {
    render(h) {
      let _ = "try" + super.render(h);
      return this.catch && (_ += this.catch.render(h)), this.finally && (_ += this.finally.render(h)), _;
    }
    optimizeNodes() {
      var h, _;
      return super.optimizeNodes(), (h = this.catch) === null || h === void 0 || h.optimizeNodes(), (_ = this.finally) === null || _ === void 0 || _.optimizeNodes(), this;
    }
    optimizeNames(h, _) {
      var N, B;
      return super.optimizeNames(h, _), (N = this.catch) === null || N === void 0 || N.optimizeNames(h, _), (B = this.finally) === null || B === void 0 || B.optimizeNames(h, _), this;
    }
    get names() {
      const h = super.names;
      return this.catch && K(h, this.catch.names), this.finally && K(h, this.finally.names), h;
    }
  }
  class Y extends $ {
    constructor(h) {
      super(), this.error = h;
    }
    render(h) {
      return `catch(${this.error})` + super.render(h);
    }
  }
  Y.kind = "catch";
  class C extends $ {
    render(h) {
      return "finally" + super.render(h);
    }
  }
  C.kind = "finally";
  class z {
    constructor(h, _ = {}) {
      this._values = {}, this._blockStarts = [], this._constants = {}, this.opts = { ..._, _n: _.lines ? `
` : "" }, this._extScope = h, this._scope = new r.Scope({ parent: h }), this._nodes = [new m()];
    }
    toString() {
      return this._root.render(this.opts);
    }
    // returns unique name in the internal scope
    name(h) {
      return this._scope.name(h);
    }
    // reserves unique name in the external scope
    scopeName(h) {
      return this._extScope.name(h);
    }
    // reserves unique name in the external scope and assigns value to it
    scopeValue(h, _) {
      const N = this._extScope.value(h, _);
      return (this._values[N.prefix] || (this._values[N.prefix] = /* @__PURE__ */ new Set())).add(N), N;
    }
    getScopeValue(h, _) {
      return this._extScope.getValue(h, _);
    }
    // return code that assigns values in the external scope to the names that are used internally
    // (same names that were returned by gen.scopeName or gen.scopeValue)
    scopeRefs(h) {
      return this._extScope.scopeRefs(h, this._values);
    }
    scopeCode() {
      return this._extScope.scopeCode(this._values);
    }
    _def(h, _, N, B) {
      const G = this._scope.toName(_);
      return N !== void 0 && B && (this._constants[G.str] = N), this._leafNode(new o(h, G, N)), G;
    }
    // `const` declaration (`var` in es5 mode)
    const(h, _, N) {
      return this._def(r.varKinds.const, h, _, N);
    }
    // `let` declaration with optional assignment (`var` in es5 mode)
    let(h, _, N) {
      return this._def(r.varKinds.let, h, _, N);
    }
    // `var` declaration with optional assignment
    var(h, _, N) {
      return this._def(r.varKinds.var, h, _, N);
    }
    // assignment code
    assign(h, _, N) {
      return this._leafNode(new a(h, _, N));
    }
    // `+=` code
    add(h, _) {
      return this._leafNode(new c(h, e.operators.ADD, _));
    }
    // appends passed SafeExpr to code or executes Block
    code(h) {
      return typeof h == "function" ? h() : h !== t.nil && this._leafNode(new p(h)), this;
    }
    // returns code for object literal for the passed argument list of key-value pairs
    object(...h) {
      const _ = ["{"];
      for (const [N, B] of h)
        _.length > 1 && _.push(","), _.push(N), (N !== B || this.opts.es5) && (_.push(":"), (0, t.addCodeArg)(_, B));
      return _.push("}"), new t._Code(_);
    }
    // `if` clause (or statement if `thenBody` and, optionally, `elseBody` are passed)
    if(h, _, N) {
      if (this._blockNode(new g(h)), _ && N)
        this.code(_).else().code(N).endIf();
      else if (_)
        this.code(_).endIf();
      else if (N)
        throw new Error('CodeGen: "else" body without "then" body');
      return this;
    }
    // `else if` clause - invalid without `if` or after `else` clauses
    elseIf(h) {
      return this._elseNode(new g(h));
    }
    // `else` clause - only valid after `if` or `else if` clauses
    else() {
      return this._elseNode(new w());
    }
    // end `if` statement (needed if gen.if was used only with condition)
    endIf() {
      return this._endBlockNode(g, w);
    }
    _for(h, _) {
      return this._blockNode(h), _ && this.code(_).endFor(), this;
    }
    // a generic `for` clause (or statement if `forBody` is passed)
    for(h, _) {
      return this._for(new T(h), _);
    }
    // `for` statement for a range of values
    forRange(h, _, N, B, G = this.opts.es5 ? r.varKinds.var : r.varKinds.let) {
      const re = this._scope.toName(h);
      return this._for(new k(G, re, _, N), () => B(re));
    }
    // `for-of` statement (in es5 mode replace with a normal for loop)
    forOf(h, _, N, B = r.varKinds.const) {
      const G = this._scope.toName(h);
      if (this.opts.es5) {
        const re = _ instanceof t.Name ? _ : this.var("_arr", _);
        return this.forRange("_i", 0, (0, t._)`${re}.length`, (Z) => {
          this.var(G, (0, t._)`${re}[${Z}]`), N(G);
        });
      }
      return this._for(new M("of", B, G, _), () => N(G));
    }
    // `for-in` statement.
    // With option `ownProperties` replaced with a `for-of` loop for object keys
    forIn(h, _, N, B = this.opts.es5 ? r.varKinds.var : r.varKinds.const) {
      if (this.opts.ownProperties)
        return this.forOf(h, (0, t._)`Object.keys(${_})`, N);
      const G = this._scope.toName(h);
      return this._for(new M("in", B, G, _), () => N(G));
    }
    // end `for` loop
    endFor() {
      return this._endBlockNode(E);
    }
    // `label` statement
    label(h) {
      return this._leafNode(new u(h));
    }
    // `break` statement
    break(h) {
      return this._leafNode(new l(h));
    }
    // `return` statement
    return(h) {
      const _ = new X();
      if (this._blockNode(_), this.code(h), _.nodes.length !== 1)
        throw new Error('CodeGen: "return" should have one node');
      return this._endBlockNode(X);
    }
    // `try` statement
    try(h, _, N) {
      if (!_ && !N)
        throw new Error('CodeGen: "try" without "catch" and "finally"');
      const B = new oe();
      if (this._blockNode(B), this.code(h), _) {
        const G = this.name("e");
        this._currNode = B.catch = new Y(G), _(G);
      }
      return N && (this._currNode = B.finally = new C(), this.code(N)), this._endBlockNode(Y, C);
    }
    // `throw` statement
    throw(h) {
      return this._leafNode(new f(h));
    }
    // start self-balancing block
    block(h, _) {
      return this._blockStarts.push(this._nodes.length), h && this.code(h).endBlock(_), this;
    }
    // end the current self-balancing block
    endBlock(h) {
      const _ = this._blockStarts.pop();
      if (_ === void 0)
        throw new Error("CodeGen: not in self-balancing block");
      const N = this._nodes.length - _;
      if (N < 0 || h !== void 0 && N !== h)
        throw new Error(`CodeGen: wrong number of nodes: ${N} vs ${h} expected`);
      return this._nodes.length = _, this;
    }
    // `function` heading (or definition if funcBody is passed)
    func(h, _ = t.nil, N, B) {
      return this._blockNode(new W(h, _, N)), B && this.code(B).endFunc(), this;
    }
    // end function definition
    endFunc() {
      return this._endBlockNode(W);
    }
    optimize(h = 1) {
      for (; h-- > 0; )
        this._root.optimizeNodes(), this._root.optimizeNames(this._root.names, this._constants);
    }
    _leafNode(h) {
      return this._currNode.nodes.push(h), this;
    }
    _blockNode(h) {
      this._currNode.nodes.push(h), this._nodes.push(h);
    }
    _endBlockNode(h, _) {
      const N = this._currNode;
      if (N instanceof h || _ && N instanceof _)
        return this._nodes.pop(), this;
      throw new Error(`CodeGen: not in block "${_ ? `${h.kind}/${_.kind}` : h.kind}"`);
    }
    _elseNode(h) {
      const _ = this._currNode;
      if (!(_ instanceof g))
        throw new Error('CodeGen: "else" without "if"');
      return this._currNode = _.else = h, this;
    }
    get _root() {
      return this._nodes[0];
    }
    get _currNode() {
      const h = this._nodes;
      return h[h.length - 1];
    }
    set _currNode(h) {
      const _ = this._nodes;
      _[_.length - 1] = h;
    }
  }
  e.CodeGen = z;
  function K(S, h) {
    for (const _ in h)
      S[_] = (S[_] || 0) + (h[_] || 0);
    return S;
  }
  function ee(S, h) {
    return h instanceof t._CodeOrName ? K(S, h.names) : S;
  }
  function D(S, h, _) {
    if (S instanceof t.Name)
      return N(S);
    if (!B(S))
      return S;
    return new t._Code(S._items.reduce((G, re) => (re instanceof t.Name && (re = N(re)), re instanceof t._Code ? G.push(...re._items) : G.push(re), G), []));
    function N(G) {
      const re = _[G.str];
      return re === void 0 || h[G.str] !== 1 ? G : (delete h[G.str], re);
    }
    function B(G) {
      return G instanceof t._Code && G._items.some((re) => re instanceof t.Name && h[re.str] === 1 && _[re.str] !== void 0);
    }
  }
  function L(S, h) {
    for (const _ in h)
      S[_] = (S[_] || 0) - (h[_] || 0);
  }
  function V(S) {
    return typeof S == "boolean" || typeof S == "number" || S === null ? !S : (0, t._)`!${P(S)}`;
  }
  e.not = V;
  const U = b(e.operators.AND);
  function q(...S) {
    return S.reduce(U);
  }
  e.and = q;
  const x = b(e.operators.OR);
  function O(...S) {
    return S.reduce(x);
  }
  e.or = O;
  function b(S) {
    return (h, _) => h === t.nil ? _ : _ === t.nil ? h : (0, t._)`${P(h)} ${S} ${P(_)}`;
  }
  function P(S) {
    return S instanceof t.Name ? S : (0, t._)`(${S})`;
  }
})(le);
var Q = {};
Object.defineProperty(Q, "__esModule", { value: !0 });
Q.checkStrictMode = Q.getErrorPath = Q.Type = Q.useFunc = Q.setEvaluated = Q.evaluatedPropsToName = Q.mergeEvaluated = Q.eachItem = Q.unescapeJsonPointer = Q.escapeJsonPointer = Q.escapeFragment = Q.unescapeFragment = Q.schemaRefOrVal = Q.schemaHasRulesButRef = Q.schemaHasRules = Q.checkUnknownRules = Q.alwaysValidSchema = Q.toHash = void 0;
const Re = le, xw = Is;
function Vw(e) {
  const t = {};
  for (const r of e)
    t[r] = !0;
  return t;
}
Q.toHash = Vw;
function qw(e, t) {
  return typeof t == "boolean" ? t : Object.keys(t).length === 0 ? !0 : (my(e, t), !gy(t, e.self.RULES.all));
}
Q.alwaysValidSchema = qw;
function my(e, t = e.schema) {
  const { opts: r, self: n } = e;
  if (!r.strictSchema || typeof t == "boolean")
    return;
  const i = n.RULES.keywords;
  for (const s in t)
    i[s] || $y(e, `unknown keyword: "${s}"`);
}
Q.checkUnknownRules = my;
function gy(e, t) {
  if (typeof e == "boolean")
    return !e;
  for (const r in e)
    if (t[r])
      return !0;
  return !1;
}
Q.schemaHasRules = gy;
function Bw(e, t) {
  if (typeof e == "boolean")
    return !e;
  for (const r in e)
    if (r !== "$ref" && t.all[r])
      return !0;
  return !1;
}
Q.schemaHasRulesButRef = Bw;
function Gw({ topSchemaRef: e, schemaPath: t }, r, n, i) {
  if (!i) {
    if (typeof r == "number" || typeof r == "boolean")
      return r;
    if (typeof r == "string")
      return (0, Re._)`${r}`;
  }
  return (0, Re._)`${e}${t}${(0, Re.getProperty)(n)}`;
}
Q.schemaRefOrVal = Gw;
function Hw(e) {
  return yy(decodeURIComponent(e));
}
Q.unescapeFragment = Hw;
function zw(e) {
  return encodeURIComponent(ku(e));
}
Q.escapeFragment = zw;
function ku(e) {
  return typeof e == "number" ? `${e}` : e.replace(/~/g, "~0").replace(/\//g, "~1");
}
Q.escapeJsonPointer = ku;
function yy(e) {
  return e.replace(/~1/g, "/").replace(/~0/g, "~");
}
Q.unescapeJsonPointer = yy;
function Ww(e, t) {
  if (Array.isArray(e))
    for (const r of e)
      t(r);
  else
    t(e);
}
Q.eachItem = Ww;
function Lh({ mergeNames: e, mergeToName: t, mergeValues: r, resultToName: n }) {
  return (i, s, o, a) => {
    const c = o === void 0 ? s : o instanceof Re.Name ? (s instanceof Re.Name ? e(i, s, o) : t(i, s, o), o) : s instanceof Re.Name ? (t(i, o, s), s) : r(s, o);
    return a === Re.Name && !(c instanceof Re.Name) ? n(i, c) : c;
  };
}
Q.mergeEvaluated = {
  props: Lh({
    mergeNames: (e, t, r) => e.if((0, Re._)`${r} !== true && ${t} !== undefined`, () => {
      e.if((0, Re._)`${t} === true`, () => e.assign(r, !0), () => e.assign(r, (0, Re._)`${r} || {}`).code((0, Re._)`Object.assign(${r}, ${t})`));
    }),
    mergeToName: (e, t, r) => e.if((0, Re._)`${r} !== true`, () => {
      t === !0 ? e.assign(r, !0) : (e.assign(r, (0, Re._)`${r} || {}`), Lu(e, r, t));
    }),
    mergeValues: (e, t) => e === !0 ? !0 : { ...e, ...t },
    resultToName: vy
  }),
  items: Lh({
    mergeNames: (e, t, r) => e.if((0, Re._)`${r} !== true && ${t} !== undefined`, () => e.assign(r, (0, Re._)`${t} === true ? true : ${r} > ${t} ? ${r} : ${t}`)),
    mergeToName: (e, t, r) => e.if((0, Re._)`${r} !== true`, () => e.assign(r, t === !0 ? !0 : (0, Re._)`${r} > ${t} ? ${r} : ${t}`)),
    mergeValues: (e, t) => e === !0 ? !0 : Math.max(e, t),
    resultToName: (e, t) => e.var("items", t)
  })
};
function vy(e, t) {
  if (t === !0)
    return e.var("props", !0);
  const r = e.var("props", (0, Re._)`{}`);
  return t !== void 0 && Lu(e, r, t), r;
}
Q.evaluatedPropsToName = vy;
function Lu(e, t, r) {
  Object.keys(r).forEach((n) => e.assign((0, Re._)`${t}${(0, Re.getProperty)(n)}`, !0));
}
Q.setEvaluated = Lu;
const Fh = {};
function Kw(e, t) {
  return e.scopeValue("func", {
    ref: t,
    code: Fh[t.code] || (Fh[t.code] = new xw._Code(t.code))
  });
}
Q.useFunc = Kw;
var Xl;
(function(e) {
  e[e.Num = 0] = "Num", e[e.Str = 1] = "Str";
})(Xl || (Q.Type = Xl = {}));
function Yw(e, t, r) {
  if (e instanceof Re.Name) {
    const n = t === Xl.Num;
    return r ? n ? (0, Re._)`"[" + ${e} + "]"` : (0, Re._)`"['" + ${e} + "']"` : n ? (0, Re._)`"/" + ${e}` : (0, Re._)`"/" + ${e}.replace(/~/g, "~0").replace(/\\//g, "~1")`;
  }
  return r ? (0, Re.getProperty)(e).toString() : "/" + ku(e);
}
Q.getErrorPath = Yw;
function $y(e, t, r = e.opts.strictSchema) {
  if (r) {
    if (t = `strict mode: ${t}`, r === !0)
      throw new Error(t);
    e.self.logger.warn(t);
  }
}
Q.checkStrictMode = $y;
var bo = {}, jh;
function rr() {
  if (jh) return bo;
  jh = 1, Object.defineProperty(bo, "__esModule", { value: !0 });
  const e = le, t = {
    // validation function arguments
    data: new e.Name("data"),
    // data passed to validation function
    // args passed from referencing schema
    valCxt: new e.Name("valCxt"),
    // validation/data context - should not be used directly, it is destructured to the names below
    instancePath: new e.Name("instancePath"),
    parentData: new e.Name("parentData"),
    parentDataProperty: new e.Name("parentDataProperty"),
    rootData: new e.Name("rootData"),
    // root data - same as the data passed to the first/top validation function
    dynamicAnchors: new e.Name("dynamicAnchors"),
    // used to support recursiveRef and dynamicRef
    // function scoped variables
    vErrors: new e.Name("vErrors"),
    // null or array of validation errors
    errors: new e.Name("errors"),
    // counter of validation errors
    this: new e.Name("this"),
    // "globals"
    self: new e.Name("self"),
    scope: new e.Name("scope"),
    // JTD serialize/parse name for JSON string and position
    json: new e.Name("json"),
    jsonPos: new e.Name("jsonPos"),
    jsonLen: new e.Name("jsonLen"),
    jsonPart: new e.Name("jsonPart")
  };
  return bo.default = t, bo;
}
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.extendErrors = e.resetErrorsCount = e.reportExtraError = e.reportError = e.keyword$DataError = e.keywordError = void 0;
  const t = le, r = Q, n = rr();
  e.keywordError = {
    message: ({ keyword: w }) => (0, t.str)`must pass "${w}" keyword validation`
  }, e.keyword$DataError = {
    message: ({ keyword: w, schemaType: g }) => g ? (0, t.str)`"${w}" keyword must be ${g} ($data)` : (0, t.str)`"${w}" keyword is invalid ($data)`
  };
  function i(w, g = e.keywordError, E, T) {
    const { it: k } = w, { gen: M, compositeRule: W, allErrors: X } = k, oe = f(w, g, E);
    T ?? (W || X) ? c(M, oe) : u(k, (0, t._)`[${oe}]`);
  }
  e.reportError = i;
  function s(w, g = e.keywordError, E) {
    const { it: T } = w, { gen: k, compositeRule: M, allErrors: W } = T, X = f(w, g, E);
    c(k, X), M || W || u(T, n.default.vErrors);
  }
  e.reportExtraError = s;
  function o(w, g) {
    w.assign(n.default.errors, g), w.if((0, t._)`${n.default.vErrors} !== null`, () => w.if(g, () => w.assign((0, t._)`${n.default.vErrors}.length`, g), () => w.assign(n.default.vErrors, null)));
  }
  e.resetErrorsCount = o;
  function a({ gen: w, keyword: g, schemaValue: E, data: T, errsCount: k, it: M }) {
    if (k === void 0)
      throw new Error("ajv implementation error");
    const W = w.name("err");
    w.forRange("i", k, n.default.errors, (X) => {
      w.const(W, (0, t._)`${n.default.vErrors}[${X}]`), w.if((0, t._)`${W}.instancePath === undefined`, () => w.assign((0, t._)`${W}.instancePath`, (0, t.strConcat)(n.default.instancePath, M.errorPath))), w.assign((0, t._)`${W}.schemaPath`, (0, t.str)`${M.errSchemaPath}/${g}`), M.opts.verbose && (w.assign((0, t._)`${W}.schema`, E), w.assign((0, t._)`${W}.data`, T));
    });
  }
  e.extendErrors = a;
  function c(w, g) {
    const E = w.const("err", g);
    w.if((0, t._)`${n.default.vErrors} === null`, () => w.assign(n.default.vErrors, (0, t._)`[${E}]`), (0, t._)`${n.default.vErrors}.push(${E})`), w.code((0, t._)`${n.default.errors}++`);
  }
  function u(w, g) {
    const { gen: E, validateName: T, schemaEnv: k } = w;
    k.$async ? E.throw((0, t._)`new ${w.ValidationError}(${g})`) : (E.assign((0, t._)`${T}.errors`, g), E.return(!1));
  }
  const l = {
    keyword: new t.Name("keyword"),
    schemaPath: new t.Name("schemaPath"),
    // also used in JTD errors
    params: new t.Name("params"),
    propertyName: new t.Name("propertyName"),
    message: new t.Name("message"),
    schema: new t.Name("schema"),
    parentSchema: new t.Name("parentSchema")
  };
  function f(w, g, E) {
    const { createErrors: T } = w.it;
    return T === !1 ? (0, t._)`{}` : p(w, g, E);
  }
  function p(w, g, E = {}) {
    const { gen: T, it: k } = w, M = [
      d(k, E),
      $(w, E)
    ];
    return m(w, g, M), T.object(...M);
  }
  function d({ errorPath: w }, { instancePath: g }) {
    const E = g ? (0, t.str)`${w}${(0, r.getErrorPath)(g, r.Type.Str)}` : w;
    return [n.default.instancePath, (0, t.strConcat)(n.default.instancePath, E)];
  }
  function $({ keyword: w, it: { errSchemaPath: g } }, { schemaPath: E, parentSchema: T }) {
    let k = T ? g : (0, t.str)`${g}/${w}`;
    return E && (k = (0, t.str)`${k}${(0, r.getErrorPath)(E, r.Type.Str)}`), [l.schemaPath, k];
  }
  function m(w, { params: g, message: E }, T) {
    const { keyword: k, data: M, schemaValue: W, it: X } = w, { opts: oe, propertyName: Y, topSchemaRef: C, schemaPath: z } = X;
    T.push([l.keyword, k], [l.params, typeof g == "function" ? g(w) : g || (0, t._)`{}`]), oe.messages && T.push([l.message, typeof E == "function" ? E(w) : E]), oe.verbose && T.push([l.schema, W], [l.parentSchema, (0, t._)`${C}${z}`], [n.default.data, M]), Y && T.push([l.propertyName, Y]);
  }
})(Xs);
var Uh;
function Xw() {
  if (Uh) return _n;
  Uh = 1, Object.defineProperty(_n, "__esModule", { value: !0 }), _n.boolOrEmptySchema = _n.topBoolOrEmptySchema = void 0;
  const e = Xs, t = le, r = rr(), n = {
    message: "boolean schema is false"
  };
  function i(a) {
    const { gen: c, schema: u, validateName: l } = a;
    u === !1 ? o(a, !1) : typeof u == "object" && u.$async === !0 ? c.return(r.default.data) : (c.assign((0, t._)`${l}.errors`, null), c.return(!0));
  }
  _n.topBoolOrEmptySchema = i;
  function s(a, c) {
    const { gen: u, schema: l } = a;
    l === !1 ? (u.var(c, !1), o(a)) : u.var(c, !0);
  }
  _n.boolOrEmptySchema = s;
  function o(a, c) {
    const { gen: u, data: l } = a, f = {
      gen: u,
      keyword: "false schema",
      data: l,
      schema: !1,
      schemaCode: !1,
      schemaValue: !1,
      params: {},
      it: a
    };
    (0, e.reportError)(f, n, void 0, c);
  }
  return _n;
}
var He = {}, Un = {};
Object.defineProperty(Un, "__esModule", { value: !0 });
Un.getRules = Un.isJSONType = void 0;
const Jw = ["string", "number", "integer", "boolean", "null", "object", "array"], Qw = new Set(Jw);
function Zw(e) {
  return typeof e == "string" && Qw.has(e);
}
Un.isJSONType = Zw;
function eE() {
  const e = {
    number: { type: "number", rules: [] },
    string: { type: "string", rules: [] },
    array: { type: "array", rules: [] },
    object: { type: "object", rules: [] }
  };
  return {
    types: { ...e, integer: !0, boolean: !0, null: !0 },
    rules: [{ rules: [] }, e.number, e.string, e.array, e.object],
    post: { rules: [] },
    all: {},
    keywords: {}
  };
}
Un.getRules = eE;
var Pr = {}, Mh;
function _y() {
  if (Mh) return Pr;
  Mh = 1, Object.defineProperty(Pr, "__esModule", { value: !0 }), Pr.shouldUseRule = Pr.shouldUseGroup = Pr.schemaHasRulesForType = void 0;
  function e({ schema: n, self: i }, s) {
    const o = i.RULES.types[s];
    return o && o !== !0 && t(n, o);
  }
  Pr.schemaHasRulesForType = e;
  function t(n, i) {
    return i.rules.some((s) => r(n, s));
  }
  Pr.shouldUseGroup = t;
  function r(n, i) {
    var s;
    return n[i.keyword] !== void 0 || ((s = i.definition.implements) === null || s === void 0 ? void 0 : s.some((o) => n[o] !== void 0));
  }
  return Pr.shouldUseRule = r, Pr;
}
Object.defineProperty(He, "__esModule", { value: !0 });
He.reportTypeError = He.checkDataTypes = He.checkDataType = He.coerceAndCheckDataType = He.getJSONTypes = He.getSchemaTypes = He.DataType = void 0;
const tE = Un, rE = _y(), nE = Xs, de = le, wy = Q;
var _i;
(function(e) {
  e[e.Correct = 0] = "Correct", e[e.Wrong = 1] = "Wrong";
})(_i || (He.DataType = _i = {}));
function iE(e) {
  const t = Ey(e.type);
  if (t.includes("null")) {
    if (e.nullable === !1)
      throw new Error("type: null contradicts nullable: false");
  } else {
    if (!t.length && e.nullable !== void 0)
      throw new Error('"nullable" cannot be used without "type"');
    e.nullable === !0 && t.push("null");
  }
  return t;
}
He.getSchemaTypes = iE;
function Ey(e) {
  const t = Array.isArray(e) ? e : e ? [e] : [];
  if (t.every(tE.isJSONType))
    return t;
  throw new Error("type must be JSONType or JSONType[]: " + t.join(","));
}
He.getJSONTypes = Ey;
function sE(e, t) {
  const { gen: r, data: n, opts: i } = e, s = oE(t, i.coerceTypes), o = t.length > 0 && !(s.length === 0 && t.length === 1 && (0, rE.schemaHasRulesForType)(e, t[0]));
  if (o) {
    const a = Fu(t, n, i.strictNumbers, _i.Wrong);
    r.if(a, () => {
      s.length ? aE(e, t, s) : ju(e);
    });
  }
  return o;
}
He.coerceAndCheckDataType = sE;
const by = /* @__PURE__ */ new Set(["string", "number", "integer", "boolean", "null"]);
function oE(e, t) {
  return t ? e.filter((r) => by.has(r) || t === "array" && r === "array") : [];
}
function aE(e, t, r) {
  const { gen: n, data: i, opts: s } = e, o = n.let("dataType", (0, de._)`typeof ${i}`), a = n.let("coerced", (0, de._)`undefined`);
  s.coerceTypes === "array" && n.if((0, de._)`${o} == 'object' && Array.isArray(${i}) && ${i}.length == 1`, () => n.assign(i, (0, de._)`${i}[0]`).assign(o, (0, de._)`typeof ${i}`).if(Fu(t, i, s.strictNumbers), () => n.assign(a, i))), n.if((0, de._)`${a} !== undefined`);
  for (const u of r)
    (by.has(u) || u === "array" && s.coerceTypes === "array") && c(u);
  n.else(), ju(e), n.endIf(), n.if((0, de._)`${a} !== undefined`, () => {
    n.assign(i, a), cE(e, a);
  });
  function c(u) {
    switch (u) {
      case "string":
        n.elseIf((0, de._)`${o} == "number" || ${o} == "boolean"`).assign(a, (0, de._)`"" + ${i}`).elseIf((0, de._)`${i} === null`).assign(a, (0, de._)`""`);
        return;
      case "number":
        n.elseIf((0, de._)`${o} == "boolean" || ${i} === null
              || (${o} == "string" && ${i} && ${i} == +${i})`).assign(a, (0, de._)`+${i}`);
        return;
      case "integer":
        n.elseIf((0, de._)`${o} === "boolean" || ${i} === null
              || (${o} === "string" && ${i} && ${i} == +${i} && !(${i} % 1))`).assign(a, (0, de._)`+${i}`);
        return;
      case "boolean":
        n.elseIf((0, de._)`${i} === "false" || ${i} === 0 || ${i} === null`).assign(a, !1).elseIf((0, de._)`${i} === "true" || ${i} === 1`).assign(a, !0);
        return;
      case "null":
        n.elseIf((0, de._)`${i} === "" || ${i} === 0 || ${i} === false`), n.assign(a, null);
        return;
      case "array":
        n.elseIf((0, de._)`${o} === "string" || ${o} === "number"
              || ${o} === "boolean" || ${i} === null`).assign(a, (0, de._)`[${i}]`);
    }
  }
}
function cE({ gen: e, parentData: t, parentDataProperty: r }, n) {
  e.if((0, de._)`${t} !== undefined`, () => e.assign((0, de._)`${t}[${r}]`, n));
}
function Jl(e, t, r, n = _i.Correct) {
  const i = n === _i.Correct ? de.operators.EQ : de.operators.NEQ;
  let s;
  switch (e) {
    case "null":
      return (0, de._)`${t} ${i} null`;
    case "array":
      s = (0, de._)`Array.isArray(${t})`;
      break;
    case "object":
      s = (0, de._)`${t} && typeof ${t} == "object" && !Array.isArray(${t})`;
      break;
    case "integer":
      s = o((0, de._)`!(${t} % 1) && !isNaN(${t})`);
      break;
    case "number":
      s = o();
      break;
    default:
      return (0, de._)`typeof ${t} ${i} ${e}`;
  }
  return n === _i.Correct ? s : (0, de.not)(s);
  function o(a = de.nil) {
    return (0, de.and)((0, de._)`typeof ${t} == "number"`, a, r ? (0, de._)`isFinite(${t})` : de.nil);
  }
}
He.checkDataType = Jl;
function Fu(e, t, r, n) {
  if (e.length === 1)
    return Jl(e[0], t, r, n);
  let i;
  const s = (0, wy.toHash)(e);
  if (s.array && s.object) {
    const o = (0, de._)`typeof ${t} != "object"`;
    i = s.null ? o : (0, de._)`!${t} || ${o}`, delete s.null, delete s.array, delete s.object;
  } else
    i = de.nil;
  s.number && delete s.integer;
  for (const o in s)
    i = (0, de.and)(i, Jl(o, t, r, n));
  return i;
}
He.checkDataTypes = Fu;
const lE = {
  message: ({ schema: e }) => `must be ${e}`,
  params: ({ schema: e, schemaValue: t }) => typeof e == "string" ? (0, de._)`{type: ${e}}` : (0, de._)`{type: ${t}}`
};
function ju(e) {
  const t = uE(e);
  (0, nE.reportError)(t, lE);
}
He.reportTypeError = ju;
function uE(e) {
  const { gen: t, data: r, schema: n } = e, i = (0, wy.schemaRefOrVal)(e, n, "type");
  return {
    gen: t,
    keyword: "type",
    data: r,
    schema: n.type,
    schemaCode: i,
    schemaValue: i,
    parentSchema: n,
    params: {},
    it: e
  };
}
var ts = {}, xh;
function fE() {
  if (xh) return ts;
  xh = 1, Object.defineProperty(ts, "__esModule", { value: !0 }), ts.assignDefaults = void 0;
  const e = le, t = Q;
  function r(i, s) {
    const { properties: o, items: a } = i.schema;
    if (s === "object" && o)
      for (const c in o)
        n(i, c, o[c].default);
    else s === "array" && Array.isArray(a) && a.forEach((c, u) => n(i, u, c.default));
  }
  ts.assignDefaults = r;
  function n(i, s, o) {
    const { gen: a, compositeRule: c, data: u, opts: l } = i;
    if (o === void 0)
      return;
    const f = (0, e._)`${u}${(0, e.getProperty)(s)}`;
    if (c) {
      (0, t.checkStrictMode)(i, `default is ignored for: ${f}`);
      return;
    }
    let p = (0, e._)`${f} === undefined`;
    l.useDefaults === "empty" && (p = (0, e._)`${p} || ${f} === null || ${f} === ""`), a.if(p, (0, e._)`${f} = ${(0, e.stringify)(o)}`);
  }
  return ts;
}
var Gt = {}, ge = {};
Object.defineProperty(ge, "__esModule", { value: !0 });
ge.validateUnion = ge.validateArray = ge.usePattern = ge.callValidateCode = ge.schemaProperties = ge.allSchemaProperties = ge.noPropertyInData = ge.propertyInData = ge.isOwnProperty = ge.hasPropFunc = ge.reportMissingProp = ge.checkMissingProp = ge.checkReportMissingProp = void 0;
const Ie = le, Uu = Q, Br = rr(), dE = Q;
function hE(e, t) {
  const { gen: r, data: n, it: i } = e;
  r.if(xu(r, n, t, i.opts.ownProperties), () => {
    e.setParams({ missingProperty: (0, Ie._)`${t}` }, !0), e.error();
  });
}
ge.checkReportMissingProp = hE;
function pE({ gen: e, data: t, it: { opts: r } }, n, i) {
  return (0, Ie.or)(...n.map((s) => (0, Ie.and)(xu(e, t, s, r.ownProperties), (0, Ie._)`${i} = ${s}`)));
}
ge.checkMissingProp = pE;
function mE(e, t) {
  e.setParams({ missingProperty: t }, !0), e.error();
}
ge.reportMissingProp = mE;
function Sy(e) {
  return e.scopeValue("func", {
    // eslint-disable-next-line @typescript-eslint/unbound-method
    ref: Object.prototype.hasOwnProperty,
    code: (0, Ie._)`Object.prototype.hasOwnProperty`
  });
}
ge.hasPropFunc = Sy;
function Mu(e, t, r) {
  return (0, Ie._)`${Sy(e)}.call(${t}, ${r})`;
}
ge.isOwnProperty = Mu;
function gE(e, t, r, n) {
  const i = (0, Ie._)`${t}${(0, Ie.getProperty)(r)} !== undefined`;
  return n ? (0, Ie._)`${i} && ${Mu(e, t, r)}` : i;
}
ge.propertyInData = gE;
function xu(e, t, r, n) {
  const i = (0, Ie._)`${t}${(0, Ie.getProperty)(r)} === undefined`;
  return n ? (0, Ie.or)(i, (0, Ie.not)(Mu(e, t, r))) : i;
}
ge.noPropertyInData = xu;
function Py(e) {
  return e ? Object.keys(e).filter((t) => t !== "__proto__") : [];
}
ge.allSchemaProperties = Py;
function yE(e, t) {
  return Py(t).filter((r) => !(0, Uu.alwaysValidSchema)(e, t[r]));
}
ge.schemaProperties = yE;
function vE({ schemaCode: e, data: t, it: { gen: r, topSchemaRef: n, schemaPath: i, errorPath: s }, it: o }, a, c, u) {
  const l = u ? (0, Ie._)`${e}, ${t}, ${n}${i}` : t, f = [
    [Br.default.instancePath, (0, Ie.strConcat)(Br.default.instancePath, s)],
    [Br.default.parentData, o.parentData],
    [Br.default.parentDataProperty, o.parentDataProperty],
    [Br.default.rootData, Br.default.rootData]
  ];
  o.opts.dynamicRef && f.push([Br.default.dynamicAnchors, Br.default.dynamicAnchors]);
  const p = (0, Ie._)`${l}, ${r.object(...f)}`;
  return c !== Ie.nil ? (0, Ie._)`${a}.call(${c}, ${p})` : (0, Ie._)`${a}(${p})`;
}
ge.callValidateCode = vE;
const $E = (0, Ie._)`new RegExp`;
function _E({ gen: e, it: { opts: t } }, r) {
  const n = t.unicodeRegExp ? "u" : "", { regExp: i } = t.code, s = i(r, n);
  return e.scopeValue("pattern", {
    key: s.toString(),
    ref: s,
    code: (0, Ie._)`${i.code === "new RegExp" ? $E : (0, dE.useFunc)(e, i)}(${r}, ${n})`
  });
}
ge.usePattern = _E;
function wE(e) {
  const { gen: t, data: r, keyword: n, it: i } = e, s = t.name("valid");
  if (i.allErrors) {
    const a = t.let("valid", !0);
    return o(() => t.assign(a, !1)), a;
  }
  return t.var(s, !0), o(() => t.break()), s;
  function o(a) {
    const c = t.const("len", (0, Ie._)`${r}.length`);
    t.forRange("i", 0, c, (u) => {
      e.subschema({
        keyword: n,
        dataProp: u,
        dataPropType: Uu.Type.Num
      }, s), t.if((0, Ie.not)(s), a);
    });
  }
}
ge.validateArray = wE;
function EE(e) {
  const { gen: t, schema: r, keyword: n, it: i } = e;
  if (!Array.isArray(r))
    throw new Error("ajv implementation error");
  if (r.some((c) => (0, Uu.alwaysValidSchema)(i, c)) && !i.opts.unevaluated)
    return;
  const o = t.let("valid", !1), a = t.name("_valid");
  t.block(() => r.forEach((c, u) => {
    const l = e.subschema({
      keyword: n,
      schemaProp: u,
      compositeRule: !0
    }, a);
    t.assign(o, (0, Ie._)`${o} || ${a}`), e.mergeValidEvaluated(l, a) || t.if((0, Ie.not)(o));
  })), e.result(o, () => e.reset(), () => e.error(!0));
}
ge.validateUnion = EE;
var Vh;
function bE() {
  if (Vh) return Gt;
  Vh = 1, Object.defineProperty(Gt, "__esModule", { value: !0 }), Gt.validateKeywordUsage = Gt.validSchemaType = Gt.funcKeywordCode = Gt.macroKeywordCode = void 0;
  const e = le, t = rr(), r = ge, n = Xs;
  function i(p, d) {
    const { gen: $, keyword: m, schema: w, parentSchema: g, it: E } = p, T = d.macro.call(E.self, w, g, E), k = u($, m, T);
    E.opts.validateSchema !== !1 && E.self.validateSchema(T, !0);
    const M = $.name("valid");
    p.subschema({
      schema: T,
      schemaPath: e.nil,
      errSchemaPath: `${E.errSchemaPath}/${m}`,
      topSchemaRef: k,
      compositeRule: !0
    }, M), p.pass(M, () => p.error(!0));
  }
  Gt.macroKeywordCode = i;
  function s(p, d) {
    var $;
    const { gen: m, keyword: w, schema: g, parentSchema: E, $data: T, it: k } = p;
    c(k, d);
    const M = !T && d.compile ? d.compile.call(k.self, g, E, k) : d.validate, W = u(m, w, M), X = m.let("valid");
    p.block$data(X, oe), p.ok(($ = d.valid) !== null && $ !== void 0 ? $ : X);
    function oe() {
      if (d.errors === !1)
        z(), d.modifying && o(p), K(() => p.error());
      else {
        const ee = d.async ? Y() : C();
        d.modifying && o(p), K(() => a(p, ee));
      }
    }
    function Y() {
      const ee = m.let("ruleErrs", null);
      return m.try(() => z((0, e._)`await `), (D) => m.assign(X, !1).if((0, e._)`${D} instanceof ${k.ValidationError}`, () => m.assign(ee, (0, e._)`${D}.errors`), () => m.throw(D))), ee;
    }
    function C() {
      const ee = (0, e._)`${W}.errors`;
      return m.assign(ee, null), z(e.nil), ee;
    }
    function z(ee = d.async ? (0, e._)`await ` : e.nil) {
      const D = k.opts.passContext ? t.default.this : t.default.self, L = !("compile" in d && !T || d.schema === !1);
      m.assign(X, (0, e._)`${ee}${(0, r.callValidateCode)(p, W, D, L)}`, d.modifying);
    }
    function K(ee) {
      var D;
      m.if((0, e.not)((D = d.valid) !== null && D !== void 0 ? D : X), ee);
    }
  }
  Gt.funcKeywordCode = s;
  function o(p) {
    const { gen: d, data: $, it: m } = p;
    d.if(m.parentData, () => d.assign($, (0, e._)`${m.parentData}[${m.parentDataProperty}]`));
  }
  function a(p, d) {
    const { gen: $ } = p;
    $.if((0, e._)`Array.isArray(${d})`, () => {
      $.assign(t.default.vErrors, (0, e._)`${t.default.vErrors} === null ? ${d} : ${t.default.vErrors}.concat(${d})`).assign(t.default.errors, (0, e._)`${t.default.vErrors}.length`), (0, n.extendErrors)(p);
    }, () => p.error());
  }
  function c({ schemaEnv: p }, d) {
    if (d.async && !p.$async)
      throw new Error("async keyword in sync schema");
  }
  function u(p, d, $) {
    if ($ === void 0)
      throw new Error(`keyword "${d}" failed to compile`);
    return p.scopeValue("keyword", typeof $ == "function" ? { ref: $ } : { ref: $, code: (0, e.stringify)($) });
  }
  function l(p, d, $ = !1) {
    return !d.length || d.some((m) => m === "array" ? Array.isArray(p) : m === "object" ? p && typeof p == "object" && !Array.isArray(p) : typeof p == m || $ && typeof p > "u");
  }
  Gt.validSchemaType = l;
  function f({ schema: p, opts: d, self: $, errSchemaPath: m }, w, g) {
    if (Array.isArray(w.keyword) ? !w.keyword.includes(g) : w.keyword !== g)
      throw new Error("ajv implementation error");
    const E = w.dependencies;
    if (E != null && E.some((T) => !Object.prototype.hasOwnProperty.call(p, T)))
      throw new Error(`parent schema must have dependencies of ${g}: ${E.join(",")}`);
    if (w.validateSchema && !w.validateSchema(p[g])) {
      const k = `keyword "${g}" value is invalid at path "${m}": ` + $.errorsText(w.validateSchema.errors);
      if (d.validateSchema === "log")
        $.logger.error(k);
      else
        throw new Error(k);
    }
  }
  return Gt.validateKeywordUsage = f, Gt;
}
var Tr = {}, qh;
function SE() {
  if (qh) return Tr;
  qh = 1, Object.defineProperty(Tr, "__esModule", { value: !0 }), Tr.extendSubschemaMode = Tr.extendSubschemaData = Tr.getSubschema = void 0;
  const e = le, t = Q;
  function r(s, { keyword: o, schemaProp: a, schema: c, schemaPath: u, errSchemaPath: l, topSchemaRef: f }) {
    if (o !== void 0 && c !== void 0)
      throw new Error('both "keyword" and "schema" passed, only one allowed');
    if (o !== void 0) {
      const p = s.schema[o];
      return a === void 0 ? {
        schema: p,
        schemaPath: (0, e._)`${s.schemaPath}${(0, e.getProperty)(o)}`,
        errSchemaPath: `${s.errSchemaPath}/${o}`
      } : {
        schema: p[a],
        schemaPath: (0, e._)`${s.schemaPath}${(0, e.getProperty)(o)}${(0, e.getProperty)(a)}`,
        errSchemaPath: `${s.errSchemaPath}/${o}/${(0, t.escapeFragment)(a)}`
      };
    }
    if (c !== void 0) {
      if (u === void 0 || l === void 0 || f === void 0)
        throw new Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"');
      return {
        schema: c,
        schemaPath: u,
        topSchemaRef: f,
        errSchemaPath: l
      };
    }
    throw new Error('either "keyword" or "schema" must be passed');
  }
  Tr.getSubschema = r;
  function n(s, o, { dataProp: a, dataPropType: c, data: u, dataTypes: l, propertyName: f }) {
    if (u !== void 0 && a !== void 0)
      throw new Error('both "data" and "dataProp" passed, only one allowed');
    const { gen: p } = o;
    if (a !== void 0) {
      const { errorPath: $, dataPathArr: m, opts: w } = o, g = p.let("data", (0, e._)`${o.data}${(0, e.getProperty)(a)}`, !0);
      d(g), s.errorPath = (0, e.str)`${$}${(0, t.getErrorPath)(a, c, w.jsPropertySyntax)}`, s.parentDataProperty = (0, e._)`${a}`, s.dataPathArr = [...m, s.parentDataProperty];
    }
    if (u !== void 0) {
      const $ = u instanceof e.Name ? u : p.let("data", u, !0);
      d($), f !== void 0 && (s.propertyName = f);
    }
    l && (s.dataTypes = l);
    function d($) {
      s.data = $, s.dataLevel = o.dataLevel + 1, s.dataTypes = [], o.definedProperties = /* @__PURE__ */ new Set(), s.parentData = o.data, s.dataNames = [...o.dataNames, $];
    }
  }
  Tr.extendSubschemaData = n;
  function i(s, { jtdDiscriminator: o, jtdMetadata: a, compositeRule: c, createErrors: u, allErrors: l }) {
    c !== void 0 && (s.compositeRule = c), u !== void 0 && (s.createErrors = u), l !== void 0 && (s.allErrors = l), s.jtdDiscriminator = o, s.jtdMetadata = a;
  }
  return Tr.extendSubschemaMode = i, Tr;
}
var et = {}, Ya = function e(t, r) {
  if (t === r) return !0;
  if (t && r && typeof t == "object" && typeof r == "object") {
    if (t.constructor !== r.constructor) return !1;
    var n, i, s;
    if (Array.isArray(t)) {
      if (n = t.length, n != r.length) return !1;
      for (i = n; i-- !== 0; )
        if (!e(t[i], r[i])) return !1;
      return !0;
    }
    if (t.constructor === RegExp) return t.source === r.source && t.flags === r.flags;
    if (t.valueOf !== Object.prototype.valueOf) return t.valueOf() === r.valueOf();
    if (t.toString !== Object.prototype.toString) return t.toString() === r.toString();
    if (s = Object.keys(t), n = s.length, n !== Object.keys(r).length) return !1;
    for (i = n; i-- !== 0; )
      if (!Object.prototype.hasOwnProperty.call(r, s[i])) return !1;
    for (i = n; i-- !== 0; ) {
      var o = s[i];
      if (!e(t[o], r[o])) return !1;
    }
    return !0;
  }
  return t !== t && r !== r;
}, Ty = { exports: {} }, Zr = Ty.exports = function(e, t, r) {
  typeof t == "function" && (r = t, t = {}), r = t.cb || r;
  var n = typeof r == "function" ? r : r.pre || function() {
  }, i = r.post || function() {
  };
  sa(t, n, i, e, "", e);
};
Zr.keywords = {
  additionalItems: !0,
  items: !0,
  contains: !0,
  additionalProperties: !0,
  propertyNames: !0,
  not: !0,
  if: !0,
  then: !0,
  else: !0
};
Zr.arrayKeywords = {
  items: !0,
  allOf: !0,
  anyOf: !0,
  oneOf: !0
};
Zr.propsKeywords = {
  $defs: !0,
  definitions: !0,
  properties: !0,
  patternProperties: !0,
  dependencies: !0
};
Zr.skipKeywords = {
  default: !0,
  enum: !0,
  const: !0,
  required: !0,
  maximum: !0,
  minimum: !0,
  exclusiveMaximum: !0,
  exclusiveMinimum: !0,
  multipleOf: !0,
  maxLength: !0,
  minLength: !0,
  pattern: !0,
  format: !0,
  maxItems: !0,
  minItems: !0,
  uniqueItems: !0,
  maxProperties: !0,
  minProperties: !0
};
function sa(e, t, r, n, i, s, o, a, c, u) {
  if (n && typeof n == "object" && !Array.isArray(n)) {
    t(n, i, s, o, a, c, u);
    for (var l in n) {
      var f = n[l];
      if (Array.isArray(f)) {
        if (l in Zr.arrayKeywords)
          for (var p = 0; p < f.length; p++)
            sa(e, t, r, f[p], i + "/" + l + "/" + p, s, i, l, n, p);
      } else if (l in Zr.propsKeywords) {
        if (f && typeof f == "object")
          for (var d in f)
            sa(e, t, r, f[d], i + "/" + l + "/" + PE(d), s, i, l, n, d);
      } else (l in Zr.keywords || e.allKeys && !(l in Zr.skipKeywords)) && sa(e, t, r, f, i + "/" + l, s, i, l, n);
    }
    r(n, i, s, o, a, c, u);
  }
}
function PE(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
var TE = Ty.exports;
Object.defineProperty(et, "__esModule", { value: !0 });
et.getSchemaRefs = et.resolveUrl = et.normalizeId = et._getFullPath = et.getFullPath = et.inlineRef = void 0;
const RE = Q, NE = Ya, OE = TE, AE = /* @__PURE__ */ new Set([
  "type",
  "format",
  "pattern",
  "maxLength",
  "minLength",
  "maxProperties",
  "minProperties",
  "maxItems",
  "minItems",
  "maximum",
  "minimum",
  "uniqueItems",
  "multipleOf",
  "required",
  "enum",
  "const"
]);
function IE(e, t = !0) {
  return typeof e == "boolean" ? !0 : t === !0 ? !Ql(e) : t ? Ry(e) <= t : !1;
}
et.inlineRef = IE;
const CE = /* @__PURE__ */ new Set([
  "$ref",
  "$recursiveRef",
  "$recursiveAnchor",
  "$dynamicRef",
  "$dynamicAnchor"
]);
function Ql(e) {
  for (const t in e) {
    if (CE.has(t))
      return !0;
    const r = e[t];
    if (Array.isArray(r) && r.some(Ql) || typeof r == "object" && Ql(r))
      return !0;
  }
  return !1;
}
function Ry(e) {
  let t = 0;
  for (const r in e) {
    if (r === "$ref")
      return 1 / 0;
    if (t++, !AE.has(r) && (typeof e[r] == "object" && (0, RE.eachItem)(e[r], (n) => t += Ry(n)), t === 1 / 0))
      return 1 / 0;
  }
  return t;
}
function Ny(e, t = "", r) {
  r !== !1 && (t = wi(t));
  const n = e.parse(t);
  return Oy(e, n);
}
et.getFullPath = Ny;
function Oy(e, t) {
  return e.serialize(t).split("#")[0] + "#";
}
et._getFullPath = Oy;
const DE = /#\/?$/;
function wi(e) {
  return e ? e.replace(DE, "") : "";
}
et.normalizeId = wi;
function kE(e, t, r) {
  return r = wi(r), e.resolve(t, r);
}
et.resolveUrl = kE;
const LE = /^[a-z_][-a-z0-9._]*$/i;
function FE(e, t) {
  if (typeof e == "boolean")
    return {};
  const { schemaId: r, uriResolver: n } = this.opts, i = wi(e[r] || t), s = { "": i }, o = Ny(n, i, !1), a = {}, c = /* @__PURE__ */ new Set();
  return OE(e, { allKeys: !0 }, (f, p, d, $) => {
    if ($ === void 0)
      return;
    const m = o + p;
    let w = s[$];
    typeof f[r] == "string" && (w = g.call(this, f[r])), E.call(this, f.$anchor), E.call(this, f.$dynamicAnchor), s[p] = w;
    function g(T) {
      const k = this.opts.uriResolver.resolve;
      if (T = wi(w ? k(w, T) : T), c.has(T))
        throw l(T);
      c.add(T);
      let M = this.refs[T];
      return typeof M == "string" && (M = this.refs[M]), typeof M == "object" ? u(f, M.schema, T) : T !== wi(m) && (T[0] === "#" ? (u(f, a[T], T), a[T] = f) : this.refs[T] = m), T;
    }
    function E(T) {
      if (typeof T == "string") {
        if (!LE.test(T))
          throw new Error(`invalid anchor "${T}"`);
        g.call(this, `#${T}`);
      }
    }
  }), a;
  function u(f, p, d) {
    if (p !== void 0 && !NE(f, p))
      throw l(d);
  }
  function l(f) {
    return new Error(`reference "${f}" resolves to more than one schema`);
  }
}
et.getSchemaRefs = FE;
var Bh;
function Xa() {
  if (Bh) return Sr;
  Bh = 1, Object.defineProperty(Sr, "__esModule", { value: !0 }), Sr.getData = Sr.KeywordCxt = Sr.validateFunctionCode = void 0;
  const e = Xw(), t = He, r = _y(), n = He, i = fE(), s = bE(), o = SE(), a = le, c = rr(), u = et, l = Q, f = Xs;
  function p(F) {
    if (M(F) && (X(F), k(F))) {
      w(F);
      return;
    }
    d(F, () => (0, e.topBoolOrEmptySchema)(F));
  }
  Sr.validateFunctionCode = p;
  function d({ gen: F, validateName: v, schema: y, schemaEnv: I, opts: A }, J) {
    A.code.es5 ? F.func(v, (0, a._)`${c.default.data}, ${c.default.valCxt}`, I.$async, () => {
      F.code((0, a._)`"use strict"; ${E(y, A)}`), m(F, A), F.code(J);
    }) : F.func(v, (0, a._)`${c.default.data}, ${$(A)}`, I.$async, () => F.code(E(y, A)).code(J));
  }
  function $(F) {
    return (0, a._)`{${c.default.instancePath}="", ${c.default.parentData}, ${c.default.parentDataProperty}, ${c.default.rootData}=${c.default.data}${F.dynamicRef ? (0, a._)`, ${c.default.dynamicAnchors}={}` : a.nil}}={}`;
  }
  function m(F, v) {
    F.if(c.default.valCxt, () => {
      F.var(c.default.instancePath, (0, a._)`${c.default.valCxt}.${c.default.instancePath}`), F.var(c.default.parentData, (0, a._)`${c.default.valCxt}.${c.default.parentData}`), F.var(c.default.parentDataProperty, (0, a._)`${c.default.valCxt}.${c.default.parentDataProperty}`), F.var(c.default.rootData, (0, a._)`${c.default.valCxt}.${c.default.rootData}`), v.dynamicRef && F.var(c.default.dynamicAnchors, (0, a._)`${c.default.valCxt}.${c.default.dynamicAnchors}`);
    }, () => {
      F.var(c.default.instancePath, (0, a._)`""`), F.var(c.default.parentData, (0, a._)`undefined`), F.var(c.default.parentDataProperty, (0, a._)`undefined`), F.var(c.default.rootData, c.default.data), v.dynamicRef && F.var(c.default.dynamicAnchors, (0, a._)`{}`);
    });
  }
  function w(F) {
    const { schema: v, opts: y, gen: I } = F;
    d(F, () => {
      y.$comment && v.$comment && ee(F), C(F), I.let(c.default.vErrors, null), I.let(c.default.errors, 0), y.unevaluated && g(F), oe(F), D(F);
    });
  }
  function g(F) {
    const { gen: v, validateName: y } = F;
    F.evaluated = v.const("evaluated", (0, a._)`${y}.evaluated`), v.if((0, a._)`${F.evaluated}.dynamicProps`, () => v.assign((0, a._)`${F.evaluated}.props`, (0, a._)`undefined`)), v.if((0, a._)`${F.evaluated}.dynamicItems`, () => v.assign((0, a._)`${F.evaluated}.items`, (0, a._)`undefined`));
  }
  function E(F, v) {
    const y = typeof F == "object" && F[v.schemaId];
    return y && (v.code.source || v.code.process) ? (0, a._)`/*# sourceURL=${y} */` : a.nil;
  }
  function T(F, v) {
    if (M(F) && (X(F), k(F))) {
      W(F, v);
      return;
    }
    (0, e.boolOrEmptySchema)(F, v);
  }
  function k({ schema: F, self: v }) {
    if (typeof F == "boolean")
      return !F;
    for (const y in F)
      if (v.RULES.all[y])
        return !0;
    return !1;
  }
  function M(F) {
    return typeof F.schema != "boolean";
  }
  function W(F, v) {
    const { schema: y, gen: I, opts: A } = F;
    A.$comment && y.$comment && ee(F), z(F), K(F);
    const J = I.const("_errs", c.default.errors);
    oe(F, J), I.var(v, (0, a._)`${J} === ${c.default.errors}`);
  }
  function X(F) {
    (0, l.checkUnknownRules)(F), Y(F);
  }
  function oe(F, v) {
    if (F.opts.jtd)
      return V(F, [], !1, v);
    const y = (0, t.getSchemaTypes)(F.schema), I = (0, t.coerceAndCheckDataType)(F, y);
    V(F, y, !I, v);
  }
  function Y(F) {
    const { schema: v, errSchemaPath: y, opts: I, self: A } = F;
    v.$ref && I.ignoreKeywordsWithRef && (0, l.schemaHasRulesButRef)(v, A.RULES) && A.logger.warn(`$ref: keywords ignored in schema at path "${y}"`);
  }
  function C(F) {
    const { schema: v, opts: y } = F;
    v.default !== void 0 && y.useDefaults && y.strictSchema && (0, l.checkStrictMode)(F, "default is ignored in the schema root");
  }
  function z(F) {
    const v = F.schema[F.opts.schemaId];
    v && (F.baseId = (0, u.resolveUrl)(F.opts.uriResolver, F.baseId, v));
  }
  function K(F) {
    if (F.schema.$async && !F.schemaEnv.$async)
      throw new Error("async schema in sync schema");
  }
  function ee({ gen: F, schemaEnv: v, schema: y, errSchemaPath: I, opts: A }) {
    const J = y.$comment;
    if (A.$comment === !0)
      F.code((0, a._)`${c.default.self}.logger.log(${J})`);
    else if (typeof A.$comment == "function") {
      const ce = (0, a.str)`${I}/$comment`, ve = F.scopeValue("root", { ref: v.root });
      F.code((0, a._)`${c.default.self}.opts.$comment(${J}, ${ce}, ${ve}.schema)`);
    }
  }
  function D(F) {
    const { gen: v, schemaEnv: y, validateName: I, ValidationError: A, opts: J } = F;
    y.$async ? v.if((0, a._)`${c.default.errors} === 0`, () => v.return(c.default.data), () => v.throw((0, a._)`new ${A}(${c.default.vErrors})`)) : (v.assign((0, a._)`${I}.errors`, c.default.vErrors), J.unevaluated && L(F), v.return((0, a._)`${c.default.errors} === 0`));
  }
  function L({ gen: F, evaluated: v, props: y, items: I }) {
    y instanceof a.Name && F.assign((0, a._)`${v}.props`, y), I instanceof a.Name && F.assign((0, a._)`${v}.items`, I);
  }
  function V(F, v, y, I) {
    const { gen: A, schema: J, data: ce, allErrors: ve, opts: $e, self: _e } = F, { RULES: we } = _e;
    if (J.$ref && ($e.ignoreKeywordsWithRef || !(0, l.schemaHasRulesButRef)(J, we))) {
      A.block(() => B(F, "$ref", we.all.$ref.definition));
      return;
    }
    $e.jtd || q(F, v), A.block(() => {
      for (const Te of we.rules)
        Se(Te);
      Se(we.post);
    });
    function Se(Te) {
      (0, r.shouldUseGroup)(J, Te) && (Te.type ? (A.if((0, n.checkDataType)(Te.type, ce, $e.strictNumbers)), U(F, Te), v.length === 1 && v[0] === Te.type && y && (A.else(), (0, n.reportTypeError)(F)), A.endIf()) : U(F, Te), ve || A.if((0, a._)`${c.default.errors} === ${I || 0}`));
    }
  }
  function U(F, v) {
    const { gen: y, schema: I, opts: { useDefaults: A } } = F;
    A && (0, i.assignDefaults)(F, v.type), y.block(() => {
      for (const J of v.rules)
        (0, r.shouldUseRule)(I, J) && B(F, J.keyword, J.definition, v.type);
    });
  }
  function q(F, v) {
    F.schemaEnv.meta || !F.opts.strictTypes || (x(F, v), F.opts.allowUnionTypes || O(F, v), b(F, F.dataTypes));
  }
  function x(F, v) {
    if (v.length) {
      if (!F.dataTypes.length) {
        F.dataTypes = v;
        return;
      }
      v.forEach((y) => {
        S(F.dataTypes, y) || _(F, `type "${y}" not allowed by context "${F.dataTypes.join(",")}"`);
      }), h(F, v);
    }
  }
  function O(F, v) {
    v.length > 1 && !(v.length === 2 && v.includes("null")) && _(F, "use allowUnionTypes to allow union type keyword");
  }
  function b(F, v) {
    const y = F.self.RULES.all;
    for (const I in y) {
      const A = y[I];
      if (typeof A == "object" && (0, r.shouldUseRule)(F.schema, A)) {
        const { type: J } = A.definition;
        J.length && !J.some((ce) => P(v, ce)) && _(F, `missing type "${J.join(",")}" for keyword "${I}"`);
      }
    }
  }
  function P(F, v) {
    return F.includes(v) || v === "number" && F.includes("integer");
  }
  function S(F, v) {
    return F.includes(v) || v === "integer" && F.includes("number");
  }
  function h(F, v) {
    const y = [];
    for (const I of F.dataTypes)
      S(v, I) ? y.push(I) : v.includes("integer") && I === "number" && y.push("integer");
    F.dataTypes = y;
  }
  function _(F, v) {
    const y = F.schemaEnv.baseId + F.errSchemaPath;
    v += ` at "${y}" (strictTypes)`, (0, l.checkStrictMode)(F, v, F.opts.strictTypes);
  }
  class N {
    constructor(v, y, I) {
      if ((0, s.validateKeywordUsage)(v, y, I), this.gen = v.gen, this.allErrors = v.allErrors, this.keyword = I, this.data = v.data, this.schema = v.schema[I], this.$data = y.$data && v.opts.$data && this.schema && this.schema.$data, this.schemaValue = (0, l.schemaRefOrVal)(v, this.schema, I, this.$data), this.schemaType = y.schemaType, this.parentSchema = v.schema, this.params = {}, this.it = v, this.def = y, this.$data)
        this.schemaCode = v.gen.const("vSchema", Z(this.$data, v));
      else if (this.schemaCode = this.schemaValue, !(0, s.validSchemaType)(this.schema, y.schemaType, y.allowUndefined))
        throw new Error(`${I} value must be ${JSON.stringify(y.schemaType)}`);
      ("code" in y ? y.trackErrors : y.errors !== !1) && (this.errsCount = v.gen.const("_errs", c.default.errors));
    }
    result(v, y, I) {
      this.failResult((0, a.not)(v), y, I);
    }
    failResult(v, y, I) {
      this.gen.if(v), I ? I() : this.error(), y ? (this.gen.else(), y(), this.allErrors && this.gen.endIf()) : this.allErrors ? this.gen.endIf() : this.gen.else();
    }
    pass(v, y) {
      this.failResult((0, a.not)(v), void 0, y);
    }
    fail(v) {
      if (v === void 0) {
        this.error(), this.allErrors || this.gen.if(!1);
        return;
      }
      this.gen.if(v), this.error(), this.allErrors ? this.gen.endIf() : this.gen.else();
    }
    fail$data(v) {
      if (!this.$data)
        return this.fail(v);
      const { schemaCode: y } = this;
      this.fail((0, a._)`${y} !== undefined && (${(0, a.or)(this.invalid$data(), v)})`);
    }
    error(v, y, I) {
      if (y) {
        this.setParams(y), this._error(v, I), this.setParams({});
        return;
      }
      this._error(v, I);
    }
    _error(v, y) {
      (v ? f.reportExtraError : f.reportError)(this, this.def.error, y);
    }
    $dataError() {
      (0, f.reportError)(this, this.def.$dataError || f.keyword$DataError);
    }
    reset() {
      if (this.errsCount === void 0)
        throw new Error('add "trackErrors" to keyword definition');
      (0, f.resetErrorsCount)(this.gen, this.errsCount);
    }
    ok(v) {
      this.allErrors || this.gen.if(v);
    }
    setParams(v, y) {
      y ? Object.assign(this.params, v) : this.params = v;
    }
    block$data(v, y, I = a.nil) {
      this.gen.block(() => {
        this.check$data(v, I), y();
      });
    }
    check$data(v = a.nil, y = a.nil) {
      if (!this.$data)
        return;
      const { gen: I, schemaCode: A, schemaType: J, def: ce } = this;
      I.if((0, a.or)((0, a._)`${A} === undefined`, y)), v !== a.nil && I.assign(v, !0), (J.length || ce.validateSchema) && (I.elseIf(this.invalid$data()), this.$dataError(), v !== a.nil && I.assign(v, !1)), I.else();
    }
    invalid$data() {
      const { gen: v, schemaCode: y, schemaType: I, def: A, it: J } = this;
      return (0, a.or)(ce(), ve());
      function ce() {
        if (I.length) {
          if (!(y instanceof a.Name))
            throw new Error("ajv implementation error");
          const $e = Array.isArray(I) ? I : [I];
          return (0, a._)`${(0, n.checkDataTypes)($e, y, J.opts.strictNumbers, n.DataType.Wrong)}`;
        }
        return a.nil;
      }
      function ve() {
        if (A.validateSchema) {
          const $e = v.scopeValue("validate$data", { ref: A.validateSchema });
          return (0, a._)`!${$e}(${y})`;
        }
        return a.nil;
      }
    }
    subschema(v, y) {
      const I = (0, o.getSubschema)(this.it, v);
      (0, o.extendSubschemaData)(I, this.it, v), (0, o.extendSubschemaMode)(I, v);
      const A = { ...this.it, ...I, items: void 0, props: void 0 };
      return T(A, y), A;
    }
    mergeEvaluated(v, y) {
      const { it: I, gen: A } = this;
      I.opts.unevaluated && (I.props !== !0 && v.props !== void 0 && (I.props = l.mergeEvaluated.props(A, v.props, I.props, y)), I.items !== !0 && v.items !== void 0 && (I.items = l.mergeEvaluated.items(A, v.items, I.items, y)));
    }
    mergeValidEvaluated(v, y) {
      const { it: I, gen: A } = this;
      if (I.opts.unevaluated && (I.props !== !0 || I.items !== !0))
        return A.if(y, () => this.mergeEvaluated(v, a.Name)), !0;
    }
  }
  Sr.KeywordCxt = N;
  function B(F, v, y, I) {
    const A = new N(F, y, v);
    "code" in y ? y.code(A, I) : A.$data && y.validate ? (0, s.funcKeywordCode)(A, y) : "macro" in y ? (0, s.macroKeywordCode)(A, y) : (y.compile || y.validate) && (0, s.funcKeywordCode)(A, y);
  }
  const G = /^\/(?:[^~]|~0|~1)*$/, re = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;
  function Z(F, { dataLevel: v, dataNames: y, dataPathArr: I }) {
    let A, J;
    if (F === "")
      return c.default.rootData;
    if (F[0] === "/") {
      if (!G.test(F))
        throw new Error(`Invalid JSON-pointer: ${F}`);
      A = F, J = c.default.rootData;
    } else {
      const _e = re.exec(F);
      if (!_e)
        throw new Error(`Invalid JSON-pointer: ${F}`);
      const we = +_e[1];
      if (A = _e[2], A === "#") {
        if (we >= v)
          throw new Error($e("property/index", we));
        return I[v - we];
      }
      if (we > v)
        throw new Error($e("data", we));
      if (J = y[v - we], !A)
        return J;
    }
    let ce = J;
    const ve = A.split("/");
    for (const _e of ve)
      _e && (J = (0, a._)`${J}${(0, a.getProperty)((0, l.unescapeJsonPointer)(_e))}`, ce = (0, a._)`${ce} && ${J}`);
    return ce;
    function $e(_e, we) {
      return `Cannot access ${_e} ${we} levels up, current level is ${v}`;
    }
  }
  return Sr.getData = Z, Sr;
}
var Js = {};
Object.defineProperty(Js, "__esModule", { value: !0 });
let jE = class extends Error {
  constructor(t) {
    super("validation failed"), this.errors = t, this.ajv = this.validation = !0;
  }
};
Js.default = jE;
var Di = {};
Object.defineProperty(Di, "__esModule", { value: !0 });
const Hc = et;
let UE = class extends Error {
  constructor(t, r, n, i) {
    super(i || `can't resolve reference ${n} from id ${r}`), this.missingRef = (0, Hc.resolveUrl)(t, r, n), this.missingSchema = (0, Hc.normalizeId)((0, Hc.getFullPath)(t, this.missingRef));
  }
};
Di.default = UE;
var yt = {};
Object.defineProperty(yt, "__esModule", { value: !0 });
yt.resolveSchema = yt.getCompilingSchema = yt.resolveRef = yt.compileSchema = yt.SchemaEnv = void 0;
const Ht = le, ME = Js, wn = rr(), Qt = et, Gh = Q, xE = Xa();
let Ja = class {
  constructor(t) {
    var r;
    this.refs = {}, this.dynamicAnchors = {};
    let n;
    typeof t.schema == "object" && (n = t.schema), this.schema = t.schema, this.schemaId = t.schemaId, this.root = t.root || this, this.baseId = (r = t.baseId) !== null && r !== void 0 ? r : (0, Qt.normalizeId)(n == null ? void 0 : n[t.schemaId || "$id"]), this.schemaPath = t.schemaPath, this.localRefs = t.localRefs, this.meta = t.meta, this.$async = n == null ? void 0 : n.$async, this.refs = {};
  }
};
yt.SchemaEnv = Ja;
function Vu(e) {
  const t = Ay.call(this, e);
  if (t)
    return t;
  const r = (0, Qt.getFullPath)(this.opts.uriResolver, e.root.baseId), { es5: n, lines: i } = this.opts.code, { ownProperties: s } = this.opts, o = new Ht.CodeGen(this.scope, { es5: n, lines: i, ownProperties: s });
  let a;
  e.$async && (a = o.scopeValue("Error", {
    ref: ME.default,
    code: (0, Ht._)`require("ajv/dist/runtime/validation_error").default`
  }));
  const c = o.scopeName("validate");
  e.validateName = c;
  const u = {
    gen: o,
    allErrors: this.opts.allErrors,
    data: wn.default.data,
    parentData: wn.default.parentData,
    parentDataProperty: wn.default.parentDataProperty,
    dataNames: [wn.default.data],
    dataPathArr: [Ht.nil],
    // TODO can its length be used as dataLevel if nil is removed?
    dataLevel: 0,
    dataTypes: [],
    definedProperties: /* @__PURE__ */ new Set(),
    topSchemaRef: o.scopeValue("schema", this.opts.code.source === !0 ? { ref: e.schema, code: (0, Ht.stringify)(e.schema) } : { ref: e.schema }),
    validateName: c,
    ValidationError: a,
    schema: e.schema,
    schemaEnv: e,
    rootId: r,
    baseId: e.baseId || r,
    schemaPath: Ht.nil,
    errSchemaPath: e.schemaPath || (this.opts.jtd ? "" : "#"),
    errorPath: (0, Ht._)`""`,
    opts: this.opts,
    self: this
  };
  let l;
  try {
    this._compilations.add(e), (0, xE.validateFunctionCode)(u), o.optimize(this.opts.code.optimize);
    const f = o.toString();
    l = `${o.scopeRefs(wn.default.scope)}return ${f}`, this.opts.code.process && (l = this.opts.code.process(l, e));
    const d = new Function(`${wn.default.self}`, `${wn.default.scope}`, l)(this, this.scope.get());
    if (this.scope.value(c, { ref: d }), d.errors = null, d.schema = e.schema, d.schemaEnv = e, e.$async && (d.$async = !0), this.opts.code.source === !0 && (d.source = { validateName: c, validateCode: f, scopeValues: o._values }), this.opts.unevaluated) {
      const { props: $, items: m } = u;
      d.evaluated = {
        props: $ instanceof Ht.Name ? void 0 : $,
        items: m instanceof Ht.Name ? void 0 : m,
        dynamicProps: $ instanceof Ht.Name,
        dynamicItems: m instanceof Ht.Name
      }, d.source && (d.source.evaluated = (0, Ht.stringify)(d.evaluated));
    }
    return e.validate = d, e;
  } catch (f) {
    throw delete e.validate, delete e.validateName, l && this.logger.error("Error compiling schema, function code:", l), f;
  } finally {
    this._compilations.delete(e);
  }
}
yt.compileSchema = Vu;
function VE(e, t, r) {
  var n;
  r = (0, Qt.resolveUrl)(this.opts.uriResolver, t, r);
  const i = e.refs[r];
  if (i)
    return i;
  let s = GE.call(this, e, r);
  if (s === void 0) {
    const o = (n = e.localRefs) === null || n === void 0 ? void 0 : n[r], { schemaId: a } = this.opts;
    o && (s = new Ja({ schema: o, schemaId: a, root: e, baseId: t }));
  }
  if (s !== void 0)
    return e.refs[r] = qE.call(this, s);
}
yt.resolveRef = VE;
function qE(e) {
  return (0, Qt.inlineRef)(e.schema, this.opts.inlineRefs) ? e.schema : e.validate ? e : Vu.call(this, e);
}
function Ay(e) {
  for (const t of this._compilations)
    if (BE(t, e))
      return t;
}
yt.getCompilingSchema = Ay;
function BE(e, t) {
  return e.schema === t.schema && e.root === t.root && e.baseId === t.baseId;
}
function GE(e, t) {
  let r;
  for (; typeof (r = this.refs[t]) == "string"; )
    t = r;
  return r || this.schemas[t] || Qa.call(this, e, t);
}
function Qa(e, t) {
  const r = this.opts.uriResolver.parse(t), n = (0, Qt._getFullPath)(this.opts.uriResolver, r);
  let i = (0, Qt.getFullPath)(this.opts.uriResolver, e.baseId, void 0);
  if (Object.keys(e.schema).length > 0 && n === i)
    return zc.call(this, r, e);
  const s = (0, Qt.normalizeId)(n), o = this.refs[s] || this.schemas[s];
  if (typeof o == "string") {
    const a = Qa.call(this, e, o);
    return typeof (a == null ? void 0 : a.schema) != "object" ? void 0 : zc.call(this, r, a);
  }
  if (typeof (o == null ? void 0 : o.schema) == "object") {
    if (o.validate || Vu.call(this, o), s === (0, Qt.normalizeId)(t)) {
      const { schema: a } = o, { schemaId: c } = this.opts, u = a[c];
      return u && (i = (0, Qt.resolveUrl)(this.opts.uriResolver, i, u)), new Ja({ schema: a, schemaId: c, root: e, baseId: i });
    }
    return zc.call(this, r, o);
  }
}
yt.resolveSchema = Qa;
const HE = /* @__PURE__ */ new Set([
  "properties",
  "patternProperties",
  "enum",
  "dependencies",
  "definitions"
]);
function zc(e, { baseId: t, schema: r, root: n }) {
  var i;
  if (((i = e.fragment) === null || i === void 0 ? void 0 : i[0]) !== "/")
    return;
  for (const a of e.fragment.slice(1).split("/")) {
    if (typeof r == "boolean")
      return;
    const c = r[(0, Gh.unescapeFragment)(a)];
    if (c === void 0)
      return;
    r = c;
    const u = typeof r == "object" && r[this.opts.schemaId];
    !HE.has(a) && u && (t = (0, Qt.resolveUrl)(this.opts.uriResolver, t, u));
  }
  let s;
  if (typeof r != "boolean" && r.$ref && !(0, Gh.schemaHasRulesButRef)(r, this.RULES)) {
    const a = (0, Qt.resolveUrl)(this.opts.uriResolver, t, r.$ref);
    s = Qa.call(this, n, a);
  }
  const { schemaId: o } = this.opts;
  if (s = s || new Ja({ schema: r, schemaId: o, root: n, baseId: t }), s.schema !== s.root.schema)
    return s;
}
const zE = "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#", WE = "Meta-schema for $data reference (JSON AnySchema extension proposal)", KE = "object", YE = [
  "$data"
], XE = {
  $data: {
    type: "string",
    anyOf: [
      {
        format: "relative-json-pointer"
      },
      {
        format: "json-pointer"
      }
    ]
  }
}, JE = !1, QE = {
  $id: zE,
  description: WE,
  type: KE,
  required: YE,
  properties: XE,
  additionalProperties: JE
};
var qu = {}, Za = { exports: {} };
const ZE = RegExp.prototype.test.bind(/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/iu), Iy = RegExp.prototype.test.bind(/^(?:(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)$/u);
function Cy(e) {
  let t = "", r = 0, n = 0;
  for (n = 0; n < e.length; n++)
    if (r = e[n].charCodeAt(0), r !== 48) {
      if (!(r >= 48 && r <= 57 || r >= 65 && r <= 70 || r >= 97 && r <= 102))
        return "";
      t += e[n];
      break;
    }
  for (n += 1; n < e.length; n++) {
    if (r = e[n].charCodeAt(0), !(r >= 48 && r <= 57 || r >= 65 && r <= 70 || r >= 97 && r <= 102))
      return "";
    t += e[n];
  }
  return t;
}
const eb = RegExp.prototype.test.bind(/[^!"$&'()*+,\-.;=_`a-z{}~]/u);
function Hh(e) {
  return e.length = 0, !0;
}
function tb(e, t, r) {
  if (e.length) {
    const n = Cy(e);
    if (n !== "")
      t.push(n);
    else
      return r.error = !0, !1;
    e.length = 0;
  }
  return !0;
}
function rb(e) {
  let t = 0;
  const r = { error: !1, address: "", zone: "" }, n = [], i = [];
  let s = !1, o = !1, a = tb;
  for (let c = 0; c < e.length; c++) {
    const u = e[c];
    if (!(u === "[" || u === "]"))
      if (u === ":") {
        if (s === !0 && (o = !0), !a(i, n, r))
          break;
        if (++t > 7) {
          r.error = !0;
          break;
        }
        c > 0 && e[c - 1] === ":" && (s = !0), n.push(":");
        continue;
      } else if (u === "%") {
        if (!a(i, n, r))
          break;
        a = Hh;
      } else {
        i.push(u);
        continue;
      }
  }
  return i.length && (a === Hh ? r.zone = i.join("") : o ? n.push(i.join("")) : n.push(Cy(i))), r.address = n.join(""), r;
}
function Dy(e) {
  if (nb(e, ":") < 2)
    return { host: e, isIPV6: !1 };
  const t = rb(e);
  if (t.error)
    return { host: e, isIPV6: !1 };
  {
    let r = t.address, n = t.address;
    return t.zone && (r += "%" + t.zone, n += "%25" + t.zone), { host: r, isIPV6: !0, escapedHost: n };
  }
}
function nb(e, t) {
  let r = 0;
  for (let n = 0; n < e.length; n++)
    e[n] === t && r++;
  return r;
}
function ib(e) {
  let t = e;
  const r = [];
  let n = -1, i = 0;
  for (; i = t.length; ) {
    if (i === 1) {
      if (t === ".")
        break;
      if (t === "/") {
        r.push("/");
        break;
      } else {
        r.push(t);
        break;
      }
    } else if (i === 2) {
      if (t[0] === ".") {
        if (t[1] === ".")
          break;
        if (t[1] === "/") {
          t = t.slice(2);
          continue;
        }
      } else if (t[0] === "/" && (t[1] === "." || t[1] === "/")) {
        r.push("/");
        break;
      }
    } else if (i === 3 && t === "/..") {
      r.length !== 0 && r.pop(), r.push("/");
      break;
    }
    if (t[0] === ".") {
      if (t[1] === ".") {
        if (t[2] === "/") {
          t = t.slice(3);
          continue;
        }
      } else if (t[1] === "/") {
        t = t.slice(2);
        continue;
      }
    } else if (t[0] === "/" && t[1] === ".") {
      if (t[2] === "/") {
        t = t.slice(2);
        continue;
      } else if (t[2] === "." && t[3] === "/") {
        t = t.slice(3), r.length !== 0 && r.pop();
        continue;
      }
    }
    if ((n = t.indexOf("/", 1)) === -1) {
      r.push(t);
      break;
    } else
      r.push(t.slice(0, n)), t = t.slice(n);
  }
  return r.join("");
}
function sb(e, t) {
  const r = t !== !0 ? escape : unescape;
  return e.scheme !== void 0 && (e.scheme = r(e.scheme)), e.userinfo !== void 0 && (e.userinfo = r(e.userinfo)), e.host !== void 0 && (e.host = r(e.host)), e.path !== void 0 && (e.path = r(e.path)), e.query !== void 0 && (e.query = r(e.query)), e.fragment !== void 0 && (e.fragment = r(e.fragment)), e;
}
function ob(e) {
  const t = [];
  if (e.userinfo !== void 0 && (t.push(e.userinfo), t.push("@")), e.host !== void 0) {
    let r = unescape(e.host);
    if (!Iy(r)) {
      const n = Dy(r);
      n.isIPV6 === !0 ? r = `[${n.escapedHost}]` : r = e.host;
    }
    t.push(r);
  }
  return (typeof e.port == "number" || typeof e.port == "string") && (t.push(":"), t.push(String(e.port))), t.length ? t.join("") : void 0;
}
var ky = {
  nonSimpleDomain: eb,
  recomposeAuthority: ob,
  normalizeComponentEncoding: sb,
  removeDotSegments: ib,
  isIPv4: Iy,
  isUUID: ZE,
  normalizeIPv6: Dy
};
const { isUUID: ab } = ky, cb = /([\da-z][\d\-a-z]{0,31}):((?:[\w!$'()*+,\-.:;=@]|%[\da-f]{2})+)/iu;
function Ly(e) {
  return e.secure === !0 ? !0 : e.secure === !1 ? !1 : e.scheme ? e.scheme.length === 3 && (e.scheme[0] === "w" || e.scheme[0] === "W") && (e.scheme[1] === "s" || e.scheme[1] === "S") && (e.scheme[2] === "s" || e.scheme[2] === "S") : !1;
}
function Fy(e) {
  return e.host || (e.error = e.error || "HTTP URIs must have a host."), e;
}
function jy(e) {
  const t = String(e.scheme).toLowerCase() === "https";
  return (e.port === (t ? 443 : 80) || e.port === "") && (e.port = void 0), e.path || (e.path = "/"), e;
}
function lb(e) {
  return e.secure = Ly(e), e.resourceName = (e.path || "/") + (e.query ? "?" + e.query : ""), e.path = void 0, e.query = void 0, e;
}
function ub(e) {
  if ((e.port === (Ly(e) ? 443 : 80) || e.port === "") && (e.port = void 0), typeof e.secure == "boolean" && (e.scheme = e.secure ? "wss" : "ws", e.secure = void 0), e.resourceName) {
    const [t, r] = e.resourceName.split("?");
    e.path = t && t !== "/" ? t : void 0, e.query = r, e.resourceName = void 0;
  }
  return e.fragment = void 0, e;
}
function fb(e, t) {
  if (!e.path)
    return e.error = "URN can not be parsed", e;
  const r = e.path.match(cb);
  if (r) {
    const n = t.scheme || e.scheme || "urn";
    e.nid = r[1].toLowerCase(), e.nss = r[2];
    const i = `${n}:${t.nid || e.nid}`, s = Bu(i);
    e.path = void 0, s && (e = s.parse(e, t));
  } else
    e.error = e.error || "URN can not be parsed.";
  return e;
}
function db(e, t) {
  if (e.nid === void 0)
    throw new Error("URN without nid cannot be serialized");
  const r = t.scheme || e.scheme || "urn", n = e.nid.toLowerCase(), i = `${r}:${t.nid || n}`, s = Bu(i);
  s && (e = s.serialize(e, t));
  const o = e, a = e.nss;
  return o.path = `${n || t.nid}:${a}`, t.skipEscape = !0, o;
}
function hb(e, t) {
  const r = e;
  return r.uuid = r.nss, r.nss = void 0, !t.tolerant && (!r.uuid || !ab(r.uuid)) && (r.error = r.error || "UUID is not valid."), r;
}
function pb(e) {
  const t = e;
  return t.nss = (e.uuid || "").toLowerCase(), t;
}
const Uy = (
  /** @type {SchemeHandler} */
  {
    scheme: "http",
    domainHost: !0,
    parse: Fy,
    serialize: jy
  }
), mb = (
  /** @type {SchemeHandler} */
  {
    scheme: "https",
    domainHost: Uy.domainHost,
    parse: Fy,
    serialize: jy
  }
), oa = (
  /** @type {SchemeHandler} */
  {
    scheme: "ws",
    domainHost: !0,
    parse: lb,
    serialize: ub
  }
), gb = (
  /** @type {SchemeHandler} */
  {
    scheme: "wss",
    domainHost: oa.domainHost,
    parse: oa.parse,
    serialize: oa.serialize
  }
), yb = (
  /** @type {SchemeHandler} */
  {
    scheme: "urn",
    parse: fb,
    serialize: db,
    skipNormalize: !0
  }
), vb = (
  /** @type {SchemeHandler} */
  {
    scheme: "urn:uuid",
    parse: hb,
    serialize: pb,
    skipNormalize: !0
  }
), Pa = (
  /** @type {Record<SchemeName, SchemeHandler>} */
  {
    http: Uy,
    https: mb,
    ws: oa,
    wss: gb,
    urn: yb,
    "urn:uuid": vb
  }
);
Object.setPrototypeOf(Pa, null);
function Bu(e) {
  return e && (Pa[
    /** @type {SchemeName} */
    e
  ] || Pa[
    /** @type {SchemeName} */
    e.toLowerCase()
  ]) || void 0;
}
var $b = {
  SCHEMES: Pa,
  getSchemeHandler: Bu
};
const { normalizeIPv6: _b, removeDotSegments: ds, recomposeAuthority: wb, normalizeComponentEncoding: So, isIPv4: Eb, nonSimpleDomain: bb } = ky, { SCHEMES: Sb, getSchemeHandler: My } = $b;
function Pb(e, t) {
  return typeof e == "string" ? e = /** @type {T} */
  mr(Dr(e, t), t) : typeof e == "object" && (e = /** @type {T} */
  Dr(mr(e, t), t)), e;
}
function Tb(e, t, r) {
  const n = r ? Object.assign({ scheme: "null" }, r) : { scheme: "null" }, i = xy(Dr(e, n), Dr(t, n), n, !0);
  return n.skipEscape = !0, mr(i, n);
}
function xy(e, t, r, n) {
  const i = {};
  return n || (e = Dr(mr(e, r), r), t = Dr(mr(t, r), r)), r = r || {}, !r.tolerant && t.scheme ? (i.scheme = t.scheme, i.userinfo = t.userinfo, i.host = t.host, i.port = t.port, i.path = ds(t.path || ""), i.query = t.query) : (t.userinfo !== void 0 || t.host !== void 0 || t.port !== void 0 ? (i.userinfo = t.userinfo, i.host = t.host, i.port = t.port, i.path = ds(t.path || ""), i.query = t.query) : (t.path ? (t.path[0] === "/" ? i.path = ds(t.path) : ((e.userinfo !== void 0 || e.host !== void 0 || e.port !== void 0) && !e.path ? i.path = "/" + t.path : e.path ? i.path = e.path.slice(0, e.path.lastIndexOf("/") + 1) + t.path : i.path = t.path, i.path = ds(i.path)), i.query = t.query) : (i.path = e.path, t.query !== void 0 ? i.query = t.query : i.query = e.query), i.userinfo = e.userinfo, i.host = e.host, i.port = e.port), i.scheme = e.scheme), i.fragment = t.fragment, i;
}
function Rb(e, t, r) {
  return typeof e == "string" ? (e = unescape(e), e = mr(So(Dr(e, r), !0), { ...r, skipEscape: !0 })) : typeof e == "object" && (e = mr(So(e, !0), { ...r, skipEscape: !0 })), typeof t == "string" ? (t = unescape(t), t = mr(So(Dr(t, r), !0), { ...r, skipEscape: !0 })) : typeof t == "object" && (t = mr(So(t, !0), { ...r, skipEscape: !0 })), e.toLowerCase() === t.toLowerCase();
}
function mr(e, t) {
  const r = {
    host: e.host,
    scheme: e.scheme,
    userinfo: e.userinfo,
    port: e.port,
    path: e.path,
    query: e.query,
    nid: e.nid,
    nss: e.nss,
    uuid: e.uuid,
    fragment: e.fragment,
    reference: e.reference,
    resourceName: e.resourceName,
    secure: e.secure,
    error: ""
  }, n = Object.assign({}, t), i = [], s = My(n.scheme || r.scheme);
  s && s.serialize && s.serialize(r, n), r.path !== void 0 && (n.skipEscape ? r.path = unescape(r.path) : (r.path = escape(r.path), r.scheme !== void 0 && (r.path = r.path.split("%3A").join(":")))), n.reference !== "suffix" && r.scheme && i.push(r.scheme, ":");
  const o = wb(r);
  if (o !== void 0 && (n.reference !== "suffix" && i.push("//"), i.push(o), r.path && r.path[0] !== "/" && i.push("/")), r.path !== void 0) {
    let a = r.path;
    !n.absolutePath && (!s || !s.absolutePath) && (a = ds(a)), o === void 0 && a[0] === "/" && a[1] === "/" && (a = "/%2F" + a.slice(2)), i.push(a);
  }
  return r.query !== void 0 && i.push("?", r.query), r.fragment !== void 0 && i.push("#", r.fragment), i.join("");
}
const Nb = /^(?:([^#/:?]+):)?(?:\/\/((?:([^#/?@]*)@)?(\[[^#/?\]]+\]|[^#/:?]*)(?::(\d*))?))?([^#?]*)(?:\?([^#]*))?(?:#((?:.|[\n\r])*))?/u;
function Dr(e, t) {
  const r = Object.assign({}, t), n = {
    scheme: void 0,
    userinfo: void 0,
    host: "",
    port: void 0,
    path: "",
    query: void 0,
    fragment: void 0
  };
  let i = !1;
  r.reference === "suffix" && (r.scheme ? e = r.scheme + ":" + e : e = "//" + e);
  const s = e.match(Nb);
  if (s) {
    if (n.scheme = s[1], n.userinfo = s[3], n.host = s[4], n.port = parseInt(s[5], 10), n.path = s[6] || "", n.query = s[7], n.fragment = s[8], isNaN(n.port) && (n.port = s[5]), n.host)
      if (Eb(n.host) === !1) {
        const c = _b(n.host);
        n.host = c.host.toLowerCase(), i = c.isIPV6;
      } else
        i = !0;
    n.scheme === void 0 && n.userinfo === void 0 && n.host === void 0 && n.port === void 0 && n.query === void 0 && !n.path ? n.reference = "same-document" : n.scheme === void 0 ? n.reference = "relative" : n.fragment === void 0 ? n.reference = "absolute" : n.reference = "uri", r.reference && r.reference !== "suffix" && r.reference !== n.reference && (n.error = n.error || "URI is not a " + r.reference + " reference.");
    const o = My(r.scheme || n.scheme);
    if (!r.unicodeSupport && (!o || !o.unicodeSupport) && n.host && (r.domainHost || o && o.domainHost) && i === !1 && bb(n.host))
      try {
        n.host = URL.domainToASCII(n.host.toLowerCase());
      } catch (a) {
        n.error = n.error || "Host's domain name can not be converted to ASCII: " + a;
      }
    (!o || o && !o.skipNormalize) && (e.indexOf("%") !== -1 && (n.scheme !== void 0 && (n.scheme = unescape(n.scheme)), n.host !== void 0 && (n.host = unescape(n.host))), n.path && (n.path = escape(unescape(n.path))), n.fragment && (n.fragment = encodeURI(decodeURIComponent(n.fragment)))), o && o.parse && o.parse(n, r);
  } else
    n.error = n.error || "URI can not be parsed.";
  return n;
}
const Gu = {
  SCHEMES: Sb,
  normalize: Pb,
  resolve: Tb,
  resolveComponent: xy,
  equal: Rb,
  serialize: mr,
  parse: Dr
};
Za.exports = Gu;
Za.exports.default = Gu;
Za.exports.fastUri = Gu;
var Vy = Za.exports;
Object.defineProperty(qu, "__esModule", { value: !0 });
const qy = Vy;
qy.code = 'require("ajv/dist/runtime/uri").default';
qu.default = qy;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.CodeGen = e.Name = e.nil = e.stringify = e.str = e._ = e.KeywordCxt = void 0;
  var t = Xa();
  Object.defineProperty(e, "KeywordCxt", { enumerable: !0, get: function() {
    return t.KeywordCxt;
  } });
  var r = le;
  Object.defineProperty(e, "_", { enumerable: !0, get: function() {
    return r._;
  } }), Object.defineProperty(e, "str", { enumerable: !0, get: function() {
    return r.str;
  } }), Object.defineProperty(e, "stringify", { enumerable: !0, get: function() {
    return r.stringify;
  } }), Object.defineProperty(e, "nil", { enumerable: !0, get: function() {
    return r.nil;
  } }), Object.defineProperty(e, "Name", { enumerable: !0, get: function() {
    return r.Name;
  } }), Object.defineProperty(e, "CodeGen", { enumerable: !0, get: function() {
    return r.CodeGen;
  } });
  const n = Js, i = Di, s = Un, o = yt, a = le, c = et, u = He, l = Q, f = QE, p = qu, d = (O, b) => new RegExp(O, b);
  d.code = "new RegExp";
  const $ = ["removeAdditional", "useDefaults", "coerceTypes"], m = /* @__PURE__ */ new Set([
    "validate",
    "serialize",
    "parse",
    "wrapper",
    "root",
    "schema",
    "keyword",
    "pattern",
    "formats",
    "validate$data",
    "func",
    "obj",
    "Error"
  ]), w = {
    errorDataPath: "",
    format: "`validateFormats: false` can be used instead.",
    nullable: '"nullable" keyword is supported by default.',
    jsonPointers: "Deprecated jsPropertySyntax can be used instead.",
    extendRefs: "Deprecated ignoreKeywordsWithRef can be used instead.",
    missingRefs: "Pass empty schema with $id that should be ignored to ajv.addSchema.",
    processCode: "Use option `code: {process: (code, schemaEnv: object) => string}`",
    sourceCode: "Use option `code: {source: true}`",
    strictDefaults: "It is default now, see option `strict`.",
    strictKeywords: "It is default now, see option `strict`.",
    uniqueItems: '"uniqueItems" keyword is always validated.',
    unknownFormats: "Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` option).",
    cache: "Map is used as cache, schema object as key.",
    serialize: "Map is used as cache, schema object as key.",
    ajvErrors: "It is default now."
  }, g = {
    ignoreKeywordsWithRef: "",
    jsPropertySyntax: "",
    unicode: '"minLength"/"maxLength" account for unicode characters by default.'
  }, E = 200;
  function T(O) {
    var b, P, S, h, _, N, B, G, re, Z, F, v, y, I, A, J, ce, ve, $e, _e, we, Se, Te, qt, Ft;
    const Xe = O.strict, ht = (b = O.code) === null || b === void 0 ? void 0 : b.optimize, _r = ht === !0 || ht === void 0 ? 1 : ht || 0, Fr = (S = (P = O.code) === null || P === void 0 ? void 0 : P.regExp) !== null && S !== void 0 ? S : d, Tt = (h = O.uriResolver) !== null && h !== void 0 ? h : p.default;
    return {
      strictSchema: (N = (_ = O.strictSchema) !== null && _ !== void 0 ? _ : Xe) !== null && N !== void 0 ? N : !0,
      strictNumbers: (G = (B = O.strictNumbers) !== null && B !== void 0 ? B : Xe) !== null && G !== void 0 ? G : !0,
      strictTypes: (Z = (re = O.strictTypes) !== null && re !== void 0 ? re : Xe) !== null && Z !== void 0 ? Z : "log",
      strictTuples: (v = (F = O.strictTuples) !== null && F !== void 0 ? F : Xe) !== null && v !== void 0 ? v : "log",
      strictRequired: (I = (y = O.strictRequired) !== null && y !== void 0 ? y : Xe) !== null && I !== void 0 ? I : !1,
      code: O.code ? { ...O.code, optimize: _r, regExp: Fr } : { optimize: _r, regExp: Fr },
      loopRequired: (A = O.loopRequired) !== null && A !== void 0 ? A : E,
      loopEnum: (J = O.loopEnum) !== null && J !== void 0 ? J : E,
      meta: (ce = O.meta) !== null && ce !== void 0 ? ce : !0,
      messages: (ve = O.messages) !== null && ve !== void 0 ? ve : !0,
      inlineRefs: ($e = O.inlineRefs) !== null && $e !== void 0 ? $e : !0,
      schemaId: (_e = O.schemaId) !== null && _e !== void 0 ? _e : "$id",
      addUsedSchema: (we = O.addUsedSchema) !== null && we !== void 0 ? we : !0,
      validateSchema: (Se = O.validateSchema) !== null && Se !== void 0 ? Se : !0,
      validateFormats: (Te = O.validateFormats) !== null && Te !== void 0 ? Te : !0,
      unicodeRegExp: (qt = O.unicodeRegExp) !== null && qt !== void 0 ? qt : !0,
      int32range: (Ft = O.int32range) !== null && Ft !== void 0 ? Ft : !0,
      uriResolver: Tt
    };
  }
  class k {
    constructor(b = {}) {
      this.schemas = {}, this.refs = {}, this.formats = {}, this._compilations = /* @__PURE__ */ new Set(), this._loading = {}, this._cache = /* @__PURE__ */ new Map(), b = this.opts = { ...b, ...T(b) };
      const { es5: P, lines: S } = this.opts.code;
      this.scope = new a.ValueScope({ scope: {}, prefixes: m, es5: P, lines: S }), this.logger = K(b.logger);
      const h = b.validateFormats;
      b.validateFormats = !1, this.RULES = (0, s.getRules)(), M.call(this, w, b, "NOT SUPPORTED"), M.call(this, g, b, "DEPRECATED", "warn"), this._metaOpts = C.call(this), b.formats && oe.call(this), this._addVocabularies(), this._addDefaultMetaSchema(), b.keywords && Y.call(this, b.keywords), typeof b.meta == "object" && this.addMetaSchema(b.meta), X.call(this), b.validateFormats = h;
    }
    _addVocabularies() {
      this.addKeyword("$async");
    }
    _addDefaultMetaSchema() {
      const { $data: b, meta: P, schemaId: S } = this.opts;
      let h = f;
      S === "id" && (h = { ...f }, h.id = h.$id, delete h.$id), P && b && this.addMetaSchema(h, h[S], !1);
    }
    defaultMeta() {
      const { meta: b, schemaId: P } = this.opts;
      return this.opts.defaultMeta = typeof b == "object" ? b[P] || b : void 0;
    }
    validate(b, P) {
      let S;
      if (typeof b == "string") {
        if (S = this.getSchema(b), !S)
          throw new Error(`no schema with key or ref "${b}"`);
      } else
        S = this.compile(b);
      const h = S(P);
      return "$async" in S || (this.errors = S.errors), h;
    }
    compile(b, P) {
      const S = this._addSchema(b, P);
      return S.validate || this._compileSchemaEnv(S);
    }
    compileAsync(b, P) {
      if (typeof this.opts.loadSchema != "function")
        throw new Error("options.loadSchema should be a function");
      const { loadSchema: S } = this.opts;
      return h.call(this, b, P);
      async function h(Z, F) {
        await _.call(this, Z.$schema);
        const v = this._addSchema(Z, F);
        return v.validate || N.call(this, v);
      }
      async function _(Z) {
        Z && !this.getSchema(Z) && await h.call(this, { $ref: Z }, !0);
      }
      async function N(Z) {
        try {
          return this._compileSchemaEnv(Z);
        } catch (F) {
          if (!(F instanceof i.default))
            throw F;
          return B.call(this, F), await G.call(this, F.missingSchema), N.call(this, Z);
        }
      }
      function B({ missingSchema: Z, missingRef: F }) {
        if (this.refs[Z])
          throw new Error(`AnySchema ${Z} is loaded but ${F} cannot be resolved`);
      }
      async function G(Z) {
        const F = await re.call(this, Z);
        this.refs[Z] || await _.call(this, F.$schema), this.refs[Z] || this.addSchema(F, Z, P);
      }
      async function re(Z) {
        const F = this._loading[Z];
        if (F)
          return F;
        try {
          return await (this._loading[Z] = S(Z));
        } finally {
          delete this._loading[Z];
        }
      }
    }
    // Adds schema to the instance
    addSchema(b, P, S, h = this.opts.validateSchema) {
      if (Array.isArray(b)) {
        for (const N of b)
          this.addSchema(N, void 0, S, h);
        return this;
      }
      let _;
      if (typeof b == "object") {
        const { schemaId: N } = this.opts;
        if (_ = b[N], _ !== void 0 && typeof _ != "string")
          throw new Error(`schema ${N} must be string`);
      }
      return P = (0, c.normalizeId)(P || _), this._checkUnique(P), this.schemas[P] = this._addSchema(b, S, P, h, !0), this;
    }
    // Add schema that will be used to validate other schemas
    // options in META_IGNORE_OPTIONS are alway set to false
    addMetaSchema(b, P, S = this.opts.validateSchema) {
      return this.addSchema(b, P, !0, S), this;
    }
    //  Validate schema against its meta-schema
    validateSchema(b, P) {
      if (typeof b == "boolean")
        return !0;
      let S;
      if (S = b.$schema, S !== void 0 && typeof S != "string")
        throw new Error("$schema must be a string");
      if (S = S || this.opts.defaultMeta || this.defaultMeta(), !S)
        return this.logger.warn("meta-schema not available"), this.errors = null, !0;
      const h = this.validate(S, b);
      if (!h && P) {
        const _ = "schema is invalid: " + this.errorsText();
        if (this.opts.validateSchema === "log")
          this.logger.error(_);
        else
          throw new Error(_);
      }
      return h;
    }
    // Get compiled schema by `key` or `ref`.
    // (`key` that was passed to `addSchema` or full schema reference - `schema.$id` or resolved id)
    getSchema(b) {
      let P;
      for (; typeof (P = W.call(this, b)) == "string"; )
        b = P;
      if (P === void 0) {
        const { schemaId: S } = this.opts, h = new o.SchemaEnv({ schema: {}, schemaId: S });
        if (P = o.resolveSchema.call(this, h, b), !P)
          return;
        this.refs[b] = P;
      }
      return P.validate || this._compileSchemaEnv(P);
    }
    // Remove cached schema(s).
    // If no parameter is passed all schemas but meta-schemas are removed.
    // If RegExp is passed all schemas with key/id matching pattern but meta-schemas are removed.
    // Even if schema is referenced by other schemas it still can be removed as other schemas have local references.
    removeSchema(b) {
      if (b instanceof RegExp)
        return this._removeAllSchemas(this.schemas, b), this._removeAllSchemas(this.refs, b), this;
      switch (typeof b) {
        case "undefined":
          return this._removeAllSchemas(this.schemas), this._removeAllSchemas(this.refs), this._cache.clear(), this;
        case "string": {
          const P = W.call(this, b);
          return typeof P == "object" && this._cache.delete(P.schema), delete this.schemas[b], delete this.refs[b], this;
        }
        case "object": {
          const P = b;
          this._cache.delete(P);
          let S = b[this.opts.schemaId];
          return S && (S = (0, c.normalizeId)(S), delete this.schemas[S], delete this.refs[S]), this;
        }
        default:
          throw new Error("ajv.removeSchema: invalid parameter");
      }
    }
    // add "vocabulary" - a collection of keywords
    addVocabulary(b) {
      for (const P of b)
        this.addKeyword(P);
      return this;
    }
    addKeyword(b, P) {
      let S;
      if (typeof b == "string")
        S = b, typeof P == "object" && (this.logger.warn("these parameters are deprecated, see docs for addKeyword"), P.keyword = S);
      else if (typeof b == "object" && P === void 0) {
        if (P = b, S = P.keyword, Array.isArray(S) && !S.length)
          throw new Error("addKeywords: keyword must be string or non-empty array");
      } else
        throw new Error("invalid addKeywords parameters");
      if (D.call(this, S, P), !P)
        return (0, l.eachItem)(S, (_) => L.call(this, _)), this;
      U.call(this, P);
      const h = {
        ...P,
        type: (0, u.getJSONTypes)(P.type),
        schemaType: (0, u.getJSONTypes)(P.schemaType)
      };
      return (0, l.eachItem)(S, h.type.length === 0 ? (_) => L.call(this, _, h) : (_) => h.type.forEach((N) => L.call(this, _, h, N))), this;
    }
    getKeyword(b) {
      const P = this.RULES.all[b];
      return typeof P == "object" ? P.definition : !!P;
    }
    // Remove keyword
    removeKeyword(b) {
      const { RULES: P } = this;
      delete P.keywords[b], delete P.all[b];
      for (const S of P.rules) {
        const h = S.rules.findIndex((_) => _.keyword === b);
        h >= 0 && S.rules.splice(h, 1);
      }
      return this;
    }
    // Add format
    addFormat(b, P) {
      return typeof P == "string" && (P = new RegExp(P)), this.formats[b] = P, this;
    }
    errorsText(b = this.errors, { separator: P = ", ", dataVar: S = "data" } = {}) {
      return !b || b.length === 0 ? "No errors" : b.map((h) => `${S}${h.instancePath} ${h.message}`).reduce((h, _) => h + P + _);
    }
    $dataMetaSchema(b, P) {
      const S = this.RULES.all;
      b = JSON.parse(JSON.stringify(b));
      for (const h of P) {
        const _ = h.split("/").slice(1);
        let N = b;
        for (const B of _)
          N = N[B];
        for (const B in S) {
          const G = S[B];
          if (typeof G != "object")
            continue;
          const { $data: re } = G.definition, Z = N[B];
          re && Z && (N[B] = x(Z));
        }
      }
      return b;
    }
    _removeAllSchemas(b, P) {
      for (const S in b) {
        const h = b[S];
        (!P || P.test(S)) && (typeof h == "string" ? delete b[S] : h && !h.meta && (this._cache.delete(h.schema), delete b[S]));
      }
    }
    _addSchema(b, P, S, h = this.opts.validateSchema, _ = this.opts.addUsedSchema) {
      let N;
      const { schemaId: B } = this.opts;
      if (typeof b == "object")
        N = b[B];
      else {
        if (this.opts.jtd)
          throw new Error("schema must be object");
        if (typeof b != "boolean")
          throw new Error("schema must be object or boolean");
      }
      let G = this._cache.get(b);
      if (G !== void 0)
        return G;
      S = (0, c.normalizeId)(N || S);
      const re = c.getSchemaRefs.call(this, b, S);
      return G = new o.SchemaEnv({ schema: b, schemaId: B, meta: P, baseId: S, localRefs: re }), this._cache.set(G.schema, G), _ && !S.startsWith("#") && (S && this._checkUnique(S), this.refs[S] = G), h && this.validateSchema(b, !0), G;
    }
    _checkUnique(b) {
      if (this.schemas[b] || this.refs[b])
        throw new Error(`schema with key or id "${b}" already exists`);
    }
    _compileSchemaEnv(b) {
      if (b.meta ? this._compileMetaSchema(b) : o.compileSchema.call(this, b), !b.validate)
        throw new Error("ajv implementation error");
      return b.validate;
    }
    _compileMetaSchema(b) {
      const P = this.opts;
      this.opts = this._metaOpts;
      try {
        o.compileSchema.call(this, b);
      } finally {
        this.opts = P;
      }
    }
  }
  k.ValidationError = n.default, k.MissingRefError = i.default, e.default = k;
  function M(O, b, P, S = "error") {
    for (const h in O) {
      const _ = h;
      _ in b && this.logger[S](`${P}: option ${h}. ${O[_]}`);
    }
  }
  function W(O) {
    return O = (0, c.normalizeId)(O), this.schemas[O] || this.refs[O];
  }
  function X() {
    const O = this.opts.schemas;
    if (O)
      if (Array.isArray(O))
        this.addSchema(O);
      else
        for (const b in O)
          this.addSchema(O[b], b);
  }
  function oe() {
    for (const O in this.opts.formats) {
      const b = this.opts.formats[O];
      b && this.addFormat(O, b);
    }
  }
  function Y(O) {
    if (Array.isArray(O)) {
      this.addVocabulary(O);
      return;
    }
    this.logger.warn("keywords option as map is deprecated, pass array");
    for (const b in O) {
      const P = O[b];
      P.keyword || (P.keyword = b), this.addKeyword(P);
    }
  }
  function C() {
    const O = { ...this.opts };
    for (const b of $)
      delete O[b];
    return O;
  }
  const z = { log() {
  }, warn() {
  }, error() {
  } };
  function K(O) {
    if (O === !1)
      return z;
    if (O === void 0)
      return console;
    if (O.log && O.warn && O.error)
      return O;
    throw new Error("logger must implement log, warn and error methods");
  }
  const ee = /^[a-z_$][a-z0-9_$:-]*$/i;
  function D(O, b) {
    const { RULES: P } = this;
    if ((0, l.eachItem)(O, (S) => {
      if (P.keywords[S])
        throw new Error(`Keyword ${S} is already defined`);
      if (!ee.test(S))
        throw new Error(`Keyword ${S} has invalid name`);
    }), !!b && b.$data && !("code" in b || "validate" in b))
      throw new Error('$data keyword must have "code" or "validate" function');
  }
  function L(O, b, P) {
    var S;
    const h = b == null ? void 0 : b.post;
    if (P && h)
      throw new Error('keyword with "post" flag cannot have "type"');
    const { RULES: _ } = this;
    let N = h ? _.post : _.rules.find(({ type: G }) => G === P);
    if (N || (N = { type: P, rules: [] }, _.rules.push(N)), _.keywords[O] = !0, !b)
      return;
    const B = {
      keyword: O,
      definition: {
        ...b,
        type: (0, u.getJSONTypes)(b.type),
        schemaType: (0, u.getJSONTypes)(b.schemaType)
      }
    };
    b.before ? V.call(this, N, B, b.before) : N.rules.push(B), _.all[O] = B, (S = b.implements) === null || S === void 0 || S.forEach((G) => this.addKeyword(G));
  }
  function V(O, b, P) {
    const S = O.rules.findIndex((h) => h.keyword === P);
    S >= 0 ? O.rules.splice(S, 0, b) : (O.rules.push(b), this.logger.warn(`rule ${P} is not defined`));
  }
  function U(O) {
    let { metaSchema: b } = O;
    b !== void 0 && (O.$data && this.opts.$data && (b = x(b)), O.validateSchema = this.compile(b, !0));
  }
  const q = {
    $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
  };
  function x(O) {
    return { anyOf: [O, q] };
  }
})(py);
var Hu = {}, zu = {}, Wu = {};
Object.defineProperty(Wu, "__esModule", { value: !0 });
const Ob = {
  keyword: "id",
  code() {
    throw new Error('NOT SUPPORTED: keyword "id", use "$id" for schema ID');
  }
};
Wu.default = Ob;
var kr = {};
Object.defineProperty(kr, "__esModule", { value: !0 });
kr.callRef = kr.getValidate = void 0;
const Ab = Di, zh = ge, Rt = le, Kn = rr(), Wh = yt, Po = Q, Ib = {
  keyword: "$ref",
  schemaType: "string",
  code(e) {
    const { gen: t, schema: r, it: n } = e, { baseId: i, schemaEnv: s, validateName: o, opts: a, self: c } = n, { root: u } = s;
    if ((r === "#" || r === "#/") && i === u.baseId)
      return f();
    const l = Wh.resolveRef.call(c, u, i, r);
    if (l === void 0)
      throw new Ab.default(n.opts.uriResolver, i, r);
    if (l instanceof Wh.SchemaEnv)
      return p(l);
    return d(l);
    function f() {
      if (s === u)
        return aa(e, o, s, s.$async);
      const $ = t.scopeValue("root", { ref: u });
      return aa(e, (0, Rt._)`${$}.validate`, u, u.$async);
    }
    function p($) {
      const m = By(e, $);
      aa(e, m, $, $.$async);
    }
    function d($) {
      const m = t.scopeValue("schema", a.code.source === !0 ? { ref: $, code: (0, Rt.stringify)($) } : { ref: $ }), w = t.name("valid"), g = e.subschema({
        schema: $,
        dataTypes: [],
        schemaPath: Rt.nil,
        topSchemaRef: m,
        errSchemaPath: r
      }, w);
      e.mergeEvaluated(g), e.ok(w);
    }
  }
};
function By(e, t) {
  const { gen: r } = e;
  return t.validate ? r.scopeValue("validate", { ref: t.validate }) : (0, Rt._)`${r.scopeValue("wrapper", { ref: t })}.validate`;
}
kr.getValidate = By;
function aa(e, t, r, n) {
  const { gen: i, it: s } = e, { allErrors: o, schemaEnv: a, opts: c } = s, u = c.passContext ? Kn.default.this : Rt.nil;
  n ? l() : f();
  function l() {
    if (!a.$async)
      throw new Error("async schema referenced by sync schema");
    const $ = i.let("valid");
    i.try(() => {
      i.code((0, Rt._)`await ${(0, zh.callValidateCode)(e, t, u)}`), d(t), o || i.assign($, !0);
    }, (m) => {
      i.if((0, Rt._)`!(${m} instanceof ${s.ValidationError})`, () => i.throw(m)), p(m), o || i.assign($, !1);
    }), e.ok($);
  }
  function f() {
    e.result((0, zh.callValidateCode)(e, t, u), () => d(t), () => p(t));
  }
  function p($) {
    const m = (0, Rt._)`${$}.errors`;
    i.assign(Kn.default.vErrors, (0, Rt._)`${Kn.default.vErrors} === null ? ${m} : ${Kn.default.vErrors}.concat(${m})`), i.assign(Kn.default.errors, (0, Rt._)`${Kn.default.vErrors}.length`);
  }
  function d($) {
    var m;
    if (!s.opts.unevaluated)
      return;
    const w = (m = r == null ? void 0 : r.validate) === null || m === void 0 ? void 0 : m.evaluated;
    if (s.props !== !0)
      if (w && !w.dynamicProps)
        w.props !== void 0 && (s.props = Po.mergeEvaluated.props(i, w.props, s.props));
      else {
        const g = i.var("props", (0, Rt._)`${$}.evaluated.props`);
        s.props = Po.mergeEvaluated.props(i, g, s.props, Rt.Name);
      }
    if (s.items !== !0)
      if (w && !w.dynamicItems)
        w.items !== void 0 && (s.items = Po.mergeEvaluated.items(i, w.items, s.items));
      else {
        const g = i.var("items", (0, Rt._)`${$}.evaluated.items`);
        s.items = Po.mergeEvaluated.items(i, g, s.items, Rt.Name);
      }
  }
}
kr.callRef = aa;
kr.default = Ib;
Object.defineProperty(zu, "__esModule", { value: !0 });
const Cb = Wu, Db = kr, kb = [
  "$schema",
  "$id",
  "$defs",
  "$vocabulary",
  { keyword: "$comment" },
  "definitions",
  Cb.default,
  Db.default
];
zu.default = kb;
var Ku = {}, Yu = {};
Object.defineProperty(Yu, "__esModule", { value: !0 });
const Ta = le, Gr = Ta.operators, Ra = {
  maximum: { okStr: "<=", ok: Gr.LTE, fail: Gr.GT },
  minimum: { okStr: ">=", ok: Gr.GTE, fail: Gr.LT },
  exclusiveMaximum: { okStr: "<", ok: Gr.LT, fail: Gr.GTE },
  exclusiveMinimum: { okStr: ">", ok: Gr.GT, fail: Gr.LTE }
}, Lb = {
  message: ({ keyword: e, schemaCode: t }) => (0, Ta.str)`must be ${Ra[e].okStr} ${t}`,
  params: ({ keyword: e, schemaCode: t }) => (0, Ta._)`{comparison: ${Ra[e].okStr}, limit: ${t}}`
}, Fb = {
  keyword: Object.keys(Ra),
  type: "number",
  schemaType: "number",
  $data: !0,
  error: Lb,
  code(e) {
    const { keyword: t, data: r, schemaCode: n } = e;
    e.fail$data((0, Ta._)`${r} ${Ra[t].fail} ${n} || isNaN(${r})`);
  }
};
Yu.default = Fb;
var Xu = {};
Object.defineProperty(Xu, "__esModule", { value: !0 });
const ys = le, jb = {
  message: ({ schemaCode: e }) => (0, ys.str)`must be multiple of ${e}`,
  params: ({ schemaCode: e }) => (0, ys._)`{multipleOf: ${e}}`
}, Ub = {
  keyword: "multipleOf",
  type: "number",
  schemaType: "number",
  $data: !0,
  error: jb,
  code(e) {
    const { gen: t, data: r, schemaCode: n, it: i } = e, s = i.opts.multipleOfPrecision, o = t.let("res"), a = s ? (0, ys._)`Math.abs(Math.round(${o}) - ${o}) > 1e-${s}` : (0, ys._)`${o} !== parseInt(${o})`;
    e.fail$data((0, ys._)`(${n} === 0 || (${o} = ${r}/${n}, ${a}))`);
  }
};
Xu.default = Ub;
var Ju = {}, Qu = {};
Object.defineProperty(Qu, "__esModule", { value: !0 });
function Gy(e) {
  const t = e.length;
  let r = 0, n = 0, i;
  for (; n < t; )
    r++, i = e.charCodeAt(n++), i >= 55296 && i <= 56319 && n < t && (i = e.charCodeAt(n), (i & 64512) === 56320 && n++);
  return r;
}
Qu.default = Gy;
Gy.code = 'require("ajv/dist/runtime/ucs2length").default';
Object.defineProperty(Ju, "__esModule", { value: !0 });
const Tn = le, Mb = Q, xb = Qu, Vb = {
  message({ keyword: e, schemaCode: t }) {
    const r = e === "maxLength" ? "more" : "fewer";
    return (0, Tn.str)`must NOT have ${r} than ${t} characters`;
  },
  params: ({ schemaCode: e }) => (0, Tn._)`{limit: ${e}}`
}, qb = {
  keyword: ["maxLength", "minLength"],
  type: "string",
  schemaType: "number",
  $data: !0,
  error: Vb,
  code(e) {
    const { keyword: t, data: r, schemaCode: n, it: i } = e, s = t === "maxLength" ? Tn.operators.GT : Tn.operators.LT, o = i.opts.unicode === !1 ? (0, Tn._)`${r}.length` : (0, Tn._)`${(0, Mb.useFunc)(e.gen, xb.default)}(${r})`;
    e.fail$data((0, Tn._)`${o} ${s} ${n}`);
  }
};
Ju.default = qb;
var Zu = {};
Object.defineProperty(Zu, "__esModule", { value: !0 });
const Bb = ge, Gb = Q, di = le, Hb = {
  message: ({ schemaCode: e }) => (0, di.str)`must match pattern "${e}"`,
  params: ({ schemaCode: e }) => (0, di._)`{pattern: ${e}}`
}, zb = {
  keyword: "pattern",
  type: "string",
  schemaType: "string",
  $data: !0,
  error: Hb,
  code(e) {
    const { gen: t, data: r, $data: n, schema: i, schemaCode: s, it: o } = e, a = o.opts.unicodeRegExp ? "u" : "";
    if (n) {
      const { regExp: c } = o.opts.code, u = c.code === "new RegExp" ? (0, di._)`new RegExp` : (0, Gb.useFunc)(t, c), l = t.let("valid");
      t.try(() => t.assign(l, (0, di._)`${u}(${s}, ${a}).test(${r})`), () => t.assign(l, !1)), e.fail$data((0, di._)`!${l}`);
    } else {
      const c = (0, Bb.usePattern)(e, i);
      e.fail$data((0, di._)`!${c}.test(${r})`);
    }
  }
};
Zu.default = zb;
var ef = {};
Object.defineProperty(ef, "__esModule", { value: !0 });
const vs = le, Wb = {
  message({ keyword: e, schemaCode: t }) {
    const r = e === "maxProperties" ? "more" : "fewer";
    return (0, vs.str)`must NOT have ${r} than ${t} properties`;
  },
  params: ({ schemaCode: e }) => (0, vs._)`{limit: ${e}}`
}, Kb = {
  keyword: ["maxProperties", "minProperties"],
  type: "object",
  schemaType: "number",
  $data: !0,
  error: Wb,
  code(e) {
    const { keyword: t, data: r, schemaCode: n } = e, i = t === "maxProperties" ? vs.operators.GT : vs.operators.LT;
    e.fail$data((0, vs._)`Object.keys(${r}).length ${i} ${n}`);
  }
};
ef.default = Kb;
var tf = {};
Object.defineProperty(tf, "__esModule", { value: !0 });
const rs = ge, $s = le, Yb = Q, Xb = {
  message: ({ params: { missingProperty: e } }) => (0, $s.str)`must have required property '${e}'`,
  params: ({ params: { missingProperty: e } }) => (0, $s._)`{missingProperty: ${e}}`
}, Jb = {
  keyword: "required",
  type: "object",
  schemaType: "array",
  $data: !0,
  error: Xb,
  code(e) {
    const { gen: t, schema: r, schemaCode: n, data: i, $data: s, it: o } = e, { opts: a } = o;
    if (!s && r.length === 0)
      return;
    const c = r.length >= a.loopRequired;
    if (o.allErrors ? u() : l(), a.strictRequired) {
      const d = e.parentSchema.properties, { definedProperties: $ } = e.it;
      for (const m of r)
        if ((d == null ? void 0 : d[m]) === void 0 && !$.has(m)) {
          const w = o.schemaEnv.baseId + o.errSchemaPath, g = `required property "${m}" is not defined at "${w}" (strictRequired)`;
          (0, Yb.checkStrictMode)(o, g, o.opts.strictRequired);
        }
    }
    function u() {
      if (c || s)
        e.block$data($s.nil, f);
      else
        for (const d of r)
          (0, rs.checkReportMissingProp)(e, d);
    }
    function l() {
      const d = t.let("missing");
      if (c || s) {
        const $ = t.let("valid", !0);
        e.block$data($, () => p(d, $)), e.ok($);
      } else
        t.if((0, rs.checkMissingProp)(e, r, d)), (0, rs.reportMissingProp)(e, d), t.else();
    }
    function f() {
      t.forOf("prop", n, (d) => {
        e.setParams({ missingProperty: d }), t.if((0, rs.noPropertyInData)(t, i, d, a.ownProperties), () => e.error());
      });
    }
    function p(d, $) {
      e.setParams({ missingProperty: d }), t.forOf(d, n, () => {
        t.assign($, (0, rs.propertyInData)(t, i, d, a.ownProperties)), t.if((0, $s.not)($), () => {
          e.error(), t.break();
        });
      }, $s.nil);
    }
  }
};
tf.default = Jb;
var rf = {};
Object.defineProperty(rf, "__esModule", { value: !0 });
const _s = le, Qb = {
  message({ keyword: e, schemaCode: t }) {
    const r = e === "maxItems" ? "more" : "fewer";
    return (0, _s.str)`must NOT have ${r} than ${t} items`;
  },
  params: ({ schemaCode: e }) => (0, _s._)`{limit: ${e}}`
}, Zb = {
  keyword: ["maxItems", "minItems"],
  type: "array",
  schemaType: "number",
  $data: !0,
  error: Qb,
  code(e) {
    const { keyword: t, data: r, schemaCode: n } = e, i = t === "maxItems" ? _s.operators.GT : _s.operators.LT;
    e.fail$data((0, _s._)`${r}.length ${i} ${n}`);
  }
};
rf.default = Zb;
var nf = {}, Qs = {};
Object.defineProperty(Qs, "__esModule", { value: !0 });
const Hy = Ya;
Hy.code = 'require("ajv/dist/runtime/equal").default';
Qs.default = Hy;
Object.defineProperty(nf, "__esModule", { value: !0 });
const Wc = He, Qe = le, eS = Q, tS = Qs, rS = {
  message: ({ params: { i: e, j: t } }) => (0, Qe.str)`must NOT have duplicate items (items ## ${t} and ${e} are identical)`,
  params: ({ params: { i: e, j: t } }) => (0, Qe._)`{i: ${e}, j: ${t}}`
}, nS = {
  keyword: "uniqueItems",
  type: "array",
  schemaType: "boolean",
  $data: !0,
  error: rS,
  code(e) {
    const { gen: t, data: r, $data: n, schema: i, parentSchema: s, schemaCode: o, it: a } = e;
    if (!n && !i)
      return;
    const c = t.let("valid"), u = s.items ? (0, Wc.getSchemaTypes)(s.items) : [];
    e.block$data(c, l, (0, Qe._)`${o} === false`), e.ok(c);
    function l() {
      const $ = t.let("i", (0, Qe._)`${r}.length`), m = t.let("j");
      e.setParams({ i: $, j: m }), t.assign(c, !0), t.if((0, Qe._)`${$} > 1`, () => (f() ? p : d)($, m));
    }
    function f() {
      return u.length > 0 && !u.some(($) => $ === "object" || $ === "array");
    }
    function p($, m) {
      const w = t.name("item"), g = (0, Wc.checkDataTypes)(u, w, a.opts.strictNumbers, Wc.DataType.Wrong), E = t.const("indices", (0, Qe._)`{}`);
      t.for((0, Qe._)`;${$}--;`, () => {
        t.let(w, (0, Qe._)`${r}[${$}]`), t.if(g, (0, Qe._)`continue`), u.length > 1 && t.if((0, Qe._)`typeof ${w} == "string"`, (0, Qe._)`${w} += "_"`), t.if((0, Qe._)`typeof ${E}[${w}] == "number"`, () => {
          t.assign(m, (0, Qe._)`${E}[${w}]`), e.error(), t.assign(c, !1).break();
        }).code((0, Qe._)`${E}[${w}] = ${$}`);
      });
    }
    function d($, m) {
      const w = (0, eS.useFunc)(t, tS.default), g = t.name("outer");
      t.label(g).for((0, Qe._)`;${$}--;`, () => t.for((0, Qe._)`${m} = ${$}; ${m}--;`, () => t.if((0, Qe._)`${w}(${r}[${$}], ${r}[${m}])`, () => {
        e.error(), t.assign(c, !1).break(g);
      })));
    }
  }
};
nf.default = nS;
var sf = {};
Object.defineProperty(sf, "__esModule", { value: !0 });
const Zl = le, iS = Q, sS = Qs, oS = {
  message: "must be equal to constant",
  params: ({ schemaCode: e }) => (0, Zl._)`{allowedValue: ${e}}`
}, aS = {
  keyword: "const",
  $data: !0,
  error: oS,
  code(e) {
    const { gen: t, data: r, $data: n, schemaCode: i, schema: s } = e;
    n || s && typeof s == "object" ? e.fail$data((0, Zl._)`!${(0, iS.useFunc)(t, sS.default)}(${r}, ${i})`) : e.fail((0, Zl._)`${s} !== ${r}`);
  }
};
sf.default = aS;
var of = {};
Object.defineProperty(of, "__esModule", { value: !0 });
const hs = le, cS = Q, lS = Qs, uS = {
  message: "must be equal to one of the allowed values",
  params: ({ schemaCode: e }) => (0, hs._)`{allowedValues: ${e}}`
}, fS = {
  keyword: "enum",
  schemaType: "array",
  $data: !0,
  error: uS,
  code(e) {
    const { gen: t, data: r, $data: n, schema: i, schemaCode: s, it: o } = e;
    if (!n && i.length === 0)
      throw new Error("enum must have non-empty array");
    const a = i.length >= o.opts.loopEnum;
    let c;
    const u = () => c ?? (c = (0, cS.useFunc)(t, lS.default));
    let l;
    if (a || n)
      l = t.let("valid"), e.block$data(l, f);
    else {
      if (!Array.isArray(i))
        throw new Error("ajv implementation error");
      const d = t.const("vSchema", s);
      l = (0, hs.or)(...i.map(($, m) => p(d, m)));
    }
    e.pass(l);
    function f() {
      t.assign(l, !1), t.forOf("v", s, (d) => t.if((0, hs._)`${u()}(${r}, ${d})`, () => t.assign(l, !0).break()));
    }
    function p(d, $) {
      const m = i[$];
      return typeof m == "object" && m !== null ? (0, hs._)`${u()}(${r}, ${d}[${$}])` : (0, hs._)`${r} === ${m}`;
    }
  }
};
of.default = fS;
Object.defineProperty(Ku, "__esModule", { value: !0 });
const dS = Yu, hS = Xu, pS = Ju, mS = Zu, gS = ef, yS = tf, vS = rf, $S = nf, _S = sf, wS = of, ES = [
  // number
  dS.default,
  hS.default,
  // string
  pS.default,
  mS.default,
  // object
  gS.default,
  yS.default,
  // array
  vS.default,
  $S.default,
  // any
  { keyword: "type", schemaType: ["string", "array"] },
  { keyword: "nullable", schemaType: "boolean" },
  _S.default,
  wS.default
];
Ku.default = ES;
var af = {}, ki = {};
Object.defineProperty(ki, "__esModule", { value: !0 });
ki.validateAdditionalItems = void 0;
const Rn = le, eu = Q, bS = {
  message: ({ params: { len: e } }) => (0, Rn.str)`must NOT have more than ${e} items`,
  params: ({ params: { len: e } }) => (0, Rn._)`{limit: ${e}}`
}, SS = {
  keyword: "additionalItems",
  type: "array",
  schemaType: ["boolean", "object"],
  before: "uniqueItems",
  error: bS,
  code(e) {
    const { parentSchema: t, it: r } = e, { items: n } = t;
    if (!Array.isArray(n)) {
      (0, eu.checkStrictMode)(r, '"additionalItems" is ignored when "items" is not an array of schemas');
      return;
    }
    zy(e, n);
  }
};
function zy(e, t) {
  const { gen: r, schema: n, data: i, keyword: s, it: o } = e;
  o.items = !0;
  const a = r.const("len", (0, Rn._)`${i}.length`);
  if (n === !1)
    e.setParams({ len: t.length }), e.pass((0, Rn._)`${a} <= ${t.length}`);
  else if (typeof n == "object" && !(0, eu.alwaysValidSchema)(o, n)) {
    const u = r.var("valid", (0, Rn._)`${a} <= ${t.length}`);
    r.if((0, Rn.not)(u), () => c(u)), e.ok(u);
  }
  function c(u) {
    r.forRange("i", t.length, a, (l) => {
      e.subschema({ keyword: s, dataProp: l, dataPropType: eu.Type.Num }, u), o.allErrors || r.if((0, Rn.not)(u), () => r.break());
    });
  }
}
ki.validateAdditionalItems = zy;
ki.default = SS;
var cf = {}, Li = {};
Object.defineProperty(Li, "__esModule", { value: !0 });
Li.validateTuple = void 0;
const Kh = le, ca = Q, PS = ge, TS = {
  keyword: "items",
  type: "array",
  schemaType: ["object", "array", "boolean"],
  before: "uniqueItems",
  code(e) {
    const { schema: t, it: r } = e;
    if (Array.isArray(t))
      return Wy(e, "additionalItems", t);
    r.items = !0, !(0, ca.alwaysValidSchema)(r, t) && e.ok((0, PS.validateArray)(e));
  }
};
function Wy(e, t, r = e.schema) {
  const { gen: n, parentSchema: i, data: s, keyword: o, it: a } = e;
  l(i), a.opts.unevaluated && r.length && a.items !== !0 && (a.items = ca.mergeEvaluated.items(n, r.length, a.items));
  const c = n.name("valid"), u = n.const("len", (0, Kh._)`${s}.length`);
  r.forEach((f, p) => {
    (0, ca.alwaysValidSchema)(a, f) || (n.if((0, Kh._)`${u} > ${p}`, () => e.subschema({
      keyword: o,
      schemaProp: p,
      dataProp: p
    }, c)), e.ok(c));
  });
  function l(f) {
    const { opts: p, errSchemaPath: d } = a, $ = r.length, m = $ === f.minItems && ($ === f.maxItems || f[t] === !1);
    if (p.strictTuples && !m) {
      const w = `"${o}" is ${$}-tuple, but minItems or maxItems/${t} are not specified or different at path "${d}"`;
      (0, ca.checkStrictMode)(a, w, p.strictTuples);
    }
  }
}
Li.validateTuple = Wy;
Li.default = TS;
Object.defineProperty(cf, "__esModule", { value: !0 });
const RS = Li, NS = {
  keyword: "prefixItems",
  type: "array",
  schemaType: ["array"],
  before: "uniqueItems",
  code: (e) => (0, RS.validateTuple)(e, "items")
};
cf.default = NS;
var lf = {};
Object.defineProperty(lf, "__esModule", { value: !0 });
const Yh = le, OS = Q, AS = ge, IS = ki, CS = {
  message: ({ params: { len: e } }) => (0, Yh.str)`must NOT have more than ${e} items`,
  params: ({ params: { len: e } }) => (0, Yh._)`{limit: ${e}}`
}, DS = {
  keyword: "items",
  type: "array",
  schemaType: ["object", "boolean"],
  before: "uniqueItems",
  error: CS,
  code(e) {
    const { schema: t, parentSchema: r, it: n } = e, { prefixItems: i } = r;
    n.items = !0, !(0, OS.alwaysValidSchema)(n, t) && (i ? (0, IS.validateAdditionalItems)(e, i) : e.ok((0, AS.validateArray)(e)));
  }
};
lf.default = DS;
var uf = {};
Object.defineProperty(uf, "__esModule", { value: !0 });
const Mt = le, To = Q, kS = {
  message: ({ params: { min: e, max: t } }) => t === void 0 ? (0, Mt.str)`must contain at least ${e} valid item(s)` : (0, Mt.str)`must contain at least ${e} and no more than ${t} valid item(s)`,
  params: ({ params: { min: e, max: t } }) => t === void 0 ? (0, Mt._)`{minContains: ${e}}` : (0, Mt._)`{minContains: ${e}, maxContains: ${t}}`
}, LS = {
  keyword: "contains",
  type: "array",
  schemaType: ["object", "boolean"],
  before: "uniqueItems",
  trackErrors: !0,
  error: kS,
  code(e) {
    const { gen: t, schema: r, parentSchema: n, data: i, it: s } = e;
    let o, a;
    const { minContains: c, maxContains: u } = n;
    s.opts.next ? (o = c === void 0 ? 1 : c, a = u) : o = 1;
    const l = t.const("len", (0, Mt._)`${i}.length`);
    if (e.setParams({ min: o, max: a }), a === void 0 && o === 0) {
      (0, To.checkStrictMode)(s, '"minContains" == 0 without "maxContains": "contains" keyword ignored');
      return;
    }
    if (a !== void 0 && o > a) {
      (0, To.checkStrictMode)(s, '"minContains" > "maxContains" is always invalid'), e.fail();
      return;
    }
    if ((0, To.alwaysValidSchema)(s, r)) {
      let m = (0, Mt._)`${l} >= ${o}`;
      a !== void 0 && (m = (0, Mt._)`${m} && ${l} <= ${a}`), e.pass(m);
      return;
    }
    s.items = !0;
    const f = t.name("valid");
    a === void 0 && o === 1 ? d(f, () => t.if(f, () => t.break())) : o === 0 ? (t.let(f, !0), a !== void 0 && t.if((0, Mt._)`${i}.length > 0`, p)) : (t.let(f, !1), p()), e.result(f, () => e.reset());
    function p() {
      const m = t.name("_valid"), w = t.let("count", 0);
      d(m, () => t.if(m, () => $(w)));
    }
    function d(m, w) {
      t.forRange("i", 0, l, (g) => {
        e.subschema({
          keyword: "contains",
          dataProp: g,
          dataPropType: To.Type.Num,
          compositeRule: !0
        }, m), w();
      });
    }
    function $(m) {
      t.code((0, Mt._)`${m}++`), a === void 0 ? t.if((0, Mt._)`${m} >= ${o}`, () => t.assign(f, !0).break()) : (t.if((0, Mt._)`${m} > ${a}`, () => t.assign(f, !1).break()), o === 1 ? t.assign(f, !0) : t.if((0, Mt._)`${m} >= ${o}`, () => t.assign(f, !0)));
    }
  }
};
uf.default = LS;
var ec = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.validateSchemaDeps = e.validatePropertyDeps = e.error = void 0;
  const t = le, r = Q, n = ge;
  e.error = {
    message: ({ params: { property: c, depsCount: u, deps: l } }) => {
      const f = u === 1 ? "property" : "properties";
      return (0, t.str)`must have ${f} ${l} when property ${c} is present`;
    },
    params: ({ params: { property: c, depsCount: u, deps: l, missingProperty: f } }) => (0, t._)`{property: ${c},
    missingProperty: ${f},
    depsCount: ${u},
    deps: ${l}}`
    // TODO change to reference
  };
  const i = {
    keyword: "dependencies",
    type: "object",
    schemaType: "object",
    error: e.error,
    code(c) {
      const [u, l] = s(c);
      o(c, u), a(c, l);
    }
  };
  function s({ schema: c }) {
    const u = {}, l = {};
    for (const f in c) {
      if (f === "__proto__")
        continue;
      const p = Array.isArray(c[f]) ? u : l;
      p[f] = c[f];
    }
    return [u, l];
  }
  function o(c, u = c.schema) {
    const { gen: l, data: f, it: p } = c;
    if (Object.keys(u).length === 0)
      return;
    const d = l.let("missing");
    for (const $ in u) {
      const m = u[$];
      if (m.length === 0)
        continue;
      const w = (0, n.propertyInData)(l, f, $, p.opts.ownProperties);
      c.setParams({
        property: $,
        depsCount: m.length,
        deps: m.join(", ")
      }), p.allErrors ? l.if(w, () => {
        for (const g of m)
          (0, n.checkReportMissingProp)(c, g);
      }) : (l.if((0, t._)`${w} && (${(0, n.checkMissingProp)(c, m, d)})`), (0, n.reportMissingProp)(c, d), l.else());
    }
  }
  e.validatePropertyDeps = o;
  function a(c, u = c.schema) {
    const { gen: l, data: f, keyword: p, it: d } = c, $ = l.name("valid");
    for (const m in u)
      (0, r.alwaysValidSchema)(d, u[m]) || (l.if(
        (0, n.propertyInData)(l, f, m, d.opts.ownProperties),
        () => {
          const w = c.subschema({ keyword: p, schemaProp: m }, $);
          c.mergeValidEvaluated(w, $);
        },
        () => l.var($, !0)
        // TODO var
      ), c.ok($));
  }
  e.validateSchemaDeps = a, e.default = i;
})(ec);
var ff = {};
Object.defineProperty(ff, "__esModule", { value: !0 });
const Ky = le, FS = Q, jS = {
  message: "property name must be valid",
  params: ({ params: e }) => (0, Ky._)`{propertyName: ${e.propertyName}}`
}, US = {
  keyword: "propertyNames",
  type: "object",
  schemaType: ["object", "boolean"],
  error: jS,
  code(e) {
    const { gen: t, schema: r, data: n, it: i } = e;
    if ((0, FS.alwaysValidSchema)(i, r))
      return;
    const s = t.name("valid");
    t.forIn("key", n, (o) => {
      e.setParams({ propertyName: o }), e.subschema({
        keyword: "propertyNames",
        data: o,
        dataTypes: ["string"],
        propertyName: o,
        compositeRule: !0
      }, s), t.if((0, Ky.not)(s), () => {
        e.error(!0), i.allErrors || t.break();
      });
    }), e.ok(s);
  }
};
ff.default = US;
var tc = {};
Object.defineProperty(tc, "__esModule", { value: !0 });
const Ro = ge, Yt = le, MS = rr(), No = Q, xS = {
  message: "must NOT have additional properties",
  params: ({ params: e }) => (0, Yt._)`{additionalProperty: ${e.additionalProperty}}`
}, VS = {
  keyword: "additionalProperties",
  type: ["object"],
  schemaType: ["boolean", "object"],
  allowUndefined: !0,
  trackErrors: !0,
  error: xS,
  code(e) {
    const { gen: t, schema: r, parentSchema: n, data: i, errsCount: s, it: o } = e;
    if (!s)
      throw new Error("ajv implementation error");
    const { allErrors: a, opts: c } = o;
    if (o.props = !0, c.removeAdditional !== "all" && (0, No.alwaysValidSchema)(o, r))
      return;
    const u = (0, Ro.allSchemaProperties)(n.properties), l = (0, Ro.allSchemaProperties)(n.patternProperties);
    f(), e.ok((0, Yt._)`${s} === ${MS.default.errors}`);
    function f() {
      t.forIn("key", i, (w) => {
        !u.length && !l.length ? $(w) : t.if(p(w), () => $(w));
      });
    }
    function p(w) {
      let g;
      if (u.length > 8) {
        const E = (0, No.schemaRefOrVal)(o, n.properties, "properties");
        g = (0, Ro.isOwnProperty)(t, E, w);
      } else u.length ? g = (0, Yt.or)(...u.map((E) => (0, Yt._)`${w} === ${E}`)) : g = Yt.nil;
      return l.length && (g = (0, Yt.or)(g, ...l.map((E) => (0, Yt._)`${(0, Ro.usePattern)(e, E)}.test(${w})`))), (0, Yt.not)(g);
    }
    function d(w) {
      t.code((0, Yt._)`delete ${i}[${w}]`);
    }
    function $(w) {
      if (c.removeAdditional === "all" || c.removeAdditional && r === !1) {
        d(w);
        return;
      }
      if (r === !1) {
        e.setParams({ additionalProperty: w }), e.error(), a || t.break();
        return;
      }
      if (typeof r == "object" && !(0, No.alwaysValidSchema)(o, r)) {
        const g = t.name("valid");
        c.removeAdditional === "failing" ? (m(w, g, !1), t.if((0, Yt.not)(g), () => {
          e.reset(), d(w);
        })) : (m(w, g), a || t.if((0, Yt.not)(g), () => t.break()));
      }
    }
    function m(w, g, E) {
      const T = {
        keyword: "additionalProperties",
        dataProp: w,
        dataPropType: No.Type.Str
      };
      E === !1 && Object.assign(T, {
        compositeRule: !0,
        createErrors: !1,
        allErrors: !1
      }), e.subschema(T, g);
    }
  }
};
tc.default = VS;
var df = {};
Object.defineProperty(df, "__esModule", { value: !0 });
const qS = Xa(), Xh = ge, Kc = Q, Jh = tc, BS = {
  keyword: "properties",
  type: "object",
  schemaType: "object",
  code(e) {
    const { gen: t, schema: r, parentSchema: n, data: i, it: s } = e;
    s.opts.removeAdditional === "all" && n.additionalProperties === void 0 && Jh.default.code(new qS.KeywordCxt(s, Jh.default, "additionalProperties"));
    const o = (0, Xh.allSchemaProperties)(r);
    for (const f of o)
      s.definedProperties.add(f);
    s.opts.unevaluated && o.length && s.props !== !0 && (s.props = Kc.mergeEvaluated.props(t, (0, Kc.toHash)(o), s.props));
    const a = o.filter((f) => !(0, Kc.alwaysValidSchema)(s, r[f]));
    if (a.length === 0)
      return;
    const c = t.name("valid");
    for (const f of a)
      u(f) ? l(f) : (t.if((0, Xh.propertyInData)(t, i, f, s.opts.ownProperties)), l(f), s.allErrors || t.else().var(c, !0), t.endIf()), e.it.definedProperties.add(f), e.ok(c);
    function u(f) {
      return s.opts.useDefaults && !s.compositeRule && r[f].default !== void 0;
    }
    function l(f) {
      e.subschema({
        keyword: "properties",
        schemaProp: f,
        dataProp: f
      }, c);
    }
  }
};
df.default = BS;
var hf = {};
Object.defineProperty(hf, "__esModule", { value: !0 });
const Qh = ge, Oo = le, Zh = Q, ep = Q, GS = {
  keyword: "patternProperties",
  type: "object",
  schemaType: "object",
  code(e) {
    const { gen: t, schema: r, data: n, parentSchema: i, it: s } = e, { opts: o } = s, a = (0, Qh.allSchemaProperties)(r), c = a.filter((m) => (0, Zh.alwaysValidSchema)(s, r[m]));
    if (a.length === 0 || c.length === a.length && (!s.opts.unevaluated || s.props === !0))
      return;
    const u = o.strictSchema && !o.allowMatchingProperties && i.properties, l = t.name("valid");
    s.props !== !0 && !(s.props instanceof Oo.Name) && (s.props = (0, ep.evaluatedPropsToName)(t, s.props));
    const { props: f } = s;
    p();
    function p() {
      for (const m of a)
        u && d(m), s.allErrors ? $(m) : (t.var(l, !0), $(m), t.if(l));
    }
    function d(m) {
      for (const w in u)
        new RegExp(m).test(w) && (0, Zh.checkStrictMode)(s, `property ${w} matches pattern ${m} (use allowMatchingProperties)`);
    }
    function $(m) {
      t.forIn("key", n, (w) => {
        t.if((0, Oo._)`${(0, Qh.usePattern)(e, m)}.test(${w})`, () => {
          const g = c.includes(m);
          g || e.subschema({
            keyword: "patternProperties",
            schemaProp: m,
            dataProp: w,
            dataPropType: ep.Type.Str
          }, l), s.opts.unevaluated && f !== !0 ? t.assign((0, Oo._)`${f}[${w}]`, !0) : !g && !s.allErrors && t.if((0, Oo.not)(l), () => t.break());
        });
      });
    }
  }
};
hf.default = GS;
var pf = {};
Object.defineProperty(pf, "__esModule", { value: !0 });
const HS = Q, zS = {
  keyword: "not",
  schemaType: ["object", "boolean"],
  trackErrors: !0,
  code(e) {
    const { gen: t, schema: r, it: n } = e;
    if ((0, HS.alwaysValidSchema)(n, r)) {
      e.fail();
      return;
    }
    const i = t.name("valid");
    e.subschema({
      keyword: "not",
      compositeRule: !0,
      createErrors: !1,
      allErrors: !1
    }, i), e.failResult(i, () => e.reset(), () => e.error());
  },
  error: { message: "must NOT be valid" }
};
pf.default = zS;
var mf = {};
Object.defineProperty(mf, "__esModule", { value: !0 });
const WS = ge, KS = {
  keyword: "anyOf",
  schemaType: "array",
  trackErrors: !0,
  code: WS.validateUnion,
  error: { message: "must match a schema in anyOf" }
};
mf.default = KS;
var gf = {};
Object.defineProperty(gf, "__esModule", { value: !0 });
const la = le, YS = Q, XS = {
  message: "must match exactly one schema in oneOf",
  params: ({ params: e }) => (0, la._)`{passingSchemas: ${e.passing}}`
}, JS = {
  keyword: "oneOf",
  schemaType: "array",
  trackErrors: !0,
  error: XS,
  code(e) {
    const { gen: t, schema: r, parentSchema: n, it: i } = e;
    if (!Array.isArray(r))
      throw new Error("ajv implementation error");
    if (i.opts.discriminator && n.discriminator)
      return;
    const s = r, o = t.let("valid", !1), a = t.let("passing", null), c = t.name("_valid");
    e.setParams({ passing: a }), t.block(u), e.result(o, () => e.reset(), () => e.error(!0));
    function u() {
      s.forEach((l, f) => {
        let p;
        (0, YS.alwaysValidSchema)(i, l) ? t.var(c, !0) : p = e.subschema({
          keyword: "oneOf",
          schemaProp: f,
          compositeRule: !0
        }, c), f > 0 && t.if((0, la._)`${c} && ${o}`).assign(o, !1).assign(a, (0, la._)`[${a}, ${f}]`).else(), t.if(c, () => {
          t.assign(o, !0), t.assign(a, f), p && e.mergeEvaluated(p, la.Name);
        });
      });
    }
  }
};
gf.default = JS;
var yf = {};
Object.defineProperty(yf, "__esModule", { value: !0 });
const QS = Q, ZS = {
  keyword: "allOf",
  schemaType: "array",
  code(e) {
    const { gen: t, schema: r, it: n } = e;
    if (!Array.isArray(r))
      throw new Error("ajv implementation error");
    const i = t.name("valid");
    r.forEach((s, o) => {
      if ((0, QS.alwaysValidSchema)(n, s))
        return;
      const a = e.subschema({ keyword: "allOf", schemaProp: o }, i);
      e.ok(i), e.mergeEvaluated(a);
    });
  }
};
yf.default = ZS;
var vf = {};
Object.defineProperty(vf, "__esModule", { value: !0 });
const Na = le, Yy = Q, eP = {
  message: ({ params: e }) => (0, Na.str)`must match "${e.ifClause}" schema`,
  params: ({ params: e }) => (0, Na._)`{failingKeyword: ${e.ifClause}}`
}, tP = {
  keyword: "if",
  schemaType: ["object", "boolean"],
  trackErrors: !0,
  error: eP,
  code(e) {
    const { gen: t, parentSchema: r, it: n } = e;
    r.then === void 0 && r.else === void 0 && (0, Yy.checkStrictMode)(n, '"if" without "then" and "else" is ignored');
    const i = tp(n, "then"), s = tp(n, "else");
    if (!i && !s)
      return;
    const o = t.let("valid", !0), a = t.name("_valid");
    if (c(), e.reset(), i && s) {
      const l = t.let("ifClause");
      e.setParams({ ifClause: l }), t.if(a, u("then", l), u("else", l));
    } else i ? t.if(a, u("then")) : t.if((0, Na.not)(a), u("else"));
    e.pass(o, () => e.error(!0));
    function c() {
      const l = e.subschema({
        keyword: "if",
        compositeRule: !0,
        createErrors: !1,
        allErrors: !1
      }, a);
      e.mergeEvaluated(l);
    }
    function u(l, f) {
      return () => {
        const p = e.subschema({ keyword: l }, a);
        t.assign(o, a), e.mergeValidEvaluated(p, o), f ? t.assign(f, (0, Na._)`${l}`) : e.setParams({ ifClause: l });
      };
    }
  }
};
function tp(e, t) {
  const r = e.schema[t];
  return r !== void 0 && !(0, Yy.alwaysValidSchema)(e, r);
}
vf.default = tP;
var $f = {};
Object.defineProperty($f, "__esModule", { value: !0 });
const rP = Q, nP = {
  keyword: ["then", "else"],
  schemaType: ["object", "boolean"],
  code({ keyword: e, parentSchema: t, it: r }) {
    t.if === void 0 && (0, rP.checkStrictMode)(r, `"${e}" without "if" is ignored`);
  }
};
$f.default = nP;
Object.defineProperty(af, "__esModule", { value: !0 });
const iP = ki, sP = cf, oP = Li, aP = lf, cP = uf, lP = ec, uP = ff, fP = tc, dP = df, hP = hf, pP = pf, mP = mf, gP = gf, yP = yf, vP = vf, $P = $f;
function _P(e = !1) {
  const t = [
    // any
    pP.default,
    mP.default,
    gP.default,
    yP.default,
    vP.default,
    $P.default,
    // object
    uP.default,
    fP.default,
    lP.default,
    dP.default,
    hP.default
  ];
  return e ? t.push(sP.default, aP.default) : t.push(iP.default, oP.default), t.push(cP.default), t;
}
af.default = _P;
var _f = {}, Fi = {};
Object.defineProperty(Fi, "__esModule", { value: !0 });
Fi.dynamicAnchor = void 0;
const Yc = le, wP = rr(), rp = yt, EP = kr, bP = {
  keyword: "$dynamicAnchor",
  schemaType: "string",
  code: (e) => Xy(e, e.schema)
};
function Xy(e, t) {
  const { gen: r, it: n } = e;
  n.schemaEnv.root.dynamicAnchors[t] = !0;
  const i = (0, Yc._)`${wP.default.dynamicAnchors}${(0, Yc.getProperty)(t)}`, s = n.errSchemaPath === "#" ? n.validateName : SP(e);
  r.if((0, Yc._)`!${i}`, () => r.assign(i, s));
}
Fi.dynamicAnchor = Xy;
function SP(e) {
  const { schemaEnv: t, schema: r, self: n } = e.it, { root: i, baseId: s, localRefs: o, meta: a } = t.root, { schemaId: c } = n.opts, u = new rp.SchemaEnv({ schema: r, schemaId: c, root: i, baseId: s, localRefs: o, meta: a });
  return rp.compileSchema.call(n, u), (0, EP.getValidate)(e, u);
}
Fi.default = bP;
var ji = {};
Object.defineProperty(ji, "__esModule", { value: !0 });
ji.dynamicRef = void 0;
const np = le, PP = rr(), ip = kr, TP = {
  keyword: "$dynamicRef",
  schemaType: "string",
  code: (e) => Jy(e, e.schema)
};
function Jy(e, t) {
  const { gen: r, keyword: n, it: i } = e;
  if (t[0] !== "#")
    throw new Error(`"${n}" only supports hash fragment reference`);
  const s = t.slice(1);
  if (i.allErrors)
    o();
  else {
    const c = r.let("valid", !1);
    o(c), e.ok(c);
  }
  function o(c) {
    if (i.schemaEnv.root.dynamicAnchors[s]) {
      const u = r.let("_v", (0, np._)`${PP.default.dynamicAnchors}${(0, np.getProperty)(s)}`);
      r.if(u, a(u, c), a(i.validateName, c));
    } else
      a(i.validateName, c)();
  }
  function a(c, u) {
    return u ? () => r.block(() => {
      (0, ip.callRef)(e, c), r.let(u, !0);
    }) : () => (0, ip.callRef)(e, c);
  }
}
ji.dynamicRef = Jy;
ji.default = TP;
var wf = {};
Object.defineProperty(wf, "__esModule", { value: !0 });
const RP = Fi, NP = Q, OP = {
  keyword: "$recursiveAnchor",
  schemaType: "boolean",
  code(e) {
    e.schema ? (0, RP.dynamicAnchor)(e, "") : (0, NP.checkStrictMode)(e.it, "$recursiveAnchor: false is ignored");
  }
};
wf.default = OP;
var Ef = {};
Object.defineProperty(Ef, "__esModule", { value: !0 });
const AP = ji, IP = {
  keyword: "$recursiveRef",
  schemaType: "string",
  code: (e) => (0, AP.dynamicRef)(e, e.schema)
};
Ef.default = IP;
Object.defineProperty(_f, "__esModule", { value: !0 });
const CP = Fi, DP = ji, kP = wf, LP = Ef, FP = [CP.default, DP.default, kP.default, LP.default];
_f.default = FP;
var bf = {}, Sf = {};
Object.defineProperty(Sf, "__esModule", { value: !0 });
const sp = ec, jP = {
  keyword: "dependentRequired",
  type: "object",
  schemaType: "object",
  error: sp.error,
  code: (e) => (0, sp.validatePropertyDeps)(e)
};
Sf.default = jP;
var Pf = {};
Object.defineProperty(Pf, "__esModule", { value: !0 });
const UP = ec, MP = {
  keyword: "dependentSchemas",
  type: "object",
  schemaType: "object",
  code: (e) => (0, UP.validateSchemaDeps)(e)
};
Pf.default = MP;
var Tf = {};
Object.defineProperty(Tf, "__esModule", { value: !0 });
const xP = Q, VP = {
  keyword: ["maxContains", "minContains"],
  type: "array",
  schemaType: "number",
  code({ keyword: e, parentSchema: t, it: r }) {
    t.contains === void 0 && (0, xP.checkStrictMode)(r, `"${e}" without "contains" is ignored`);
  }
};
Tf.default = VP;
Object.defineProperty(bf, "__esModule", { value: !0 });
const qP = Sf, BP = Pf, GP = Tf, HP = [qP.default, BP.default, GP.default];
bf.default = HP;
var Rf = {}, Nf = {};
Object.defineProperty(Nf, "__esModule", { value: !0 });
const Kr = le, op = Q, zP = rr(), WP = {
  message: "must NOT have unevaluated properties",
  params: ({ params: e }) => (0, Kr._)`{unevaluatedProperty: ${e.unevaluatedProperty}}`
}, KP = {
  keyword: "unevaluatedProperties",
  type: "object",
  schemaType: ["boolean", "object"],
  trackErrors: !0,
  error: WP,
  code(e) {
    const { gen: t, schema: r, data: n, errsCount: i, it: s } = e;
    if (!i)
      throw new Error("ajv implementation error");
    const { allErrors: o, props: a } = s;
    a instanceof Kr.Name ? t.if((0, Kr._)`${a} !== true`, () => t.forIn("key", n, (f) => t.if(u(a, f), () => c(f)))) : a !== !0 && t.forIn("key", n, (f) => a === void 0 ? c(f) : t.if(l(a, f), () => c(f))), s.props = !0, e.ok((0, Kr._)`${i} === ${zP.default.errors}`);
    function c(f) {
      if (r === !1) {
        e.setParams({ unevaluatedProperty: f }), e.error(), o || t.break();
        return;
      }
      if (!(0, op.alwaysValidSchema)(s, r)) {
        const p = t.name("valid");
        e.subschema({
          keyword: "unevaluatedProperties",
          dataProp: f,
          dataPropType: op.Type.Str
        }, p), o || t.if((0, Kr.not)(p), () => t.break());
      }
    }
    function u(f, p) {
      return (0, Kr._)`!${f} || !${f}[${p}]`;
    }
    function l(f, p) {
      const d = [];
      for (const $ in f)
        f[$] === !0 && d.push((0, Kr._)`${p} !== ${$}`);
      return (0, Kr.and)(...d);
    }
  }
};
Nf.default = KP;
var Of = {};
Object.defineProperty(Of, "__esModule", { value: !0 });
const Nn = le, ap = Q, YP = {
  message: ({ params: { len: e } }) => (0, Nn.str)`must NOT have more than ${e} items`,
  params: ({ params: { len: e } }) => (0, Nn._)`{limit: ${e}}`
}, XP = {
  keyword: "unevaluatedItems",
  type: "array",
  schemaType: ["boolean", "object"],
  error: YP,
  code(e) {
    const { gen: t, schema: r, data: n, it: i } = e, s = i.items || 0;
    if (s === !0)
      return;
    const o = t.const("len", (0, Nn._)`${n}.length`);
    if (r === !1)
      e.setParams({ len: s }), e.fail((0, Nn._)`${o} > ${s}`);
    else if (typeof r == "object" && !(0, ap.alwaysValidSchema)(i, r)) {
      const c = t.var("valid", (0, Nn._)`${o} <= ${s}`);
      t.if((0, Nn.not)(c), () => a(c, s)), e.ok(c);
    }
    i.items = !0;
    function a(c, u) {
      t.forRange("i", u, o, (l) => {
        e.subschema({ keyword: "unevaluatedItems", dataProp: l, dataPropType: ap.Type.Num }, c), i.allErrors || t.if((0, Nn.not)(c), () => t.break());
      });
    }
  }
};
Of.default = XP;
Object.defineProperty(Rf, "__esModule", { value: !0 });
const JP = Nf, QP = Of, ZP = [JP.default, QP.default];
Rf.default = ZP;
var Af = {}, If = {};
Object.defineProperty(If, "__esModule", { value: !0 });
const Ve = le, eT = {
  message: ({ schemaCode: e }) => (0, Ve.str)`must match format "${e}"`,
  params: ({ schemaCode: e }) => (0, Ve._)`{format: ${e}}`
}, tT = {
  keyword: "format",
  type: ["number", "string"],
  schemaType: "string",
  $data: !0,
  error: eT,
  code(e, t) {
    const { gen: r, data: n, $data: i, schema: s, schemaCode: o, it: a } = e, { opts: c, errSchemaPath: u, schemaEnv: l, self: f } = a;
    if (!c.validateFormats)
      return;
    i ? p() : d();
    function p() {
      const $ = r.scopeValue("formats", {
        ref: f.formats,
        code: c.code.formats
      }), m = r.const("fDef", (0, Ve._)`${$}[${o}]`), w = r.let("fType"), g = r.let("format");
      r.if((0, Ve._)`typeof ${m} == "object" && !(${m} instanceof RegExp)`, () => r.assign(w, (0, Ve._)`${m}.type || "string"`).assign(g, (0, Ve._)`${m}.validate`), () => r.assign(w, (0, Ve._)`"string"`).assign(g, m)), e.fail$data((0, Ve.or)(E(), T()));
      function E() {
        return c.strictSchema === !1 ? Ve.nil : (0, Ve._)`${o} && !${g}`;
      }
      function T() {
        const k = l.$async ? (0, Ve._)`(${m}.async ? await ${g}(${n}) : ${g}(${n}))` : (0, Ve._)`${g}(${n})`, M = (0, Ve._)`(typeof ${g} == "function" ? ${k} : ${g}.test(${n}))`;
        return (0, Ve._)`${g} && ${g} !== true && ${w} === ${t} && !${M}`;
      }
    }
    function d() {
      const $ = f.formats[s];
      if (!$) {
        E();
        return;
      }
      if ($ === !0)
        return;
      const [m, w, g] = T($);
      m === t && e.pass(k());
      function E() {
        if (c.strictSchema === !1) {
          f.logger.warn(M());
          return;
        }
        throw new Error(M());
        function M() {
          return `unknown format "${s}" ignored in schema at path "${u}"`;
        }
      }
      function T(M) {
        const W = M instanceof RegExp ? (0, Ve.regexpCode)(M) : c.code.formats ? (0, Ve._)`${c.code.formats}${(0, Ve.getProperty)(s)}` : void 0, X = r.scopeValue("formats", { key: s, ref: M, code: W });
        return typeof M == "object" && !(M instanceof RegExp) ? [M.type || "string", M.validate, (0, Ve._)`${X}.validate`] : ["string", M, X];
      }
      function k() {
        if (typeof $ == "object" && !($ instanceof RegExp) && $.async) {
          if (!l.$async)
            throw new Error("async format in sync schema");
          return (0, Ve._)`await ${g}(${n})`;
        }
        return typeof w == "function" ? (0, Ve._)`${g}(${n})` : (0, Ve._)`${g}.test(${n})`;
      }
    }
  }
};
If.default = tT;
Object.defineProperty(Af, "__esModule", { value: !0 });
const rT = If, nT = [rT.default];
Af.default = nT;
var Ti = {};
Object.defineProperty(Ti, "__esModule", { value: !0 });
Ti.contentVocabulary = Ti.metadataVocabulary = void 0;
Ti.metadataVocabulary = [
  "title",
  "description",
  "default",
  "deprecated",
  "readOnly",
  "writeOnly",
  "examples"
];
Ti.contentVocabulary = [
  "contentMediaType",
  "contentEncoding",
  "contentSchema"
];
Object.defineProperty(Hu, "__esModule", { value: !0 });
const iT = zu, sT = Ku, oT = af, aT = _f, cT = bf, lT = Rf, uT = Af, cp = Ti, fT = [
  aT.default,
  iT.default,
  sT.default,
  (0, oT.default)(!0),
  uT.default,
  cp.metadataVocabulary,
  cp.contentVocabulary,
  cT.default,
  lT.default
];
Hu.default = fT;
var Cf = {}, rc = {};
Object.defineProperty(rc, "__esModule", { value: !0 });
rc.DiscrError = void 0;
var lp;
(function(e) {
  e.Tag = "tag", e.Mapping = "mapping";
})(lp || (rc.DiscrError = lp = {}));
Object.defineProperty(Cf, "__esModule", { value: !0 });
const oi = le, tu = rc, up = yt, dT = Di, hT = Q, pT = {
  message: ({ params: { discrError: e, tagName: t } }) => e === tu.DiscrError.Tag ? `tag "${t}" must be string` : `value of tag "${t}" must be in oneOf`,
  params: ({ params: { discrError: e, tag: t, tagName: r } }) => (0, oi._)`{error: ${e}, tag: ${r}, tagValue: ${t}}`
}, mT = {
  keyword: "discriminator",
  type: "object",
  schemaType: "object",
  error: pT,
  code(e) {
    const { gen: t, data: r, schema: n, parentSchema: i, it: s } = e, { oneOf: o } = i;
    if (!s.opts.discriminator)
      throw new Error("discriminator: requires discriminator option");
    const a = n.propertyName;
    if (typeof a != "string")
      throw new Error("discriminator: requires propertyName");
    if (n.mapping)
      throw new Error("discriminator: mapping is not supported");
    if (!o)
      throw new Error("discriminator: requires oneOf keyword");
    const c = t.let("valid", !1), u = t.const("tag", (0, oi._)`${r}${(0, oi.getProperty)(a)}`);
    t.if((0, oi._)`typeof ${u} == "string"`, () => l(), () => e.error(!1, { discrError: tu.DiscrError.Tag, tag: u, tagName: a })), e.ok(c);
    function l() {
      const d = p();
      t.if(!1);
      for (const $ in d)
        t.elseIf((0, oi._)`${u} === ${$}`), t.assign(c, f(d[$]));
      t.else(), e.error(!1, { discrError: tu.DiscrError.Mapping, tag: u, tagName: a }), t.endIf();
    }
    function f(d) {
      const $ = t.name("valid"), m = e.subschema({ keyword: "oneOf", schemaProp: d }, $);
      return e.mergeEvaluated(m, oi.Name), $;
    }
    function p() {
      var d;
      const $ = {}, m = g(i);
      let w = !0;
      for (let k = 0; k < o.length; k++) {
        let M = o[k];
        if (M != null && M.$ref && !(0, hT.schemaHasRulesButRef)(M, s.self.RULES)) {
          const X = M.$ref;
          if (M = up.resolveRef.call(s.self, s.schemaEnv.root, s.baseId, X), M instanceof up.SchemaEnv && (M = M.schema), M === void 0)
            throw new dT.default(s.opts.uriResolver, s.baseId, X);
        }
        const W = (d = M == null ? void 0 : M.properties) === null || d === void 0 ? void 0 : d[a];
        if (typeof W != "object")
          throw new Error(`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${a}"`);
        w = w && (m || g(M)), E(W, k);
      }
      if (!w)
        throw new Error(`discriminator: "${a}" must be required`);
      return $;
      function g({ required: k }) {
        return Array.isArray(k) && k.includes(a);
      }
      function E(k, M) {
        if (k.const)
          T(k.const, M);
        else if (k.enum)
          for (const W of k.enum)
            T(W, M);
        else
          throw new Error(`discriminator: "properties/${a}" must have "const" or "enum"`);
      }
      function T(k, M) {
        if (typeof k != "string" || k in $)
          throw new Error(`discriminator: "${a}" values must be unique strings`);
        $[k] = M;
      }
    }
  }
};
Cf.default = mT;
var Df = {};
const gT = "https://json-schema.org/draft/2020-12/schema", yT = "https://json-schema.org/draft/2020-12/schema", vT = {
  "https://json-schema.org/draft/2020-12/vocab/core": !0,
  "https://json-schema.org/draft/2020-12/vocab/applicator": !0,
  "https://json-schema.org/draft/2020-12/vocab/unevaluated": !0,
  "https://json-schema.org/draft/2020-12/vocab/validation": !0,
  "https://json-schema.org/draft/2020-12/vocab/meta-data": !0,
  "https://json-schema.org/draft/2020-12/vocab/format-annotation": !0,
  "https://json-schema.org/draft/2020-12/vocab/content": !0
}, $T = "meta", _T = "Core and Validation specifications meta-schema", wT = [
  {
    $ref: "meta/core"
  },
  {
    $ref: "meta/applicator"
  },
  {
    $ref: "meta/unevaluated"
  },
  {
    $ref: "meta/validation"
  },
  {
    $ref: "meta/meta-data"
  },
  {
    $ref: "meta/format-annotation"
  },
  {
    $ref: "meta/content"
  }
], ET = [
  "object",
  "boolean"
], bT = "This meta-schema also defines keywords that have appeared in previous drafts in order to prevent incompatible extensions as they remain in common use.", ST = {
  definitions: {
    $comment: '"definitions" has been replaced by "$defs".',
    type: "object",
    additionalProperties: {
      $dynamicRef: "#meta"
    },
    deprecated: !0,
    default: {}
  },
  dependencies: {
    $comment: '"dependencies" has been split and replaced by "dependentSchemas" and "dependentRequired" in order to serve their differing semantics.',
    type: "object",
    additionalProperties: {
      anyOf: [
        {
          $dynamicRef: "#meta"
        },
        {
          $ref: "meta/validation#/$defs/stringArray"
        }
      ]
    },
    deprecated: !0,
    default: {}
  },
  $recursiveAnchor: {
    $comment: '"$recursiveAnchor" has been replaced by "$dynamicAnchor".',
    $ref: "meta/core#/$defs/anchorString",
    deprecated: !0
  },
  $recursiveRef: {
    $comment: '"$recursiveRef" has been replaced by "$dynamicRef".',
    $ref: "meta/core#/$defs/uriReferenceString",
    deprecated: !0
  }
}, PT = {
  $schema: gT,
  $id: yT,
  $vocabulary: vT,
  $dynamicAnchor: $T,
  title: _T,
  allOf: wT,
  type: ET,
  $comment: bT,
  properties: ST
}, TT = "https://json-schema.org/draft/2020-12/schema", RT = "https://json-schema.org/draft/2020-12/meta/applicator", NT = {
  "https://json-schema.org/draft/2020-12/vocab/applicator": !0
}, OT = "meta", AT = "Applicator vocabulary meta-schema", IT = [
  "object",
  "boolean"
], CT = {
  prefixItems: {
    $ref: "#/$defs/schemaArray"
  },
  items: {
    $dynamicRef: "#meta"
  },
  contains: {
    $dynamicRef: "#meta"
  },
  additionalProperties: {
    $dynamicRef: "#meta"
  },
  properties: {
    type: "object",
    additionalProperties: {
      $dynamicRef: "#meta"
    },
    default: {}
  },
  patternProperties: {
    type: "object",
    additionalProperties: {
      $dynamicRef: "#meta"
    },
    propertyNames: {
      format: "regex"
    },
    default: {}
  },
  dependentSchemas: {
    type: "object",
    additionalProperties: {
      $dynamicRef: "#meta"
    },
    default: {}
  },
  propertyNames: {
    $dynamicRef: "#meta"
  },
  if: {
    $dynamicRef: "#meta"
  },
  then: {
    $dynamicRef: "#meta"
  },
  else: {
    $dynamicRef: "#meta"
  },
  allOf: {
    $ref: "#/$defs/schemaArray"
  },
  anyOf: {
    $ref: "#/$defs/schemaArray"
  },
  oneOf: {
    $ref: "#/$defs/schemaArray"
  },
  not: {
    $dynamicRef: "#meta"
  }
}, DT = {
  schemaArray: {
    type: "array",
    minItems: 1,
    items: {
      $dynamicRef: "#meta"
    }
  }
}, kT = {
  $schema: TT,
  $id: RT,
  $vocabulary: NT,
  $dynamicAnchor: OT,
  title: AT,
  type: IT,
  properties: CT,
  $defs: DT
}, LT = "https://json-schema.org/draft/2020-12/schema", FT = "https://json-schema.org/draft/2020-12/meta/unevaluated", jT = {
  "https://json-schema.org/draft/2020-12/vocab/unevaluated": !0
}, UT = "meta", MT = "Unevaluated applicator vocabulary meta-schema", xT = [
  "object",
  "boolean"
], VT = {
  unevaluatedItems: {
    $dynamicRef: "#meta"
  },
  unevaluatedProperties: {
    $dynamicRef: "#meta"
  }
}, qT = {
  $schema: LT,
  $id: FT,
  $vocabulary: jT,
  $dynamicAnchor: UT,
  title: MT,
  type: xT,
  properties: VT
}, BT = "https://json-schema.org/draft/2020-12/schema", GT = "https://json-schema.org/draft/2020-12/meta/content", HT = {
  "https://json-schema.org/draft/2020-12/vocab/content": !0
}, zT = "meta", WT = "Content vocabulary meta-schema", KT = [
  "object",
  "boolean"
], YT = {
  contentEncoding: {
    type: "string"
  },
  contentMediaType: {
    type: "string"
  },
  contentSchema: {
    $dynamicRef: "#meta"
  }
}, XT = {
  $schema: BT,
  $id: GT,
  $vocabulary: HT,
  $dynamicAnchor: zT,
  title: WT,
  type: KT,
  properties: YT
}, JT = "https://json-schema.org/draft/2020-12/schema", QT = "https://json-schema.org/draft/2020-12/meta/core", ZT = {
  "https://json-schema.org/draft/2020-12/vocab/core": !0
}, e1 = "meta", t1 = "Core vocabulary meta-schema", r1 = [
  "object",
  "boolean"
], n1 = {
  $id: {
    $ref: "#/$defs/uriReferenceString",
    $comment: "Non-empty fragments not allowed.",
    pattern: "^[^#]*#?$"
  },
  $schema: {
    $ref: "#/$defs/uriString"
  },
  $ref: {
    $ref: "#/$defs/uriReferenceString"
  },
  $anchor: {
    $ref: "#/$defs/anchorString"
  },
  $dynamicRef: {
    $ref: "#/$defs/uriReferenceString"
  },
  $dynamicAnchor: {
    $ref: "#/$defs/anchorString"
  },
  $vocabulary: {
    type: "object",
    propertyNames: {
      $ref: "#/$defs/uriString"
    },
    additionalProperties: {
      type: "boolean"
    }
  },
  $comment: {
    type: "string"
  },
  $defs: {
    type: "object",
    additionalProperties: {
      $dynamicRef: "#meta"
    }
  }
}, i1 = {
  anchorString: {
    type: "string",
    pattern: "^[A-Za-z_][-A-Za-z0-9._]*$"
  },
  uriString: {
    type: "string",
    format: "uri"
  },
  uriReferenceString: {
    type: "string",
    format: "uri-reference"
  }
}, s1 = {
  $schema: JT,
  $id: QT,
  $vocabulary: ZT,
  $dynamicAnchor: e1,
  title: t1,
  type: r1,
  properties: n1,
  $defs: i1
}, o1 = "https://json-schema.org/draft/2020-12/schema", a1 = "https://json-schema.org/draft/2020-12/meta/format-annotation", c1 = {
  "https://json-schema.org/draft/2020-12/vocab/format-annotation": !0
}, l1 = "meta", u1 = "Format vocabulary meta-schema for annotation results", f1 = [
  "object",
  "boolean"
], d1 = {
  format: {
    type: "string"
  }
}, h1 = {
  $schema: o1,
  $id: a1,
  $vocabulary: c1,
  $dynamicAnchor: l1,
  title: u1,
  type: f1,
  properties: d1
}, p1 = "https://json-schema.org/draft/2020-12/schema", m1 = "https://json-schema.org/draft/2020-12/meta/meta-data", g1 = {
  "https://json-schema.org/draft/2020-12/vocab/meta-data": !0
}, y1 = "meta", v1 = "Meta-data vocabulary meta-schema", $1 = [
  "object",
  "boolean"
], _1 = {
  title: {
    type: "string"
  },
  description: {
    type: "string"
  },
  default: !0,
  deprecated: {
    type: "boolean",
    default: !1
  },
  readOnly: {
    type: "boolean",
    default: !1
  },
  writeOnly: {
    type: "boolean",
    default: !1
  },
  examples: {
    type: "array",
    items: !0
  }
}, w1 = {
  $schema: p1,
  $id: m1,
  $vocabulary: g1,
  $dynamicAnchor: y1,
  title: v1,
  type: $1,
  properties: _1
}, E1 = "https://json-schema.org/draft/2020-12/schema", b1 = "https://json-schema.org/draft/2020-12/meta/validation", S1 = {
  "https://json-schema.org/draft/2020-12/vocab/validation": !0
}, P1 = "meta", T1 = "Validation vocabulary meta-schema", R1 = [
  "object",
  "boolean"
], N1 = {
  type: {
    anyOf: [
      {
        $ref: "#/$defs/simpleTypes"
      },
      {
        type: "array",
        items: {
          $ref: "#/$defs/simpleTypes"
        },
        minItems: 1,
        uniqueItems: !0
      }
    ]
  },
  const: !0,
  enum: {
    type: "array",
    items: !0
  },
  multipleOf: {
    type: "number",
    exclusiveMinimum: 0
  },
  maximum: {
    type: "number"
  },
  exclusiveMaximum: {
    type: "number"
  },
  minimum: {
    type: "number"
  },
  exclusiveMinimum: {
    type: "number"
  },
  maxLength: {
    $ref: "#/$defs/nonNegativeInteger"
  },
  minLength: {
    $ref: "#/$defs/nonNegativeIntegerDefault0"
  },
  pattern: {
    type: "string",
    format: "regex"
  },
  maxItems: {
    $ref: "#/$defs/nonNegativeInteger"
  },
  minItems: {
    $ref: "#/$defs/nonNegativeIntegerDefault0"
  },
  uniqueItems: {
    type: "boolean",
    default: !1
  },
  maxContains: {
    $ref: "#/$defs/nonNegativeInteger"
  },
  minContains: {
    $ref: "#/$defs/nonNegativeInteger",
    default: 1
  },
  maxProperties: {
    $ref: "#/$defs/nonNegativeInteger"
  },
  minProperties: {
    $ref: "#/$defs/nonNegativeIntegerDefault0"
  },
  required: {
    $ref: "#/$defs/stringArray"
  },
  dependentRequired: {
    type: "object",
    additionalProperties: {
      $ref: "#/$defs/stringArray"
    }
  }
}, O1 = {
  nonNegativeInteger: {
    type: "integer",
    minimum: 0
  },
  nonNegativeIntegerDefault0: {
    $ref: "#/$defs/nonNegativeInteger",
    default: 0
  },
  simpleTypes: {
    enum: [
      "array",
      "boolean",
      "integer",
      "null",
      "number",
      "object",
      "string"
    ]
  },
  stringArray: {
    type: "array",
    items: {
      type: "string"
    },
    uniqueItems: !0,
    default: []
  }
}, A1 = {
  $schema: E1,
  $id: b1,
  $vocabulary: S1,
  $dynamicAnchor: P1,
  title: T1,
  type: R1,
  properties: N1,
  $defs: O1
};
Object.defineProperty(Df, "__esModule", { value: !0 });
const I1 = PT, C1 = kT, D1 = qT, k1 = XT, L1 = s1, F1 = h1, j1 = w1, U1 = A1, M1 = ["/properties"];
function x1(e) {
  return [
    I1,
    C1,
    D1,
    k1,
    L1,
    t(this, F1),
    j1,
    t(this, U1)
  ].forEach((r) => this.addMetaSchema(r, void 0, !1)), this;
  function t(r, n) {
    return e ? r.$dataMetaSchema(n, M1) : n;
  }
}
Df.default = x1;
(function(e, t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.MissingRefError = t.ValidationError = t.CodeGen = t.Name = t.nil = t.stringify = t.str = t._ = t.KeywordCxt = t.Ajv2020 = void 0;
  const r = py, n = Hu, i = Cf, s = Df, o = "https://json-schema.org/draft/2020-12/schema";
  class a extends r.default {
    constructor(d = {}) {
      super({
        ...d,
        dynamicRef: !0,
        next: !0,
        unevaluated: !0
      });
    }
    _addVocabularies() {
      super._addVocabularies(), n.default.forEach((d) => this.addVocabulary(d)), this.opts.discriminator && this.addKeyword(i.default);
    }
    _addDefaultMetaSchema() {
      super._addDefaultMetaSchema();
      const { $data: d, meta: $ } = this.opts;
      $ && (s.default.call(this, d), this.refs["http://json-schema.org/schema"] = o);
    }
    defaultMeta() {
      return this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(o) ? o : void 0);
    }
  }
  t.Ajv2020 = a, e.exports = t = a, e.exports.Ajv2020 = a, Object.defineProperty(t, "__esModule", { value: !0 }), t.default = a;
  var c = Xa();
  Object.defineProperty(t, "KeywordCxt", { enumerable: !0, get: function() {
    return c.KeywordCxt;
  } });
  var u = le;
  Object.defineProperty(t, "_", { enumerable: !0, get: function() {
    return u._;
  } }), Object.defineProperty(t, "str", { enumerable: !0, get: function() {
    return u.str;
  } }), Object.defineProperty(t, "stringify", { enumerable: !0, get: function() {
    return u.stringify;
  } }), Object.defineProperty(t, "nil", { enumerable: !0, get: function() {
    return u.nil;
  } }), Object.defineProperty(t, "Name", { enumerable: !0, get: function() {
    return u.Name;
  } }), Object.defineProperty(t, "CodeGen", { enumerable: !0, get: function() {
    return u.CodeGen;
  } });
  var l = Js;
  Object.defineProperty(t, "ValidationError", { enumerable: !0, get: function() {
    return l.default;
  } });
  var f = Di;
  Object.defineProperty(t, "MissingRefError", { enumerable: !0, get: function() {
    return f.default;
  } });
})(Kl, Kl.exports);
var V1 = Kl.exports, ru = { exports: {} }, Qy = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.formatNames = e.fastFormats = e.fullFormats = void 0;
  function t(z, K) {
    return { validate: z, compare: K };
  }
  e.fullFormats = {
    // date: http://tools.ietf.org/html/rfc3339#section-5.6
    date: t(s, o),
    // date-time: http://tools.ietf.org/html/rfc3339#section-5.6
    time: t(c(!0), u),
    "date-time": t(p(!0), d),
    "iso-time": t(c(), l),
    "iso-date-time": t(p(), $),
    // duration: https://tools.ietf.org/html/rfc3339#appendix-A
    duration: /^P(?!$)((\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+S)?)?|(\d+W)?)$/,
    uri: g,
    "uri-reference": /^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i,
    // uri-template: https://tools.ietf.org/html/rfc6570
    "uri-template": /^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*\})*$/i,
    // For the source: https://gist.github.com/dperini/729294
    // For test cases: https://mathiasbynens.be/demo/url-regex
    url: /^(?:https?|ftp):\/\/(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)(?:\.(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)*(?:\.(?:[a-z\u{00a1}-\u{ffff}]{2,})))(?::\d{2,5})?(?:\/[^\s]*)?$/iu,
    email: /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i,
    hostname: /^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i,
    // optimized https://www.safaribooksonline.com/library/view/regular-expressions-cookbook/9780596802837/ch07s16.html
    ipv4: /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,
    ipv6: /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i,
    regex: C,
    // uuid: http://tools.ietf.org/html/rfc4122
    uuid: /^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i,
    // JSON-pointer: https://tools.ietf.org/html/rfc6901
    // uri fragment: https://tools.ietf.org/html/rfc3986#appendix-A
    "json-pointer": /^(?:\/(?:[^~/]|~0|~1)*)*$/,
    "json-pointer-uri-fragment": /^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i,
    // relative JSON-pointer: http://tools.ietf.org/html/draft-luff-relative-json-pointer-00
    "relative-json-pointer": /^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/,
    // the following formats are used by the openapi specification: https://spec.openapis.org/oas/v3.0.0#data-types
    // byte: https://github.com/miguelmota/is-base64
    byte: T,
    // signed 32 bit integer
    int32: { type: "number", validate: W },
    // signed 64 bit integer
    int64: { type: "number", validate: X },
    // C-type float
    float: { type: "number", validate: oe },
    // C-type double
    double: { type: "number", validate: oe },
    // hint to the UI to hide input strings
    password: !0,
    // unchecked string payload
    binary: !0
  }, e.fastFormats = {
    ...e.fullFormats,
    date: t(/^\d\d\d\d-[0-1]\d-[0-3]\d$/, o),
    time: t(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, u),
    "date-time": t(/^\d\d\d\d-[0-1]\d-[0-3]\dt(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, d),
    "iso-time": t(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, l),
    "iso-date-time": t(/^\d\d\d\d-[0-1]\d-[0-3]\d[t\s](?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, $),
    // uri: https://github.com/mafintosh/is-my-json-valid/blob/master/formats.js
    uri: /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/)?[^\s]*$/i,
    "uri-reference": /^(?:(?:[a-z][a-z0-9+\-.]*:)?\/?\/)?(?:[^\\\s#][^\s#]*)?(?:#[^\\\s]*)?$/i,
    // email (sources from jsen validator):
    // http://stackoverflow.com/questions/201323/using-a-regular-expression-to-validate-an-email-address#answer-8829363
    // http://www.w3.org/TR/html5/forms.html#valid-e-mail-address (search for 'wilful violation')
    email: /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i
  }, e.formatNames = Object.keys(e.fullFormats);
  function r(z) {
    return z % 4 === 0 && (z % 100 !== 0 || z % 400 === 0);
  }
  const n = /^(\d\d\d\d)-(\d\d)-(\d\d)$/, i = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  function s(z) {
    const K = n.exec(z);
    if (!K)
      return !1;
    const ee = +K[1], D = +K[2], L = +K[3];
    return D >= 1 && D <= 12 && L >= 1 && L <= (D === 2 && r(ee) ? 29 : i[D]);
  }
  function o(z, K) {
    if (z && K)
      return z > K ? 1 : z < K ? -1 : 0;
  }
  const a = /^(\d\d):(\d\d):(\d\d(?:\.\d+)?)(z|([+-])(\d\d)(?::?(\d\d))?)?$/i;
  function c(z) {
    return function(ee) {
      const D = a.exec(ee);
      if (!D)
        return !1;
      const L = +D[1], V = +D[2], U = +D[3], q = D[4], x = D[5] === "-" ? -1 : 1, O = +(D[6] || 0), b = +(D[7] || 0);
      if (O > 23 || b > 59 || z && !q)
        return !1;
      if (L <= 23 && V <= 59 && U < 60)
        return !0;
      const P = V - b * x, S = L - O * x - (P < 0 ? 1 : 0);
      return (S === 23 || S === -1) && (P === 59 || P === -1) && U < 61;
    };
  }
  function u(z, K) {
    if (!(z && K))
      return;
    const ee = (/* @__PURE__ */ new Date("2020-01-01T" + z)).valueOf(), D = (/* @__PURE__ */ new Date("2020-01-01T" + K)).valueOf();
    if (ee && D)
      return ee - D;
  }
  function l(z, K) {
    if (!(z && K))
      return;
    const ee = a.exec(z), D = a.exec(K);
    if (ee && D)
      return z = ee[1] + ee[2] + ee[3], K = D[1] + D[2] + D[3], z > K ? 1 : z < K ? -1 : 0;
  }
  const f = /t|\s/i;
  function p(z) {
    const K = c(z);
    return function(D) {
      const L = D.split(f);
      return L.length === 2 && s(L[0]) && K(L[1]);
    };
  }
  function d(z, K) {
    if (!(z && K))
      return;
    const ee = new Date(z).valueOf(), D = new Date(K).valueOf();
    if (ee && D)
      return ee - D;
  }
  function $(z, K) {
    if (!(z && K))
      return;
    const [ee, D] = z.split(f), [L, V] = K.split(f), U = o(ee, L);
    if (U !== void 0)
      return U || u(D, V);
  }
  const m = /\/|:/, w = /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\?(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;
  function g(z) {
    return m.test(z) && w.test(z);
  }
  const E = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/gm;
  function T(z) {
    return E.lastIndex = 0, E.test(z);
  }
  const k = -2147483648, M = 2 ** 31 - 1;
  function W(z) {
    return Number.isInteger(z) && z <= M && z >= k;
  }
  function X(z) {
    return Number.isInteger(z);
  }
  function oe() {
    return !0;
  }
  const Y = /[^\\]\\Z/;
  function C(z) {
    if (Y.test(z))
      return !1;
    try {
      return new RegExp(z), !0;
    } catch {
      return !1;
    }
  }
})(Qy);
var Zy = {}, nu = { exports: {} }, e0 = {}, er = {}, Ri = {}, Zs = {}, me = {}, Cs = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.regexpCode = e.getEsmExportName = e.getProperty = e.safeStringify = e.stringify = e.strConcat = e.addCodeArg = e.str = e._ = e.nil = e._Code = e.Name = e.IDENTIFIER = e._CodeOrName = void 0;
  class t {
  }
  e._CodeOrName = t, e.IDENTIFIER = /^[a-z$_][a-z$_0-9]*$/i;
  class r extends t {
    constructor(E) {
      if (super(), !e.IDENTIFIER.test(E))
        throw new Error("CodeGen: name must be a valid identifier");
      this.str = E;
    }
    toString() {
      return this.str;
    }
    emptyStr() {
      return !1;
    }
    get names() {
      return { [this.str]: 1 };
    }
  }
  e.Name = r;
  class n extends t {
    constructor(E) {
      super(), this._items = typeof E == "string" ? [E] : E;
    }
    toString() {
      return this.str;
    }
    emptyStr() {
      if (this._items.length > 1)
        return !1;
      const E = this._items[0];
      return E === "" || E === '""';
    }
    get str() {
      var E;
      return (E = this._str) !== null && E !== void 0 ? E : this._str = this._items.reduce((T, k) => `${T}${k}`, "");
    }
    get names() {
      var E;
      return (E = this._names) !== null && E !== void 0 ? E : this._names = this._items.reduce((T, k) => (k instanceof r && (T[k.str] = (T[k.str] || 0) + 1), T), {});
    }
  }
  e._Code = n, e.nil = new n("");
  function i(g, ...E) {
    const T = [g[0]];
    let k = 0;
    for (; k < E.length; )
      a(T, E[k]), T.push(g[++k]);
    return new n(T);
  }
  e._ = i;
  const s = new n("+");
  function o(g, ...E) {
    const T = [d(g[0])];
    let k = 0;
    for (; k < E.length; )
      T.push(s), a(T, E[k]), T.push(s, d(g[++k]));
    return c(T), new n(T);
  }
  e.str = o;
  function a(g, E) {
    E instanceof n ? g.push(...E._items) : E instanceof r ? g.push(E) : g.push(f(E));
  }
  e.addCodeArg = a;
  function c(g) {
    let E = 1;
    for (; E < g.length - 1; ) {
      if (g[E] === s) {
        const T = u(g[E - 1], g[E + 1]);
        if (T !== void 0) {
          g.splice(E - 1, 3, T);
          continue;
        }
        g[E++] = "+";
      }
      E++;
    }
  }
  function u(g, E) {
    if (E === '""')
      return g;
    if (g === '""')
      return E;
    if (typeof g == "string")
      return E instanceof r || g[g.length - 1] !== '"' ? void 0 : typeof E != "string" ? `${g.slice(0, -1)}${E}"` : E[0] === '"' ? g.slice(0, -1) + E.slice(1) : void 0;
    if (typeof E == "string" && E[0] === '"' && !(g instanceof r))
      return `"${g}${E.slice(1)}`;
  }
  function l(g, E) {
    return E.emptyStr() ? g : g.emptyStr() ? E : o`${g}${E}`;
  }
  e.strConcat = l;
  function f(g) {
    return typeof g == "number" || typeof g == "boolean" || g === null ? g : d(Array.isArray(g) ? g.join(",") : g);
  }
  function p(g) {
    return new n(d(g));
  }
  e.stringify = p;
  function d(g) {
    return JSON.stringify(g).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  }
  e.safeStringify = d;
  function $(g) {
    return typeof g == "string" && e.IDENTIFIER.test(g) ? new n(`.${g}`) : i`[${g}]`;
  }
  e.getProperty = $;
  function m(g) {
    if (typeof g == "string" && e.IDENTIFIER.test(g))
      return new n(`${g}`);
    throw new Error(`CodeGen: invalid export name: ${g}, use explicit $id name mapping`);
  }
  e.getEsmExportName = m;
  function w(g) {
    return new n(g.toString());
  }
  e.regexpCode = w;
})(Cs);
var iu = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.ValueScope = e.ValueScopeName = e.Scope = e.varKinds = e.UsedValueState = void 0;
  const t = Cs;
  class r extends Error {
    constructor(u) {
      super(`CodeGen: "code" for ${u} not defined`), this.value = u.value;
    }
  }
  var n;
  (function(c) {
    c[c.Started = 0] = "Started", c[c.Completed = 1] = "Completed";
  })(n || (e.UsedValueState = n = {})), e.varKinds = {
    const: new t.Name("const"),
    let: new t.Name("let"),
    var: new t.Name("var")
  };
  class i {
    constructor({ prefixes: u, parent: l } = {}) {
      this._names = {}, this._prefixes = u, this._parent = l;
    }
    toName(u) {
      return u instanceof t.Name ? u : this.name(u);
    }
    name(u) {
      return new t.Name(this._newName(u));
    }
    _newName(u) {
      const l = this._names[u] || this._nameGroup(u);
      return `${u}${l.index++}`;
    }
    _nameGroup(u) {
      var l, f;
      if (!((f = (l = this._parent) === null || l === void 0 ? void 0 : l._prefixes) === null || f === void 0) && f.has(u) || this._prefixes && !this._prefixes.has(u))
        throw new Error(`CodeGen: prefix "${u}" is not allowed in this scope`);
      return this._names[u] = { prefix: u, index: 0 };
    }
  }
  e.Scope = i;
  class s extends t.Name {
    constructor(u, l) {
      super(l), this.prefix = u;
    }
    setValue(u, { property: l, itemIndex: f }) {
      this.value = u, this.scopePath = (0, t._)`.${new t.Name(l)}[${f}]`;
    }
  }
  e.ValueScopeName = s;
  const o = (0, t._)`\n`;
  class a extends i {
    constructor(u) {
      super(u), this._values = {}, this._scope = u.scope, this.opts = { ...u, _n: u.lines ? o : t.nil };
    }
    get() {
      return this._scope;
    }
    name(u) {
      return new s(u, this._newName(u));
    }
    value(u, l) {
      var f;
      if (l.ref === void 0)
        throw new Error("CodeGen: ref must be passed in value");
      const p = this.toName(u), { prefix: d } = p, $ = (f = l.key) !== null && f !== void 0 ? f : l.ref;
      let m = this._values[d];
      if (m) {
        const E = m.get($);
        if (E)
          return E;
      } else
        m = this._values[d] = /* @__PURE__ */ new Map();
      m.set($, p);
      const w = this._scope[d] || (this._scope[d] = []), g = w.length;
      return w[g] = l.ref, p.setValue(l, { property: d, itemIndex: g }), p;
    }
    getValue(u, l) {
      const f = this._values[u];
      if (f)
        return f.get(l);
    }
    scopeRefs(u, l = this._values) {
      return this._reduceValues(l, (f) => {
        if (f.scopePath === void 0)
          throw new Error(`CodeGen: name "${f}" has no value`);
        return (0, t._)`${u}${f.scopePath}`;
      });
    }
    scopeCode(u = this._values, l, f) {
      return this._reduceValues(u, (p) => {
        if (p.value === void 0)
          throw new Error(`CodeGen: name "${p}" has no value`);
        return p.value.code;
      }, l, f);
    }
    _reduceValues(u, l, f = {}, p) {
      let d = t.nil;
      for (const $ in u) {
        const m = u[$];
        if (!m)
          continue;
        const w = f[$] = f[$] || /* @__PURE__ */ new Map();
        m.forEach((g) => {
          if (w.has(g))
            return;
          w.set(g, n.Started);
          let E = l(g);
          if (E) {
            const T = this.opts.es5 ? e.varKinds.var : e.varKinds.const;
            d = (0, t._)`${d}${T} ${g} = ${E};${this.opts._n}`;
          } else if (E = p == null ? void 0 : p(g))
            d = (0, t._)`${d}${E}${this.opts._n}`;
          else
            throw new r(g);
          w.set(g, n.Completed);
        });
      }
      return d;
    }
  }
  e.ValueScope = a;
})(iu);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.or = e.and = e.not = e.CodeGen = e.operators = e.varKinds = e.ValueScopeName = e.ValueScope = e.Scope = e.Name = e.regexpCode = e.stringify = e.getProperty = e.nil = e.strConcat = e.str = e._ = void 0;
  const t = Cs, r = iu;
  var n = Cs;
  Object.defineProperty(e, "_", { enumerable: !0, get: function() {
    return n._;
  } }), Object.defineProperty(e, "str", { enumerable: !0, get: function() {
    return n.str;
  } }), Object.defineProperty(e, "strConcat", { enumerable: !0, get: function() {
    return n.strConcat;
  } }), Object.defineProperty(e, "nil", { enumerable: !0, get: function() {
    return n.nil;
  } }), Object.defineProperty(e, "getProperty", { enumerable: !0, get: function() {
    return n.getProperty;
  } }), Object.defineProperty(e, "stringify", { enumerable: !0, get: function() {
    return n.stringify;
  } }), Object.defineProperty(e, "regexpCode", { enumerable: !0, get: function() {
    return n.regexpCode;
  } }), Object.defineProperty(e, "Name", { enumerable: !0, get: function() {
    return n.Name;
  } });
  var i = iu;
  Object.defineProperty(e, "Scope", { enumerable: !0, get: function() {
    return i.Scope;
  } }), Object.defineProperty(e, "ValueScope", { enumerable: !0, get: function() {
    return i.ValueScope;
  } }), Object.defineProperty(e, "ValueScopeName", { enumerable: !0, get: function() {
    return i.ValueScopeName;
  } }), Object.defineProperty(e, "varKinds", { enumerable: !0, get: function() {
    return i.varKinds;
  } }), e.operators = {
    GT: new t._Code(">"),
    GTE: new t._Code(">="),
    LT: new t._Code("<"),
    LTE: new t._Code("<="),
    EQ: new t._Code("==="),
    NEQ: new t._Code("!=="),
    NOT: new t._Code("!"),
    OR: new t._Code("||"),
    AND: new t._Code("&&"),
    ADD: new t._Code("+")
  };
  class s {
    optimizeNodes() {
      return this;
    }
    optimizeNames(h, _) {
      return this;
    }
  }
  class o extends s {
    constructor(h, _, N) {
      super(), this.varKind = h, this.name = _, this.rhs = N;
    }
    render({ es5: h, _n: _ }) {
      const N = h ? r.varKinds.var : this.varKind, B = this.rhs === void 0 ? "" : ` = ${this.rhs}`;
      return `${N} ${this.name}${B};` + _;
    }
    optimizeNames(h, _) {
      if (h[this.name.str])
        return this.rhs && (this.rhs = D(this.rhs, h, _)), this;
    }
    get names() {
      return this.rhs instanceof t._CodeOrName ? this.rhs.names : {};
    }
  }
  class a extends s {
    constructor(h, _, N) {
      super(), this.lhs = h, this.rhs = _, this.sideEffects = N;
    }
    render({ _n: h }) {
      return `${this.lhs} = ${this.rhs};` + h;
    }
    optimizeNames(h, _) {
      if (!(this.lhs instanceof t.Name && !h[this.lhs.str] && !this.sideEffects))
        return this.rhs = D(this.rhs, h, _), this;
    }
    get names() {
      const h = this.lhs instanceof t.Name ? {} : { ...this.lhs.names };
      return ee(h, this.rhs);
    }
  }
  class c extends a {
    constructor(h, _, N, B) {
      super(h, N, B), this.op = _;
    }
    render({ _n: h }) {
      return `${this.lhs} ${this.op}= ${this.rhs};` + h;
    }
  }
  class u extends s {
    constructor(h) {
      super(), this.label = h, this.names = {};
    }
    render({ _n: h }) {
      return `${this.label}:` + h;
    }
  }
  class l extends s {
    constructor(h) {
      super(), this.label = h, this.names = {};
    }
    render({ _n: h }) {
      return `break${this.label ? ` ${this.label}` : ""};` + h;
    }
  }
  class f extends s {
    constructor(h) {
      super(), this.error = h;
    }
    render({ _n: h }) {
      return `throw ${this.error};` + h;
    }
    get names() {
      return this.error.names;
    }
  }
  class p extends s {
    constructor(h) {
      super(), this.code = h;
    }
    render({ _n: h }) {
      return `${this.code};` + h;
    }
    optimizeNodes() {
      return `${this.code}` ? this : void 0;
    }
    optimizeNames(h, _) {
      return this.code = D(this.code, h, _), this;
    }
    get names() {
      return this.code instanceof t._CodeOrName ? this.code.names : {};
    }
  }
  class d extends s {
    constructor(h = []) {
      super(), this.nodes = h;
    }
    render(h) {
      return this.nodes.reduce((_, N) => _ + N.render(h), "");
    }
    optimizeNodes() {
      const { nodes: h } = this;
      let _ = h.length;
      for (; _--; ) {
        const N = h[_].optimizeNodes();
        Array.isArray(N) ? h.splice(_, 1, ...N) : N ? h[_] = N : h.splice(_, 1);
      }
      return h.length > 0 ? this : void 0;
    }
    optimizeNames(h, _) {
      const { nodes: N } = this;
      let B = N.length;
      for (; B--; ) {
        const G = N[B];
        G.optimizeNames(h, _) || (L(h, G.names), N.splice(B, 1));
      }
      return N.length > 0 ? this : void 0;
    }
    get names() {
      return this.nodes.reduce((h, _) => K(h, _.names), {});
    }
  }
  class $ extends d {
    render(h) {
      return "{" + h._n + super.render(h) + "}" + h._n;
    }
  }
  class m extends d {
  }
  class w extends $ {
  }
  w.kind = "else";
  class g extends $ {
    constructor(h, _) {
      super(_), this.condition = h;
    }
    render(h) {
      let _ = `if(${this.condition})` + super.render(h);
      return this.else && (_ += "else " + this.else.render(h)), _;
    }
    optimizeNodes() {
      super.optimizeNodes();
      const h = this.condition;
      if (h === !0)
        return this.nodes;
      let _ = this.else;
      if (_) {
        const N = _.optimizeNodes();
        _ = this.else = Array.isArray(N) ? new w(N) : N;
      }
      if (_)
        return h === !1 ? _ instanceof g ? _ : _.nodes : this.nodes.length ? this : new g(V(h), _ instanceof g ? [_] : _.nodes);
      if (!(h === !1 || !this.nodes.length))
        return this;
    }
    optimizeNames(h, _) {
      var N;
      if (this.else = (N = this.else) === null || N === void 0 ? void 0 : N.optimizeNames(h, _), !!(super.optimizeNames(h, _) || this.else))
        return this.condition = D(this.condition, h, _), this;
    }
    get names() {
      const h = super.names;
      return ee(h, this.condition), this.else && K(h, this.else.names), h;
    }
  }
  g.kind = "if";
  class E extends $ {
  }
  E.kind = "for";
  class T extends E {
    constructor(h) {
      super(), this.iteration = h;
    }
    render(h) {
      return `for(${this.iteration})` + super.render(h);
    }
    optimizeNames(h, _) {
      if (super.optimizeNames(h, _))
        return this.iteration = D(this.iteration, h, _), this;
    }
    get names() {
      return K(super.names, this.iteration.names);
    }
  }
  class k extends E {
    constructor(h, _, N, B) {
      super(), this.varKind = h, this.name = _, this.from = N, this.to = B;
    }
    render(h) {
      const _ = h.es5 ? r.varKinds.var : this.varKind, { name: N, from: B, to: G } = this;
      return `for(${_} ${N}=${B}; ${N}<${G}; ${N}++)` + super.render(h);
    }
    get names() {
      const h = ee(super.names, this.from);
      return ee(h, this.to);
    }
  }
  class M extends E {
    constructor(h, _, N, B) {
      super(), this.loop = h, this.varKind = _, this.name = N, this.iterable = B;
    }
    render(h) {
      return `for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})` + super.render(h);
    }
    optimizeNames(h, _) {
      if (super.optimizeNames(h, _))
        return this.iterable = D(this.iterable, h, _), this;
    }
    get names() {
      return K(super.names, this.iterable.names);
    }
  }
  class W extends $ {
    constructor(h, _, N) {
      super(), this.name = h, this.args = _, this.async = N;
    }
    render(h) {
      return `${this.async ? "async " : ""}function ${this.name}(${this.args})` + super.render(h);
    }
  }
  W.kind = "func";
  class X extends d {
    render(h) {
      return "return " + super.render(h);
    }
  }
  X.kind = "return";
  class oe extends $ {
    render(h) {
      let _ = "try" + super.render(h);
      return this.catch && (_ += this.catch.render(h)), this.finally && (_ += this.finally.render(h)), _;
    }
    optimizeNodes() {
      var h, _;
      return super.optimizeNodes(), (h = this.catch) === null || h === void 0 || h.optimizeNodes(), (_ = this.finally) === null || _ === void 0 || _.optimizeNodes(), this;
    }
    optimizeNames(h, _) {
      var N, B;
      return super.optimizeNames(h, _), (N = this.catch) === null || N === void 0 || N.optimizeNames(h, _), (B = this.finally) === null || B === void 0 || B.optimizeNames(h, _), this;
    }
    get names() {
      const h = super.names;
      return this.catch && K(h, this.catch.names), this.finally && K(h, this.finally.names), h;
    }
  }
  class Y extends $ {
    constructor(h) {
      super(), this.error = h;
    }
    render(h) {
      return `catch(${this.error})` + super.render(h);
    }
  }
  Y.kind = "catch";
  class C extends $ {
    render(h) {
      return "finally" + super.render(h);
    }
  }
  C.kind = "finally";
  class z {
    constructor(h, _ = {}) {
      this._values = {}, this._blockStarts = [], this._constants = {}, this.opts = { ..._, _n: _.lines ? `
` : "" }, this._extScope = h, this._scope = new r.Scope({ parent: h }), this._nodes = [new m()];
    }
    toString() {
      return this._root.render(this.opts);
    }
    // returns unique name in the internal scope
    name(h) {
      return this._scope.name(h);
    }
    // reserves unique name in the external scope
    scopeName(h) {
      return this._extScope.name(h);
    }
    // reserves unique name in the external scope and assigns value to it
    scopeValue(h, _) {
      const N = this._extScope.value(h, _);
      return (this._values[N.prefix] || (this._values[N.prefix] = /* @__PURE__ */ new Set())).add(N), N;
    }
    getScopeValue(h, _) {
      return this._extScope.getValue(h, _);
    }
    // return code that assigns values in the external scope to the names that are used internally
    // (same names that were returned by gen.scopeName or gen.scopeValue)
    scopeRefs(h) {
      return this._extScope.scopeRefs(h, this._values);
    }
    scopeCode() {
      return this._extScope.scopeCode(this._values);
    }
    _def(h, _, N, B) {
      const G = this._scope.toName(_);
      return N !== void 0 && B && (this._constants[G.str] = N), this._leafNode(new o(h, G, N)), G;
    }
    // `const` declaration (`var` in es5 mode)
    const(h, _, N) {
      return this._def(r.varKinds.const, h, _, N);
    }
    // `let` declaration with optional assignment (`var` in es5 mode)
    let(h, _, N) {
      return this._def(r.varKinds.let, h, _, N);
    }
    // `var` declaration with optional assignment
    var(h, _, N) {
      return this._def(r.varKinds.var, h, _, N);
    }
    // assignment code
    assign(h, _, N) {
      return this._leafNode(new a(h, _, N));
    }
    // `+=` code
    add(h, _) {
      return this._leafNode(new c(h, e.operators.ADD, _));
    }
    // appends passed SafeExpr to code or executes Block
    code(h) {
      return typeof h == "function" ? h() : h !== t.nil && this._leafNode(new p(h)), this;
    }
    // returns code for object literal for the passed argument list of key-value pairs
    object(...h) {
      const _ = ["{"];
      for (const [N, B] of h)
        _.length > 1 && _.push(","), _.push(N), (N !== B || this.opts.es5) && (_.push(":"), (0, t.addCodeArg)(_, B));
      return _.push("}"), new t._Code(_);
    }
    // `if` clause (or statement if `thenBody` and, optionally, `elseBody` are passed)
    if(h, _, N) {
      if (this._blockNode(new g(h)), _ && N)
        this.code(_).else().code(N).endIf();
      else if (_)
        this.code(_).endIf();
      else if (N)
        throw new Error('CodeGen: "else" body without "then" body');
      return this;
    }
    // `else if` clause - invalid without `if` or after `else` clauses
    elseIf(h) {
      return this._elseNode(new g(h));
    }
    // `else` clause - only valid after `if` or `else if` clauses
    else() {
      return this._elseNode(new w());
    }
    // end `if` statement (needed if gen.if was used only with condition)
    endIf() {
      return this._endBlockNode(g, w);
    }
    _for(h, _) {
      return this._blockNode(h), _ && this.code(_).endFor(), this;
    }
    // a generic `for` clause (or statement if `forBody` is passed)
    for(h, _) {
      return this._for(new T(h), _);
    }
    // `for` statement for a range of values
    forRange(h, _, N, B, G = this.opts.es5 ? r.varKinds.var : r.varKinds.let) {
      const re = this._scope.toName(h);
      return this._for(new k(G, re, _, N), () => B(re));
    }
    // `for-of` statement (in es5 mode replace with a normal for loop)
    forOf(h, _, N, B = r.varKinds.const) {
      const G = this._scope.toName(h);
      if (this.opts.es5) {
        const re = _ instanceof t.Name ? _ : this.var("_arr", _);
        return this.forRange("_i", 0, (0, t._)`${re}.length`, (Z) => {
          this.var(G, (0, t._)`${re}[${Z}]`), N(G);
        });
      }
      return this._for(new M("of", B, G, _), () => N(G));
    }
    // `for-in` statement.
    // With option `ownProperties` replaced with a `for-of` loop for object keys
    forIn(h, _, N, B = this.opts.es5 ? r.varKinds.var : r.varKinds.const) {
      if (this.opts.ownProperties)
        return this.forOf(h, (0, t._)`Object.keys(${_})`, N);
      const G = this._scope.toName(h);
      return this._for(new M("in", B, G, _), () => N(G));
    }
    // end `for` loop
    endFor() {
      return this._endBlockNode(E);
    }
    // `label` statement
    label(h) {
      return this._leafNode(new u(h));
    }
    // `break` statement
    break(h) {
      return this._leafNode(new l(h));
    }
    // `return` statement
    return(h) {
      const _ = new X();
      if (this._blockNode(_), this.code(h), _.nodes.length !== 1)
        throw new Error('CodeGen: "return" should have one node');
      return this._endBlockNode(X);
    }
    // `try` statement
    try(h, _, N) {
      if (!_ && !N)
        throw new Error('CodeGen: "try" without "catch" and "finally"');
      const B = new oe();
      if (this._blockNode(B), this.code(h), _) {
        const G = this.name("e");
        this._currNode = B.catch = new Y(G), _(G);
      }
      return N && (this._currNode = B.finally = new C(), this.code(N)), this._endBlockNode(Y, C);
    }
    // `throw` statement
    throw(h) {
      return this._leafNode(new f(h));
    }
    // start self-balancing block
    block(h, _) {
      return this._blockStarts.push(this._nodes.length), h && this.code(h).endBlock(_), this;
    }
    // end the current self-balancing block
    endBlock(h) {
      const _ = this._blockStarts.pop();
      if (_ === void 0)
        throw new Error("CodeGen: not in self-balancing block");
      const N = this._nodes.length - _;
      if (N < 0 || h !== void 0 && N !== h)
        throw new Error(`CodeGen: wrong number of nodes: ${N} vs ${h} expected`);
      return this._nodes.length = _, this;
    }
    // `function` heading (or definition if funcBody is passed)
    func(h, _ = t.nil, N, B) {
      return this._blockNode(new W(h, _, N)), B && this.code(B).endFunc(), this;
    }
    // end function definition
    endFunc() {
      return this._endBlockNode(W);
    }
    optimize(h = 1) {
      for (; h-- > 0; )
        this._root.optimizeNodes(), this._root.optimizeNames(this._root.names, this._constants);
    }
    _leafNode(h) {
      return this._currNode.nodes.push(h), this;
    }
    _blockNode(h) {
      this._currNode.nodes.push(h), this._nodes.push(h);
    }
    _endBlockNode(h, _) {
      const N = this._currNode;
      if (N instanceof h || _ && N instanceof _)
        return this._nodes.pop(), this;
      throw new Error(`CodeGen: not in block "${_ ? `${h.kind}/${_.kind}` : h.kind}"`);
    }
    _elseNode(h) {
      const _ = this._currNode;
      if (!(_ instanceof g))
        throw new Error('CodeGen: "else" without "if"');
      return this._currNode = _.else = h, this;
    }
    get _root() {
      return this._nodes[0];
    }
    get _currNode() {
      const h = this._nodes;
      return h[h.length - 1];
    }
    set _currNode(h) {
      const _ = this._nodes;
      _[_.length - 1] = h;
    }
  }
  e.CodeGen = z;
  function K(S, h) {
    for (const _ in h)
      S[_] = (S[_] || 0) + (h[_] || 0);
    return S;
  }
  function ee(S, h) {
    return h instanceof t._CodeOrName ? K(S, h.names) : S;
  }
  function D(S, h, _) {
    if (S instanceof t.Name)
      return N(S);
    if (!B(S))
      return S;
    return new t._Code(S._items.reduce((G, re) => (re instanceof t.Name && (re = N(re)), re instanceof t._Code ? G.push(...re._items) : G.push(re), G), []));
    function N(G) {
      const re = _[G.str];
      return re === void 0 || h[G.str] !== 1 ? G : (delete h[G.str], re);
    }
    function B(G) {
      return G instanceof t._Code && G._items.some((re) => re instanceof t.Name && h[re.str] === 1 && _[re.str] !== void 0);
    }
  }
  function L(S, h) {
    for (const _ in h)
      S[_] = (S[_] || 0) - (h[_] || 0);
  }
  function V(S) {
    return typeof S == "boolean" || typeof S == "number" || S === null ? !S : (0, t._)`!${P(S)}`;
  }
  e.not = V;
  const U = b(e.operators.AND);
  function q(...S) {
    return S.reduce(U);
  }
  e.and = q;
  const x = b(e.operators.OR);
  function O(...S) {
    return S.reduce(x);
  }
  e.or = O;
  function b(S) {
    return (h, _) => h === t.nil ? _ : _ === t.nil ? h : (0, t._)`${P(h)} ${S} ${P(_)}`;
  }
  function P(S) {
    return S instanceof t.Name ? S : (0, t._)`(${S})`;
  }
})(me);
var te = {};
Object.defineProperty(te, "__esModule", { value: !0 });
te.checkStrictMode = te.getErrorPath = te.Type = te.useFunc = te.setEvaluated = te.evaluatedPropsToName = te.mergeEvaluated = te.eachItem = te.unescapeJsonPointer = te.escapeJsonPointer = te.escapeFragment = te.unescapeFragment = te.schemaRefOrVal = te.schemaHasRulesButRef = te.schemaHasRules = te.checkUnknownRules = te.alwaysValidSchema = te.toHash = void 0;
const Ne = me, q1 = Cs;
function B1(e) {
  const t = {};
  for (const r of e)
    t[r] = !0;
  return t;
}
te.toHash = B1;
function G1(e, t) {
  return typeof t == "boolean" ? t : Object.keys(t).length === 0 ? !0 : (t0(e, t), !r0(t, e.self.RULES.all));
}
te.alwaysValidSchema = G1;
function t0(e, t = e.schema) {
  const { opts: r, self: n } = e;
  if (!r.strictSchema || typeof t == "boolean")
    return;
  const i = n.RULES.keywords;
  for (const s in t)
    i[s] || s0(e, `unknown keyword: "${s}"`);
}
te.checkUnknownRules = t0;
function r0(e, t) {
  if (typeof e == "boolean")
    return !e;
  for (const r in e)
    if (t[r])
      return !0;
  return !1;
}
te.schemaHasRules = r0;
function H1(e, t) {
  if (typeof e == "boolean")
    return !e;
  for (const r in e)
    if (r !== "$ref" && t.all[r])
      return !0;
  return !1;
}
te.schemaHasRulesButRef = H1;
function z1({ topSchemaRef: e, schemaPath: t }, r, n, i) {
  if (!i) {
    if (typeof r == "number" || typeof r == "boolean")
      return r;
    if (typeof r == "string")
      return (0, Ne._)`${r}`;
  }
  return (0, Ne._)`${e}${t}${(0, Ne.getProperty)(n)}`;
}
te.schemaRefOrVal = z1;
function W1(e) {
  return n0(decodeURIComponent(e));
}
te.unescapeFragment = W1;
function K1(e) {
  return encodeURIComponent(kf(e));
}
te.escapeFragment = K1;
function kf(e) {
  return typeof e == "number" ? `${e}` : e.replace(/~/g, "~0").replace(/\//g, "~1");
}
te.escapeJsonPointer = kf;
function n0(e) {
  return e.replace(/~1/g, "/").replace(/~0/g, "~");
}
te.unescapeJsonPointer = n0;
function Y1(e, t) {
  if (Array.isArray(e))
    for (const r of e)
      t(r);
  else
    t(e);
}
te.eachItem = Y1;
function fp({ mergeNames: e, mergeToName: t, mergeValues: r, resultToName: n }) {
  return (i, s, o, a) => {
    const c = o === void 0 ? s : o instanceof Ne.Name ? (s instanceof Ne.Name ? e(i, s, o) : t(i, s, o), o) : s instanceof Ne.Name ? (t(i, o, s), s) : r(s, o);
    return a === Ne.Name && !(c instanceof Ne.Name) ? n(i, c) : c;
  };
}
te.mergeEvaluated = {
  props: fp({
    mergeNames: (e, t, r) => e.if((0, Ne._)`${r} !== true && ${t} !== undefined`, () => {
      e.if((0, Ne._)`${t} === true`, () => e.assign(r, !0), () => e.assign(r, (0, Ne._)`${r} || {}`).code((0, Ne._)`Object.assign(${r}, ${t})`));
    }),
    mergeToName: (e, t, r) => e.if((0, Ne._)`${r} !== true`, () => {
      t === !0 ? e.assign(r, !0) : (e.assign(r, (0, Ne._)`${r} || {}`), Lf(e, r, t));
    }),
    mergeValues: (e, t) => e === !0 ? !0 : { ...e, ...t },
    resultToName: i0
  }),
  items: fp({
    mergeNames: (e, t, r) => e.if((0, Ne._)`${r} !== true && ${t} !== undefined`, () => e.assign(r, (0, Ne._)`${t} === true ? true : ${r} > ${t} ? ${r} : ${t}`)),
    mergeToName: (e, t, r) => e.if((0, Ne._)`${r} !== true`, () => e.assign(r, t === !0 ? !0 : (0, Ne._)`${r} > ${t} ? ${r} : ${t}`)),
    mergeValues: (e, t) => e === !0 ? !0 : Math.max(e, t),
    resultToName: (e, t) => e.var("items", t)
  })
};
function i0(e, t) {
  if (t === !0)
    return e.var("props", !0);
  const r = e.var("props", (0, Ne._)`{}`);
  return t !== void 0 && Lf(e, r, t), r;
}
te.evaluatedPropsToName = i0;
function Lf(e, t, r) {
  Object.keys(r).forEach((n) => e.assign((0, Ne._)`${t}${(0, Ne.getProperty)(n)}`, !0));
}
te.setEvaluated = Lf;
const dp = {};
function X1(e, t) {
  return e.scopeValue("func", {
    ref: t,
    code: dp[t.code] || (dp[t.code] = new q1._Code(t.code))
  });
}
te.useFunc = X1;
var su;
(function(e) {
  e[e.Num = 0] = "Num", e[e.Str = 1] = "Str";
})(su || (te.Type = su = {}));
function J1(e, t, r) {
  if (e instanceof Ne.Name) {
    const n = t === su.Num;
    return r ? n ? (0, Ne._)`"[" + ${e} + "]"` : (0, Ne._)`"['" + ${e} + "']"` : n ? (0, Ne._)`"/" + ${e}` : (0, Ne._)`"/" + ${e}.replace(/~/g, "~0").replace(/\\//g, "~1")`;
  }
  return r ? (0, Ne.getProperty)(e).toString() : "/" + kf(e);
}
te.getErrorPath = J1;
function s0(e, t, r = e.opts.strictSchema) {
  if (r) {
    if (t = `strict mode: ${t}`, r === !0)
      throw new Error(t);
    e.self.logger.warn(t);
  }
}
te.checkStrictMode = s0;
var vr = {};
Object.defineProperty(vr, "__esModule", { value: !0 });
const at = me, Q1 = {
  // validation function arguments
  data: new at.Name("data"),
  // data passed to validation function
  // args passed from referencing schema
  valCxt: new at.Name("valCxt"),
  // validation/data context - should not be used directly, it is destructured to the names below
  instancePath: new at.Name("instancePath"),
  parentData: new at.Name("parentData"),
  parentDataProperty: new at.Name("parentDataProperty"),
  rootData: new at.Name("rootData"),
  // root data - same as the data passed to the first/top validation function
  dynamicAnchors: new at.Name("dynamicAnchors"),
  // used to support recursiveRef and dynamicRef
  // function scoped variables
  vErrors: new at.Name("vErrors"),
  // null or array of validation errors
  errors: new at.Name("errors"),
  // counter of validation errors
  this: new at.Name("this"),
  // "globals"
  self: new at.Name("self"),
  scope: new at.Name("scope"),
  // JTD serialize/parse name for JSON string and position
  json: new at.Name("json"),
  jsonPos: new at.Name("jsonPos"),
  jsonLen: new at.Name("jsonLen"),
  jsonPart: new at.Name("jsonPart")
};
vr.default = Q1;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.extendErrors = e.resetErrorsCount = e.reportExtraError = e.reportError = e.keyword$DataError = e.keywordError = void 0;
  const t = me, r = te, n = vr;
  e.keywordError = {
    message: ({ keyword: w }) => (0, t.str)`must pass "${w}" keyword validation`
  }, e.keyword$DataError = {
    message: ({ keyword: w, schemaType: g }) => g ? (0, t.str)`"${w}" keyword must be ${g} ($data)` : (0, t.str)`"${w}" keyword is invalid ($data)`
  };
  function i(w, g = e.keywordError, E, T) {
    const { it: k } = w, { gen: M, compositeRule: W, allErrors: X } = k, oe = f(w, g, E);
    T ?? (W || X) ? c(M, oe) : u(k, (0, t._)`[${oe}]`);
  }
  e.reportError = i;
  function s(w, g = e.keywordError, E) {
    const { it: T } = w, { gen: k, compositeRule: M, allErrors: W } = T, X = f(w, g, E);
    c(k, X), M || W || u(T, n.default.vErrors);
  }
  e.reportExtraError = s;
  function o(w, g) {
    w.assign(n.default.errors, g), w.if((0, t._)`${n.default.vErrors} !== null`, () => w.if(g, () => w.assign((0, t._)`${n.default.vErrors}.length`, g), () => w.assign(n.default.vErrors, null)));
  }
  e.resetErrorsCount = o;
  function a({ gen: w, keyword: g, schemaValue: E, data: T, errsCount: k, it: M }) {
    if (k === void 0)
      throw new Error("ajv implementation error");
    const W = w.name("err");
    w.forRange("i", k, n.default.errors, (X) => {
      w.const(W, (0, t._)`${n.default.vErrors}[${X}]`), w.if((0, t._)`${W}.instancePath === undefined`, () => w.assign((0, t._)`${W}.instancePath`, (0, t.strConcat)(n.default.instancePath, M.errorPath))), w.assign((0, t._)`${W}.schemaPath`, (0, t.str)`${M.errSchemaPath}/${g}`), M.opts.verbose && (w.assign((0, t._)`${W}.schema`, E), w.assign((0, t._)`${W}.data`, T));
    });
  }
  e.extendErrors = a;
  function c(w, g) {
    const E = w.const("err", g);
    w.if((0, t._)`${n.default.vErrors} === null`, () => w.assign(n.default.vErrors, (0, t._)`[${E}]`), (0, t._)`${n.default.vErrors}.push(${E})`), w.code((0, t._)`${n.default.errors}++`);
  }
  function u(w, g) {
    const { gen: E, validateName: T, schemaEnv: k } = w;
    k.$async ? E.throw((0, t._)`new ${w.ValidationError}(${g})`) : (E.assign((0, t._)`${T}.errors`, g), E.return(!1));
  }
  const l = {
    keyword: new t.Name("keyword"),
    schemaPath: new t.Name("schemaPath"),
    // also used in JTD errors
    params: new t.Name("params"),
    propertyName: new t.Name("propertyName"),
    message: new t.Name("message"),
    schema: new t.Name("schema"),
    parentSchema: new t.Name("parentSchema")
  };
  function f(w, g, E) {
    const { createErrors: T } = w.it;
    return T === !1 ? (0, t._)`{}` : p(w, g, E);
  }
  function p(w, g, E = {}) {
    const { gen: T, it: k } = w, M = [
      d(k, E),
      $(w, E)
    ];
    return m(w, g, M), T.object(...M);
  }
  function d({ errorPath: w }, { instancePath: g }) {
    const E = g ? (0, t.str)`${w}${(0, r.getErrorPath)(g, r.Type.Str)}` : w;
    return [n.default.instancePath, (0, t.strConcat)(n.default.instancePath, E)];
  }
  function $({ keyword: w, it: { errSchemaPath: g } }, { schemaPath: E, parentSchema: T }) {
    let k = T ? g : (0, t.str)`${g}/${w}`;
    return E && (k = (0, t.str)`${k}${(0, r.getErrorPath)(E, r.Type.Str)}`), [l.schemaPath, k];
  }
  function m(w, { params: g, message: E }, T) {
    const { keyword: k, data: M, schemaValue: W, it: X } = w, { opts: oe, propertyName: Y, topSchemaRef: C, schemaPath: z } = X;
    T.push([l.keyword, k], [l.params, typeof g == "function" ? g(w) : g || (0, t._)`{}`]), oe.messages && T.push([l.message, typeof E == "function" ? E(w) : E]), oe.verbose && T.push([l.schema, W], [l.parentSchema, (0, t._)`${C}${z}`], [n.default.data, M]), Y && T.push([l.propertyName, Y]);
  }
})(Zs);
Object.defineProperty(Ri, "__esModule", { value: !0 });
Ri.boolOrEmptySchema = Ri.topBoolOrEmptySchema = void 0;
const Z1 = Zs, eR = me, tR = vr, rR = {
  message: "boolean schema is false"
};
function nR(e) {
  const { gen: t, schema: r, validateName: n } = e;
  r === !1 ? o0(e, !1) : typeof r == "object" && r.$async === !0 ? t.return(tR.default.data) : (t.assign((0, eR._)`${n}.errors`, null), t.return(!0));
}
Ri.topBoolOrEmptySchema = nR;
function iR(e, t) {
  const { gen: r, schema: n } = e;
  n === !1 ? (r.var(t, !1), o0(e)) : r.var(t, !0);
}
Ri.boolOrEmptySchema = iR;
function o0(e, t) {
  const { gen: r, data: n } = e, i = {
    gen: r,
    keyword: "false schema",
    data: n,
    schema: !1,
    schemaCode: !1,
    schemaValue: !1,
    params: {},
    it: e
  };
  (0, Z1.reportError)(i, rR, void 0, t);
}
var ze = {}, Mn = {};
Object.defineProperty(Mn, "__esModule", { value: !0 });
Mn.getRules = Mn.isJSONType = void 0;
const sR = ["string", "number", "integer", "boolean", "null", "object", "array"], oR = new Set(sR);
function aR(e) {
  return typeof e == "string" && oR.has(e);
}
Mn.isJSONType = aR;
function cR() {
  const e = {
    number: { type: "number", rules: [] },
    string: { type: "string", rules: [] },
    array: { type: "array", rules: [] },
    object: { type: "object", rules: [] }
  };
  return {
    types: { ...e, integer: !0, boolean: !0, null: !0 },
    rules: [{ rules: [] }, e.number, e.string, e.array, e.object],
    post: { rules: [] },
    all: {},
    keywords: {}
  };
}
Mn.getRules = cR;
var Ar = {};
Object.defineProperty(Ar, "__esModule", { value: !0 });
Ar.shouldUseRule = Ar.shouldUseGroup = Ar.schemaHasRulesForType = void 0;
function lR({ schema: e, self: t }, r) {
  const n = t.RULES.types[r];
  return n && n !== !0 && a0(e, n);
}
Ar.schemaHasRulesForType = lR;
function a0(e, t) {
  return t.rules.some((r) => c0(e, r));
}
Ar.shouldUseGroup = a0;
function c0(e, t) {
  var r;
  return e[t.keyword] !== void 0 || ((r = t.definition.implements) === null || r === void 0 ? void 0 : r.some((n) => e[n] !== void 0));
}
Ar.shouldUseRule = c0;
Object.defineProperty(ze, "__esModule", { value: !0 });
ze.reportTypeError = ze.checkDataTypes = ze.checkDataType = ze.coerceAndCheckDataType = ze.getJSONTypes = ze.getSchemaTypes = ze.DataType = void 0;
const uR = Mn, fR = Ar, dR = Zs, he = me, l0 = te;
var Ei;
(function(e) {
  e[e.Correct = 0] = "Correct", e[e.Wrong = 1] = "Wrong";
})(Ei || (ze.DataType = Ei = {}));
function hR(e) {
  const t = u0(e.type);
  if (t.includes("null")) {
    if (e.nullable === !1)
      throw new Error("type: null contradicts nullable: false");
  } else {
    if (!t.length && e.nullable !== void 0)
      throw new Error('"nullable" cannot be used without "type"');
    e.nullable === !0 && t.push("null");
  }
  return t;
}
ze.getSchemaTypes = hR;
function u0(e) {
  const t = Array.isArray(e) ? e : e ? [e] : [];
  if (t.every(uR.isJSONType))
    return t;
  throw new Error("type must be JSONType or JSONType[]: " + t.join(","));
}
ze.getJSONTypes = u0;
function pR(e, t) {
  const { gen: r, data: n, opts: i } = e, s = mR(t, i.coerceTypes), o = t.length > 0 && !(s.length === 0 && t.length === 1 && (0, fR.schemaHasRulesForType)(e, t[0]));
  if (o) {
    const a = Ff(t, n, i.strictNumbers, Ei.Wrong);
    r.if(a, () => {
      s.length ? gR(e, t, s) : jf(e);
    });
  }
  return o;
}
ze.coerceAndCheckDataType = pR;
const f0 = /* @__PURE__ */ new Set(["string", "number", "integer", "boolean", "null"]);
function mR(e, t) {
  return t ? e.filter((r) => f0.has(r) || t === "array" && r === "array") : [];
}
function gR(e, t, r) {
  const { gen: n, data: i, opts: s } = e, o = n.let("dataType", (0, he._)`typeof ${i}`), a = n.let("coerced", (0, he._)`undefined`);
  s.coerceTypes === "array" && n.if((0, he._)`${o} == 'object' && Array.isArray(${i}) && ${i}.length == 1`, () => n.assign(i, (0, he._)`${i}[0]`).assign(o, (0, he._)`typeof ${i}`).if(Ff(t, i, s.strictNumbers), () => n.assign(a, i))), n.if((0, he._)`${a} !== undefined`);
  for (const u of r)
    (f0.has(u) || u === "array" && s.coerceTypes === "array") && c(u);
  n.else(), jf(e), n.endIf(), n.if((0, he._)`${a} !== undefined`, () => {
    n.assign(i, a), yR(e, a);
  });
  function c(u) {
    switch (u) {
      case "string":
        n.elseIf((0, he._)`${o} == "number" || ${o} == "boolean"`).assign(a, (0, he._)`"" + ${i}`).elseIf((0, he._)`${i} === null`).assign(a, (0, he._)`""`);
        return;
      case "number":
        n.elseIf((0, he._)`${o} == "boolean" || ${i} === null
              || (${o} == "string" && ${i} && ${i} == +${i})`).assign(a, (0, he._)`+${i}`);
        return;
      case "integer":
        n.elseIf((0, he._)`${o} === "boolean" || ${i} === null
              || (${o} === "string" && ${i} && ${i} == +${i} && !(${i} % 1))`).assign(a, (0, he._)`+${i}`);
        return;
      case "boolean":
        n.elseIf((0, he._)`${i} === "false" || ${i} === 0 || ${i} === null`).assign(a, !1).elseIf((0, he._)`${i} === "true" || ${i} === 1`).assign(a, !0);
        return;
      case "null":
        n.elseIf((0, he._)`${i} === "" || ${i} === 0 || ${i} === false`), n.assign(a, null);
        return;
      case "array":
        n.elseIf((0, he._)`${o} === "string" || ${o} === "number"
              || ${o} === "boolean" || ${i} === null`).assign(a, (0, he._)`[${i}]`);
    }
  }
}
function yR({ gen: e, parentData: t, parentDataProperty: r }, n) {
  e.if((0, he._)`${t} !== undefined`, () => e.assign((0, he._)`${t}[${r}]`, n));
}
function ou(e, t, r, n = Ei.Correct) {
  const i = n === Ei.Correct ? he.operators.EQ : he.operators.NEQ;
  let s;
  switch (e) {
    case "null":
      return (0, he._)`${t} ${i} null`;
    case "array":
      s = (0, he._)`Array.isArray(${t})`;
      break;
    case "object":
      s = (0, he._)`${t} && typeof ${t} == "object" && !Array.isArray(${t})`;
      break;
    case "integer":
      s = o((0, he._)`!(${t} % 1) && !isNaN(${t})`);
      break;
    case "number":
      s = o();
      break;
    default:
      return (0, he._)`typeof ${t} ${i} ${e}`;
  }
  return n === Ei.Correct ? s : (0, he.not)(s);
  function o(a = he.nil) {
    return (0, he.and)((0, he._)`typeof ${t} == "number"`, a, r ? (0, he._)`isFinite(${t})` : he.nil);
  }
}
ze.checkDataType = ou;
function Ff(e, t, r, n) {
  if (e.length === 1)
    return ou(e[0], t, r, n);
  let i;
  const s = (0, l0.toHash)(e);
  if (s.array && s.object) {
    const o = (0, he._)`typeof ${t} != "object"`;
    i = s.null ? o : (0, he._)`!${t} || ${o}`, delete s.null, delete s.array, delete s.object;
  } else
    i = he.nil;
  s.number && delete s.integer;
  for (const o in s)
    i = (0, he.and)(i, ou(o, t, r, n));
  return i;
}
ze.checkDataTypes = Ff;
const vR = {
  message: ({ schema: e }) => `must be ${e}`,
  params: ({ schema: e, schemaValue: t }) => typeof e == "string" ? (0, he._)`{type: ${e}}` : (0, he._)`{type: ${t}}`
};
function jf(e) {
  const t = $R(e);
  (0, dR.reportError)(t, vR);
}
ze.reportTypeError = jf;
function $R(e) {
  const { gen: t, data: r, schema: n } = e, i = (0, l0.schemaRefOrVal)(e, n, "type");
  return {
    gen: t,
    keyword: "type",
    data: r,
    schema: n.type,
    schemaCode: i,
    schemaValue: i,
    parentSchema: n,
    params: {},
    it: e
  };
}
var nc = {};
Object.defineProperty(nc, "__esModule", { value: !0 });
nc.assignDefaults = void 0;
const Yn = me, _R = te;
function wR(e, t) {
  const { properties: r, items: n } = e.schema;
  if (t === "object" && r)
    for (const i in r)
      hp(e, i, r[i].default);
  else t === "array" && Array.isArray(n) && n.forEach((i, s) => hp(e, s, i.default));
}
nc.assignDefaults = wR;
function hp(e, t, r) {
  const { gen: n, compositeRule: i, data: s, opts: o } = e;
  if (r === void 0)
    return;
  const a = (0, Yn._)`${s}${(0, Yn.getProperty)(t)}`;
  if (i) {
    (0, _R.checkStrictMode)(e, `default is ignored for: ${a}`);
    return;
  }
  let c = (0, Yn._)`${a} === undefined`;
  o.useDefaults === "empty" && (c = (0, Yn._)`${c} || ${a} === null || ${a} === ""`), n.if(c, (0, Yn._)`${a} = ${(0, Yn.stringify)(r)}`);
}
var gr = {}, ye = {};
Object.defineProperty(ye, "__esModule", { value: !0 });
ye.validateUnion = ye.validateArray = ye.usePattern = ye.callValidateCode = ye.schemaProperties = ye.allSchemaProperties = ye.noPropertyInData = ye.propertyInData = ye.isOwnProperty = ye.hasPropFunc = ye.reportMissingProp = ye.checkMissingProp = ye.checkReportMissingProp = void 0;
const Ce = me, Uf = te, Hr = vr, ER = te;
function bR(e, t) {
  const { gen: r, data: n, it: i } = e;
  r.if(xf(r, n, t, i.opts.ownProperties), () => {
    e.setParams({ missingProperty: (0, Ce._)`${t}` }, !0), e.error();
  });
}
ye.checkReportMissingProp = bR;
function SR({ gen: e, data: t, it: { opts: r } }, n, i) {
  return (0, Ce.or)(...n.map((s) => (0, Ce.and)(xf(e, t, s, r.ownProperties), (0, Ce._)`${i} = ${s}`)));
}
ye.checkMissingProp = SR;
function PR(e, t) {
  e.setParams({ missingProperty: t }, !0), e.error();
}
ye.reportMissingProp = PR;
function d0(e) {
  return e.scopeValue("func", {
    // eslint-disable-next-line @typescript-eslint/unbound-method
    ref: Object.prototype.hasOwnProperty,
    code: (0, Ce._)`Object.prototype.hasOwnProperty`
  });
}
ye.hasPropFunc = d0;
function Mf(e, t, r) {
  return (0, Ce._)`${d0(e)}.call(${t}, ${r})`;
}
ye.isOwnProperty = Mf;
function TR(e, t, r, n) {
  const i = (0, Ce._)`${t}${(0, Ce.getProperty)(r)} !== undefined`;
  return n ? (0, Ce._)`${i} && ${Mf(e, t, r)}` : i;
}
ye.propertyInData = TR;
function xf(e, t, r, n) {
  const i = (0, Ce._)`${t}${(0, Ce.getProperty)(r)} === undefined`;
  return n ? (0, Ce.or)(i, (0, Ce.not)(Mf(e, t, r))) : i;
}
ye.noPropertyInData = xf;
function h0(e) {
  return e ? Object.keys(e).filter((t) => t !== "__proto__") : [];
}
ye.allSchemaProperties = h0;
function RR(e, t) {
  return h0(t).filter((r) => !(0, Uf.alwaysValidSchema)(e, t[r]));
}
ye.schemaProperties = RR;
function NR({ schemaCode: e, data: t, it: { gen: r, topSchemaRef: n, schemaPath: i, errorPath: s }, it: o }, a, c, u) {
  const l = u ? (0, Ce._)`${e}, ${t}, ${n}${i}` : t, f = [
    [Hr.default.instancePath, (0, Ce.strConcat)(Hr.default.instancePath, s)],
    [Hr.default.parentData, o.parentData],
    [Hr.default.parentDataProperty, o.parentDataProperty],
    [Hr.default.rootData, Hr.default.rootData]
  ];
  o.opts.dynamicRef && f.push([Hr.default.dynamicAnchors, Hr.default.dynamicAnchors]);
  const p = (0, Ce._)`${l}, ${r.object(...f)}`;
  return c !== Ce.nil ? (0, Ce._)`${a}.call(${c}, ${p})` : (0, Ce._)`${a}(${p})`;
}
ye.callValidateCode = NR;
const OR = (0, Ce._)`new RegExp`;
function AR({ gen: e, it: { opts: t } }, r) {
  const n = t.unicodeRegExp ? "u" : "", { regExp: i } = t.code, s = i(r, n);
  return e.scopeValue("pattern", {
    key: s.toString(),
    ref: s,
    code: (0, Ce._)`${i.code === "new RegExp" ? OR : (0, ER.useFunc)(e, i)}(${r}, ${n})`
  });
}
ye.usePattern = AR;
function IR(e) {
  const { gen: t, data: r, keyword: n, it: i } = e, s = t.name("valid");
  if (i.allErrors) {
    const a = t.let("valid", !0);
    return o(() => t.assign(a, !1)), a;
  }
  return t.var(s, !0), o(() => t.break()), s;
  function o(a) {
    const c = t.const("len", (0, Ce._)`${r}.length`);
    t.forRange("i", 0, c, (u) => {
      e.subschema({
        keyword: n,
        dataProp: u,
        dataPropType: Uf.Type.Num
      }, s), t.if((0, Ce.not)(s), a);
    });
  }
}
ye.validateArray = IR;
function CR(e) {
  const { gen: t, schema: r, keyword: n, it: i } = e;
  if (!Array.isArray(r))
    throw new Error("ajv implementation error");
  if (r.some((c) => (0, Uf.alwaysValidSchema)(i, c)) && !i.opts.unevaluated)
    return;
  const o = t.let("valid", !1), a = t.name("_valid");
  t.block(() => r.forEach((c, u) => {
    const l = e.subschema({
      keyword: n,
      schemaProp: u,
      compositeRule: !0
    }, a);
    t.assign(o, (0, Ce._)`${o} || ${a}`), e.mergeValidEvaluated(l, a) || t.if((0, Ce.not)(o));
  })), e.result(o, () => e.reset(), () => e.error(!0));
}
ye.validateUnion = CR;
Object.defineProperty(gr, "__esModule", { value: !0 });
gr.validateKeywordUsage = gr.validSchemaType = gr.funcKeywordCode = gr.macroKeywordCode = void 0;
const gt = me, On = vr, DR = ye, kR = Zs;
function LR(e, t) {
  const { gen: r, keyword: n, schema: i, parentSchema: s, it: o } = e, a = t.macro.call(o.self, i, s, o), c = p0(r, n, a);
  o.opts.validateSchema !== !1 && o.self.validateSchema(a, !0);
  const u = r.name("valid");
  e.subschema({
    schema: a,
    schemaPath: gt.nil,
    errSchemaPath: `${o.errSchemaPath}/${n}`,
    topSchemaRef: c,
    compositeRule: !0
  }, u), e.pass(u, () => e.error(!0));
}
gr.macroKeywordCode = LR;
function FR(e, t) {
  var r;
  const { gen: n, keyword: i, schema: s, parentSchema: o, $data: a, it: c } = e;
  UR(c, t);
  const u = !a && t.compile ? t.compile.call(c.self, s, o, c) : t.validate, l = p0(n, i, u), f = n.let("valid");
  e.block$data(f, p), e.ok((r = t.valid) !== null && r !== void 0 ? r : f);
  function p() {
    if (t.errors === !1)
      m(), t.modifying && pp(e), w(() => e.error());
    else {
      const g = t.async ? d() : $();
      t.modifying && pp(e), w(() => jR(e, g));
    }
  }
  function d() {
    const g = n.let("ruleErrs", null);
    return n.try(() => m((0, gt._)`await `), (E) => n.assign(f, !1).if((0, gt._)`${E} instanceof ${c.ValidationError}`, () => n.assign(g, (0, gt._)`${E}.errors`), () => n.throw(E))), g;
  }
  function $() {
    const g = (0, gt._)`${l}.errors`;
    return n.assign(g, null), m(gt.nil), g;
  }
  function m(g = t.async ? (0, gt._)`await ` : gt.nil) {
    const E = c.opts.passContext ? On.default.this : On.default.self, T = !("compile" in t && !a || t.schema === !1);
    n.assign(f, (0, gt._)`${g}${(0, DR.callValidateCode)(e, l, E, T)}`, t.modifying);
  }
  function w(g) {
    var E;
    n.if((0, gt.not)((E = t.valid) !== null && E !== void 0 ? E : f), g);
  }
}
gr.funcKeywordCode = FR;
function pp(e) {
  const { gen: t, data: r, it: n } = e;
  t.if(n.parentData, () => t.assign(r, (0, gt._)`${n.parentData}[${n.parentDataProperty}]`));
}
function jR(e, t) {
  const { gen: r } = e;
  r.if((0, gt._)`Array.isArray(${t})`, () => {
    r.assign(On.default.vErrors, (0, gt._)`${On.default.vErrors} === null ? ${t} : ${On.default.vErrors}.concat(${t})`).assign(On.default.errors, (0, gt._)`${On.default.vErrors}.length`), (0, kR.extendErrors)(e);
  }, () => e.error());
}
function UR({ schemaEnv: e }, t) {
  if (t.async && !e.$async)
    throw new Error("async keyword in sync schema");
}
function p0(e, t, r) {
  if (r === void 0)
    throw new Error(`keyword "${t}" failed to compile`);
  return e.scopeValue("keyword", typeof r == "function" ? { ref: r } : { ref: r, code: (0, gt.stringify)(r) });
}
function MR(e, t, r = !1) {
  return !t.length || t.some((n) => n === "array" ? Array.isArray(e) : n === "object" ? e && typeof e == "object" && !Array.isArray(e) : typeof e == n || r && typeof e > "u");
}
gr.validSchemaType = MR;
function xR({ schema: e, opts: t, self: r, errSchemaPath: n }, i, s) {
  if (Array.isArray(i.keyword) ? !i.keyword.includes(s) : i.keyword !== s)
    throw new Error("ajv implementation error");
  const o = i.dependencies;
  if (o != null && o.some((a) => !Object.prototype.hasOwnProperty.call(e, a)))
    throw new Error(`parent schema must have dependencies of ${s}: ${o.join(",")}`);
  if (i.validateSchema && !i.validateSchema(e[s])) {
    const c = `keyword "${s}" value is invalid at path "${n}": ` + r.errorsText(i.validateSchema.errors);
    if (t.validateSchema === "log")
      r.logger.error(c);
    else
      throw new Error(c);
  }
}
gr.validateKeywordUsage = xR;
var nn = {};
Object.defineProperty(nn, "__esModule", { value: !0 });
nn.extendSubschemaMode = nn.extendSubschemaData = nn.getSubschema = void 0;
const pr = me, m0 = te;
function VR(e, { keyword: t, schemaProp: r, schema: n, schemaPath: i, errSchemaPath: s, topSchemaRef: o }) {
  if (t !== void 0 && n !== void 0)
    throw new Error('both "keyword" and "schema" passed, only one allowed');
  if (t !== void 0) {
    const a = e.schema[t];
    return r === void 0 ? {
      schema: a,
      schemaPath: (0, pr._)`${e.schemaPath}${(0, pr.getProperty)(t)}`,
      errSchemaPath: `${e.errSchemaPath}/${t}`
    } : {
      schema: a[r],
      schemaPath: (0, pr._)`${e.schemaPath}${(0, pr.getProperty)(t)}${(0, pr.getProperty)(r)}`,
      errSchemaPath: `${e.errSchemaPath}/${t}/${(0, m0.escapeFragment)(r)}`
    };
  }
  if (n !== void 0) {
    if (i === void 0 || s === void 0 || o === void 0)
      throw new Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"');
    return {
      schema: n,
      schemaPath: i,
      topSchemaRef: o,
      errSchemaPath: s
    };
  }
  throw new Error('either "keyword" or "schema" must be passed');
}
nn.getSubschema = VR;
function qR(e, t, { dataProp: r, dataPropType: n, data: i, dataTypes: s, propertyName: o }) {
  if (i !== void 0 && r !== void 0)
    throw new Error('both "data" and "dataProp" passed, only one allowed');
  const { gen: a } = t;
  if (r !== void 0) {
    const { errorPath: u, dataPathArr: l, opts: f } = t, p = a.let("data", (0, pr._)`${t.data}${(0, pr.getProperty)(r)}`, !0);
    c(p), e.errorPath = (0, pr.str)`${u}${(0, m0.getErrorPath)(r, n, f.jsPropertySyntax)}`, e.parentDataProperty = (0, pr._)`${r}`, e.dataPathArr = [...l, e.parentDataProperty];
  }
  if (i !== void 0) {
    const u = i instanceof pr.Name ? i : a.let("data", i, !0);
    c(u), o !== void 0 && (e.propertyName = o);
  }
  s && (e.dataTypes = s);
  function c(u) {
    e.data = u, e.dataLevel = t.dataLevel + 1, e.dataTypes = [], t.definedProperties = /* @__PURE__ */ new Set(), e.parentData = t.data, e.dataNames = [...t.dataNames, u];
  }
}
nn.extendSubschemaData = qR;
function BR(e, { jtdDiscriminator: t, jtdMetadata: r, compositeRule: n, createErrors: i, allErrors: s }) {
  n !== void 0 && (e.compositeRule = n), i !== void 0 && (e.createErrors = i), s !== void 0 && (e.allErrors = s), e.jtdDiscriminator = t, e.jtdMetadata = r;
}
nn.extendSubschemaMode = BR;
var tt = {}, g0 = { exports: {} }, en = g0.exports = function(e, t, r) {
  typeof t == "function" && (r = t, t = {}), r = t.cb || r;
  var n = typeof r == "function" ? r : r.pre || function() {
  }, i = r.post || function() {
  };
  ua(t, n, i, e, "", e);
};
en.keywords = {
  additionalItems: !0,
  items: !0,
  contains: !0,
  additionalProperties: !0,
  propertyNames: !0,
  not: !0,
  if: !0,
  then: !0,
  else: !0
};
en.arrayKeywords = {
  items: !0,
  allOf: !0,
  anyOf: !0,
  oneOf: !0
};
en.propsKeywords = {
  $defs: !0,
  definitions: !0,
  properties: !0,
  patternProperties: !0,
  dependencies: !0
};
en.skipKeywords = {
  default: !0,
  enum: !0,
  const: !0,
  required: !0,
  maximum: !0,
  minimum: !0,
  exclusiveMaximum: !0,
  exclusiveMinimum: !0,
  multipleOf: !0,
  maxLength: !0,
  minLength: !0,
  pattern: !0,
  format: !0,
  maxItems: !0,
  minItems: !0,
  uniqueItems: !0,
  maxProperties: !0,
  minProperties: !0
};
function ua(e, t, r, n, i, s, o, a, c, u) {
  if (n && typeof n == "object" && !Array.isArray(n)) {
    t(n, i, s, o, a, c, u);
    for (var l in n) {
      var f = n[l];
      if (Array.isArray(f)) {
        if (l in en.arrayKeywords)
          for (var p = 0; p < f.length; p++)
            ua(e, t, r, f[p], i + "/" + l + "/" + p, s, i, l, n, p);
      } else if (l in en.propsKeywords) {
        if (f && typeof f == "object")
          for (var d in f)
            ua(e, t, r, f[d], i + "/" + l + "/" + GR(d), s, i, l, n, d);
      } else (l in en.keywords || e.allKeys && !(l in en.skipKeywords)) && ua(e, t, r, f, i + "/" + l, s, i, l, n);
    }
    r(n, i, s, o, a, c, u);
  }
}
function GR(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
var HR = g0.exports;
Object.defineProperty(tt, "__esModule", { value: !0 });
tt.getSchemaRefs = tt.resolveUrl = tt.normalizeId = tt._getFullPath = tt.getFullPath = tt.inlineRef = void 0;
const zR = te, WR = Ya, KR = HR, YR = /* @__PURE__ */ new Set([
  "type",
  "format",
  "pattern",
  "maxLength",
  "minLength",
  "maxProperties",
  "minProperties",
  "maxItems",
  "minItems",
  "maximum",
  "minimum",
  "uniqueItems",
  "multipleOf",
  "required",
  "enum",
  "const"
]);
function XR(e, t = !0) {
  return typeof e == "boolean" ? !0 : t === !0 ? !au(e) : t ? y0(e) <= t : !1;
}
tt.inlineRef = XR;
const JR = /* @__PURE__ */ new Set([
  "$ref",
  "$recursiveRef",
  "$recursiveAnchor",
  "$dynamicRef",
  "$dynamicAnchor"
]);
function au(e) {
  for (const t in e) {
    if (JR.has(t))
      return !0;
    const r = e[t];
    if (Array.isArray(r) && r.some(au) || typeof r == "object" && au(r))
      return !0;
  }
  return !1;
}
function y0(e) {
  let t = 0;
  for (const r in e) {
    if (r === "$ref")
      return 1 / 0;
    if (t++, !YR.has(r) && (typeof e[r] == "object" && (0, zR.eachItem)(e[r], (n) => t += y0(n)), t === 1 / 0))
      return 1 / 0;
  }
  return t;
}
function v0(e, t = "", r) {
  r !== !1 && (t = bi(t));
  const n = e.parse(t);
  return $0(e, n);
}
tt.getFullPath = v0;
function $0(e, t) {
  return e.serialize(t).split("#")[0] + "#";
}
tt._getFullPath = $0;
const QR = /#\/?$/;
function bi(e) {
  return e ? e.replace(QR, "") : "";
}
tt.normalizeId = bi;
function ZR(e, t, r) {
  return r = bi(r), e.resolve(t, r);
}
tt.resolveUrl = ZR;
const eN = /^[a-z_][-a-z0-9._]*$/i;
function tN(e, t) {
  if (typeof e == "boolean")
    return {};
  const { schemaId: r, uriResolver: n } = this.opts, i = bi(e[r] || t), s = { "": i }, o = v0(n, i, !1), a = {}, c = /* @__PURE__ */ new Set();
  return KR(e, { allKeys: !0 }, (f, p, d, $) => {
    if ($ === void 0)
      return;
    const m = o + p;
    let w = s[$];
    typeof f[r] == "string" && (w = g.call(this, f[r])), E.call(this, f.$anchor), E.call(this, f.$dynamicAnchor), s[p] = w;
    function g(T) {
      const k = this.opts.uriResolver.resolve;
      if (T = bi(w ? k(w, T) : T), c.has(T))
        throw l(T);
      c.add(T);
      let M = this.refs[T];
      return typeof M == "string" && (M = this.refs[M]), typeof M == "object" ? u(f, M.schema, T) : T !== bi(m) && (T[0] === "#" ? (u(f, a[T], T), a[T] = f) : this.refs[T] = m), T;
    }
    function E(T) {
      if (typeof T == "string") {
        if (!eN.test(T))
          throw new Error(`invalid anchor "${T}"`);
        g.call(this, `#${T}`);
      }
    }
  }), a;
  function u(f, p, d) {
    if (p !== void 0 && !WR(f, p))
      throw l(d);
  }
  function l(f) {
    return new Error(`reference "${f}" resolves to more than one schema`);
  }
}
tt.getSchemaRefs = tN;
Object.defineProperty(er, "__esModule", { value: !0 });
er.getData = er.KeywordCxt = er.validateFunctionCode = void 0;
const _0 = Ri, mp = ze, Vf = Ar, Oa = ze, rN = nc, ws = gr, Xc = nn, ie = me, ae = vr, nN = tt, Ir = te, ns = Zs;
function iN(e) {
  if (b0(e) && (S0(e), E0(e))) {
    aN(e);
    return;
  }
  w0(e, () => (0, _0.topBoolOrEmptySchema)(e));
}
er.validateFunctionCode = iN;
function w0({ gen: e, validateName: t, schema: r, schemaEnv: n, opts: i }, s) {
  i.code.es5 ? e.func(t, (0, ie._)`${ae.default.data}, ${ae.default.valCxt}`, n.$async, () => {
    e.code((0, ie._)`"use strict"; ${gp(r, i)}`), oN(e, i), e.code(s);
  }) : e.func(t, (0, ie._)`${ae.default.data}, ${sN(i)}`, n.$async, () => e.code(gp(r, i)).code(s));
}
function sN(e) {
  return (0, ie._)`{${ae.default.instancePath}="", ${ae.default.parentData}, ${ae.default.parentDataProperty}, ${ae.default.rootData}=${ae.default.data}${e.dynamicRef ? (0, ie._)`, ${ae.default.dynamicAnchors}={}` : ie.nil}}={}`;
}
function oN(e, t) {
  e.if(ae.default.valCxt, () => {
    e.var(ae.default.instancePath, (0, ie._)`${ae.default.valCxt}.${ae.default.instancePath}`), e.var(ae.default.parentData, (0, ie._)`${ae.default.valCxt}.${ae.default.parentData}`), e.var(ae.default.parentDataProperty, (0, ie._)`${ae.default.valCxt}.${ae.default.parentDataProperty}`), e.var(ae.default.rootData, (0, ie._)`${ae.default.valCxt}.${ae.default.rootData}`), t.dynamicRef && e.var(ae.default.dynamicAnchors, (0, ie._)`${ae.default.valCxt}.${ae.default.dynamicAnchors}`);
  }, () => {
    e.var(ae.default.instancePath, (0, ie._)`""`), e.var(ae.default.parentData, (0, ie._)`undefined`), e.var(ae.default.parentDataProperty, (0, ie._)`undefined`), e.var(ae.default.rootData, ae.default.data), t.dynamicRef && e.var(ae.default.dynamicAnchors, (0, ie._)`{}`);
  });
}
function aN(e) {
  const { schema: t, opts: r, gen: n } = e;
  w0(e, () => {
    r.$comment && t.$comment && T0(e), dN(e), n.let(ae.default.vErrors, null), n.let(ae.default.errors, 0), r.unevaluated && cN(e), P0(e), mN(e);
  });
}
function cN(e) {
  const { gen: t, validateName: r } = e;
  e.evaluated = t.const("evaluated", (0, ie._)`${r}.evaluated`), t.if((0, ie._)`${e.evaluated}.dynamicProps`, () => t.assign((0, ie._)`${e.evaluated}.props`, (0, ie._)`undefined`)), t.if((0, ie._)`${e.evaluated}.dynamicItems`, () => t.assign((0, ie._)`${e.evaluated}.items`, (0, ie._)`undefined`));
}
function gp(e, t) {
  const r = typeof e == "object" && e[t.schemaId];
  return r && (t.code.source || t.code.process) ? (0, ie._)`/*# sourceURL=${r} */` : ie.nil;
}
function lN(e, t) {
  if (b0(e) && (S0(e), E0(e))) {
    uN(e, t);
    return;
  }
  (0, _0.boolOrEmptySchema)(e, t);
}
function E0({ schema: e, self: t }) {
  if (typeof e == "boolean")
    return !e;
  for (const r in e)
    if (t.RULES.all[r])
      return !0;
  return !1;
}
function b0(e) {
  return typeof e.schema != "boolean";
}
function uN(e, t) {
  const { schema: r, gen: n, opts: i } = e;
  i.$comment && r.$comment && T0(e), hN(e), pN(e);
  const s = n.const("_errs", ae.default.errors);
  P0(e, s), n.var(t, (0, ie._)`${s} === ${ae.default.errors}`);
}
function S0(e) {
  (0, Ir.checkUnknownRules)(e), fN(e);
}
function P0(e, t) {
  if (e.opts.jtd)
    return yp(e, [], !1, t);
  const r = (0, mp.getSchemaTypes)(e.schema), n = (0, mp.coerceAndCheckDataType)(e, r);
  yp(e, r, !n, t);
}
function fN(e) {
  const { schema: t, errSchemaPath: r, opts: n, self: i } = e;
  t.$ref && n.ignoreKeywordsWithRef && (0, Ir.schemaHasRulesButRef)(t, i.RULES) && i.logger.warn(`$ref: keywords ignored in schema at path "${r}"`);
}
function dN(e) {
  const { schema: t, opts: r } = e;
  t.default !== void 0 && r.useDefaults && r.strictSchema && (0, Ir.checkStrictMode)(e, "default is ignored in the schema root");
}
function hN(e) {
  const t = e.schema[e.opts.schemaId];
  t && (e.baseId = (0, nN.resolveUrl)(e.opts.uriResolver, e.baseId, t));
}
function pN(e) {
  if (e.schema.$async && !e.schemaEnv.$async)
    throw new Error("async schema in sync schema");
}
function T0({ gen: e, schemaEnv: t, schema: r, errSchemaPath: n, opts: i }) {
  const s = r.$comment;
  if (i.$comment === !0)
    e.code((0, ie._)`${ae.default.self}.logger.log(${s})`);
  else if (typeof i.$comment == "function") {
    const o = (0, ie.str)`${n}/$comment`, a = e.scopeValue("root", { ref: t.root });
    e.code((0, ie._)`${ae.default.self}.opts.$comment(${s}, ${o}, ${a}.schema)`);
  }
}
function mN(e) {
  const { gen: t, schemaEnv: r, validateName: n, ValidationError: i, opts: s } = e;
  r.$async ? t.if((0, ie._)`${ae.default.errors} === 0`, () => t.return(ae.default.data), () => t.throw((0, ie._)`new ${i}(${ae.default.vErrors})`)) : (t.assign((0, ie._)`${n}.errors`, ae.default.vErrors), s.unevaluated && gN(e), t.return((0, ie._)`${ae.default.errors} === 0`));
}
function gN({ gen: e, evaluated: t, props: r, items: n }) {
  r instanceof ie.Name && e.assign((0, ie._)`${t}.props`, r), n instanceof ie.Name && e.assign((0, ie._)`${t}.items`, n);
}
function yp(e, t, r, n) {
  const { gen: i, schema: s, data: o, allErrors: a, opts: c, self: u } = e, { RULES: l } = u;
  if (s.$ref && (c.ignoreKeywordsWithRef || !(0, Ir.schemaHasRulesButRef)(s, l))) {
    i.block(() => O0(e, "$ref", l.all.$ref.definition));
    return;
  }
  c.jtd || yN(e, t), i.block(() => {
    for (const p of l.rules)
      f(p);
    f(l.post);
  });
  function f(p) {
    (0, Vf.shouldUseGroup)(s, p) && (p.type ? (i.if((0, Oa.checkDataType)(p.type, o, c.strictNumbers)), vp(e, p), t.length === 1 && t[0] === p.type && r && (i.else(), (0, Oa.reportTypeError)(e)), i.endIf()) : vp(e, p), a || i.if((0, ie._)`${ae.default.errors} === ${n || 0}`));
  }
}
function vp(e, t) {
  const { gen: r, schema: n, opts: { useDefaults: i } } = e;
  i && (0, rN.assignDefaults)(e, t.type), r.block(() => {
    for (const s of t.rules)
      (0, Vf.shouldUseRule)(n, s) && O0(e, s.keyword, s.definition, t.type);
  });
}
function yN(e, t) {
  e.schemaEnv.meta || !e.opts.strictTypes || (vN(e, t), e.opts.allowUnionTypes || $N(e, t), _N(e, e.dataTypes));
}
function vN(e, t) {
  if (t.length) {
    if (!e.dataTypes.length) {
      e.dataTypes = t;
      return;
    }
    t.forEach((r) => {
      R0(e.dataTypes, r) || qf(e, `type "${r}" not allowed by context "${e.dataTypes.join(",")}"`);
    }), EN(e, t);
  }
}
function $N(e, t) {
  t.length > 1 && !(t.length === 2 && t.includes("null")) && qf(e, "use allowUnionTypes to allow union type keyword");
}
function _N(e, t) {
  const r = e.self.RULES.all;
  for (const n in r) {
    const i = r[n];
    if (typeof i == "object" && (0, Vf.shouldUseRule)(e.schema, i)) {
      const { type: s } = i.definition;
      s.length && !s.some((o) => wN(t, o)) && qf(e, `missing type "${s.join(",")}" for keyword "${n}"`);
    }
  }
}
function wN(e, t) {
  return e.includes(t) || t === "number" && e.includes("integer");
}
function R0(e, t) {
  return e.includes(t) || t === "integer" && e.includes("number");
}
function EN(e, t) {
  const r = [];
  for (const n of e.dataTypes)
    R0(t, n) ? r.push(n) : t.includes("integer") && n === "number" && r.push("integer");
  e.dataTypes = r;
}
function qf(e, t) {
  const r = e.schemaEnv.baseId + e.errSchemaPath;
  t += ` at "${r}" (strictTypes)`, (0, Ir.checkStrictMode)(e, t, e.opts.strictTypes);
}
class N0 {
  constructor(t, r, n) {
    if ((0, ws.validateKeywordUsage)(t, r, n), this.gen = t.gen, this.allErrors = t.allErrors, this.keyword = n, this.data = t.data, this.schema = t.schema[n], this.$data = r.$data && t.opts.$data && this.schema && this.schema.$data, this.schemaValue = (0, Ir.schemaRefOrVal)(t, this.schema, n, this.$data), this.schemaType = r.schemaType, this.parentSchema = t.schema, this.params = {}, this.it = t, this.def = r, this.$data)
      this.schemaCode = t.gen.const("vSchema", A0(this.$data, t));
    else if (this.schemaCode = this.schemaValue, !(0, ws.validSchemaType)(this.schema, r.schemaType, r.allowUndefined))
      throw new Error(`${n} value must be ${JSON.stringify(r.schemaType)}`);
    ("code" in r ? r.trackErrors : r.errors !== !1) && (this.errsCount = t.gen.const("_errs", ae.default.errors));
  }
  result(t, r, n) {
    this.failResult((0, ie.not)(t), r, n);
  }
  failResult(t, r, n) {
    this.gen.if(t), n ? n() : this.error(), r ? (this.gen.else(), r(), this.allErrors && this.gen.endIf()) : this.allErrors ? this.gen.endIf() : this.gen.else();
  }
  pass(t, r) {
    this.failResult((0, ie.not)(t), void 0, r);
  }
  fail(t) {
    if (t === void 0) {
      this.error(), this.allErrors || this.gen.if(!1);
      return;
    }
    this.gen.if(t), this.error(), this.allErrors ? this.gen.endIf() : this.gen.else();
  }
  fail$data(t) {
    if (!this.$data)
      return this.fail(t);
    const { schemaCode: r } = this;
    this.fail((0, ie._)`${r} !== undefined && (${(0, ie.or)(this.invalid$data(), t)})`);
  }
  error(t, r, n) {
    if (r) {
      this.setParams(r), this._error(t, n), this.setParams({});
      return;
    }
    this._error(t, n);
  }
  _error(t, r) {
    (t ? ns.reportExtraError : ns.reportError)(this, this.def.error, r);
  }
  $dataError() {
    (0, ns.reportError)(this, this.def.$dataError || ns.keyword$DataError);
  }
  reset() {
    if (this.errsCount === void 0)
      throw new Error('add "trackErrors" to keyword definition');
    (0, ns.resetErrorsCount)(this.gen, this.errsCount);
  }
  ok(t) {
    this.allErrors || this.gen.if(t);
  }
  setParams(t, r) {
    r ? Object.assign(this.params, t) : this.params = t;
  }
  block$data(t, r, n = ie.nil) {
    this.gen.block(() => {
      this.check$data(t, n), r();
    });
  }
  check$data(t = ie.nil, r = ie.nil) {
    if (!this.$data)
      return;
    const { gen: n, schemaCode: i, schemaType: s, def: o } = this;
    n.if((0, ie.or)((0, ie._)`${i} === undefined`, r)), t !== ie.nil && n.assign(t, !0), (s.length || o.validateSchema) && (n.elseIf(this.invalid$data()), this.$dataError(), t !== ie.nil && n.assign(t, !1)), n.else();
  }
  invalid$data() {
    const { gen: t, schemaCode: r, schemaType: n, def: i, it: s } = this;
    return (0, ie.or)(o(), a());
    function o() {
      if (n.length) {
        if (!(r instanceof ie.Name))
          throw new Error("ajv implementation error");
        const c = Array.isArray(n) ? n : [n];
        return (0, ie._)`${(0, Oa.checkDataTypes)(c, r, s.opts.strictNumbers, Oa.DataType.Wrong)}`;
      }
      return ie.nil;
    }
    function a() {
      if (i.validateSchema) {
        const c = t.scopeValue("validate$data", { ref: i.validateSchema });
        return (0, ie._)`!${c}(${r})`;
      }
      return ie.nil;
    }
  }
  subschema(t, r) {
    const n = (0, Xc.getSubschema)(this.it, t);
    (0, Xc.extendSubschemaData)(n, this.it, t), (0, Xc.extendSubschemaMode)(n, t);
    const i = { ...this.it, ...n, items: void 0, props: void 0 };
    return lN(i, r), i;
  }
  mergeEvaluated(t, r) {
    const { it: n, gen: i } = this;
    n.opts.unevaluated && (n.props !== !0 && t.props !== void 0 && (n.props = Ir.mergeEvaluated.props(i, t.props, n.props, r)), n.items !== !0 && t.items !== void 0 && (n.items = Ir.mergeEvaluated.items(i, t.items, n.items, r)));
  }
  mergeValidEvaluated(t, r) {
    const { it: n, gen: i } = this;
    if (n.opts.unevaluated && (n.props !== !0 || n.items !== !0))
      return i.if(r, () => this.mergeEvaluated(t, ie.Name)), !0;
  }
}
er.KeywordCxt = N0;
function O0(e, t, r, n) {
  const i = new N0(e, r, t);
  "code" in r ? r.code(i, n) : i.$data && r.validate ? (0, ws.funcKeywordCode)(i, r) : "macro" in r ? (0, ws.macroKeywordCode)(i, r) : (r.compile || r.validate) && (0, ws.funcKeywordCode)(i, r);
}
const bN = /^\/(?:[^~]|~0|~1)*$/, SN = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;
function A0(e, { dataLevel: t, dataNames: r, dataPathArr: n }) {
  let i, s;
  if (e === "")
    return ae.default.rootData;
  if (e[0] === "/") {
    if (!bN.test(e))
      throw new Error(`Invalid JSON-pointer: ${e}`);
    i = e, s = ae.default.rootData;
  } else {
    const u = SN.exec(e);
    if (!u)
      throw new Error(`Invalid JSON-pointer: ${e}`);
    const l = +u[1];
    if (i = u[2], i === "#") {
      if (l >= t)
        throw new Error(c("property/index", l));
      return n[t - l];
    }
    if (l > t)
      throw new Error(c("data", l));
    if (s = r[t - l], !i)
      return s;
  }
  let o = s;
  const a = i.split("/");
  for (const u of a)
    u && (s = (0, ie._)`${s}${(0, ie.getProperty)((0, Ir.unescapeJsonPointer)(u))}`, o = (0, ie._)`${o} && ${s}`);
  return o;
  function c(u, l) {
    return `Cannot access ${u} ${l} levels up, current level is ${t}`;
  }
}
er.getData = A0;
var eo = {};
Object.defineProperty(eo, "__esModule", { value: !0 });
class PN extends Error {
  constructor(t) {
    super("validation failed"), this.errors = t, this.ajv = this.validation = !0;
  }
}
eo.default = PN;
var Ui = {};
Object.defineProperty(Ui, "__esModule", { value: !0 });
const Jc = tt;
class TN extends Error {
  constructor(t, r, n, i) {
    super(i || `can't resolve reference ${n} from id ${r}`), this.missingRef = (0, Jc.resolveUrl)(t, r, n), this.missingSchema = (0, Jc.normalizeId)((0, Jc.getFullPath)(t, this.missingRef));
  }
}
Ui.default = TN;
var Ot = {};
Object.defineProperty(Ot, "__esModule", { value: !0 });
Ot.resolveSchema = Ot.getCompilingSchema = Ot.resolveRef = Ot.compileSchema = Ot.SchemaEnv = void 0;
const zt = me, RN = eo, En = vr, Zt = tt, $p = te, NN = er;
class ic {
  constructor(t) {
    var r;
    this.refs = {}, this.dynamicAnchors = {};
    let n;
    typeof t.schema == "object" && (n = t.schema), this.schema = t.schema, this.schemaId = t.schemaId, this.root = t.root || this, this.baseId = (r = t.baseId) !== null && r !== void 0 ? r : (0, Zt.normalizeId)(n == null ? void 0 : n[t.schemaId || "$id"]), this.schemaPath = t.schemaPath, this.localRefs = t.localRefs, this.meta = t.meta, this.$async = n == null ? void 0 : n.$async, this.refs = {};
  }
}
Ot.SchemaEnv = ic;
function Bf(e) {
  const t = I0.call(this, e);
  if (t)
    return t;
  const r = (0, Zt.getFullPath)(this.opts.uriResolver, e.root.baseId), { es5: n, lines: i } = this.opts.code, { ownProperties: s } = this.opts, o = new zt.CodeGen(this.scope, { es5: n, lines: i, ownProperties: s });
  let a;
  e.$async && (a = o.scopeValue("Error", {
    ref: RN.default,
    code: (0, zt._)`require("ajv/dist/runtime/validation_error").default`
  }));
  const c = o.scopeName("validate");
  e.validateName = c;
  const u = {
    gen: o,
    allErrors: this.opts.allErrors,
    data: En.default.data,
    parentData: En.default.parentData,
    parentDataProperty: En.default.parentDataProperty,
    dataNames: [En.default.data],
    dataPathArr: [zt.nil],
    // TODO can its length be used as dataLevel if nil is removed?
    dataLevel: 0,
    dataTypes: [],
    definedProperties: /* @__PURE__ */ new Set(),
    topSchemaRef: o.scopeValue("schema", this.opts.code.source === !0 ? { ref: e.schema, code: (0, zt.stringify)(e.schema) } : { ref: e.schema }),
    validateName: c,
    ValidationError: a,
    schema: e.schema,
    schemaEnv: e,
    rootId: r,
    baseId: e.baseId || r,
    schemaPath: zt.nil,
    errSchemaPath: e.schemaPath || (this.opts.jtd ? "" : "#"),
    errorPath: (0, zt._)`""`,
    opts: this.opts,
    self: this
  };
  let l;
  try {
    this._compilations.add(e), (0, NN.validateFunctionCode)(u), o.optimize(this.opts.code.optimize);
    const f = o.toString();
    l = `${o.scopeRefs(En.default.scope)}return ${f}`, this.opts.code.process && (l = this.opts.code.process(l, e));
    const d = new Function(`${En.default.self}`, `${En.default.scope}`, l)(this, this.scope.get());
    if (this.scope.value(c, { ref: d }), d.errors = null, d.schema = e.schema, d.schemaEnv = e, e.$async && (d.$async = !0), this.opts.code.source === !0 && (d.source = { validateName: c, validateCode: f, scopeValues: o._values }), this.opts.unevaluated) {
      const { props: $, items: m } = u;
      d.evaluated = {
        props: $ instanceof zt.Name ? void 0 : $,
        items: m instanceof zt.Name ? void 0 : m,
        dynamicProps: $ instanceof zt.Name,
        dynamicItems: m instanceof zt.Name
      }, d.source && (d.source.evaluated = (0, zt.stringify)(d.evaluated));
    }
    return e.validate = d, e;
  } catch (f) {
    throw delete e.validate, delete e.validateName, l && this.logger.error("Error compiling schema, function code:", l), f;
  } finally {
    this._compilations.delete(e);
  }
}
Ot.compileSchema = Bf;
function ON(e, t, r) {
  var n;
  r = (0, Zt.resolveUrl)(this.opts.uriResolver, t, r);
  const i = e.refs[r];
  if (i)
    return i;
  let s = CN.call(this, e, r);
  if (s === void 0) {
    const o = (n = e.localRefs) === null || n === void 0 ? void 0 : n[r], { schemaId: a } = this.opts;
    o && (s = new ic({ schema: o, schemaId: a, root: e, baseId: t }));
  }
  if (s !== void 0)
    return e.refs[r] = AN.call(this, s);
}
Ot.resolveRef = ON;
function AN(e) {
  return (0, Zt.inlineRef)(e.schema, this.opts.inlineRefs) ? e.schema : e.validate ? e : Bf.call(this, e);
}
function I0(e) {
  for (const t of this._compilations)
    if (IN(t, e))
      return t;
}
Ot.getCompilingSchema = I0;
function IN(e, t) {
  return e.schema === t.schema && e.root === t.root && e.baseId === t.baseId;
}
function CN(e, t) {
  let r;
  for (; typeof (r = this.refs[t]) == "string"; )
    t = r;
  return r || this.schemas[t] || sc.call(this, e, t);
}
function sc(e, t) {
  const r = this.opts.uriResolver.parse(t), n = (0, Zt._getFullPath)(this.opts.uriResolver, r);
  let i = (0, Zt.getFullPath)(this.opts.uriResolver, e.baseId, void 0);
  if (Object.keys(e.schema).length > 0 && n === i)
    return Qc.call(this, r, e);
  const s = (0, Zt.normalizeId)(n), o = this.refs[s] || this.schemas[s];
  if (typeof o == "string") {
    const a = sc.call(this, e, o);
    return typeof (a == null ? void 0 : a.schema) != "object" ? void 0 : Qc.call(this, r, a);
  }
  if (typeof (o == null ? void 0 : o.schema) == "object") {
    if (o.validate || Bf.call(this, o), s === (0, Zt.normalizeId)(t)) {
      const { schema: a } = o, { schemaId: c } = this.opts, u = a[c];
      return u && (i = (0, Zt.resolveUrl)(this.opts.uriResolver, i, u)), new ic({ schema: a, schemaId: c, root: e, baseId: i });
    }
    return Qc.call(this, r, o);
  }
}
Ot.resolveSchema = sc;
const DN = /* @__PURE__ */ new Set([
  "properties",
  "patternProperties",
  "enum",
  "dependencies",
  "definitions"
]);
function Qc(e, { baseId: t, schema: r, root: n }) {
  var i;
  if (((i = e.fragment) === null || i === void 0 ? void 0 : i[0]) !== "/")
    return;
  for (const a of e.fragment.slice(1).split("/")) {
    if (typeof r == "boolean")
      return;
    const c = r[(0, $p.unescapeFragment)(a)];
    if (c === void 0)
      return;
    r = c;
    const u = typeof r == "object" && r[this.opts.schemaId];
    !DN.has(a) && u && (t = (0, Zt.resolveUrl)(this.opts.uriResolver, t, u));
  }
  let s;
  if (typeof r != "boolean" && r.$ref && !(0, $p.schemaHasRulesButRef)(r, this.RULES)) {
    const a = (0, Zt.resolveUrl)(this.opts.uriResolver, t, r.$ref);
    s = sc.call(this, n, a);
  }
  const { schemaId: o } = this.opts;
  if (s = s || new ic({ schema: r, schemaId: o, root: n, baseId: t }), s.schema !== s.root.schema)
    return s;
}
const kN = "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#", LN = "Meta-schema for $data reference (JSON AnySchema extension proposal)", FN = "object", jN = [
  "$data"
], UN = {
  $data: {
    type: "string",
    anyOf: [
      {
        format: "relative-json-pointer"
      },
      {
        format: "json-pointer"
      }
    ]
  }
}, MN = !1, xN = {
  $id: kN,
  description: LN,
  type: FN,
  required: jN,
  properties: UN,
  additionalProperties: MN
};
var Gf = {};
Object.defineProperty(Gf, "__esModule", { value: !0 });
const C0 = Vy;
C0.code = 'require("ajv/dist/runtime/uri").default';
Gf.default = C0;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.CodeGen = e.Name = e.nil = e.stringify = e.str = e._ = e.KeywordCxt = void 0;
  var t = er;
  Object.defineProperty(e, "KeywordCxt", { enumerable: !0, get: function() {
    return t.KeywordCxt;
  } });
  var r = me;
  Object.defineProperty(e, "_", { enumerable: !0, get: function() {
    return r._;
  } }), Object.defineProperty(e, "str", { enumerable: !0, get: function() {
    return r.str;
  } }), Object.defineProperty(e, "stringify", { enumerable: !0, get: function() {
    return r.stringify;
  } }), Object.defineProperty(e, "nil", { enumerable: !0, get: function() {
    return r.nil;
  } }), Object.defineProperty(e, "Name", { enumerable: !0, get: function() {
    return r.Name;
  } }), Object.defineProperty(e, "CodeGen", { enumerable: !0, get: function() {
    return r.CodeGen;
  } });
  const n = eo, i = Ui, s = Mn, o = Ot, a = me, c = tt, u = ze, l = te, f = xN, p = Gf, d = (O, b) => new RegExp(O, b);
  d.code = "new RegExp";
  const $ = ["removeAdditional", "useDefaults", "coerceTypes"], m = /* @__PURE__ */ new Set([
    "validate",
    "serialize",
    "parse",
    "wrapper",
    "root",
    "schema",
    "keyword",
    "pattern",
    "formats",
    "validate$data",
    "func",
    "obj",
    "Error"
  ]), w = {
    errorDataPath: "",
    format: "`validateFormats: false` can be used instead.",
    nullable: '"nullable" keyword is supported by default.',
    jsonPointers: "Deprecated jsPropertySyntax can be used instead.",
    extendRefs: "Deprecated ignoreKeywordsWithRef can be used instead.",
    missingRefs: "Pass empty schema with $id that should be ignored to ajv.addSchema.",
    processCode: "Use option `code: {process: (code, schemaEnv: object) => string}`",
    sourceCode: "Use option `code: {source: true}`",
    strictDefaults: "It is default now, see option `strict`.",
    strictKeywords: "It is default now, see option `strict`.",
    uniqueItems: '"uniqueItems" keyword is always validated.',
    unknownFormats: "Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` option).",
    cache: "Map is used as cache, schema object as key.",
    serialize: "Map is used as cache, schema object as key.",
    ajvErrors: "It is default now."
  }, g = {
    ignoreKeywordsWithRef: "",
    jsPropertySyntax: "",
    unicode: '"minLength"/"maxLength" account for unicode characters by default.'
  }, E = 200;
  function T(O) {
    var b, P, S, h, _, N, B, G, re, Z, F, v, y, I, A, J, ce, ve, $e, _e, we, Se, Te, qt, Ft;
    const Xe = O.strict, ht = (b = O.code) === null || b === void 0 ? void 0 : b.optimize, _r = ht === !0 || ht === void 0 ? 1 : ht || 0, Fr = (S = (P = O.code) === null || P === void 0 ? void 0 : P.regExp) !== null && S !== void 0 ? S : d, Tt = (h = O.uriResolver) !== null && h !== void 0 ? h : p.default;
    return {
      strictSchema: (N = (_ = O.strictSchema) !== null && _ !== void 0 ? _ : Xe) !== null && N !== void 0 ? N : !0,
      strictNumbers: (G = (B = O.strictNumbers) !== null && B !== void 0 ? B : Xe) !== null && G !== void 0 ? G : !0,
      strictTypes: (Z = (re = O.strictTypes) !== null && re !== void 0 ? re : Xe) !== null && Z !== void 0 ? Z : "log",
      strictTuples: (v = (F = O.strictTuples) !== null && F !== void 0 ? F : Xe) !== null && v !== void 0 ? v : "log",
      strictRequired: (I = (y = O.strictRequired) !== null && y !== void 0 ? y : Xe) !== null && I !== void 0 ? I : !1,
      code: O.code ? { ...O.code, optimize: _r, regExp: Fr } : { optimize: _r, regExp: Fr },
      loopRequired: (A = O.loopRequired) !== null && A !== void 0 ? A : E,
      loopEnum: (J = O.loopEnum) !== null && J !== void 0 ? J : E,
      meta: (ce = O.meta) !== null && ce !== void 0 ? ce : !0,
      messages: (ve = O.messages) !== null && ve !== void 0 ? ve : !0,
      inlineRefs: ($e = O.inlineRefs) !== null && $e !== void 0 ? $e : !0,
      schemaId: (_e = O.schemaId) !== null && _e !== void 0 ? _e : "$id",
      addUsedSchema: (we = O.addUsedSchema) !== null && we !== void 0 ? we : !0,
      validateSchema: (Se = O.validateSchema) !== null && Se !== void 0 ? Se : !0,
      validateFormats: (Te = O.validateFormats) !== null && Te !== void 0 ? Te : !0,
      unicodeRegExp: (qt = O.unicodeRegExp) !== null && qt !== void 0 ? qt : !0,
      int32range: (Ft = O.int32range) !== null && Ft !== void 0 ? Ft : !0,
      uriResolver: Tt
    };
  }
  class k {
    constructor(b = {}) {
      this.schemas = {}, this.refs = {}, this.formats = {}, this._compilations = /* @__PURE__ */ new Set(), this._loading = {}, this._cache = /* @__PURE__ */ new Map(), b = this.opts = { ...b, ...T(b) };
      const { es5: P, lines: S } = this.opts.code;
      this.scope = new a.ValueScope({ scope: {}, prefixes: m, es5: P, lines: S }), this.logger = K(b.logger);
      const h = b.validateFormats;
      b.validateFormats = !1, this.RULES = (0, s.getRules)(), M.call(this, w, b, "NOT SUPPORTED"), M.call(this, g, b, "DEPRECATED", "warn"), this._metaOpts = C.call(this), b.formats && oe.call(this), this._addVocabularies(), this._addDefaultMetaSchema(), b.keywords && Y.call(this, b.keywords), typeof b.meta == "object" && this.addMetaSchema(b.meta), X.call(this), b.validateFormats = h;
    }
    _addVocabularies() {
      this.addKeyword("$async");
    }
    _addDefaultMetaSchema() {
      const { $data: b, meta: P, schemaId: S } = this.opts;
      let h = f;
      S === "id" && (h = { ...f }, h.id = h.$id, delete h.$id), P && b && this.addMetaSchema(h, h[S], !1);
    }
    defaultMeta() {
      const { meta: b, schemaId: P } = this.opts;
      return this.opts.defaultMeta = typeof b == "object" ? b[P] || b : void 0;
    }
    validate(b, P) {
      let S;
      if (typeof b == "string") {
        if (S = this.getSchema(b), !S)
          throw new Error(`no schema with key or ref "${b}"`);
      } else
        S = this.compile(b);
      const h = S(P);
      return "$async" in S || (this.errors = S.errors), h;
    }
    compile(b, P) {
      const S = this._addSchema(b, P);
      return S.validate || this._compileSchemaEnv(S);
    }
    compileAsync(b, P) {
      if (typeof this.opts.loadSchema != "function")
        throw new Error("options.loadSchema should be a function");
      const { loadSchema: S } = this.opts;
      return h.call(this, b, P);
      async function h(Z, F) {
        await _.call(this, Z.$schema);
        const v = this._addSchema(Z, F);
        return v.validate || N.call(this, v);
      }
      async function _(Z) {
        Z && !this.getSchema(Z) && await h.call(this, { $ref: Z }, !0);
      }
      async function N(Z) {
        try {
          return this._compileSchemaEnv(Z);
        } catch (F) {
          if (!(F instanceof i.default))
            throw F;
          return B.call(this, F), await G.call(this, F.missingSchema), N.call(this, Z);
        }
      }
      function B({ missingSchema: Z, missingRef: F }) {
        if (this.refs[Z])
          throw new Error(`AnySchema ${Z} is loaded but ${F} cannot be resolved`);
      }
      async function G(Z) {
        const F = await re.call(this, Z);
        this.refs[Z] || await _.call(this, F.$schema), this.refs[Z] || this.addSchema(F, Z, P);
      }
      async function re(Z) {
        const F = this._loading[Z];
        if (F)
          return F;
        try {
          return await (this._loading[Z] = S(Z));
        } finally {
          delete this._loading[Z];
        }
      }
    }
    // Adds schema to the instance
    addSchema(b, P, S, h = this.opts.validateSchema) {
      if (Array.isArray(b)) {
        for (const N of b)
          this.addSchema(N, void 0, S, h);
        return this;
      }
      let _;
      if (typeof b == "object") {
        const { schemaId: N } = this.opts;
        if (_ = b[N], _ !== void 0 && typeof _ != "string")
          throw new Error(`schema ${N} must be string`);
      }
      return P = (0, c.normalizeId)(P || _), this._checkUnique(P), this.schemas[P] = this._addSchema(b, S, P, h, !0), this;
    }
    // Add schema that will be used to validate other schemas
    // options in META_IGNORE_OPTIONS are alway set to false
    addMetaSchema(b, P, S = this.opts.validateSchema) {
      return this.addSchema(b, P, !0, S), this;
    }
    //  Validate schema against its meta-schema
    validateSchema(b, P) {
      if (typeof b == "boolean")
        return !0;
      let S;
      if (S = b.$schema, S !== void 0 && typeof S != "string")
        throw new Error("$schema must be a string");
      if (S = S || this.opts.defaultMeta || this.defaultMeta(), !S)
        return this.logger.warn("meta-schema not available"), this.errors = null, !0;
      const h = this.validate(S, b);
      if (!h && P) {
        const _ = "schema is invalid: " + this.errorsText();
        if (this.opts.validateSchema === "log")
          this.logger.error(_);
        else
          throw new Error(_);
      }
      return h;
    }
    // Get compiled schema by `key` or `ref`.
    // (`key` that was passed to `addSchema` or full schema reference - `schema.$id` or resolved id)
    getSchema(b) {
      let P;
      for (; typeof (P = W.call(this, b)) == "string"; )
        b = P;
      if (P === void 0) {
        const { schemaId: S } = this.opts, h = new o.SchemaEnv({ schema: {}, schemaId: S });
        if (P = o.resolveSchema.call(this, h, b), !P)
          return;
        this.refs[b] = P;
      }
      return P.validate || this._compileSchemaEnv(P);
    }
    // Remove cached schema(s).
    // If no parameter is passed all schemas but meta-schemas are removed.
    // If RegExp is passed all schemas with key/id matching pattern but meta-schemas are removed.
    // Even if schema is referenced by other schemas it still can be removed as other schemas have local references.
    removeSchema(b) {
      if (b instanceof RegExp)
        return this._removeAllSchemas(this.schemas, b), this._removeAllSchemas(this.refs, b), this;
      switch (typeof b) {
        case "undefined":
          return this._removeAllSchemas(this.schemas), this._removeAllSchemas(this.refs), this._cache.clear(), this;
        case "string": {
          const P = W.call(this, b);
          return typeof P == "object" && this._cache.delete(P.schema), delete this.schemas[b], delete this.refs[b], this;
        }
        case "object": {
          const P = b;
          this._cache.delete(P);
          let S = b[this.opts.schemaId];
          return S && (S = (0, c.normalizeId)(S), delete this.schemas[S], delete this.refs[S]), this;
        }
        default:
          throw new Error("ajv.removeSchema: invalid parameter");
      }
    }
    // add "vocabulary" - a collection of keywords
    addVocabulary(b) {
      for (const P of b)
        this.addKeyword(P);
      return this;
    }
    addKeyword(b, P) {
      let S;
      if (typeof b == "string")
        S = b, typeof P == "object" && (this.logger.warn("these parameters are deprecated, see docs for addKeyword"), P.keyword = S);
      else if (typeof b == "object" && P === void 0) {
        if (P = b, S = P.keyword, Array.isArray(S) && !S.length)
          throw new Error("addKeywords: keyword must be string or non-empty array");
      } else
        throw new Error("invalid addKeywords parameters");
      if (D.call(this, S, P), !P)
        return (0, l.eachItem)(S, (_) => L.call(this, _)), this;
      U.call(this, P);
      const h = {
        ...P,
        type: (0, u.getJSONTypes)(P.type),
        schemaType: (0, u.getJSONTypes)(P.schemaType)
      };
      return (0, l.eachItem)(S, h.type.length === 0 ? (_) => L.call(this, _, h) : (_) => h.type.forEach((N) => L.call(this, _, h, N))), this;
    }
    getKeyword(b) {
      const P = this.RULES.all[b];
      return typeof P == "object" ? P.definition : !!P;
    }
    // Remove keyword
    removeKeyword(b) {
      const { RULES: P } = this;
      delete P.keywords[b], delete P.all[b];
      for (const S of P.rules) {
        const h = S.rules.findIndex((_) => _.keyword === b);
        h >= 0 && S.rules.splice(h, 1);
      }
      return this;
    }
    // Add format
    addFormat(b, P) {
      return typeof P == "string" && (P = new RegExp(P)), this.formats[b] = P, this;
    }
    errorsText(b = this.errors, { separator: P = ", ", dataVar: S = "data" } = {}) {
      return !b || b.length === 0 ? "No errors" : b.map((h) => `${S}${h.instancePath} ${h.message}`).reduce((h, _) => h + P + _);
    }
    $dataMetaSchema(b, P) {
      const S = this.RULES.all;
      b = JSON.parse(JSON.stringify(b));
      for (const h of P) {
        const _ = h.split("/").slice(1);
        let N = b;
        for (const B of _)
          N = N[B];
        for (const B in S) {
          const G = S[B];
          if (typeof G != "object")
            continue;
          const { $data: re } = G.definition, Z = N[B];
          re && Z && (N[B] = x(Z));
        }
      }
      return b;
    }
    _removeAllSchemas(b, P) {
      for (const S in b) {
        const h = b[S];
        (!P || P.test(S)) && (typeof h == "string" ? delete b[S] : h && !h.meta && (this._cache.delete(h.schema), delete b[S]));
      }
    }
    _addSchema(b, P, S, h = this.opts.validateSchema, _ = this.opts.addUsedSchema) {
      let N;
      const { schemaId: B } = this.opts;
      if (typeof b == "object")
        N = b[B];
      else {
        if (this.opts.jtd)
          throw new Error("schema must be object");
        if (typeof b != "boolean")
          throw new Error("schema must be object or boolean");
      }
      let G = this._cache.get(b);
      if (G !== void 0)
        return G;
      S = (0, c.normalizeId)(N || S);
      const re = c.getSchemaRefs.call(this, b, S);
      return G = new o.SchemaEnv({ schema: b, schemaId: B, meta: P, baseId: S, localRefs: re }), this._cache.set(G.schema, G), _ && !S.startsWith("#") && (S && this._checkUnique(S), this.refs[S] = G), h && this.validateSchema(b, !0), G;
    }
    _checkUnique(b) {
      if (this.schemas[b] || this.refs[b])
        throw new Error(`schema with key or id "${b}" already exists`);
    }
    _compileSchemaEnv(b) {
      if (b.meta ? this._compileMetaSchema(b) : o.compileSchema.call(this, b), !b.validate)
        throw new Error("ajv implementation error");
      return b.validate;
    }
    _compileMetaSchema(b) {
      const P = this.opts;
      this.opts = this._metaOpts;
      try {
        o.compileSchema.call(this, b);
      } finally {
        this.opts = P;
      }
    }
  }
  k.ValidationError = n.default, k.MissingRefError = i.default, e.default = k;
  function M(O, b, P, S = "error") {
    for (const h in O) {
      const _ = h;
      _ in b && this.logger[S](`${P}: option ${h}. ${O[_]}`);
    }
  }
  function W(O) {
    return O = (0, c.normalizeId)(O), this.schemas[O] || this.refs[O];
  }
  function X() {
    const O = this.opts.schemas;
    if (O)
      if (Array.isArray(O))
        this.addSchema(O);
      else
        for (const b in O)
          this.addSchema(O[b], b);
  }
  function oe() {
    for (const O in this.opts.formats) {
      const b = this.opts.formats[O];
      b && this.addFormat(O, b);
    }
  }
  function Y(O) {
    if (Array.isArray(O)) {
      this.addVocabulary(O);
      return;
    }
    this.logger.warn("keywords option as map is deprecated, pass array");
    for (const b in O) {
      const P = O[b];
      P.keyword || (P.keyword = b), this.addKeyword(P);
    }
  }
  function C() {
    const O = { ...this.opts };
    for (const b of $)
      delete O[b];
    return O;
  }
  const z = { log() {
  }, warn() {
  }, error() {
  } };
  function K(O) {
    if (O === !1)
      return z;
    if (O === void 0)
      return console;
    if (O.log && O.warn && O.error)
      return O;
    throw new Error("logger must implement log, warn and error methods");
  }
  const ee = /^[a-z_$][a-z0-9_$:-]*$/i;
  function D(O, b) {
    const { RULES: P } = this;
    if ((0, l.eachItem)(O, (S) => {
      if (P.keywords[S])
        throw new Error(`Keyword ${S} is already defined`);
      if (!ee.test(S))
        throw new Error(`Keyword ${S} has invalid name`);
    }), !!b && b.$data && !("code" in b || "validate" in b))
      throw new Error('$data keyword must have "code" or "validate" function');
  }
  function L(O, b, P) {
    var S;
    const h = b == null ? void 0 : b.post;
    if (P && h)
      throw new Error('keyword with "post" flag cannot have "type"');
    const { RULES: _ } = this;
    let N = h ? _.post : _.rules.find(({ type: G }) => G === P);
    if (N || (N = { type: P, rules: [] }, _.rules.push(N)), _.keywords[O] = !0, !b)
      return;
    const B = {
      keyword: O,
      definition: {
        ...b,
        type: (0, u.getJSONTypes)(b.type),
        schemaType: (0, u.getJSONTypes)(b.schemaType)
      }
    };
    b.before ? V.call(this, N, B, b.before) : N.rules.push(B), _.all[O] = B, (S = b.implements) === null || S === void 0 || S.forEach((G) => this.addKeyword(G));
  }
  function V(O, b, P) {
    const S = O.rules.findIndex((h) => h.keyword === P);
    S >= 0 ? O.rules.splice(S, 0, b) : (O.rules.push(b), this.logger.warn(`rule ${P} is not defined`));
  }
  function U(O) {
    let { metaSchema: b } = O;
    b !== void 0 && (O.$data && this.opts.$data && (b = x(b)), O.validateSchema = this.compile(b, !0));
  }
  const q = {
    $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
  };
  function x(O) {
    return { anyOf: [O, q] };
  }
})(e0);
var Hf = {}, zf = {}, Wf = {};
Object.defineProperty(Wf, "__esModule", { value: !0 });
const VN = {
  keyword: "id",
  code() {
    throw new Error('NOT SUPPORTED: keyword "id", use "$id" for schema ID');
  }
};
Wf.default = VN;
var xn = {};
Object.defineProperty(xn, "__esModule", { value: !0 });
xn.callRef = xn.getValidate = void 0;
const qN = Ui, _p = ye, Nt = me, Xn = vr, wp = Ot, Ao = te, BN = {
  keyword: "$ref",
  schemaType: "string",
  code(e) {
    const { gen: t, schema: r, it: n } = e, { baseId: i, schemaEnv: s, validateName: o, opts: a, self: c } = n, { root: u } = s;
    if ((r === "#" || r === "#/") && i === u.baseId)
      return f();
    const l = wp.resolveRef.call(c, u, i, r);
    if (l === void 0)
      throw new qN.default(n.opts.uriResolver, i, r);
    if (l instanceof wp.SchemaEnv)
      return p(l);
    return d(l);
    function f() {
      if (s === u)
        return fa(e, o, s, s.$async);
      const $ = t.scopeValue("root", { ref: u });
      return fa(e, (0, Nt._)`${$}.validate`, u, u.$async);
    }
    function p($) {
      const m = D0(e, $);
      fa(e, m, $, $.$async);
    }
    function d($) {
      const m = t.scopeValue("schema", a.code.source === !0 ? { ref: $, code: (0, Nt.stringify)($) } : { ref: $ }), w = t.name("valid"), g = e.subschema({
        schema: $,
        dataTypes: [],
        schemaPath: Nt.nil,
        topSchemaRef: m,
        errSchemaPath: r
      }, w);
      e.mergeEvaluated(g), e.ok(w);
    }
  }
};
function D0(e, t) {
  const { gen: r } = e;
  return t.validate ? r.scopeValue("validate", { ref: t.validate }) : (0, Nt._)`${r.scopeValue("wrapper", { ref: t })}.validate`;
}
xn.getValidate = D0;
function fa(e, t, r, n) {
  const { gen: i, it: s } = e, { allErrors: o, schemaEnv: a, opts: c } = s, u = c.passContext ? Xn.default.this : Nt.nil;
  n ? l() : f();
  function l() {
    if (!a.$async)
      throw new Error("async schema referenced by sync schema");
    const $ = i.let("valid");
    i.try(() => {
      i.code((0, Nt._)`await ${(0, _p.callValidateCode)(e, t, u)}`), d(t), o || i.assign($, !0);
    }, (m) => {
      i.if((0, Nt._)`!(${m} instanceof ${s.ValidationError})`, () => i.throw(m)), p(m), o || i.assign($, !1);
    }), e.ok($);
  }
  function f() {
    e.result((0, _p.callValidateCode)(e, t, u), () => d(t), () => p(t));
  }
  function p($) {
    const m = (0, Nt._)`${$}.errors`;
    i.assign(Xn.default.vErrors, (0, Nt._)`${Xn.default.vErrors} === null ? ${m} : ${Xn.default.vErrors}.concat(${m})`), i.assign(Xn.default.errors, (0, Nt._)`${Xn.default.vErrors}.length`);
  }
  function d($) {
    var m;
    if (!s.opts.unevaluated)
      return;
    const w = (m = r == null ? void 0 : r.validate) === null || m === void 0 ? void 0 : m.evaluated;
    if (s.props !== !0)
      if (w && !w.dynamicProps)
        w.props !== void 0 && (s.props = Ao.mergeEvaluated.props(i, w.props, s.props));
      else {
        const g = i.var("props", (0, Nt._)`${$}.evaluated.props`);
        s.props = Ao.mergeEvaluated.props(i, g, s.props, Nt.Name);
      }
    if (s.items !== !0)
      if (w && !w.dynamicItems)
        w.items !== void 0 && (s.items = Ao.mergeEvaluated.items(i, w.items, s.items));
      else {
        const g = i.var("items", (0, Nt._)`${$}.evaluated.items`);
        s.items = Ao.mergeEvaluated.items(i, g, s.items, Nt.Name);
      }
  }
}
xn.callRef = fa;
xn.default = BN;
Object.defineProperty(zf, "__esModule", { value: !0 });
const GN = Wf, HN = xn, zN = [
  "$schema",
  "$id",
  "$defs",
  "$vocabulary",
  { keyword: "$comment" },
  "definitions",
  GN.default,
  HN.default
];
zf.default = zN;
var Kf = {}, Yf = {};
Object.defineProperty(Yf, "__esModule", { value: !0 });
const Aa = me, zr = Aa.operators, Ia = {
  maximum: { okStr: "<=", ok: zr.LTE, fail: zr.GT },
  minimum: { okStr: ">=", ok: zr.GTE, fail: zr.LT },
  exclusiveMaximum: { okStr: "<", ok: zr.LT, fail: zr.GTE },
  exclusiveMinimum: { okStr: ">", ok: zr.GT, fail: zr.LTE }
}, WN = {
  message: ({ keyword: e, schemaCode: t }) => (0, Aa.str)`must be ${Ia[e].okStr} ${t}`,
  params: ({ keyword: e, schemaCode: t }) => (0, Aa._)`{comparison: ${Ia[e].okStr}, limit: ${t}}`
}, KN = {
  keyword: Object.keys(Ia),
  type: "number",
  schemaType: "number",
  $data: !0,
  error: WN,
  code(e) {
    const { keyword: t, data: r, schemaCode: n } = e;
    e.fail$data((0, Aa._)`${r} ${Ia[t].fail} ${n} || isNaN(${r})`);
  }
};
Yf.default = KN;
var Xf = {};
Object.defineProperty(Xf, "__esModule", { value: !0 });
const Es = me, YN = {
  message: ({ schemaCode: e }) => (0, Es.str)`must be multiple of ${e}`,
  params: ({ schemaCode: e }) => (0, Es._)`{multipleOf: ${e}}`
}, XN = {
  keyword: "multipleOf",
  type: "number",
  schemaType: "number",
  $data: !0,
  error: YN,
  code(e) {
    const { gen: t, data: r, schemaCode: n, it: i } = e, s = i.opts.multipleOfPrecision, o = t.let("res"), a = s ? (0, Es._)`Math.abs(Math.round(${o}) - ${o}) > 1e-${s}` : (0, Es._)`${o} !== parseInt(${o})`;
    e.fail$data((0, Es._)`(${n} === 0 || (${o} = ${r}/${n}, ${a}))`);
  }
};
Xf.default = XN;
var Jf = {}, Qf = {};
Object.defineProperty(Qf, "__esModule", { value: !0 });
function k0(e) {
  const t = e.length;
  let r = 0, n = 0, i;
  for (; n < t; )
    r++, i = e.charCodeAt(n++), i >= 55296 && i <= 56319 && n < t && (i = e.charCodeAt(n), (i & 64512) === 56320 && n++);
  return r;
}
Qf.default = k0;
k0.code = 'require("ajv/dist/runtime/ucs2length").default';
Object.defineProperty(Jf, "__esModule", { value: !0 });
const An = me, JN = te, QN = Qf, ZN = {
  message({ keyword: e, schemaCode: t }) {
    const r = e === "maxLength" ? "more" : "fewer";
    return (0, An.str)`must NOT have ${r} than ${t} characters`;
  },
  params: ({ schemaCode: e }) => (0, An._)`{limit: ${e}}`
}, eO = {
  keyword: ["maxLength", "minLength"],
  type: "string",
  schemaType: "number",
  $data: !0,
  error: ZN,
  code(e) {
    const { keyword: t, data: r, schemaCode: n, it: i } = e, s = t === "maxLength" ? An.operators.GT : An.operators.LT, o = i.opts.unicode === !1 ? (0, An._)`${r}.length` : (0, An._)`${(0, JN.useFunc)(e.gen, QN.default)}(${r})`;
    e.fail$data((0, An._)`${o} ${s} ${n}`);
  }
};
Jf.default = eO;
var Zf = {};
Object.defineProperty(Zf, "__esModule", { value: !0 });
const tO = ye, rO = te, hi = me, nO = {
  message: ({ schemaCode: e }) => (0, hi.str)`must match pattern "${e}"`,
  params: ({ schemaCode: e }) => (0, hi._)`{pattern: ${e}}`
}, iO = {
  keyword: "pattern",
  type: "string",
  schemaType: "string",
  $data: !0,
  error: nO,
  code(e) {
    const { gen: t, data: r, $data: n, schema: i, schemaCode: s, it: o } = e, a = o.opts.unicodeRegExp ? "u" : "";
    if (n) {
      const { regExp: c } = o.opts.code, u = c.code === "new RegExp" ? (0, hi._)`new RegExp` : (0, rO.useFunc)(t, c), l = t.let("valid");
      t.try(() => t.assign(l, (0, hi._)`${u}(${s}, ${a}).test(${r})`), () => t.assign(l, !1)), e.fail$data((0, hi._)`!${l}`);
    } else {
      const c = (0, tO.usePattern)(e, i);
      e.fail$data((0, hi._)`!${c}.test(${r})`);
    }
  }
};
Zf.default = iO;
var ed = {};
Object.defineProperty(ed, "__esModule", { value: !0 });
const bs = me, sO = {
  message({ keyword: e, schemaCode: t }) {
    const r = e === "maxProperties" ? "more" : "fewer";
    return (0, bs.str)`must NOT have ${r} than ${t} properties`;
  },
  params: ({ schemaCode: e }) => (0, bs._)`{limit: ${e}}`
}, oO = {
  keyword: ["maxProperties", "minProperties"],
  type: "object",
  schemaType: "number",
  $data: !0,
  error: sO,
  code(e) {
    const { keyword: t, data: r, schemaCode: n } = e, i = t === "maxProperties" ? bs.operators.GT : bs.operators.LT;
    e.fail$data((0, bs._)`Object.keys(${r}).length ${i} ${n}`);
  }
};
ed.default = oO;
var td = {};
Object.defineProperty(td, "__esModule", { value: !0 });
const is = ye, Ss = me, aO = te, cO = {
  message: ({ params: { missingProperty: e } }) => (0, Ss.str)`must have required property '${e}'`,
  params: ({ params: { missingProperty: e } }) => (0, Ss._)`{missingProperty: ${e}}`
}, lO = {
  keyword: "required",
  type: "object",
  schemaType: "array",
  $data: !0,
  error: cO,
  code(e) {
    const { gen: t, schema: r, schemaCode: n, data: i, $data: s, it: o } = e, { opts: a } = o;
    if (!s && r.length === 0)
      return;
    const c = r.length >= a.loopRequired;
    if (o.allErrors ? u() : l(), a.strictRequired) {
      const d = e.parentSchema.properties, { definedProperties: $ } = e.it;
      for (const m of r)
        if ((d == null ? void 0 : d[m]) === void 0 && !$.has(m)) {
          const w = o.schemaEnv.baseId + o.errSchemaPath, g = `required property "${m}" is not defined at "${w}" (strictRequired)`;
          (0, aO.checkStrictMode)(o, g, o.opts.strictRequired);
        }
    }
    function u() {
      if (c || s)
        e.block$data(Ss.nil, f);
      else
        for (const d of r)
          (0, is.checkReportMissingProp)(e, d);
    }
    function l() {
      const d = t.let("missing");
      if (c || s) {
        const $ = t.let("valid", !0);
        e.block$data($, () => p(d, $)), e.ok($);
      } else
        t.if((0, is.checkMissingProp)(e, r, d)), (0, is.reportMissingProp)(e, d), t.else();
    }
    function f() {
      t.forOf("prop", n, (d) => {
        e.setParams({ missingProperty: d }), t.if((0, is.noPropertyInData)(t, i, d, a.ownProperties), () => e.error());
      });
    }
    function p(d, $) {
      e.setParams({ missingProperty: d }), t.forOf(d, n, () => {
        t.assign($, (0, is.propertyInData)(t, i, d, a.ownProperties)), t.if((0, Ss.not)($), () => {
          e.error(), t.break();
        });
      }, Ss.nil);
    }
  }
};
td.default = lO;
var rd = {};
Object.defineProperty(rd, "__esModule", { value: !0 });
const Ps = me, uO = {
  message({ keyword: e, schemaCode: t }) {
    const r = e === "maxItems" ? "more" : "fewer";
    return (0, Ps.str)`must NOT have ${r} than ${t} items`;
  },
  params: ({ schemaCode: e }) => (0, Ps._)`{limit: ${e}}`
}, fO = {
  keyword: ["maxItems", "minItems"],
  type: "array",
  schemaType: "number",
  $data: !0,
  error: uO,
  code(e) {
    const { keyword: t, data: r, schemaCode: n } = e, i = t === "maxItems" ? Ps.operators.GT : Ps.operators.LT;
    e.fail$data((0, Ps._)`${r}.length ${i} ${n}`);
  }
};
rd.default = fO;
var nd = {}, to = {};
Object.defineProperty(to, "__esModule", { value: !0 });
const L0 = Ya;
L0.code = 'require("ajv/dist/runtime/equal").default';
to.default = L0;
Object.defineProperty(nd, "__esModule", { value: !0 });
const Zc = ze, Ze = me, dO = te, hO = to, pO = {
  message: ({ params: { i: e, j: t } }) => (0, Ze.str)`must NOT have duplicate items (items ## ${t} and ${e} are identical)`,
  params: ({ params: { i: e, j: t } }) => (0, Ze._)`{i: ${e}, j: ${t}}`
}, mO = {
  keyword: "uniqueItems",
  type: "array",
  schemaType: "boolean",
  $data: !0,
  error: pO,
  code(e) {
    const { gen: t, data: r, $data: n, schema: i, parentSchema: s, schemaCode: o, it: a } = e;
    if (!n && !i)
      return;
    const c = t.let("valid"), u = s.items ? (0, Zc.getSchemaTypes)(s.items) : [];
    e.block$data(c, l, (0, Ze._)`${o} === false`), e.ok(c);
    function l() {
      const $ = t.let("i", (0, Ze._)`${r}.length`), m = t.let("j");
      e.setParams({ i: $, j: m }), t.assign(c, !0), t.if((0, Ze._)`${$} > 1`, () => (f() ? p : d)($, m));
    }
    function f() {
      return u.length > 0 && !u.some(($) => $ === "object" || $ === "array");
    }
    function p($, m) {
      const w = t.name("item"), g = (0, Zc.checkDataTypes)(u, w, a.opts.strictNumbers, Zc.DataType.Wrong), E = t.const("indices", (0, Ze._)`{}`);
      t.for((0, Ze._)`;${$}--;`, () => {
        t.let(w, (0, Ze._)`${r}[${$}]`), t.if(g, (0, Ze._)`continue`), u.length > 1 && t.if((0, Ze._)`typeof ${w} == "string"`, (0, Ze._)`${w} += "_"`), t.if((0, Ze._)`typeof ${E}[${w}] == "number"`, () => {
          t.assign(m, (0, Ze._)`${E}[${w}]`), e.error(), t.assign(c, !1).break();
        }).code((0, Ze._)`${E}[${w}] = ${$}`);
      });
    }
    function d($, m) {
      const w = (0, dO.useFunc)(t, hO.default), g = t.name("outer");
      t.label(g).for((0, Ze._)`;${$}--;`, () => t.for((0, Ze._)`${m} = ${$}; ${m}--;`, () => t.if((0, Ze._)`${w}(${r}[${$}], ${r}[${m}])`, () => {
        e.error(), t.assign(c, !1).break(g);
      })));
    }
  }
};
nd.default = mO;
var id = {};
Object.defineProperty(id, "__esModule", { value: !0 });
const cu = me, gO = te, yO = to, vO = {
  message: "must be equal to constant",
  params: ({ schemaCode: e }) => (0, cu._)`{allowedValue: ${e}}`
}, $O = {
  keyword: "const",
  $data: !0,
  error: vO,
  code(e) {
    const { gen: t, data: r, $data: n, schemaCode: i, schema: s } = e;
    n || s && typeof s == "object" ? e.fail$data((0, cu._)`!${(0, gO.useFunc)(t, yO.default)}(${r}, ${i})`) : e.fail((0, cu._)`${s} !== ${r}`);
  }
};
id.default = $O;
var sd = {};
Object.defineProperty(sd, "__esModule", { value: !0 });
const ps = me, _O = te, wO = to, EO = {
  message: "must be equal to one of the allowed values",
  params: ({ schemaCode: e }) => (0, ps._)`{allowedValues: ${e}}`
}, bO = {
  keyword: "enum",
  schemaType: "array",
  $data: !0,
  error: EO,
  code(e) {
    const { gen: t, data: r, $data: n, schema: i, schemaCode: s, it: o } = e;
    if (!n && i.length === 0)
      throw new Error("enum must have non-empty array");
    const a = i.length >= o.opts.loopEnum;
    let c;
    const u = () => c ?? (c = (0, _O.useFunc)(t, wO.default));
    let l;
    if (a || n)
      l = t.let("valid"), e.block$data(l, f);
    else {
      if (!Array.isArray(i))
        throw new Error("ajv implementation error");
      const d = t.const("vSchema", s);
      l = (0, ps.or)(...i.map(($, m) => p(d, m)));
    }
    e.pass(l);
    function f() {
      t.assign(l, !1), t.forOf("v", s, (d) => t.if((0, ps._)`${u()}(${r}, ${d})`, () => t.assign(l, !0).break()));
    }
    function p(d, $) {
      const m = i[$];
      return typeof m == "object" && m !== null ? (0, ps._)`${u()}(${r}, ${d}[${$}])` : (0, ps._)`${r} === ${m}`;
    }
  }
};
sd.default = bO;
Object.defineProperty(Kf, "__esModule", { value: !0 });
const SO = Yf, PO = Xf, TO = Jf, RO = Zf, NO = ed, OO = td, AO = rd, IO = nd, CO = id, DO = sd, kO = [
  // number
  SO.default,
  PO.default,
  // string
  TO.default,
  RO.default,
  // object
  NO.default,
  OO.default,
  // array
  AO.default,
  IO.default,
  // any
  { keyword: "type", schemaType: ["string", "array"] },
  { keyword: "nullable", schemaType: "boolean" },
  CO.default,
  DO.default
];
Kf.default = kO;
var od = {}, Mi = {};
Object.defineProperty(Mi, "__esModule", { value: !0 });
Mi.validateAdditionalItems = void 0;
const In = me, lu = te, LO = {
  message: ({ params: { len: e } }) => (0, In.str)`must NOT have more than ${e} items`,
  params: ({ params: { len: e } }) => (0, In._)`{limit: ${e}}`
}, FO = {
  keyword: "additionalItems",
  type: "array",
  schemaType: ["boolean", "object"],
  before: "uniqueItems",
  error: LO,
  code(e) {
    const { parentSchema: t, it: r } = e, { items: n } = t;
    if (!Array.isArray(n)) {
      (0, lu.checkStrictMode)(r, '"additionalItems" is ignored when "items" is not an array of schemas');
      return;
    }
    F0(e, n);
  }
};
function F0(e, t) {
  const { gen: r, schema: n, data: i, keyword: s, it: o } = e;
  o.items = !0;
  const a = r.const("len", (0, In._)`${i}.length`);
  if (n === !1)
    e.setParams({ len: t.length }), e.pass((0, In._)`${a} <= ${t.length}`);
  else if (typeof n == "object" && !(0, lu.alwaysValidSchema)(o, n)) {
    const u = r.var("valid", (0, In._)`${a} <= ${t.length}`);
    r.if((0, In.not)(u), () => c(u)), e.ok(u);
  }
  function c(u) {
    r.forRange("i", t.length, a, (l) => {
      e.subschema({ keyword: s, dataProp: l, dataPropType: lu.Type.Num }, u), o.allErrors || r.if((0, In.not)(u), () => r.break());
    });
  }
}
Mi.validateAdditionalItems = F0;
Mi.default = FO;
var ad = {}, xi = {};
Object.defineProperty(xi, "__esModule", { value: !0 });
xi.validateTuple = void 0;
const Ep = me, da = te, jO = ye, UO = {
  keyword: "items",
  type: "array",
  schemaType: ["object", "array", "boolean"],
  before: "uniqueItems",
  code(e) {
    const { schema: t, it: r } = e;
    if (Array.isArray(t))
      return j0(e, "additionalItems", t);
    r.items = !0, !(0, da.alwaysValidSchema)(r, t) && e.ok((0, jO.validateArray)(e));
  }
};
function j0(e, t, r = e.schema) {
  const { gen: n, parentSchema: i, data: s, keyword: o, it: a } = e;
  l(i), a.opts.unevaluated && r.length && a.items !== !0 && (a.items = da.mergeEvaluated.items(n, r.length, a.items));
  const c = n.name("valid"), u = n.const("len", (0, Ep._)`${s}.length`);
  r.forEach((f, p) => {
    (0, da.alwaysValidSchema)(a, f) || (n.if((0, Ep._)`${u} > ${p}`, () => e.subschema({
      keyword: o,
      schemaProp: p,
      dataProp: p
    }, c)), e.ok(c));
  });
  function l(f) {
    const { opts: p, errSchemaPath: d } = a, $ = r.length, m = $ === f.minItems && ($ === f.maxItems || f[t] === !1);
    if (p.strictTuples && !m) {
      const w = `"${o}" is ${$}-tuple, but minItems or maxItems/${t} are not specified or different at path "${d}"`;
      (0, da.checkStrictMode)(a, w, p.strictTuples);
    }
  }
}
xi.validateTuple = j0;
xi.default = UO;
Object.defineProperty(ad, "__esModule", { value: !0 });
const MO = xi, xO = {
  keyword: "prefixItems",
  type: "array",
  schemaType: ["array"],
  before: "uniqueItems",
  code: (e) => (0, MO.validateTuple)(e, "items")
};
ad.default = xO;
var cd = {};
Object.defineProperty(cd, "__esModule", { value: !0 });
const bp = me, VO = te, qO = ye, BO = Mi, GO = {
  message: ({ params: { len: e } }) => (0, bp.str)`must NOT have more than ${e} items`,
  params: ({ params: { len: e } }) => (0, bp._)`{limit: ${e}}`
}, HO = {
  keyword: "items",
  type: "array",
  schemaType: ["object", "boolean"],
  before: "uniqueItems",
  error: GO,
  code(e) {
    const { schema: t, parentSchema: r, it: n } = e, { prefixItems: i } = r;
    n.items = !0, !(0, VO.alwaysValidSchema)(n, t) && (i ? (0, BO.validateAdditionalItems)(e, i) : e.ok((0, qO.validateArray)(e)));
  }
};
cd.default = HO;
var ld = {};
Object.defineProperty(ld, "__esModule", { value: !0 });
const xt = me, Io = te, zO = {
  message: ({ params: { min: e, max: t } }) => t === void 0 ? (0, xt.str)`must contain at least ${e} valid item(s)` : (0, xt.str)`must contain at least ${e} and no more than ${t} valid item(s)`,
  params: ({ params: { min: e, max: t } }) => t === void 0 ? (0, xt._)`{minContains: ${e}}` : (0, xt._)`{minContains: ${e}, maxContains: ${t}}`
}, WO = {
  keyword: "contains",
  type: "array",
  schemaType: ["object", "boolean"],
  before: "uniqueItems",
  trackErrors: !0,
  error: zO,
  code(e) {
    const { gen: t, schema: r, parentSchema: n, data: i, it: s } = e;
    let o, a;
    const { minContains: c, maxContains: u } = n;
    s.opts.next ? (o = c === void 0 ? 1 : c, a = u) : o = 1;
    const l = t.const("len", (0, xt._)`${i}.length`);
    if (e.setParams({ min: o, max: a }), a === void 0 && o === 0) {
      (0, Io.checkStrictMode)(s, '"minContains" == 0 without "maxContains": "contains" keyword ignored');
      return;
    }
    if (a !== void 0 && o > a) {
      (0, Io.checkStrictMode)(s, '"minContains" > "maxContains" is always invalid'), e.fail();
      return;
    }
    if ((0, Io.alwaysValidSchema)(s, r)) {
      let m = (0, xt._)`${l} >= ${o}`;
      a !== void 0 && (m = (0, xt._)`${m} && ${l} <= ${a}`), e.pass(m);
      return;
    }
    s.items = !0;
    const f = t.name("valid");
    a === void 0 && o === 1 ? d(f, () => t.if(f, () => t.break())) : o === 0 ? (t.let(f, !0), a !== void 0 && t.if((0, xt._)`${i}.length > 0`, p)) : (t.let(f, !1), p()), e.result(f, () => e.reset());
    function p() {
      const m = t.name("_valid"), w = t.let("count", 0);
      d(m, () => t.if(m, () => $(w)));
    }
    function d(m, w) {
      t.forRange("i", 0, l, (g) => {
        e.subschema({
          keyword: "contains",
          dataProp: g,
          dataPropType: Io.Type.Num,
          compositeRule: !0
        }, m), w();
      });
    }
    function $(m) {
      t.code((0, xt._)`${m}++`), a === void 0 ? t.if((0, xt._)`${m} >= ${o}`, () => t.assign(f, !0).break()) : (t.if((0, xt._)`${m} > ${a}`, () => t.assign(f, !1).break()), o === 1 ? t.assign(f, !0) : t.if((0, xt._)`${m} >= ${o}`, () => t.assign(f, !0)));
    }
  }
};
ld.default = WO;
var U0 = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.validateSchemaDeps = e.validatePropertyDeps = e.error = void 0;
  const t = me, r = te, n = ye;
  e.error = {
    message: ({ params: { property: c, depsCount: u, deps: l } }) => {
      const f = u === 1 ? "property" : "properties";
      return (0, t.str)`must have ${f} ${l} when property ${c} is present`;
    },
    params: ({ params: { property: c, depsCount: u, deps: l, missingProperty: f } }) => (0, t._)`{property: ${c},
    missingProperty: ${f},
    depsCount: ${u},
    deps: ${l}}`
    // TODO change to reference
  };
  const i = {
    keyword: "dependencies",
    type: "object",
    schemaType: "object",
    error: e.error,
    code(c) {
      const [u, l] = s(c);
      o(c, u), a(c, l);
    }
  };
  function s({ schema: c }) {
    const u = {}, l = {};
    for (const f in c) {
      if (f === "__proto__")
        continue;
      const p = Array.isArray(c[f]) ? u : l;
      p[f] = c[f];
    }
    return [u, l];
  }
  function o(c, u = c.schema) {
    const { gen: l, data: f, it: p } = c;
    if (Object.keys(u).length === 0)
      return;
    const d = l.let("missing");
    for (const $ in u) {
      const m = u[$];
      if (m.length === 0)
        continue;
      const w = (0, n.propertyInData)(l, f, $, p.opts.ownProperties);
      c.setParams({
        property: $,
        depsCount: m.length,
        deps: m.join(", ")
      }), p.allErrors ? l.if(w, () => {
        for (const g of m)
          (0, n.checkReportMissingProp)(c, g);
      }) : (l.if((0, t._)`${w} && (${(0, n.checkMissingProp)(c, m, d)})`), (0, n.reportMissingProp)(c, d), l.else());
    }
  }
  e.validatePropertyDeps = o;
  function a(c, u = c.schema) {
    const { gen: l, data: f, keyword: p, it: d } = c, $ = l.name("valid");
    for (const m in u)
      (0, r.alwaysValidSchema)(d, u[m]) || (l.if(
        (0, n.propertyInData)(l, f, m, d.opts.ownProperties),
        () => {
          const w = c.subschema({ keyword: p, schemaProp: m }, $);
          c.mergeValidEvaluated(w, $);
        },
        () => l.var($, !0)
        // TODO var
      ), c.ok($));
  }
  e.validateSchemaDeps = a, e.default = i;
})(U0);
var ud = {};
Object.defineProperty(ud, "__esModule", { value: !0 });
const M0 = me, KO = te, YO = {
  message: "property name must be valid",
  params: ({ params: e }) => (0, M0._)`{propertyName: ${e.propertyName}}`
}, XO = {
  keyword: "propertyNames",
  type: "object",
  schemaType: ["object", "boolean"],
  error: YO,
  code(e) {
    const { gen: t, schema: r, data: n, it: i } = e;
    if ((0, KO.alwaysValidSchema)(i, r))
      return;
    const s = t.name("valid");
    t.forIn("key", n, (o) => {
      e.setParams({ propertyName: o }), e.subschema({
        keyword: "propertyNames",
        data: o,
        dataTypes: ["string"],
        propertyName: o,
        compositeRule: !0
      }, s), t.if((0, M0.not)(s), () => {
        e.error(!0), i.allErrors || t.break();
      });
    }), e.ok(s);
  }
};
ud.default = XO;
var oc = {};
Object.defineProperty(oc, "__esModule", { value: !0 });
const Co = ye, Xt = me, JO = vr, Do = te, QO = {
  message: "must NOT have additional properties",
  params: ({ params: e }) => (0, Xt._)`{additionalProperty: ${e.additionalProperty}}`
}, ZO = {
  keyword: "additionalProperties",
  type: ["object"],
  schemaType: ["boolean", "object"],
  allowUndefined: !0,
  trackErrors: !0,
  error: QO,
  code(e) {
    const { gen: t, schema: r, parentSchema: n, data: i, errsCount: s, it: o } = e;
    if (!s)
      throw new Error("ajv implementation error");
    const { allErrors: a, opts: c } = o;
    if (o.props = !0, c.removeAdditional !== "all" && (0, Do.alwaysValidSchema)(o, r))
      return;
    const u = (0, Co.allSchemaProperties)(n.properties), l = (0, Co.allSchemaProperties)(n.patternProperties);
    f(), e.ok((0, Xt._)`${s} === ${JO.default.errors}`);
    function f() {
      t.forIn("key", i, (w) => {
        !u.length && !l.length ? $(w) : t.if(p(w), () => $(w));
      });
    }
    function p(w) {
      let g;
      if (u.length > 8) {
        const E = (0, Do.schemaRefOrVal)(o, n.properties, "properties");
        g = (0, Co.isOwnProperty)(t, E, w);
      } else u.length ? g = (0, Xt.or)(...u.map((E) => (0, Xt._)`${w} === ${E}`)) : g = Xt.nil;
      return l.length && (g = (0, Xt.or)(g, ...l.map((E) => (0, Xt._)`${(0, Co.usePattern)(e, E)}.test(${w})`))), (0, Xt.not)(g);
    }
    function d(w) {
      t.code((0, Xt._)`delete ${i}[${w}]`);
    }
    function $(w) {
      if (c.removeAdditional === "all" || c.removeAdditional && r === !1) {
        d(w);
        return;
      }
      if (r === !1) {
        e.setParams({ additionalProperty: w }), e.error(), a || t.break();
        return;
      }
      if (typeof r == "object" && !(0, Do.alwaysValidSchema)(o, r)) {
        const g = t.name("valid");
        c.removeAdditional === "failing" ? (m(w, g, !1), t.if((0, Xt.not)(g), () => {
          e.reset(), d(w);
        })) : (m(w, g), a || t.if((0, Xt.not)(g), () => t.break()));
      }
    }
    function m(w, g, E) {
      const T = {
        keyword: "additionalProperties",
        dataProp: w,
        dataPropType: Do.Type.Str
      };
      E === !1 && Object.assign(T, {
        compositeRule: !0,
        createErrors: !1,
        allErrors: !1
      }), e.subschema(T, g);
    }
  }
};
oc.default = ZO;
var fd = {};
Object.defineProperty(fd, "__esModule", { value: !0 });
const eA = er, Sp = ye, el = te, Pp = oc, tA = {
  keyword: "properties",
  type: "object",
  schemaType: "object",
  code(e) {
    const { gen: t, schema: r, parentSchema: n, data: i, it: s } = e;
    s.opts.removeAdditional === "all" && n.additionalProperties === void 0 && Pp.default.code(new eA.KeywordCxt(s, Pp.default, "additionalProperties"));
    const o = (0, Sp.allSchemaProperties)(r);
    for (const f of o)
      s.definedProperties.add(f);
    s.opts.unevaluated && o.length && s.props !== !0 && (s.props = el.mergeEvaluated.props(t, (0, el.toHash)(o), s.props));
    const a = o.filter((f) => !(0, el.alwaysValidSchema)(s, r[f]));
    if (a.length === 0)
      return;
    const c = t.name("valid");
    for (const f of a)
      u(f) ? l(f) : (t.if((0, Sp.propertyInData)(t, i, f, s.opts.ownProperties)), l(f), s.allErrors || t.else().var(c, !0), t.endIf()), e.it.definedProperties.add(f), e.ok(c);
    function u(f) {
      return s.opts.useDefaults && !s.compositeRule && r[f].default !== void 0;
    }
    function l(f) {
      e.subschema({
        keyword: "properties",
        schemaProp: f,
        dataProp: f
      }, c);
    }
  }
};
fd.default = tA;
var dd = {};
Object.defineProperty(dd, "__esModule", { value: !0 });
const Tp = ye, ko = me, Rp = te, Np = te, rA = {
  keyword: "patternProperties",
  type: "object",
  schemaType: "object",
  code(e) {
    const { gen: t, schema: r, data: n, parentSchema: i, it: s } = e, { opts: o } = s, a = (0, Tp.allSchemaProperties)(r), c = a.filter((m) => (0, Rp.alwaysValidSchema)(s, r[m]));
    if (a.length === 0 || c.length === a.length && (!s.opts.unevaluated || s.props === !0))
      return;
    const u = o.strictSchema && !o.allowMatchingProperties && i.properties, l = t.name("valid");
    s.props !== !0 && !(s.props instanceof ko.Name) && (s.props = (0, Np.evaluatedPropsToName)(t, s.props));
    const { props: f } = s;
    p();
    function p() {
      for (const m of a)
        u && d(m), s.allErrors ? $(m) : (t.var(l, !0), $(m), t.if(l));
    }
    function d(m) {
      for (const w in u)
        new RegExp(m).test(w) && (0, Rp.checkStrictMode)(s, `property ${w} matches pattern ${m} (use allowMatchingProperties)`);
    }
    function $(m) {
      t.forIn("key", n, (w) => {
        t.if((0, ko._)`${(0, Tp.usePattern)(e, m)}.test(${w})`, () => {
          const g = c.includes(m);
          g || e.subschema({
            keyword: "patternProperties",
            schemaProp: m,
            dataProp: w,
            dataPropType: Np.Type.Str
          }, l), s.opts.unevaluated && f !== !0 ? t.assign((0, ko._)`${f}[${w}]`, !0) : !g && !s.allErrors && t.if((0, ko.not)(l), () => t.break());
        });
      });
    }
  }
};
dd.default = rA;
var hd = {};
Object.defineProperty(hd, "__esModule", { value: !0 });
const nA = te, iA = {
  keyword: "not",
  schemaType: ["object", "boolean"],
  trackErrors: !0,
  code(e) {
    const { gen: t, schema: r, it: n } = e;
    if ((0, nA.alwaysValidSchema)(n, r)) {
      e.fail();
      return;
    }
    const i = t.name("valid");
    e.subschema({
      keyword: "not",
      compositeRule: !0,
      createErrors: !1,
      allErrors: !1
    }, i), e.failResult(i, () => e.reset(), () => e.error());
  },
  error: { message: "must NOT be valid" }
};
hd.default = iA;
var pd = {};
Object.defineProperty(pd, "__esModule", { value: !0 });
const sA = ye, oA = {
  keyword: "anyOf",
  schemaType: "array",
  trackErrors: !0,
  code: sA.validateUnion,
  error: { message: "must match a schema in anyOf" }
};
pd.default = oA;
var md = {};
Object.defineProperty(md, "__esModule", { value: !0 });
const ha = me, aA = te, cA = {
  message: "must match exactly one schema in oneOf",
  params: ({ params: e }) => (0, ha._)`{passingSchemas: ${e.passing}}`
}, lA = {
  keyword: "oneOf",
  schemaType: "array",
  trackErrors: !0,
  error: cA,
  code(e) {
    const { gen: t, schema: r, parentSchema: n, it: i } = e;
    if (!Array.isArray(r))
      throw new Error("ajv implementation error");
    if (i.opts.discriminator && n.discriminator)
      return;
    const s = r, o = t.let("valid", !1), a = t.let("passing", null), c = t.name("_valid");
    e.setParams({ passing: a }), t.block(u), e.result(o, () => e.reset(), () => e.error(!0));
    function u() {
      s.forEach((l, f) => {
        let p;
        (0, aA.alwaysValidSchema)(i, l) ? t.var(c, !0) : p = e.subschema({
          keyword: "oneOf",
          schemaProp: f,
          compositeRule: !0
        }, c), f > 0 && t.if((0, ha._)`${c} && ${o}`).assign(o, !1).assign(a, (0, ha._)`[${a}, ${f}]`).else(), t.if(c, () => {
          t.assign(o, !0), t.assign(a, f), p && e.mergeEvaluated(p, ha.Name);
        });
      });
    }
  }
};
md.default = lA;
var gd = {};
Object.defineProperty(gd, "__esModule", { value: !0 });
const uA = te, fA = {
  keyword: "allOf",
  schemaType: "array",
  code(e) {
    const { gen: t, schema: r, it: n } = e;
    if (!Array.isArray(r))
      throw new Error("ajv implementation error");
    const i = t.name("valid");
    r.forEach((s, o) => {
      if ((0, uA.alwaysValidSchema)(n, s))
        return;
      const a = e.subschema({ keyword: "allOf", schemaProp: o }, i);
      e.ok(i), e.mergeEvaluated(a);
    });
  }
};
gd.default = fA;
var yd = {};
Object.defineProperty(yd, "__esModule", { value: !0 });
const Ca = me, x0 = te, dA = {
  message: ({ params: e }) => (0, Ca.str)`must match "${e.ifClause}" schema`,
  params: ({ params: e }) => (0, Ca._)`{failingKeyword: ${e.ifClause}}`
}, hA = {
  keyword: "if",
  schemaType: ["object", "boolean"],
  trackErrors: !0,
  error: dA,
  code(e) {
    const { gen: t, parentSchema: r, it: n } = e;
    r.then === void 0 && r.else === void 0 && (0, x0.checkStrictMode)(n, '"if" without "then" and "else" is ignored');
    const i = Op(n, "then"), s = Op(n, "else");
    if (!i && !s)
      return;
    const o = t.let("valid", !0), a = t.name("_valid");
    if (c(), e.reset(), i && s) {
      const l = t.let("ifClause");
      e.setParams({ ifClause: l }), t.if(a, u("then", l), u("else", l));
    } else i ? t.if(a, u("then")) : t.if((0, Ca.not)(a), u("else"));
    e.pass(o, () => e.error(!0));
    function c() {
      const l = e.subschema({
        keyword: "if",
        compositeRule: !0,
        createErrors: !1,
        allErrors: !1
      }, a);
      e.mergeEvaluated(l);
    }
    function u(l, f) {
      return () => {
        const p = e.subschema({ keyword: l }, a);
        t.assign(o, a), e.mergeValidEvaluated(p, o), f ? t.assign(f, (0, Ca._)`${l}`) : e.setParams({ ifClause: l });
      };
    }
  }
};
function Op(e, t) {
  const r = e.schema[t];
  return r !== void 0 && !(0, x0.alwaysValidSchema)(e, r);
}
yd.default = hA;
var vd = {};
Object.defineProperty(vd, "__esModule", { value: !0 });
const pA = te, mA = {
  keyword: ["then", "else"],
  schemaType: ["object", "boolean"],
  code({ keyword: e, parentSchema: t, it: r }) {
    t.if === void 0 && (0, pA.checkStrictMode)(r, `"${e}" without "if" is ignored`);
  }
};
vd.default = mA;
Object.defineProperty(od, "__esModule", { value: !0 });
const gA = Mi, yA = ad, vA = xi, $A = cd, _A = ld, wA = U0, EA = ud, bA = oc, SA = fd, PA = dd, TA = hd, RA = pd, NA = md, OA = gd, AA = yd, IA = vd;
function CA(e = !1) {
  const t = [
    // any
    TA.default,
    RA.default,
    NA.default,
    OA.default,
    AA.default,
    IA.default,
    // object
    EA.default,
    bA.default,
    wA.default,
    SA.default,
    PA.default
  ];
  return e ? t.push(yA.default, $A.default) : t.push(gA.default, vA.default), t.push(_A.default), t;
}
od.default = CA;
var $d = {}, _d = {};
Object.defineProperty(_d, "__esModule", { value: !0 });
const qe = me, DA = {
  message: ({ schemaCode: e }) => (0, qe.str)`must match format "${e}"`,
  params: ({ schemaCode: e }) => (0, qe._)`{format: ${e}}`
}, kA = {
  keyword: "format",
  type: ["number", "string"],
  schemaType: "string",
  $data: !0,
  error: DA,
  code(e, t) {
    const { gen: r, data: n, $data: i, schema: s, schemaCode: o, it: a } = e, { opts: c, errSchemaPath: u, schemaEnv: l, self: f } = a;
    if (!c.validateFormats)
      return;
    i ? p() : d();
    function p() {
      const $ = r.scopeValue("formats", {
        ref: f.formats,
        code: c.code.formats
      }), m = r.const("fDef", (0, qe._)`${$}[${o}]`), w = r.let("fType"), g = r.let("format");
      r.if((0, qe._)`typeof ${m} == "object" && !(${m} instanceof RegExp)`, () => r.assign(w, (0, qe._)`${m}.type || "string"`).assign(g, (0, qe._)`${m}.validate`), () => r.assign(w, (0, qe._)`"string"`).assign(g, m)), e.fail$data((0, qe.or)(E(), T()));
      function E() {
        return c.strictSchema === !1 ? qe.nil : (0, qe._)`${o} && !${g}`;
      }
      function T() {
        const k = l.$async ? (0, qe._)`(${m}.async ? await ${g}(${n}) : ${g}(${n}))` : (0, qe._)`${g}(${n})`, M = (0, qe._)`(typeof ${g} == "function" ? ${k} : ${g}.test(${n}))`;
        return (0, qe._)`${g} && ${g} !== true && ${w} === ${t} && !${M}`;
      }
    }
    function d() {
      const $ = f.formats[s];
      if (!$) {
        E();
        return;
      }
      if ($ === !0)
        return;
      const [m, w, g] = T($);
      m === t && e.pass(k());
      function E() {
        if (c.strictSchema === !1) {
          f.logger.warn(M());
          return;
        }
        throw new Error(M());
        function M() {
          return `unknown format "${s}" ignored in schema at path "${u}"`;
        }
      }
      function T(M) {
        const W = M instanceof RegExp ? (0, qe.regexpCode)(M) : c.code.formats ? (0, qe._)`${c.code.formats}${(0, qe.getProperty)(s)}` : void 0, X = r.scopeValue("formats", { key: s, ref: M, code: W });
        return typeof M == "object" && !(M instanceof RegExp) ? [M.type || "string", M.validate, (0, qe._)`${X}.validate`] : ["string", M, X];
      }
      function k() {
        if (typeof $ == "object" && !($ instanceof RegExp) && $.async) {
          if (!l.$async)
            throw new Error("async format in sync schema");
          return (0, qe._)`await ${g}(${n})`;
        }
        return typeof w == "function" ? (0, qe._)`${g}(${n})` : (0, qe._)`${g}.test(${n})`;
      }
    }
  }
};
_d.default = kA;
Object.defineProperty($d, "__esModule", { value: !0 });
const LA = _d, FA = [LA.default];
$d.default = FA;
var Ni = {};
Object.defineProperty(Ni, "__esModule", { value: !0 });
Ni.contentVocabulary = Ni.metadataVocabulary = void 0;
Ni.metadataVocabulary = [
  "title",
  "description",
  "default",
  "deprecated",
  "readOnly",
  "writeOnly",
  "examples"
];
Ni.contentVocabulary = [
  "contentMediaType",
  "contentEncoding",
  "contentSchema"
];
Object.defineProperty(Hf, "__esModule", { value: !0 });
const jA = zf, UA = Kf, MA = od, xA = $d, Ap = Ni, VA = [
  jA.default,
  UA.default,
  (0, MA.default)(),
  xA.default,
  Ap.metadataVocabulary,
  Ap.contentVocabulary
];
Hf.default = VA;
var wd = {}, ac = {};
Object.defineProperty(ac, "__esModule", { value: !0 });
ac.DiscrError = void 0;
var Ip;
(function(e) {
  e.Tag = "tag", e.Mapping = "mapping";
})(Ip || (ac.DiscrError = Ip = {}));
Object.defineProperty(wd, "__esModule", { value: !0 });
const ai = me, uu = ac, Cp = Ot, qA = Ui, BA = te, GA = {
  message: ({ params: { discrError: e, tagName: t } }) => e === uu.DiscrError.Tag ? `tag "${t}" must be string` : `value of tag "${t}" must be in oneOf`,
  params: ({ params: { discrError: e, tag: t, tagName: r } }) => (0, ai._)`{error: ${e}, tag: ${r}, tagValue: ${t}}`
}, HA = {
  keyword: "discriminator",
  type: "object",
  schemaType: "object",
  error: GA,
  code(e) {
    const { gen: t, data: r, schema: n, parentSchema: i, it: s } = e, { oneOf: o } = i;
    if (!s.opts.discriminator)
      throw new Error("discriminator: requires discriminator option");
    const a = n.propertyName;
    if (typeof a != "string")
      throw new Error("discriminator: requires propertyName");
    if (n.mapping)
      throw new Error("discriminator: mapping is not supported");
    if (!o)
      throw new Error("discriminator: requires oneOf keyword");
    const c = t.let("valid", !1), u = t.const("tag", (0, ai._)`${r}${(0, ai.getProperty)(a)}`);
    t.if((0, ai._)`typeof ${u} == "string"`, () => l(), () => e.error(!1, { discrError: uu.DiscrError.Tag, tag: u, tagName: a })), e.ok(c);
    function l() {
      const d = p();
      t.if(!1);
      for (const $ in d)
        t.elseIf((0, ai._)`${u} === ${$}`), t.assign(c, f(d[$]));
      t.else(), e.error(!1, { discrError: uu.DiscrError.Mapping, tag: u, tagName: a }), t.endIf();
    }
    function f(d) {
      const $ = t.name("valid"), m = e.subschema({ keyword: "oneOf", schemaProp: d }, $);
      return e.mergeEvaluated(m, ai.Name), $;
    }
    function p() {
      var d;
      const $ = {}, m = g(i);
      let w = !0;
      for (let k = 0; k < o.length; k++) {
        let M = o[k];
        if (M != null && M.$ref && !(0, BA.schemaHasRulesButRef)(M, s.self.RULES)) {
          const X = M.$ref;
          if (M = Cp.resolveRef.call(s.self, s.schemaEnv.root, s.baseId, X), M instanceof Cp.SchemaEnv && (M = M.schema), M === void 0)
            throw new qA.default(s.opts.uriResolver, s.baseId, X);
        }
        const W = (d = M == null ? void 0 : M.properties) === null || d === void 0 ? void 0 : d[a];
        if (typeof W != "object")
          throw new Error(`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${a}"`);
        w = w && (m || g(M)), E(W, k);
      }
      if (!w)
        throw new Error(`discriminator: "${a}" must be required`);
      return $;
      function g({ required: k }) {
        return Array.isArray(k) && k.includes(a);
      }
      function E(k, M) {
        if (k.const)
          T(k.const, M);
        else if (k.enum)
          for (const W of k.enum)
            T(W, M);
        else
          throw new Error(`discriminator: "properties/${a}" must have "const" or "enum"`);
      }
      function T(k, M) {
        if (typeof k != "string" || k in $)
          throw new Error(`discriminator: "${a}" values must be unique strings`);
        $[k] = M;
      }
    }
  }
};
wd.default = HA;
const zA = "http://json-schema.org/draft-07/schema#", WA = "http://json-schema.org/draft-07/schema#", KA = "Core schema meta-schema", YA = {
  schemaArray: {
    type: "array",
    minItems: 1,
    items: {
      $ref: "#"
    }
  },
  nonNegativeInteger: {
    type: "integer",
    minimum: 0
  },
  nonNegativeIntegerDefault0: {
    allOf: [
      {
        $ref: "#/definitions/nonNegativeInteger"
      },
      {
        default: 0
      }
    ]
  },
  simpleTypes: {
    enum: [
      "array",
      "boolean",
      "integer",
      "null",
      "number",
      "object",
      "string"
    ]
  },
  stringArray: {
    type: "array",
    items: {
      type: "string"
    },
    uniqueItems: !0,
    default: []
  }
}, XA = [
  "object",
  "boolean"
], JA = {
  $id: {
    type: "string",
    format: "uri-reference"
  },
  $schema: {
    type: "string",
    format: "uri"
  },
  $ref: {
    type: "string",
    format: "uri-reference"
  },
  $comment: {
    type: "string"
  },
  title: {
    type: "string"
  },
  description: {
    type: "string"
  },
  default: !0,
  readOnly: {
    type: "boolean",
    default: !1
  },
  examples: {
    type: "array",
    items: !0
  },
  multipleOf: {
    type: "number",
    exclusiveMinimum: 0
  },
  maximum: {
    type: "number"
  },
  exclusiveMaximum: {
    type: "number"
  },
  minimum: {
    type: "number"
  },
  exclusiveMinimum: {
    type: "number"
  },
  maxLength: {
    $ref: "#/definitions/nonNegativeInteger"
  },
  minLength: {
    $ref: "#/definitions/nonNegativeIntegerDefault0"
  },
  pattern: {
    type: "string",
    format: "regex"
  },
  additionalItems: {
    $ref: "#"
  },
  items: {
    anyOf: [
      {
        $ref: "#"
      },
      {
        $ref: "#/definitions/schemaArray"
      }
    ],
    default: !0
  },
  maxItems: {
    $ref: "#/definitions/nonNegativeInteger"
  },
  minItems: {
    $ref: "#/definitions/nonNegativeIntegerDefault0"
  },
  uniqueItems: {
    type: "boolean",
    default: !1
  },
  contains: {
    $ref: "#"
  },
  maxProperties: {
    $ref: "#/definitions/nonNegativeInteger"
  },
  minProperties: {
    $ref: "#/definitions/nonNegativeIntegerDefault0"
  },
  required: {
    $ref: "#/definitions/stringArray"
  },
  additionalProperties: {
    $ref: "#"
  },
  definitions: {
    type: "object",
    additionalProperties: {
      $ref: "#"
    },
    default: {}
  },
  properties: {
    type: "object",
    additionalProperties: {
      $ref: "#"
    },
    default: {}
  },
  patternProperties: {
    type: "object",
    additionalProperties: {
      $ref: "#"
    },
    propertyNames: {
      format: "regex"
    },
    default: {}
  },
  dependencies: {
    type: "object",
    additionalProperties: {
      anyOf: [
        {
          $ref: "#"
        },
        {
          $ref: "#/definitions/stringArray"
        }
      ]
    }
  },
  propertyNames: {
    $ref: "#"
  },
  const: !0,
  enum: {
    type: "array",
    items: !0,
    minItems: 1,
    uniqueItems: !0
  },
  type: {
    anyOf: [
      {
        $ref: "#/definitions/simpleTypes"
      },
      {
        type: "array",
        items: {
          $ref: "#/definitions/simpleTypes"
        },
        minItems: 1,
        uniqueItems: !0
      }
    ]
  },
  format: {
    type: "string"
  },
  contentMediaType: {
    type: "string"
  },
  contentEncoding: {
    type: "string"
  },
  if: {
    $ref: "#"
  },
  then: {
    $ref: "#"
  },
  else: {
    $ref: "#"
  },
  allOf: {
    $ref: "#/definitions/schemaArray"
  },
  anyOf: {
    $ref: "#/definitions/schemaArray"
  },
  oneOf: {
    $ref: "#/definitions/schemaArray"
  },
  not: {
    $ref: "#"
  }
}, QA = {
  $schema: zA,
  $id: WA,
  title: KA,
  definitions: YA,
  type: XA,
  properties: JA,
  default: !0
};
(function(e, t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.MissingRefError = t.ValidationError = t.CodeGen = t.Name = t.nil = t.stringify = t.str = t._ = t.KeywordCxt = t.Ajv = void 0;
  const r = e0, n = Hf, i = wd, s = QA, o = ["/properties"], a = "http://json-schema.org/draft-07/schema";
  class c extends r.default {
    _addVocabularies() {
      super._addVocabularies(), n.default.forEach(($) => this.addVocabulary($)), this.opts.discriminator && this.addKeyword(i.default);
    }
    _addDefaultMetaSchema() {
      if (super._addDefaultMetaSchema(), !this.opts.meta)
        return;
      const $ = this.opts.$data ? this.$dataMetaSchema(s, o) : s;
      this.addMetaSchema($, a, !1), this.refs["http://json-schema.org/schema"] = a;
    }
    defaultMeta() {
      return this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(a) ? a : void 0);
    }
  }
  t.Ajv = c, e.exports = t = c, e.exports.Ajv = c, Object.defineProperty(t, "__esModule", { value: !0 }), t.default = c;
  var u = er;
  Object.defineProperty(t, "KeywordCxt", { enumerable: !0, get: function() {
    return u.KeywordCxt;
  } });
  var l = me;
  Object.defineProperty(t, "_", { enumerable: !0, get: function() {
    return l._;
  } }), Object.defineProperty(t, "str", { enumerable: !0, get: function() {
    return l.str;
  } }), Object.defineProperty(t, "stringify", { enumerable: !0, get: function() {
    return l.stringify;
  } }), Object.defineProperty(t, "nil", { enumerable: !0, get: function() {
    return l.nil;
  } }), Object.defineProperty(t, "Name", { enumerable: !0, get: function() {
    return l.Name;
  } }), Object.defineProperty(t, "CodeGen", { enumerable: !0, get: function() {
    return l.CodeGen;
  } });
  var f = eo;
  Object.defineProperty(t, "ValidationError", { enumerable: !0, get: function() {
    return f.default;
  } });
  var p = Ui;
  Object.defineProperty(t, "MissingRefError", { enumerable: !0, get: function() {
    return p.default;
  } });
})(nu, nu.exports);
var ZA = nu.exports;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.formatLimitDefinition = void 0;
  const t = ZA, r = me, n = r.operators, i = {
    formatMaximum: { okStr: "<=", ok: n.LTE, fail: n.GT },
    formatMinimum: { okStr: ">=", ok: n.GTE, fail: n.LT },
    formatExclusiveMaximum: { okStr: "<", ok: n.LT, fail: n.GTE },
    formatExclusiveMinimum: { okStr: ">", ok: n.GT, fail: n.LTE }
  }, s = {
    message: ({ keyword: a, schemaCode: c }) => (0, r.str)`should be ${i[a].okStr} ${c}`,
    params: ({ keyword: a, schemaCode: c }) => (0, r._)`{comparison: ${i[a].okStr}, limit: ${c}}`
  };
  e.formatLimitDefinition = {
    keyword: Object.keys(i),
    type: "string",
    schemaType: "string",
    $data: !0,
    error: s,
    code(a) {
      const { gen: c, data: u, schemaCode: l, keyword: f, it: p } = a, { opts: d, self: $ } = p;
      if (!d.validateFormats)
        return;
      const m = new t.KeywordCxt(p, $.RULES.all.format.definition, "format");
      m.$data ? w() : g();
      function w() {
        const T = c.scopeValue("formats", {
          ref: $.formats,
          code: d.code.formats
        }), k = c.const("fmt", (0, r._)`${T}[${m.schemaCode}]`);
        a.fail$data((0, r.or)((0, r._)`typeof ${k} != "object"`, (0, r._)`${k} instanceof RegExp`, (0, r._)`typeof ${k}.compare != "function"`, E(k)));
      }
      function g() {
        const T = m.schema, k = $.formats[T];
        if (!k || k === !0)
          return;
        if (typeof k != "object" || k instanceof RegExp || typeof k.compare != "function")
          throw new Error(`"${f}": format "${T}" does not define "compare" function`);
        const M = c.scopeValue("formats", {
          key: T,
          ref: k,
          code: d.code.formats ? (0, r._)`${d.code.formats}${(0, r.getProperty)(T)}` : void 0
        });
        a.fail$data(E(M));
      }
      function E(T) {
        return (0, r._)`${T}.compare(${u}, ${l}) ${i[f].fail} 0`;
      }
    },
    dependencies: ["format"]
  };
  const o = (a) => (a.addKeyword(e.formatLimitDefinition), a);
  e.default = o;
})(Zy);
(function(e, t) {
  Object.defineProperty(t, "__esModule", { value: !0 });
  const r = Qy, n = Zy, i = me, s = new i.Name("fullFormats"), o = new i.Name("fastFormats"), a = (u, l = { keywords: !0 }) => {
    if (Array.isArray(l))
      return c(u, l, r.fullFormats, s), u;
    const [f, p] = l.mode === "fast" ? [r.fastFormats, o] : [r.fullFormats, s], d = l.formats || r.formatNames;
    return c(u, d, f, p), l.keywords && (0, n.default)(u), u;
  };
  a.get = (u, l = "full") => {
    const p = (l === "fast" ? r.fastFormats : r.fullFormats)[u];
    if (!p)
      throw new Error(`Unknown format "${u}"`);
    return p;
  };
  function c(u, l, f, p) {
    var d, $;
    (d = ($ = u.opts.code).formats) !== null && d !== void 0 || ($.formats = (0, i._)`require("ajv-formats/dist/formats").${p}`);
    for (const m of l)
      u.addFormat(m, f[m]);
  }
  e.exports = t = a, Object.defineProperty(t, "__esModule", { value: !0 }), t.default = a;
})(ru, ru.exports);
var eI = ru.exports;
const tI = /* @__PURE__ */ hy(eI), rI = (e, t, r, n) => {
  if (r === "length" || r === "prototype" || r === "arguments" || r === "caller")
    return;
  const i = Object.getOwnPropertyDescriptor(e, r), s = Object.getOwnPropertyDescriptor(t, r);
  !nI(i, s) && n || Object.defineProperty(e, r, s);
}, nI = function(e, t) {
  return e === void 0 || e.configurable || e.writable === t.writable && e.enumerable === t.enumerable && e.configurable === t.configurable && (e.writable || e.value === t.value);
}, iI = (e, t) => {
  const r = Object.getPrototypeOf(t);
  r !== Object.getPrototypeOf(e) && Object.setPrototypeOf(e, r);
}, sI = (e, t) => `/* Wrapped ${e}*/
${t}`, oI = Object.getOwnPropertyDescriptor(Function.prototype, "toString"), aI = Object.getOwnPropertyDescriptor(Function.prototype.toString, "name"), cI = (e, t, r) => {
  const n = r === "" ? "" : `with ${r.trim()}() `, i = sI.bind(null, n, t.toString());
  Object.defineProperty(i, "name", aI);
  const { writable: s, enumerable: o, configurable: a } = oI;
  Object.defineProperty(e, "toString", { value: i, writable: s, enumerable: o, configurable: a });
};
function lI(e, t, { ignoreNonConfigurable: r = !1 } = {}) {
  const { name: n } = e;
  for (const i of Reflect.ownKeys(t))
    rI(e, t, i, r);
  return iI(e, t), cI(e, t, n), e;
}
const Dp = (e, t = {}) => {
  if (typeof e != "function")
    throw new TypeError(`Expected the first argument to be a function, got \`${typeof e}\``);
  const {
    wait: r = 0,
    maxWait: n = Number.POSITIVE_INFINITY,
    before: i = !1,
    after: s = !0
  } = t;
  if (r < 0 || n < 0)
    throw new RangeError("`wait` and `maxWait` must not be negative.");
  if (!i && !s)
    throw new Error("Both `before` and `after` are false, function wouldn't be called.");
  let o, a, c;
  const u = function(...l) {
    const f = this, p = () => {
      o = void 0, a && (clearTimeout(a), a = void 0), s && (c = e.apply(f, l));
    }, d = () => {
      a = void 0, o && (clearTimeout(o), o = void 0), s && (c = e.apply(f, l));
    }, $ = i && !o;
    return clearTimeout(o), o = setTimeout(p, r), n > 0 && n !== Number.POSITIVE_INFINITY && !a && (a = setTimeout(d, n)), $ && (c = e.apply(f, l)), c;
  };
  return lI(u, e), u.cancel = () => {
    o && (clearTimeout(o), o = void 0), a && (clearTimeout(a), a = void 0);
  }, u;
};
var fu = { exports: {} };
const uI = "2.0.0", V0 = 256, fI = Number.MAX_SAFE_INTEGER || /* istanbul ignore next */
9007199254740991, dI = 16, hI = V0 - 6, pI = [
  "major",
  "premajor",
  "minor",
  "preminor",
  "patch",
  "prepatch",
  "prerelease"
];
var cc = {
  MAX_LENGTH: V0,
  MAX_SAFE_COMPONENT_LENGTH: dI,
  MAX_SAFE_BUILD_LENGTH: hI,
  MAX_SAFE_INTEGER: fI,
  RELEASE_TYPES: pI,
  SEMVER_SPEC_VERSION: uI,
  FLAG_INCLUDE_PRERELEASE: 1,
  FLAG_LOOSE: 2
};
const mI = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...e) => console.error("SEMVER", ...e) : () => {
};
var lc = mI;
(function(e, t) {
  const {
    MAX_SAFE_COMPONENT_LENGTH: r,
    MAX_SAFE_BUILD_LENGTH: n,
    MAX_LENGTH: i
  } = cc, s = lc;
  t = e.exports = {};
  const o = t.re = [], a = t.safeRe = [], c = t.src = [], u = t.safeSrc = [], l = t.t = {};
  let f = 0;
  const p = "[a-zA-Z0-9-]", d = [
    ["\\s", 1],
    ["\\d", i],
    [p, n]
  ], $ = (w) => {
    for (const [g, E] of d)
      w = w.split(`${g}*`).join(`${g}{0,${E}}`).split(`${g}+`).join(`${g}{1,${E}}`);
    return w;
  }, m = (w, g, E) => {
    const T = $(g), k = f++;
    s(w, k, g), l[w] = k, c[k] = g, u[k] = T, o[k] = new RegExp(g, E ? "g" : void 0), a[k] = new RegExp(T, E ? "g" : void 0);
  };
  m("NUMERICIDENTIFIER", "0|[1-9]\\d*"), m("NUMERICIDENTIFIERLOOSE", "\\d+"), m("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${p}*`), m("MAINVERSION", `(${c[l.NUMERICIDENTIFIER]})\\.(${c[l.NUMERICIDENTIFIER]})\\.(${c[l.NUMERICIDENTIFIER]})`), m("MAINVERSIONLOOSE", `(${c[l.NUMERICIDENTIFIERLOOSE]})\\.(${c[l.NUMERICIDENTIFIERLOOSE]})\\.(${c[l.NUMERICIDENTIFIERLOOSE]})`), m("PRERELEASEIDENTIFIER", `(?:${c[l.NONNUMERICIDENTIFIER]}|${c[l.NUMERICIDENTIFIER]})`), m("PRERELEASEIDENTIFIERLOOSE", `(?:${c[l.NONNUMERICIDENTIFIER]}|${c[l.NUMERICIDENTIFIERLOOSE]})`), m("PRERELEASE", `(?:-(${c[l.PRERELEASEIDENTIFIER]}(?:\\.${c[l.PRERELEASEIDENTIFIER]})*))`), m("PRERELEASELOOSE", `(?:-?(${c[l.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${c[l.PRERELEASEIDENTIFIERLOOSE]})*))`), m("BUILDIDENTIFIER", `${p}+`), m("BUILD", `(?:\\+(${c[l.BUILDIDENTIFIER]}(?:\\.${c[l.BUILDIDENTIFIER]})*))`), m("FULLPLAIN", `v?${c[l.MAINVERSION]}${c[l.PRERELEASE]}?${c[l.BUILD]}?`), m("FULL", `^${c[l.FULLPLAIN]}$`), m("LOOSEPLAIN", `[v=\\s]*${c[l.MAINVERSIONLOOSE]}${c[l.PRERELEASELOOSE]}?${c[l.BUILD]}?`), m("LOOSE", `^${c[l.LOOSEPLAIN]}$`), m("GTLT", "((?:<|>)?=?)"), m("XRANGEIDENTIFIERLOOSE", `${c[l.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`), m("XRANGEIDENTIFIER", `${c[l.NUMERICIDENTIFIER]}|x|X|\\*`), m("XRANGEPLAIN", `[v=\\s]*(${c[l.XRANGEIDENTIFIER]})(?:\\.(${c[l.XRANGEIDENTIFIER]})(?:\\.(${c[l.XRANGEIDENTIFIER]})(?:${c[l.PRERELEASE]})?${c[l.BUILD]}?)?)?`), m("XRANGEPLAINLOOSE", `[v=\\s]*(${c[l.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[l.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[l.XRANGEIDENTIFIERLOOSE]})(?:${c[l.PRERELEASELOOSE]})?${c[l.BUILD]}?)?)?`), m("XRANGE", `^${c[l.GTLT]}\\s*${c[l.XRANGEPLAIN]}$`), m("XRANGELOOSE", `^${c[l.GTLT]}\\s*${c[l.XRANGEPLAINLOOSE]}$`), m("COERCEPLAIN", `(^|[^\\d])(\\d{1,${r}})(?:\\.(\\d{1,${r}}))?(?:\\.(\\d{1,${r}}))?`), m("COERCE", `${c[l.COERCEPLAIN]}(?:$|[^\\d])`), m("COERCEFULL", c[l.COERCEPLAIN] + `(?:${c[l.PRERELEASE]})?(?:${c[l.BUILD]})?(?:$|[^\\d])`), m("COERCERTL", c[l.COERCE], !0), m("COERCERTLFULL", c[l.COERCEFULL], !0), m("LONETILDE", "(?:~>?)"), m("TILDETRIM", `(\\s*)${c[l.LONETILDE]}\\s+`, !0), t.tildeTrimReplace = "$1~", m("TILDE", `^${c[l.LONETILDE]}${c[l.XRANGEPLAIN]}$`), m("TILDELOOSE", `^${c[l.LONETILDE]}${c[l.XRANGEPLAINLOOSE]}$`), m("LONECARET", "(?:\\^)"), m("CARETTRIM", `(\\s*)${c[l.LONECARET]}\\s+`, !0), t.caretTrimReplace = "$1^", m("CARET", `^${c[l.LONECARET]}${c[l.XRANGEPLAIN]}$`), m("CARETLOOSE", `^${c[l.LONECARET]}${c[l.XRANGEPLAINLOOSE]}$`), m("COMPARATORLOOSE", `^${c[l.GTLT]}\\s*(${c[l.LOOSEPLAIN]})$|^$`), m("COMPARATOR", `^${c[l.GTLT]}\\s*(${c[l.FULLPLAIN]})$|^$`), m("COMPARATORTRIM", `(\\s*)${c[l.GTLT]}\\s*(${c[l.LOOSEPLAIN]}|${c[l.XRANGEPLAIN]})`, !0), t.comparatorTrimReplace = "$1$2$3", m("HYPHENRANGE", `^\\s*(${c[l.XRANGEPLAIN]})\\s+-\\s+(${c[l.XRANGEPLAIN]})\\s*$`), m("HYPHENRANGELOOSE", `^\\s*(${c[l.XRANGEPLAINLOOSE]})\\s+-\\s+(${c[l.XRANGEPLAINLOOSE]})\\s*$`), m("STAR", "(<|>)?=?\\s*\\*"), m("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$"), m("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
})(fu, fu.exports);
var ro = fu.exports;
const gI = Object.freeze({ loose: !0 }), yI = Object.freeze({}), vI = (e) => e ? typeof e != "object" ? gI : e : yI;
var Ed = vI;
const kp = /^[0-9]+$/, q0 = (e, t) => {
  if (typeof e == "number" && typeof t == "number")
    return e === t ? 0 : e < t ? -1 : 1;
  const r = kp.test(e), n = kp.test(t);
  return r && n && (e = +e, t = +t), e === t ? 0 : r && !n ? -1 : n && !r ? 1 : e < t ? -1 : 1;
}, $I = (e, t) => q0(t, e);
var B0 = {
  compareIdentifiers: q0,
  rcompareIdentifiers: $I
};
const Lo = lc, { MAX_LENGTH: Lp, MAX_SAFE_INTEGER: Fo } = cc, { safeRe: jo, t: Uo } = ro, _I = Ed, { compareIdentifiers: tl } = B0;
let wI = class ur {
  constructor(t, r) {
    if (r = _I(r), t instanceof ur) {
      if (t.loose === !!r.loose && t.includePrerelease === !!r.includePrerelease)
        return t;
      t = t.version;
    } else if (typeof t != "string")
      throw new TypeError(`Invalid version. Must be a string. Got type "${typeof t}".`);
    if (t.length > Lp)
      throw new TypeError(
        `version is longer than ${Lp} characters`
      );
    Lo("SemVer", t, r), this.options = r, this.loose = !!r.loose, this.includePrerelease = !!r.includePrerelease;
    const n = t.trim().match(r.loose ? jo[Uo.LOOSE] : jo[Uo.FULL]);
    if (!n)
      throw new TypeError(`Invalid Version: ${t}`);
    if (this.raw = t, this.major = +n[1], this.minor = +n[2], this.patch = +n[3], this.major > Fo || this.major < 0)
      throw new TypeError("Invalid major version");
    if (this.minor > Fo || this.minor < 0)
      throw new TypeError("Invalid minor version");
    if (this.patch > Fo || this.patch < 0)
      throw new TypeError("Invalid patch version");
    n[4] ? this.prerelease = n[4].split(".").map((i) => {
      if (/^[0-9]+$/.test(i)) {
        const s = +i;
        if (s >= 0 && s < Fo)
          return s;
      }
      return i;
    }) : this.prerelease = [], this.build = n[5] ? n[5].split(".") : [], this.format();
  }
  format() {
    return this.version = `${this.major}.${this.minor}.${this.patch}`, this.prerelease.length && (this.version += `-${this.prerelease.join(".")}`), this.version;
  }
  toString() {
    return this.version;
  }
  compare(t) {
    if (Lo("SemVer.compare", this.version, this.options, t), !(t instanceof ur)) {
      if (typeof t == "string" && t === this.version)
        return 0;
      t = new ur(t, this.options);
    }
    return t.version === this.version ? 0 : this.compareMain(t) || this.comparePre(t);
  }
  compareMain(t) {
    return t instanceof ur || (t = new ur(t, this.options)), this.major < t.major ? -1 : this.major > t.major ? 1 : this.minor < t.minor ? -1 : this.minor > t.minor ? 1 : this.patch < t.patch ? -1 : this.patch > t.patch ? 1 : 0;
  }
  comparePre(t) {
    if (t instanceof ur || (t = new ur(t, this.options)), this.prerelease.length && !t.prerelease.length)
      return -1;
    if (!this.prerelease.length && t.prerelease.length)
      return 1;
    if (!this.prerelease.length && !t.prerelease.length)
      return 0;
    let r = 0;
    do {
      const n = this.prerelease[r], i = t.prerelease[r];
      if (Lo("prerelease compare", r, n, i), n === void 0 && i === void 0)
        return 0;
      if (i === void 0)
        return 1;
      if (n === void 0)
        return -1;
      if (n === i)
        continue;
      return tl(n, i);
    } while (++r);
  }
  compareBuild(t) {
    t instanceof ur || (t = new ur(t, this.options));
    let r = 0;
    do {
      const n = this.build[r], i = t.build[r];
      if (Lo("build compare", r, n, i), n === void 0 && i === void 0)
        return 0;
      if (i === void 0)
        return 1;
      if (n === void 0)
        return -1;
      if (n === i)
        continue;
      return tl(n, i);
    } while (++r);
  }
  // preminor will bump the version up to the next minor release, and immediately
  // down to pre-release. premajor and prepatch work the same way.
  inc(t, r, n) {
    if (t.startsWith("pre")) {
      if (!r && n === !1)
        throw new Error("invalid increment argument: identifier is empty");
      if (r) {
        const i = `-${r}`.match(this.options.loose ? jo[Uo.PRERELEASELOOSE] : jo[Uo.PRERELEASE]);
        if (!i || i[1] !== r)
          throw new Error(`invalid identifier: ${r}`);
      }
    }
    switch (t) {
      case "premajor":
        this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", r, n);
        break;
      case "preminor":
        this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", r, n);
        break;
      case "prepatch":
        this.prerelease.length = 0, this.inc("patch", r, n), this.inc("pre", r, n);
        break;
      case "prerelease":
        this.prerelease.length === 0 && this.inc("patch", r, n), this.inc("pre", r, n);
        break;
      case "release":
        if (this.prerelease.length === 0)
          throw new Error(`version ${this.raw} is not a prerelease`);
        this.prerelease.length = 0;
        break;
      case "major":
        (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) && this.major++, this.minor = 0, this.patch = 0, this.prerelease = [];
        break;
      case "minor":
        (this.patch !== 0 || this.prerelease.length === 0) && this.minor++, this.patch = 0, this.prerelease = [];
        break;
      case "patch":
        this.prerelease.length === 0 && this.patch++, this.prerelease = [];
        break;
      case "pre": {
        const i = Number(n) ? 1 : 0;
        if (this.prerelease.length === 0)
          this.prerelease = [i];
        else {
          let s = this.prerelease.length;
          for (; --s >= 0; )
            typeof this.prerelease[s] == "number" && (this.prerelease[s]++, s = -2);
          if (s === -1) {
            if (r === this.prerelease.join(".") && n === !1)
              throw new Error("invalid increment argument: identifier already exists");
            this.prerelease.push(i);
          }
        }
        if (r) {
          let s = [r, i];
          n === !1 && (s = [r]), tl(this.prerelease[0], r) === 0 ? isNaN(this.prerelease[1]) && (this.prerelease = s) : this.prerelease = s;
        }
        break;
      }
      default:
        throw new Error(`invalid increment argument: ${t}`);
    }
    return this.raw = this.format(), this.build.length && (this.raw += `+${this.build.join(".")}`), this;
  }
};
var wt = wI;
const Fp = wt, EI = (e, t, r = !1) => {
  if (e instanceof Fp)
    return e;
  try {
    return new Fp(e, t);
  } catch (n) {
    if (!r)
      return null;
    throw n;
  }
};
var Vi = EI;
const bI = Vi, SI = (e, t) => {
  const r = bI(e, t);
  return r ? r.version : null;
};
var PI = SI;
const TI = Vi, RI = (e, t) => {
  const r = TI(e.trim().replace(/^[=v]+/, ""), t);
  return r ? r.version : null;
};
var NI = RI;
const jp = wt, OI = (e, t, r, n, i) => {
  typeof r == "string" && (i = n, n = r, r = void 0);
  try {
    return new jp(
      e instanceof jp ? e.version : e,
      r
    ).inc(t, n, i).version;
  } catch {
    return null;
  }
};
var AI = OI;
const Up = Vi, II = (e, t) => {
  const r = Up(e, null, !0), n = Up(t, null, !0), i = r.compare(n);
  if (i === 0)
    return null;
  const s = i > 0, o = s ? r : n, a = s ? n : r, c = !!o.prerelease.length;
  if (!!a.prerelease.length && !c) {
    if (!a.patch && !a.minor)
      return "major";
    if (a.compareMain(o) === 0)
      return a.minor && !a.patch ? "minor" : "patch";
  }
  const l = c ? "pre" : "";
  return r.major !== n.major ? l + "major" : r.minor !== n.minor ? l + "minor" : r.patch !== n.patch ? l + "patch" : "prerelease";
};
var CI = II;
const DI = wt, kI = (e, t) => new DI(e, t).major;
var LI = kI;
const FI = wt, jI = (e, t) => new FI(e, t).minor;
var UI = jI;
const MI = wt, xI = (e, t) => new MI(e, t).patch;
var VI = xI;
const qI = Vi, BI = (e, t) => {
  const r = qI(e, t);
  return r && r.prerelease.length ? r.prerelease : null;
};
var GI = BI;
const Mp = wt, HI = (e, t, r) => new Mp(e, r).compare(new Mp(t, r));
var nr = HI;
const zI = nr, WI = (e, t, r) => zI(t, e, r);
var KI = WI;
const YI = nr, XI = (e, t) => YI(e, t, !0);
var JI = XI;
const xp = wt, QI = (e, t, r) => {
  const n = new xp(e, r), i = new xp(t, r);
  return n.compare(i) || n.compareBuild(i);
};
var bd = QI;
const ZI = bd, eC = (e, t) => e.sort((r, n) => ZI(r, n, t));
var tC = eC;
const rC = bd, nC = (e, t) => e.sort((r, n) => rC(n, r, t));
var iC = nC;
const sC = nr, oC = (e, t, r) => sC(e, t, r) > 0;
var uc = oC;
const aC = nr, cC = (e, t, r) => aC(e, t, r) < 0;
var Sd = cC;
const lC = nr, uC = (e, t, r) => lC(e, t, r) === 0;
var G0 = uC;
const fC = nr, dC = (e, t, r) => fC(e, t, r) !== 0;
var H0 = dC;
const hC = nr, pC = (e, t, r) => hC(e, t, r) >= 0;
var Pd = pC;
const mC = nr, gC = (e, t, r) => mC(e, t, r) <= 0;
var Td = gC;
const yC = G0, vC = H0, $C = uc, _C = Pd, wC = Sd, EC = Td, bC = (e, t, r, n) => {
  switch (t) {
    case "===":
      return typeof e == "object" && (e = e.version), typeof r == "object" && (r = r.version), e === r;
    case "!==":
      return typeof e == "object" && (e = e.version), typeof r == "object" && (r = r.version), e !== r;
    case "":
    case "=":
    case "==":
      return yC(e, r, n);
    case "!=":
      return vC(e, r, n);
    case ">":
      return $C(e, r, n);
    case ">=":
      return _C(e, r, n);
    case "<":
      return wC(e, r, n);
    case "<=":
      return EC(e, r, n);
    default:
      throw new TypeError(`Invalid operator: ${t}`);
  }
};
var z0 = bC;
const SC = wt, PC = Vi, { safeRe: Mo, t: xo } = ro, TC = (e, t) => {
  if (e instanceof SC)
    return e;
  if (typeof e == "number" && (e = String(e)), typeof e != "string")
    return null;
  t = t || {};
  let r = null;
  if (!t.rtl)
    r = e.match(t.includePrerelease ? Mo[xo.COERCEFULL] : Mo[xo.COERCE]);
  else {
    const c = t.includePrerelease ? Mo[xo.COERCERTLFULL] : Mo[xo.COERCERTL];
    let u;
    for (; (u = c.exec(e)) && (!r || r.index + r[0].length !== e.length); )
      (!r || u.index + u[0].length !== r.index + r[0].length) && (r = u), c.lastIndex = u.index + u[1].length + u[2].length;
    c.lastIndex = -1;
  }
  if (r === null)
    return null;
  const n = r[2], i = r[3] || "0", s = r[4] || "0", o = t.includePrerelease && r[5] ? `-${r[5]}` : "", a = t.includePrerelease && r[6] ? `+${r[6]}` : "";
  return PC(`${n}.${i}.${s}${o}${a}`, t);
};
var RC = TC;
let NC = class {
  constructor() {
    this.max = 1e3, this.map = /* @__PURE__ */ new Map();
  }
  get(t) {
    const r = this.map.get(t);
    if (r !== void 0)
      return this.map.delete(t), this.map.set(t, r), r;
  }
  delete(t) {
    return this.map.delete(t);
  }
  set(t, r) {
    if (!this.delete(t) && r !== void 0) {
      if (this.map.size >= this.max) {
        const i = this.map.keys().next().value;
        this.delete(i);
      }
      this.map.set(t, r);
    }
    return this;
  }
};
var OC = NC, rl, Vp;
function ir() {
  if (Vp) return rl;
  Vp = 1;
  const e = /\s+/g;
  class t {
    constructor(L, V) {
      if (V = i(V), L instanceof t)
        return L.loose === !!V.loose && L.includePrerelease === !!V.includePrerelease ? L : new t(L.raw, V);
      if (L instanceof s)
        return this.raw = L.value, this.set = [[L]], this.formatted = void 0, this;
      if (this.options = V, this.loose = !!V.loose, this.includePrerelease = !!V.includePrerelease, this.raw = L.trim().replace(e, " "), this.set = this.raw.split("||").map((U) => this.parseRange(U.trim())).filter((U) => U.length), !this.set.length)
        throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
      if (this.set.length > 1) {
        const U = this.set[0];
        if (this.set = this.set.filter((q) => !m(q[0])), this.set.length === 0)
          this.set = [U];
        else if (this.set.length > 1) {
          for (const q of this.set)
            if (q.length === 1 && w(q[0])) {
              this.set = [q];
              break;
            }
        }
      }
      this.formatted = void 0;
    }
    get range() {
      if (this.formatted === void 0) {
        this.formatted = "";
        for (let L = 0; L < this.set.length; L++) {
          L > 0 && (this.formatted += "||");
          const V = this.set[L];
          for (let U = 0; U < V.length; U++)
            U > 0 && (this.formatted += " "), this.formatted += V[U].toString().trim();
        }
      }
      return this.formatted;
    }
    format() {
      return this.range;
    }
    toString() {
      return this.range;
    }
    parseRange(L) {
      const U = ((this.options.includePrerelease && d) | (this.options.loose && $)) + ":" + L, q = n.get(U);
      if (q)
        return q;
      const x = this.options.loose, O = x ? c[u.HYPHENRANGELOOSE] : c[u.HYPHENRANGE];
      L = L.replace(O, K(this.options.includePrerelease)), o("hyphen replace", L), L = L.replace(c[u.COMPARATORTRIM], l), o("comparator trim", L), L = L.replace(c[u.TILDETRIM], f), o("tilde trim", L), L = L.replace(c[u.CARETTRIM], p), o("caret trim", L);
      let b = L.split(" ").map((_) => E(_, this.options)).join(" ").split(/\s+/).map((_) => z(_, this.options));
      x && (b = b.filter((_) => (o("loose invalid filter", _, this.options), !!_.match(c[u.COMPARATORLOOSE])))), o("range list", b);
      const P = /* @__PURE__ */ new Map(), S = b.map((_) => new s(_, this.options));
      for (const _ of S) {
        if (m(_))
          return [_];
        P.set(_.value, _);
      }
      P.size > 1 && P.has("") && P.delete("");
      const h = [...P.values()];
      return n.set(U, h), h;
    }
    intersects(L, V) {
      if (!(L instanceof t))
        throw new TypeError("a Range is required");
      return this.set.some((U) => g(U, V) && L.set.some((q) => g(q, V) && U.every((x) => q.every((O) => x.intersects(O, V)))));
    }
    // if ANY of the sets match ALL of its comparators, then pass
    test(L) {
      if (!L)
        return !1;
      if (typeof L == "string")
        try {
          L = new a(L, this.options);
        } catch {
          return !1;
        }
      for (let V = 0; V < this.set.length; V++)
        if (ee(this.set[V], L, this.options))
          return !0;
      return !1;
    }
  }
  rl = t;
  const r = OC, n = new r(), i = Ed, s = fc(), o = lc, a = wt, {
    safeRe: c,
    t: u,
    comparatorTrimReplace: l,
    tildeTrimReplace: f,
    caretTrimReplace: p
  } = ro, { FLAG_INCLUDE_PRERELEASE: d, FLAG_LOOSE: $ } = cc, m = (D) => D.value === "<0.0.0-0", w = (D) => D.value === "", g = (D, L) => {
    let V = !0;
    const U = D.slice();
    let q = U.pop();
    for (; V && U.length; )
      V = U.every((x) => q.intersects(x, L)), q = U.pop();
    return V;
  }, E = (D, L) => (D = D.replace(c[u.BUILD], ""), o("comp", D, L), D = W(D, L), o("caret", D), D = k(D, L), o("tildes", D), D = oe(D, L), o("xrange", D), D = C(D, L), o("stars", D), D), T = (D) => !D || D.toLowerCase() === "x" || D === "*", k = (D, L) => D.trim().split(/\s+/).map((V) => M(V, L)).join(" "), M = (D, L) => {
    const V = L.loose ? c[u.TILDELOOSE] : c[u.TILDE];
    return D.replace(V, (U, q, x, O, b) => {
      o("tilde", D, U, q, x, O, b);
      let P;
      return T(q) ? P = "" : T(x) ? P = `>=${q}.0.0 <${+q + 1}.0.0-0` : T(O) ? P = `>=${q}.${x}.0 <${q}.${+x + 1}.0-0` : b ? (o("replaceTilde pr", b), P = `>=${q}.${x}.${O}-${b} <${q}.${+x + 1}.0-0`) : P = `>=${q}.${x}.${O} <${q}.${+x + 1}.0-0`, o("tilde return", P), P;
    });
  }, W = (D, L) => D.trim().split(/\s+/).map((V) => X(V, L)).join(" "), X = (D, L) => {
    o("caret", D, L);
    const V = L.loose ? c[u.CARETLOOSE] : c[u.CARET], U = L.includePrerelease ? "-0" : "";
    return D.replace(V, (q, x, O, b, P) => {
      o("caret", D, q, x, O, b, P);
      let S;
      return T(x) ? S = "" : T(O) ? S = `>=${x}.0.0${U} <${+x + 1}.0.0-0` : T(b) ? x === "0" ? S = `>=${x}.${O}.0${U} <${x}.${+O + 1}.0-0` : S = `>=${x}.${O}.0${U} <${+x + 1}.0.0-0` : P ? (o("replaceCaret pr", P), x === "0" ? O === "0" ? S = `>=${x}.${O}.${b}-${P} <${x}.${O}.${+b + 1}-0` : S = `>=${x}.${O}.${b}-${P} <${x}.${+O + 1}.0-0` : S = `>=${x}.${O}.${b}-${P} <${+x + 1}.0.0-0`) : (o("no pr"), x === "0" ? O === "0" ? S = `>=${x}.${O}.${b}${U} <${x}.${O}.${+b + 1}-0` : S = `>=${x}.${O}.${b}${U} <${x}.${+O + 1}.0-0` : S = `>=${x}.${O}.${b} <${+x + 1}.0.0-0`), o("caret return", S), S;
    });
  }, oe = (D, L) => (o("replaceXRanges", D, L), D.split(/\s+/).map((V) => Y(V, L)).join(" ")), Y = (D, L) => {
    D = D.trim();
    const V = L.loose ? c[u.XRANGELOOSE] : c[u.XRANGE];
    return D.replace(V, (U, q, x, O, b, P) => {
      o("xRange", D, U, q, x, O, b, P);
      const S = T(x), h = S || T(O), _ = h || T(b), N = _;
      return q === "=" && N && (q = ""), P = L.includePrerelease ? "-0" : "", S ? q === ">" || q === "<" ? U = "<0.0.0-0" : U = "*" : q && N ? (h && (O = 0), b = 0, q === ">" ? (q = ">=", h ? (x = +x + 1, O = 0, b = 0) : (O = +O + 1, b = 0)) : q === "<=" && (q = "<", h ? x = +x + 1 : O = +O + 1), q === "<" && (P = "-0"), U = `${q + x}.${O}.${b}${P}`) : h ? U = `>=${x}.0.0${P} <${+x + 1}.0.0-0` : _ && (U = `>=${x}.${O}.0${P} <${x}.${+O + 1}.0-0`), o("xRange return", U), U;
    });
  }, C = (D, L) => (o("replaceStars", D, L), D.trim().replace(c[u.STAR], "")), z = (D, L) => (o("replaceGTE0", D, L), D.trim().replace(c[L.includePrerelease ? u.GTE0PRE : u.GTE0], "")), K = (D) => (L, V, U, q, x, O, b, P, S, h, _, N) => (T(U) ? V = "" : T(q) ? V = `>=${U}.0.0${D ? "-0" : ""}` : T(x) ? V = `>=${U}.${q}.0${D ? "-0" : ""}` : O ? V = `>=${V}` : V = `>=${V}${D ? "-0" : ""}`, T(S) ? P = "" : T(h) ? P = `<${+S + 1}.0.0-0` : T(_) ? P = `<${S}.${+h + 1}.0-0` : N ? P = `<=${S}.${h}.${_}-${N}` : D ? P = `<${S}.${h}.${+_ + 1}-0` : P = `<=${P}`, `${V} ${P}`.trim()), ee = (D, L, V) => {
    for (let U = 0; U < D.length; U++)
      if (!D[U].test(L))
        return !1;
    if (L.prerelease.length && !V.includePrerelease) {
      for (let U = 0; U < D.length; U++)
        if (o(D[U].semver), D[U].semver !== s.ANY && D[U].semver.prerelease.length > 0) {
          const q = D[U].semver;
          if (q.major === L.major && q.minor === L.minor && q.patch === L.patch)
            return !0;
        }
      return !1;
    }
    return !0;
  };
  return rl;
}
var nl, qp;
function fc() {
  if (qp) return nl;
  qp = 1;
  const e = Symbol("SemVer ANY");
  class t {
    static get ANY() {
      return e;
    }
    constructor(l, f) {
      if (f = r(f), l instanceof t) {
        if (l.loose === !!f.loose)
          return l;
        l = l.value;
      }
      l = l.trim().split(/\s+/).join(" "), o("comparator", l, f), this.options = f, this.loose = !!f.loose, this.parse(l), this.semver === e ? this.value = "" : this.value = this.operator + this.semver.version, o("comp", this);
    }
    parse(l) {
      const f = this.options.loose ? n[i.COMPARATORLOOSE] : n[i.COMPARATOR], p = l.match(f);
      if (!p)
        throw new TypeError(`Invalid comparator: ${l}`);
      this.operator = p[1] !== void 0 ? p[1] : "", this.operator === "=" && (this.operator = ""), p[2] ? this.semver = new a(p[2], this.options.loose) : this.semver = e;
    }
    toString() {
      return this.value;
    }
    test(l) {
      if (o("Comparator.test", l, this.options.loose), this.semver === e || l === e)
        return !0;
      if (typeof l == "string")
        try {
          l = new a(l, this.options);
        } catch {
          return !1;
        }
      return s(l, this.operator, this.semver, this.options);
    }
    intersects(l, f) {
      if (!(l instanceof t))
        throw new TypeError("a Comparator is required");
      return this.operator === "" ? this.value === "" ? !0 : new c(l.value, f).test(this.value) : l.operator === "" ? l.value === "" ? !0 : new c(this.value, f).test(l.semver) : (f = r(f), f.includePrerelease && (this.value === "<0.0.0-0" || l.value === "<0.0.0-0") || !f.includePrerelease && (this.value.startsWith("<0.0.0") || l.value.startsWith("<0.0.0")) ? !1 : !!(this.operator.startsWith(">") && l.operator.startsWith(">") || this.operator.startsWith("<") && l.operator.startsWith("<") || this.semver.version === l.semver.version && this.operator.includes("=") && l.operator.includes("=") || s(this.semver, "<", l.semver, f) && this.operator.startsWith(">") && l.operator.startsWith("<") || s(this.semver, ">", l.semver, f) && this.operator.startsWith("<") && l.operator.startsWith(">")));
    }
  }
  nl = t;
  const r = Ed, { safeRe: n, t: i } = ro, s = z0, o = lc, a = wt, c = ir();
  return nl;
}
const AC = ir(), IC = (e, t, r) => {
  try {
    t = new AC(t, r);
  } catch {
    return !1;
  }
  return t.test(e);
};
var dc = IC;
const CC = ir(), DC = (e, t) => new CC(e, t).set.map((r) => r.map((n) => n.value).join(" ").trim().split(" "));
var kC = DC;
const LC = wt, FC = ir(), jC = (e, t, r) => {
  let n = null, i = null, s = null;
  try {
    s = new FC(t, r);
  } catch {
    return null;
  }
  return e.forEach((o) => {
    s.test(o) && (!n || i.compare(o) === -1) && (n = o, i = new LC(n, r));
  }), n;
};
var UC = jC;
const MC = wt, xC = ir(), VC = (e, t, r) => {
  let n = null, i = null, s = null;
  try {
    s = new xC(t, r);
  } catch {
    return null;
  }
  return e.forEach((o) => {
    s.test(o) && (!n || i.compare(o) === 1) && (n = o, i = new MC(n, r));
  }), n;
};
var qC = VC;
const il = wt, BC = ir(), Bp = uc, GC = (e, t) => {
  e = new BC(e, t);
  let r = new il("0.0.0");
  if (e.test(r) || (r = new il("0.0.0-0"), e.test(r)))
    return r;
  r = null;
  for (let n = 0; n < e.set.length; ++n) {
    const i = e.set[n];
    let s = null;
    i.forEach((o) => {
      const a = new il(o.semver.version);
      switch (o.operator) {
        case ">":
          a.prerelease.length === 0 ? a.patch++ : a.prerelease.push(0), a.raw = a.format();
        case "":
        case ">=":
          (!s || Bp(a, s)) && (s = a);
          break;
        case "<":
        case "<=":
          break;
        default:
          throw new Error(`Unexpected operation: ${o.operator}`);
      }
    }), s && (!r || Bp(r, s)) && (r = s);
  }
  return r && e.test(r) ? r : null;
};
var HC = GC;
const zC = ir(), WC = (e, t) => {
  try {
    return new zC(e, t).range || "*";
  } catch {
    return null;
  }
};
var KC = WC;
const YC = wt, W0 = fc(), { ANY: XC } = W0, JC = ir(), QC = dc, Gp = uc, Hp = Sd, ZC = Td, eD = Pd, tD = (e, t, r, n) => {
  e = new YC(e, n), t = new JC(t, n);
  let i, s, o, a, c;
  switch (r) {
    case ">":
      i = Gp, s = ZC, o = Hp, a = ">", c = ">=";
      break;
    case "<":
      i = Hp, s = eD, o = Gp, a = "<", c = "<=";
      break;
    default:
      throw new TypeError('Must provide a hilo val of "<" or ">"');
  }
  if (QC(e, t, n))
    return !1;
  for (let u = 0; u < t.set.length; ++u) {
    const l = t.set[u];
    let f = null, p = null;
    if (l.forEach((d) => {
      d.semver === XC && (d = new W0(">=0.0.0")), f = f || d, p = p || d, i(d.semver, f.semver, n) ? f = d : o(d.semver, p.semver, n) && (p = d);
    }), f.operator === a || f.operator === c || (!p.operator || p.operator === a) && s(e, p.semver))
      return !1;
    if (p.operator === c && o(e, p.semver))
      return !1;
  }
  return !0;
};
var Rd = tD;
const rD = Rd, nD = (e, t, r) => rD(e, t, ">", r);
var iD = nD;
const sD = Rd, oD = (e, t, r) => sD(e, t, "<", r);
var aD = oD;
const zp = ir(), cD = (e, t, r) => (e = new zp(e, r), t = new zp(t, r), e.intersects(t, r));
var lD = cD;
const uD = dc, fD = nr;
var dD = (e, t, r) => {
  const n = [];
  let i = null, s = null;
  const o = e.sort((l, f) => fD(l, f, r));
  for (const l of o)
    uD(l, t, r) ? (s = l, i || (i = l)) : (s && n.push([i, s]), s = null, i = null);
  i && n.push([i, null]);
  const a = [];
  for (const [l, f] of n)
    l === f ? a.push(l) : !f && l === o[0] ? a.push("*") : f ? l === o[0] ? a.push(`<=${f}`) : a.push(`${l} - ${f}`) : a.push(`>=${l}`);
  const c = a.join(" || "), u = typeof t.raw == "string" ? t.raw : String(t);
  return c.length < u.length ? c : t;
};
const Wp = ir(), Nd = fc(), { ANY: sl } = Nd, ss = dc, Od = nr, hD = (e, t, r = {}) => {
  if (e === t)
    return !0;
  e = new Wp(e, r), t = new Wp(t, r);
  let n = !1;
  e: for (const i of e.set) {
    for (const s of t.set) {
      const o = mD(i, s, r);
      if (n = n || o !== null, o)
        continue e;
    }
    if (n)
      return !1;
  }
  return !0;
}, pD = [new Nd(">=0.0.0-0")], Kp = [new Nd(">=0.0.0")], mD = (e, t, r) => {
  if (e === t)
    return !0;
  if (e.length === 1 && e[0].semver === sl) {
    if (t.length === 1 && t[0].semver === sl)
      return !0;
    r.includePrerelease ? e = pD : e = Kp;
  }
  if (t.length === 1 && t[0].semver === sl) {
    if (r.includePrerelease)
      return !0;
    t = Kp;
  }
  const n = /* @__PURE__ */ new Set();
  let i, s;
  for (const d of e)
    d.operator === ">" || d.operator === ">=" ? i = Yp(i, d, r) : d.operator === "<" || d.operator === "<=" ? s = Xp(s, d, r) : n.add(d.semver);
  if (n.size > 1)
    return null;
  let o;
  if (i && s) {
    if (o = Od(i.semver, s.semver, r), o > 0)
      return null;
    if (o === 0 && (i.operator !== ">=" || s.operator !== "<="))
      return null;
  }
  for (const d of n) {
    if (i && !ss(d, String(i), r) || s && !ss(d, String(s), r))
      return null;
    for (const $ of t)
      if (!ss(d, String($), r))
        return !1;
    return !0;
  }
  let a, c, u, l, f = s && !r.includePrerelease && s.semver.prerelease.length ? s.semver : !1, p = i && !r.includePrerelease && i.semver.prerelease.length ? i.semver : !1;
  f && f.prerelease.length === 1 && s.operator === "<" && f.prerelease[0] === 0 && (f = !1);
  for (const d of t) {
    if (l = l || d.operator === ">" || d.operator === ">=", u = u || d.operator === "<" || d.operator === "<=", i) {
      if (p && d.semver.prerelease && d.semver.prerelease.length && d.semver.major === p.major && d.semver.minor === p.minor && d.semver.patch === p.patch && (p = !1), d.operator === ">" || d.operator === ">=") {
        if (a = Yp(i, d, r), a === d && a !== i)
          return !1;
      } else if (i.operator === ">=" && !ss(i.semver, String(d), r))
        return !1;
    }
    if (s) {
      if (f && d.semver.prerelease && d.semver.prerelease.length && d.semver.major === f.major && d.semver.minor === f.minor && d.semver.patch === f.patch && (f = !1), d.operator === "<" || d.operator === "<=") {
        if (c = Xp(s, d, r), c === d && c !== s)
          return !1;
      } else if (s.operator === "<=" && !ss(s.semver, String(d), r))
        return !1;
    }
    if (!d.operator && (s || i) && o !== 0)
      return !1;
  }
  return !(i && u && !s && o !== 0 || s && l && !i && o !== 0 || p || f);
}, Yp = (e, t, r) => {
  if (!e)
    return t;
  const n = Od(e.semver, t.semver, r);
  return n > 0 ? e : n < 0 || t.operator === ">" && e.operator === ">=" ? t : e;
}, Xp = (e, t, r) => {
  if (!e)
    return t;
  const n = Od(e.semver, t.semver, r);
  return n < 0 ? e : n > 0 || t.operator === "<" && e.operator === "<=" ? t : e;
};
var gD = hD;
const ol = ro, Jp = cc, yD = wt, Qp = B0, vD = Vi, $D = PI, _D = NI, wD = AI, ED = CI, bD = LI, SD = UI, PD = VI, TD = GI, RD = nr, ND = KI, OD = JI, AD = bd, ID = tC, CD = iC, DD = uc, kD = Sd, LD = G0, FD = H0, jD = Pd, UD = Td, MD = z0, xD = RC, VD = fc(), qD = ir(), BD = dc, GD = kC, HD = UC, zD = qC, WD = HC, KD = KC, YD = Rd, XD = iD, JD = aD, QD = lD, ZD = dD, ek = gD;
var tk = {
  parse: vD,
  valid: $D,
  clean: _D,
  inc: wD,
  diff: ED,
  major: bD,
  minor: SD,
  patch: PD,
  prerelease: TD,
  compare: RD,
  rcompare: ND,
  compareLoose: OD,
  compareBuild: AD,
  sort: ID,
  rsort: CD,
  gt: DD,
  lt: kD,
  eq: LD,
  neq: FD,
  gte: jD,
  lte: UD,
  cmp: MD,
  coerce: xD,
  Comparator: VD,
  Range: qD,
  satisfies: BD,
  toComparators: GD,
  maxSatisfying: HD,
  minSatisfying: zD,
  minVersion: WD,
  validRange: KD,
  outside: YD,
  gtr: XD,
  ltr: JD,
  intersects: QD,
  simplifyRange: ZD,
  subset: ek,
  SemVer: yD,
  re: ol.re,
  src: ol.src,
  tokens: ol.t,
  SEMVER_SPEC_VERSION: Jp.SEMVER_SPEC_VERSION,
  RELEASE_TYPES: Jp.RELEASE_TYPES,
  compareIdentifiers: Qp.compareIdentifiers,
  rcompareIdentifiers: Qp.rcompareIdentifiers
};
const Jn = /* @__PURE__ */ hy(tk), rk = Object.prototype.toString, nk = "[object Uint8Array]", ik = "[object ArrayBuffer]";
function K0(e, t, r) {
  return e ? e.constructor === t ? !0 : rk.call(e) === r : !1;
}
function Y0(e) {
  return K0(e, Uint8Array, nk);
}
function sk(e) {
  return K0(e, ArrayBuffer, ik);
}
function ok(e) {
  return Y0(e) || sk(e);
}
function ak(e) {
  if (!Y0(e))
    throw new TypeError(`Expected \`Uint8Array\`, got \`${typeof e}\``);
}
function ck(e) {
  if (!ok(e))
    throw new TypeError(`Expected \`Uint8Array\` or \`ArrayBuffer\`, got \`${typeof e}\``);
}
function Zp(e, t) {
  if (e.length === 0)
    return new Uint8Array(0);
  t ?? (t = e.reduce((i, s) => i + s.length, 0));
  const r = new Uint8Array(t);
  let n = 0;
  for (const i of e)
    ak(i), r.set(i, n), n += i.length;
  return r;
}
const Vo = {
  utf8: new globalThis.TextDecoder("utf8")
};
function em(e, t = "utf8") {
  return ck(e), Vo[t] ?? (Vo[t] = new globalThis.TextDecoder(t)), Vo[t].decode(e);
}
function lk(e) {
  if (typeof e != "string")
    throw new TypeError(`Expected \`string\`, got \`${typeof e}\``);
}
const uk = new globalThis.TextEncoder();
function al(e) {
  return lk(e), uk.encode(e);
}
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
const fk = tI.default, tm = "aes-256-cbc", Qn = () => /* @__PURE__ */ Object.create(null), dk = (e) => e != null, hk = (e, t) => {
  const r = /* @__PURE__ */ new Set([
    "undefined",
    "symbol",
    "function"
  ]), n = typeof t;
  if (r.has(n))
    throw new TypeError(`Setting a value of type \`${n}\` for key \`${e}\` is not allowed as it's not supported by JSON`);
}, pa = "__internal__", cl = `${pa}.migrations.version`;
var Qr, Nr, Lt, Or;
class pk {
  constructor(t = {}) {
    Ji(this, "path");
    Ji(this, "events");
    Qi(this, Qr);
    Qi(this, Nr);
    Qi(this, Lt);
    Qi(this, Or, {});
    Ji(this, "_deserialize", (t) => JSON.parse(t));
    Ji(this, "_serialize", (t) => JSON.stringify(t, void 0, "	"));
    const r = {
      configName: "config",
      fileExtension: "json",
      projectSuffix: "nodejs",
      clearInvalidConfig: !1,
      accessPropertiesByDotNotation: !0,
      configFileMode: 438,
      ...t
    };
    if (!r.cwd) {
      if (!r.projectName)
        throw new Error("Please specify the `projectName` option.");
      r.cwd = Pw(r.projectName, { suffix: r.projectSuffix }).config;
    }
    if (Zi(this, Lt, r), r.schema ?? r.ajvOptions ?? r.rootSchema) {
      if (r.schema && typeof r.schema != "object")
        throw new TypeError("The `schema` option must be an object.");
      const o = new V1.Ajv2020({
        allErrors: !0,
        useDefaults: !0,
        ...r.ajvOptions
      });
      fk(o);
      const a = {
        ...r.rootSchema,
        type: "object",
        properties: r.schema
      };
      Zi(this, Qr, o.compile(a));
      for (const [c, u] of Object.entries(r.schema ?? {}))
        u != null && u.default && (De(this, Or)[c] = u.default);
    }
    r.defaults && Zi(this, Or, {
      ...De(this, Or),
      ...r.defaults
    }), r.serialize && (this._serialize = r.serialize), r.deserialize && (this._deserialize = r.deserialize), this.events = new EventTarget(), Zi(this, Nr, r.encryptionKey);
    const n = r.fileExtension ? `.${r.fileExtension}` : "";
    this.path = pe.resolve(r.cwd, `${r.configName ?? "config"}${n}`);
    const i = this.store, s = Object.assign(Qn(), r.defaults, i);
    if (r.migrations) {
      if (!r.projectVersion)
        throw new Error("Please specify the `projectVersion` option.");
      this._migrate(r.migrations, r.projectVersion, r.beforeEachMigration);
    }
    this._validate(s);
    try {
      mw.deepEqual(i, s);
    } catch {
      this.store = s;
    }
    r.watch && this._watch();
  }
  get(t, r) {
    if (De(this, Lt).accessPropertiesByDotNotation)
      return this._get(t, r);
    const { store: n } = this;
    return t in n ? n[t] : r;
  }
  set(t, r) {
    if (typeof t != "string" && typeof t != "object")
      throw new TypeError(`Expected \`key\` to be of type \`string\` or \`object\`, got ${typeof t}`);
    if (typeof t != "object" && r === void 0)
      throw new TypeError("Use `delete()` to clear values");
    if (this._containsReservedKey(t))
      throw new TypeError(`Please don't use the ${pa} key, as it's used to manage this module internal operations.`);
    const { store: n } = this, i = (s, o) => {
      hk(s, o), De(this, Lt).accessPropertiesByDotNotation ? Ih(n, s, o) : n[s] = o;
    };
    if (typeof t == "object") {
      const s = t;
      for (const [o, a] of Object.entries(s))
        i(o, a);
    } else
      i(t, r);
    this.store = n;
  }
  has(t) {
    return De(this, Lt).accessPropertiesByDotNotation ? ww(this.store, t) : t in this.store;
  }
  /**
      Reset items to their default values, as defined by the `defaults` or `schema` option.
  
      @see `clear()` to reset all items.
  
      @param keys - The keys of the items to reset.
      */
  reset(...t) {
    for (const r of t)
      dk(De(this, Or)[r]) && this.set(r, De(this, Or)[r]);
  }
  delete(t) {
    const { store: r } = this;
    De(this, Lt).accessPropertiesByDotNotation ? _w(r, t) : delete r[t], this.store = r;
  }
  /**
      Delete all items.
  
      This resets known items to their default values, if defined by the `defaults` or `schema` option.
      */
  clear() {
    this.store = Qn();
    for (const t of Object.keys(De(this, Or)))
      this.reset(t);
  }
  onDidChange(t, r) {
    if (typeof t != "string")
      throw new TypeError(`Expected \`key\` to be of type \`string\`, got ${typeof t}`);
    if (typeof r != "function")
      throw new TypeError(`Expected \`callback\` to be of type \`function\`, got ${typeof r}`);
    return this._handleChange(() => this.get(t), r);
  }
  /**
      Watches the whole config object, calling `callback` on any changes.
  
      @param callback - A callback function that is called on any changes. When a `key` is first set `oldValue` will be `undefined`, and when a key is deleted `newValue` will be `undefined`.
      @returns A function, that when called, will unsubscribe.
      */
  onDidAnyChange(t) {
    if (typeof t != "function")
      throw new TypeError(`Expected \`callback\` to be of type \`function\`, got ${typeof t}`);
    return this._handleChange(() => this.store, t);
  }
  get size() {
    return Object.keys(this.store).length;
  }
  /**
      Get all the config as an object or replace the current config with an object.
  
      @example
      ```
      console.log(config.store);
      //=> {name: 'John', age: 30}
      ```
  
      @example
      ```
      config.store = {
          hello: 'world'
      };
      ```
      */
  get store() {
    try {
      const t = fe.readFileSync(this.path, De(this, Nr) ? null : "utf8"), r = this._encryptData(t), n = this._deserialize(r);
      return this._validate(n), Object.assign(Qn(), n);
    } catch (t) {
      if ((t == null ? void 0 : t.code) === "ENOENT")
        return this._ensureDirectory(), Qn();
      if (De(this, Lt).clearInvalidConfig && t.name === "SyntaxError")
        return Qn();
      throw t;
    }
  }
  set store(t) {
    this._ensureDirectory(), this._validate(t), this._write(t), this.events.dispatchEvent(new Event("change"));
  }
  *[Symbol.iterator]() {
    for (const [t, r] of Object.entries(this.store))
      yield [t, r];
  }
  _encryptData(t) {
    if (!De(this, Nr))
      return typeof t == "string" ? t : em(t);
    try {
      const r = t.slice(0, 16), n = es.pbkdf2Sync(De(this, Nr), r.toString(), 1e4, 32, "sha512"), i = es.createDecipheriv(tm, n, r), s = t.slice(17), o = typeof s == "string" ? al(s) : s;
      return em(Zp([i.update(o), i.final()]));
    } catch {
    }
    return t.toString();
  }
  _handleChange(t, r) {
    let n = t();
    const i = () => {
      const s = n, o = t();
      pw(o, s) || (n = o, r.call(this, o, s));
    };
    return this.events.addEventListener("change", i), () => {
      this.events.removeEventListener("change", i);
    };
  }
  _validate(t) {
    if (!De(this, Qr) || De(this, Qr).call(this, t) || !De(this, Qr).errors)
      return;
    const n = De(this, Qr).errors.map(({ instancePath: i, message: s = "" }) => `\`${i.slice(1)}\` ${s}`);
    throw new Error("Config schema violation: " + n.join("; "));
  }
  _ensureDirectory() {
    fe.mkdirSync(pe.dirname(this.path), { recursive: !0 });
  }
  _write(t) {
    let r = this._serialize(t);
    if (De(this, Nr)) {
      const n = es.randomBytes(16), i = es.pbkdf2Sync(De(this, Nr), n.toString(), 1e4, 32, "sha512"), s = es.createCipheriv(tm, i, n);
      r = Zp([n, al(":"), s.update(al(r)), s.final()]);
    }
    if (Ue.env.SNAP)
      fe.writeFileSync(this.path, r, { mode: De(this, Lt).configFileMode });
    else
      try {
        dy(this.path, r, { mode: De(this, Lt).configFileMode });
      } catch (n) {
        if ((n == null ? void 0 : n.code) === "EXDEV") {
          fe.writeFileSync(this.path, r, { mode: De(this, Lt).configFileMode });
          return;
        }
        throw n;
      }
  }
  _watch() {
    this._ensureDirectory(), fe.existsSync(this.path) || this._write(Qn()), Ue.platform === "win32" ? fe.watch(this.path, { persistent: !1 }, Dp(() => {
      this.events.dispatchEvent(new Event("change"));
    }, { wait: 100 })) : fe.watchFile(this.path, { persistent: !1 }, Dp(() => {
      this.events.dispatchEvent(new Event("change"));
    }, { wait: 5e3 }));
  }
  _migrate(t, r, n) {
    let i = this._get(cl, "0.0.0");
    const s = Object.keys(t).filter((a) => this._shouldPerformMigration(a, i, r));
    let o = { ...this.store };
    for (const a of s)
      try {
        n && n(this, {
          fromVersion: i,
          toVersion: a,
          finalVersion: r,
          versions: s
        });
        const c = t[a];
        c == null || c(this), this._set(cl, a), i = a, o = { ...this.store };
      } catch (c) {
        throw this.store = o, new Error(`Something went wrong during the migration! Changes applied to the store until this failed migration will be restored. ${c}`);
      }
    (this._isVersionInRangeFormat(i) || !Jn.eq(i, r)) && this._set(cl, r);
  }
  _containsReservedKey(t) {
    return typeof t == "object" && Object.keys(t)[0] === pa ? !0 : typeof t != "string" ? !1 : De(this, Lt).accessPropertiesByDotNotation ? !!t.startsWith(`${pa}.`) : !1;
  }
  _isVersionInRangeFormat(t) {
    return Jn.clean(t) === null;
  }
  _shouldPerformMigration(t, r, n) {
    return this._isVersionInRangeFormat(t) ? r !== "0.0.0" && Jn.satisfies(r, t) ? !1 : Jn.satisfies(n, t) : !(Jn.lte(t, r) || Jn.gt(t, n));
  }
  _get(t, r) {
    return $w(this.store, t, r);
  }
  _set(t, r) {
    const { store: n } = this;
    Ih(n, t, r), this.store = n;
  }
}
Qr = new WeakMap(), Nr = new WeakMap(), Lt = new WeakMap(), Or = new WeakMap();
const { app: ma, ipcMain: du, shell: mk } = Cr;
let rm = !1;
const nm = () => {
  if (!du || !ma)
    throw new Error("Electron Store: You need to call `.initRenderer()` from the main process.");
  const e = {
    defaultCwd: ma.getPath("userData"),
    appVersion: ma.getVersion()
  };
  return rm || (du.on("electron-store-get-data", (t) => {
    t.returnValue = e;
  }), rm = !0), e;
};
class gk extends pk {
  constructor(t) {
    let r, n;
    if (Ue.type === "renderer") {
      const i = Cr.ipcRenderer.sendSync("electron-store-get-data");
      if (!i)
        throw new Error("Electron Store: You need to call `.initRenderer()` from the main process.");
      ({ defaultCwd: r, appVersion: n } = i);
    } else du && ma && ({ defaultCwd: r, appVersion: n } = nm());
    t = {
      name: "config",
      ...t
    }, t.projectVersion || (t.projectVersion = n), t.cwd ? t.cwd = pe.isAbsolute(t.cwd) ? t.cwd : pe.join(r, t.cwd) : t.cwd = r, t.configName = t.name, delete t.name, super(t);
  }
  static initRenderer() {
    nm();
  }
  async openInEditor() {
    const t = await mk.openPath(this.path);
    if (t)
      throw new Error(t);
  }
}
const dr = new gk({
  defaults: { authToken: null, settings: {} }
});
function yk(e, t) {
  e.handle("auth:get-token", () => {
    const r = dr.get("authToken", null);
    return console.log(
      "[ipc] auth:get-token ->",
      typeof r == "string" ? `token length ${r.length}` : "null"
    ), r;
  }), e.handle("auth:set-token", (r, n) => (dr.set("authToken", n), !0)), e.handle("auth:sign-out", () => (dr.set("authToken", null), !0)), e.handle("storage:get", (r, n) => dr.get(n)), e.handle("storage:set", (r, n, i) => (dr.set(n, i), !0)), e.handle("storage:remove", (r, n) => (dr.delete(n), !0)), e.handle("open-external", (r, n) => typeof n == "string" && (n.startsWith("https:") || n.startsWith("http:")) ? (iy.openExternal(n), !0) : !1), e.handle("navigate", async (r, n) => {
    var o;
    console.log("[ipc] navigate called, url:", (n == null ? void 0 : n.slice(0, 80)) + "...");
    const i = t();
    if (console.log("[ipc] navigate win:", !!i, "destroyed:", (o = i == null ? void 0 : i.isDestroyed) == null ? void 0 : o.call(i)), !i || i.isDestroyed() || typeof n != "string" || !n.startsWith("https:") && !n.startsWith("http:"))
      return console.log("[ipc] navigate returning false"), !1;
    const s = dr.get("authToken", null);
    if (s)
      try {
        const a = new URL(n), c = `${a.protocol}//${a.host}`, u = a.hostname === "localhost" || a.hostname === "127.0.0.1";
        await i.webContents.session.cookies.set({
          url: c,
          name: "token",
          value: s,
          path: "/",
          secure: a.protocol === "https:",
          httpOnly: !0,
          sameSite: "lax",
          ...u ? {} : { domain: `.${a.hostname}` }
        });
      } catch {
      }
    return console.log("[ipc] navigate loading URL, setting size"), i.loadURL(n), i.setSize(900, 700), i.setMinimumSize(600, 500), console.log("[ipc] navigate done"), !0;
  }), e.handle("desktop:get-sources", async () => {
    const { desktopCapturer: r } = await import("electron");
    return r.getSources({
      types: ["screen", "window"],
      thumbnailSize: { width: 150, height: 150 }
    });
  }), e.handle(
    "desktop:get-source-for-rect",
    async (r, n) => {
      const i = tr.fromWebContents(r.sender), s = t();
      if (!i || !s || i.id !== s.id || !n || typeof n.x != "number" || typeof n.y != "number" || typeof n.width != "number" || typeof n.height != "number" || n.width < 1 || n.height < 1)
        return null;
      const o = n.x + n.width / 2, a = n.y + n.height / 2, c = As.getDisplayNearestPoint({ x: Math.round(o), y: Math.round(a) }), { desktopCapturer: u } = await import("electron"), l = await u.getSources({
        types: ["screen"],
        thumbnailSize: { width: 1, height: 1 }
      }), f = String(c.id);
      let p = l.find((d) => d.display_id === f);
      if (!p) {
        const d = l.filter(($) => $.id.startsWith("screen:"));
        d.length === 1 && (p = d[0]);
      }
      return p ? {
        sourceId: p.id,
        bounds: {
          x: c.bounds.x,
          y: c.bounds.y,
          width: c.bounds.width,
          height: c.bounds.height
        },
        scaleFactor: c.scaleFactor
      } : null;
    }
  );
}
const ll = /* @__PURE__ */ new Map();
function os(e, t) {
  try {
    e(t);
  } catch (r) {
    console.warn(
      "[vidro desktop-capturer] display media callback failed (often user cancel):",
      r instanceof Error ? r.message : r
    );
  }
}
function im(e, t) {
  const r = { video: t };
  return e.audioRequested && process.platform === "win32" && (r.audio = "loopback"), r;
}
function vk(e, t) {
  hr.handle("desktop-capture-submit", (r, n, i) => {
    if (typeof n != "string") return !1;
    const s = ll.get(n);
    if (!s) return !1;
    const o = typeof i == "string" && i.length > 0 ? i : null;
    if (!o)
      return s.finish(null), !0;
    const a = s.sources.find((c) => c.id === o) ?? s.sources[0] ?? null;
    return s.finish(a), !0;
  }), e.setDisplayMediaRequestHandler((r, n) => {
    (async () => {
      const { desktopCapturer: i } = await import("electron");
      let s;
      try {
        s = await i.getSources({
          types: ["screen", "window"],
          thumbnailSize: { width: 320, height: 180 }
        });
      } catch {
        os(n, {});
        return;
      }
      if (!s.length) {
        os(n, {});
        return;
      }
      const o = t();
      if (!o || o.isDestroyed()) {
        os(n, im(r, s[0]));
        return;
      }
      const a = crypto.randomUUID();
      let c = !1;
      const u = (d) => {
        c || (c = !0, ll.delete(a), d ? os(n, im(r, d)) : os(n, {}));
      }, l = setTimeout(() => {
        u(s[0] ?? null);
      }, 12e4), f = (d) => {
        clearTimeout(l), u(d);
      };
      ll.set(a, { finish: f, sources: s });
      const p = {
        requestId: a,
        sources: s.map((d) => ({
          id: d.id,
          name: d.name,
          thumbnailDataUrl: d.thumbnail.toDataURL()
        }))
      };
      o.webContents.send("desktop-capture-pick", p);
    })();
  });
}
function $k(e) {
  e.setPermissionCheckHandler((t, r) => r === "media"), e.setPermissionRequestHandler((t, r, n) => {
    if (r === "display-capture" || r === "media") {
      n(!0);
      return;
    }
    n(!1);
  });
}
const _k = pe.dirname(sy(import.meta.url)), wk = pe.join(_k, "../.."), Vn = typeof import.meta < "u" && "Tapt" || process.env.VITE_APP_NAME || "Vidro";
function hc() {
  const e = pe.join(wk, "resources", "icon.png");
  return fe.existsSync(e) ? e : void 0;
}
const Ad = "[vidro]";
function X0() {
  return !ft.isPackaged || process.env.VIDRO_DEBUG === "1" || process.env.VIDRO_DEBUG_WEBCAM === "1";
}
function Vt(e, ...t) {
  X0() && console.log(Ad, `[${e}]`, ...t);
}
function Ek(e, ...t) {
  X0() && console.warn(Ad, `[${e}]`, ...t);
}
function bk(e, ...t) {
  console.error(Ad, `[${e}]`, ...t);
}
let Fe = null;
const ul = 172;
function sm(e, t) {
  const r = tr.fromWebContents(e.sender), n = t();
  return !!(r && n && r.id === n.id);
}
function J0(e) {
  Vt("webcam-preview", "close", e), Fe && !Fe.isDestroyed() && Fe.close(), Fe = null;
}
function Sk(e) {
  var n;
  let t = ((n = e.devServerUrl) == null ? void 0 : n.replace(/\/$/, "")) ?? "";
  if (!t && !ft.isPackaged && e.getMainWindow) {
    const i = e.getMainWindow();
    if (i && !i.isDestroyed())
      try {
        const s = i.webContents.getURL();
        (s.startsWith("http://") || s.startsWith("https://")) && (t = new URL(s).origin);
      } catch {
      }
  }
  if (t) {
    const i = `${t}/webcam-preview.html`;
    return Vt("webcam-preview", "resolveWebcamPageUrl → HTTP", i, {
      devServerEnv: e.devServerUrl ?? "(none)",
      inferredFromMain: !e.devServerUrl
    }), i;
  }
  const r = pe.join(e.rendererDist, "webcam-preview.html");
  return Vt("webcam-preview", "resolveWebcamPageUrl → FILE", r), r;
}
function Pk(e, t) {
  const r = Sk(t);
  r.startsWith("http://") || r.startsWith("https://") ? e.loadURL(r) : e.loadFile(r);
}
function Tk(e) {
  if (Fe && !Fe.isDestroyed()) {
    Vt("webcam-preview", "ensure: window already exists, skip create");
    return;
  }
  Vt("webcam-preview", "ensure: creating window"), Da(e);
}
function Da(e) {
  if (Fe && !Fe.isDestroyed()) {
    Vt("webcam-preview", "openOrFocus: existing window → showInactive"), Fe.showInactive();
    return;
  }
  Vt("webcam-preview", "openOrFocus: new BrowserWindow", {
    packaged: ft.isPackaged,
    preload: e.preloadPath
  }), Fe = new tr({
    title: `${Vn} — Camera preview`,
    icon: hc(),
    width: ul,
    height: ul,
    frame: !1,
    transparent: !0,
    alwaysOnTop: !0,
    skipTaskbar: !1,
    resizable: !1,
    movable: !0,
    focusable: !0,
    hasShadow: !1,
    backgroundColor: "#00000000",
    show: !1,
    webPreferences: {
      preload: e.preloadPath,
      contextIsolation: !0,
      nodeIntegration: !1,
      sandbox: !1,
      backgroundThrottling: !1
    }
  });
  const { workArea: t } = As.getPrimaryDisplay(), r = 20, n = 28;
  let i = !1;
  const s = (o) => {
    const a = Fe;
    if (!a || a.isDestroyed() || i) return;
    i = !0;
    const c = Math.round(t.x + r), u = Math.round(t.y + t.height - ul - n);
    a.setPosition(c, u), Vt("webcam-preview", `reveal (${o})`, { x: c, y: u, workArea: t }), a.show();
  };
  Fe.webContents.once("did-fail-load", (o, a, c, u) => {
    bk(
      "webcam-preview",
      "did-fail-load",
      { errorCode: a, errorDescription: c, validatedURL: u },
      "Fix: run from Vite dev (`npm run dev`) or `vite build` so webcam-preview.html exists; check URL above."
    );
    const l = Fe;
    l && !l.isDestroyed() && l.close(), Fe = null;
  }), Fe.webContents.once("did-finish-load", () => {
    Vt("webcam-preview", "did-finish-load OK"), process.env.VIDRO_DEBUG_WEBCAM === "1" && (Fe == null || Fe.webContents.openDevTools({ mode: "detach" })), setTimeout(() => {
      const o = Fe;
      o && !o.isDestroyed() && !i && (Ek("webcam-preview", "ready-to-show did not reveal yet; forcing reveal from did-finish-load"), s("did-finish-load-fallback"));
    }, 400);
  }), Fe.once("ready-to-show", () => {
    Vt("webcam-preview", "ready-to-show"), s("ready-to-show");
  }), Fe.on("closed", () => {
    Vt("webcam-preview", "window closed"), Fe = null;
  }), Pk(Fe, e);
}
function Rk(e, t) {
  const { getMainWindow: r, preloadPath: n, rendererDist: i, devServerUrl: s } = t, o = { preloadPath: n, rendererDist: i, devServerUrl: s, getMainWindow: r };
  e.on("webcam-preview:open", (a) => {
    sm(a, r) && Da(o);
  }), e.on("webcam-preview:close", (a) => {
    sm(a, r) && J0("ipc webcam-preview:close");
  });
}
function ga() {
  J0("closeWebcamPreviewWindow()");
}
let Pe = null, ci = null, om = 0;
function fl(e, t) {
  const r = tr.fromWebContents(e.sender), n = t();
  return r && n && r.id === n.id;
}
function Nk() {
  Pe && !Pe.isDestroyed() && Pe.close(), Pe = null;
}
function Ok(e, t) {
  const { getMainWindow: r, preloadPath: n, rendererDist: i, devServerUrl: s } = t, o = { preloadPath: n, rendererDist: i, devServerUrl: s, getMainWindow: r };
  e.on("recording-overlay:open", (a, c) => {
    if (!fl(a, r)) return;
    if (Pe && !Pe.isDestroyed()) {
      Pe.focus(), ci && Pe.webContents.send("recording-overlay:state", ci), c != null && c.webcamEnabled ? Da(o) : ga();
      return;
    }
    Pe = new tr({
      title: `${Vn} — Recording`,
      icon: hc(),
      /** Extra width for minimize control */
      width: 472,
      /** Tall enough for two text rows (timer + file size) + padding; was 72 and clipped when “Paused” wrapped. */
      height: 92,
      frame: !1,
      transparent: !0,
      alwaysOnTop: !0,
      /** Allow restoring from taskbar after minimize */
      skipTaskbar: !1,
      resizable: !1,
      movable: !0,
      hasShadow: !1,
      backgroundColor: "#00000000",
      show: !1,
      webPreferences: {
        preload: n,
        contextIsolation: !0,
        nodeIntegration: !1,
        sandbox: !1
      }
    });
    const { workArea: u } = As.getPrimaryDisplay(), l = 20, f = 28;
    if (Pe.once("ready-to-show", () => {
      if (Pe && !Pe.isDestroyed()) {
        const [p, d] = Pe.getSize();
        Pe.setPosition(
          Math.round(u.x + u.width - p - l),
          Math.round(u.y + u.height - d - f)
        ), Pe.showInactive();
      }
    }), Pe.webContents.once("did-finish-load", () => {
      ci && Pe && !Pe.isDestroyed() && Pe.webContents.send("recording-overlay:state", ci);
    }), Pe.on("closed", () => {
      Pe = null;
    }), s) {
      const p = s.replace(/\/$/, "");
      Pe.loadURL(`${p}/recording-overlay.html`);
    } else
      Pe.loadFile(pe.join(i, "recording-overlay.html"));
    c != null && c.webcamEnabled ? Da(o) : ga();
  }), e.on("recording-overlay:close", (a) => {
    fl(a, r) && Q0();
  }), e.on("recording-overlay:update", (a, c) => {
    var l;
    if (!fl(a, r)) return;
    const u = Date.now();
    u - om > 2e3 && (om = u, Vt("recording-overlay", "recording-overlay:update", {
      webcamEnabled: c.webcamEnabled,
      recordingState: c.recordingState,
      elapsedMs: (l = c.liveStats) == null ? void 0 : l.elapsedMs
    })), ci = c, Pe && !Pe.isDestroyed() && Pe.webContents.send("recording-overlay:state", c), c.webcamEnabled ? Tk(o) : ga();
  }), e.on("recording-overlay:user-action", (a, c) => {
    if (!Pe || Pe.isDestroyed() || a.sender.id !== Pe.webContents.id) return;
    const u = r();
    !u || u.isDestroyed() || (c === "pause" || c === "resume" || c === "stop") && u.webContents.send("recording-control", c);
  });
}
function Q0() {
  Nk(), ci = null, ga();
}
const Ak = /* @__PURE__ */ new Set([`${Vn} — Recording`, `${Vn} — Camera preview`]);
function Ik(e) {
  e.on("floating-window:minimize", (t) => {
    const r = tr.fromWebContents(t.sender);
    !r || r.isDestroyed() || Ak.has(r.getTitle()) && r.minimize();
  });
}
let ya = 0;
function Z0(e) {
  const t = e();
  !t || t.isDestroyed() || t.isVisible() && (t.hide(), ya++);
}
function Ck(e) {
  if (ya <= 0 || (ya -= 1, ya > 0)) return;
  const t = e();
  !t || t.isDestroyed() || (t.isMinimized() && t.restore(), t.show());
}
function Dk(e, t) {
  e.handle("vidro:request-hide-main-for-screenshot", () => (Z0(t), !0)), e.handle("vidro:restore-main-after-region-picker", () => (Ck(t), !0));
}
let be = null;
function kk(e, t) {
  const r = tr.fromWebContents(e), n = t();
  return !!(r && n && !n.isDestroyed() && r.id === n.id);
}
function Lk(e) {
  var r;
  let t = ((r = e.devServerUrl) == null ? void 0 : r.replace(/\/$/, "")) ?? "";
  if (!t && !ft.isPackaged) {
    const n = e.getMainWindow();
    if (n && !n.isDestroyed())
      try {
        const i = n.webContents.getURL();
        (i.startsWith("http://") || i.startsWith("https://")) && (t = new URL(i).origin);
      } catch {
      }
  }
  return t ? { httpUrl: `${t}/region-picker.html` } : { filePath: pe.join(e.rendererDist, "region-picker.html") };
}
function am() {
  const e = As.getAllDisplays();
  let t = 1 / 0, r = 1 / 0, n = -1 / 0, i = -1 / 0;
  for (const a of e) {
    const { x: c, y: u, width: l, height: f } = a.bounds;
    t = Math.min(t, c), r = Math.min(r, u), n = Math.max(n, c + l), i = Math.max(i, u + f);
  }
  if (!Number.isFinite(t)) {
    const a = As.getPrimaryDisplay().bounds;
    return { x: a.x, y: a.y, width: a.width, height: a.height };
  }
  const s = Math.max(1, Math.floor(n - t)), o = Math.max(1, Math.floor(i - r));
  return { x: Math.floor(t), y: Math.floor(r), width: s, height: o };
}
let lr = null, Zn = !1, as = null;
function cm() {
  be && !be.isDestroyed() && (be.removeAllListeners("closed"), be.close()), be = null;
}
function Fk(e, t) {
  const { getMainWindow: r, preloadPath: n, rendererDist: i, devServerUrl: s } = t;
  e.handle("region-picker-submit", (o, a) => {
    const c = tr.fromWebContents(o.sender);
    if (!c || !be || c.id !== be.id)
      return console.warn("[region-picker-submit] ignored", {
        hasWin: !!c,
        hasPickerWin: !!be,
        senderWinId: c == null ? void 0 : c.id,
        pickerWinId: be == null ? void 0 : be.id
      }), { ok: !1, reason: "not-region-picker-window" };
    const u = be.getBounds();
    Zn = !0;
    const l = lr;
    if (lr = null, cm(), typeof l != "function")
      return console.warn("[region-picker-submit] no pending finish (already settled?)"), { ok: !1, reason: "no-pending-session" };
    if (a && typeof a == "object" && typeof a.x == "number" && typeof a.y == "number" && typeof a.width == "number" && typeof a.height == "number") {
      const f = a;
      return l({
        cancelled: !1,
        x: u.x + f.x,
        y: u.y + f.y,
        width: f.width,
        height: f.height
      }), { ok: !0 };
    }
    return l({ cancelled: !0 }), { ok: !0, cancelled: !0 };
  }), e.handle("region-picker-open", (o) => kk(o.sender, r) ? as ? (be && !be.isDestroyed() && be.focus(), as) : (as = new Promise((a) => {
    lr = (d) => {
      as = null, lr = null, a(d);
    }, Zn = !1;
    const u = am(), l = process.platform === "win32";
    be = new tr({
      title: "Select region",
      icon: hc(),
      x: u.x,
      y: u.y,
      width: u.width,
      height: u.height,
      frame: !1,
      transparent: !0,
      /** Win: layered transparent frameless windows often need thickFrame: false */
      ...l ? { thickFrame: !1 } : {},
      resizable: !1,
      movable: !1,
      minimizable: !1,
      maximizable: !1,
      fullscreen: !1,
      skipTaskbar: !0,
      alwaysOnTop: !0,
      focusable: !0,
      /** macOS: first click registers without requiring the window to be focused first */
      acceptFirstMouse: !0,
      show: !1,
      backgroundColor: "#00000000",
      hasShadow: !1,
      webPreferences: {
        preload: n,
        contextIsolation: !0,
        nodeIntegration: !1,
        sandbox: !1
      }
    }), Z0(r), be.once("closed", () => {
      if (be = null, !Zn && lr) {
        Zn = !0;
        const d = lr;
        lr = null, d({ cancelled: !0 });
      }
    }), be.webContents.once("did-fail-load", (d, $, m, w) => {
      if (console.error("[region-picker] did-fail-load", { code: $, desc: m, failedUrl: w }), !Zn && lr) {
        Zn = !0;
        const g = lr;
        lr = null, cm(), g({ cancelled: !0 });
      }
    });
    const f = () => {
      if (!be || be.isDestroyed()) return;
      be.setBackgroundColor("#00000000");
      const d = am();
      be.setBounds({ x: d.x, y: d.y, width: d.width, height: d.height });
    };
    be.webContents.once("did-finish-load", f), be.once("ready-to-show", () => {
      !be || be.isDestroyed() || (f(), process.platform === "darwin" && be.setVisibleOnAllWorkspaces(!0, { visibleOnFullScreen: !0 }), be.show(), be.focus(), l && (setTimeout(f, 50), setTimeout(f, 200)));
    });
    const p = Lk({
      devServerUrl: s,
      rendererDist: i,
      getMainWindow: r
    });
    "httpUrl" in p ? (console.log("[region-picker] loadURL", p.httpUrl), be.loadURL(p.httpUrl)) : (console.log("[region-picker] loadFile", p.filePath), be.loadFile(p.filePath));
  }), as) : (console.warn("[region-picker] region-picker-open ignored: not from main window"), Promise.resolve({ cancelled: !0 })));
}
var kt = {}, Bn = {}, Et = {};
Et.fromCallback = function(e) {
  return Object.defineProperty(function(...t) {
    if (typeof t[t.length - 1] == "function") e.apply(this, t);
    else
      return new Promise((r, n) => {
        t.push((i, s) => i != null ? n(i) : r(s)), e.apply(this, t);
      });
  }, "name", { value: e.name });
};
Et.fromPromise = function(e) {
  return Object.defineProperty(function(...t) {
    const r = t[t.length - 1];
    if (typeof r != "function") return e.apply(this, t);
    t.pop(), e.apply(this, t).then((n) => r(null, n), r);
  }, "name", { value: e.name });
};
var Wr = gw, jk = process.cwd, va = null, Uk = process.env.GRACEFUL_FS_PLATFORM || process.platform;
process.cwd = function() {
  return va || (va = jk.call(process)), va;
};
try {
  process.cwd();
} catch {
}
if (typeof process.chdir == "function") {
  var lm = process.chdir;
  process.chdir = function(e) {
    va = null, lm.call(process, e);
  }, Object.setPrototypeOf && Object.setPrototypeOf(process.chdir, lm);
}
var Mk = xk;
function xk(e) {
  Wr.hasOwnProperty("O_SYMLINK") && process.version.match(/^v0\.6\.[0-2]|^v0\.5\./) && t(e), e.lutimes || r(e), e.chown = s(e.chown), e.fchown = s(e.fchown), e.lchown = s(e.lchown), e.chmod = n(e.chmod), e.fchmod = n(e.fchmod), e.lchmod = n(e.lchmod), e.chownSync = o(e.chownSync), e.fchownSync = o(e.fchownSync), e.lchownSync = o(e.lchownSync), e.chmodSync = i(e.chmodSync), e.fchmodSync = i(e.fchmodSync), e.lchmodSync = i(e.lchmodSync), e.stat = a(e.stat), e.fstat = a(e.fstat), e.lstat = a(e.lstat), e.statSync = c(e.statSync), e.fstatSync = c(e.fstatSync), e.lstatSync = c(e.lstatSync), e.chmod && !e.lchmod && (e.lchmod = function(l, f, p) {
    p && process.nextTick(p);
  }, e.lchmodSync = function() {
  }), e.chown && !e.lchown && (e.lchown = function(l, f, p, d) {
    d && process.nextTick(d);
  }, e.lchownSync = function() {
  }), Uk === "win32" && (e.rename = typeof e.rename != "function" ? e.rename : function(l) {
    function f(p, d, $) {
      var m = Date.now(), w = 0;
      l(p, d, function g(E) {
        if (E && (E.code === "EACCES" || E.code === "EPERM" || E.code === "EBUSY") && Date.now() - m < 6e4) {
          setTimeout(function() {
            e.stat(d, function(T, k) {
              T && T.code === "ENOENT" ? l(p, d, g) : $(E);
            });
          }, w), w < 100 && (w += 10);
          return;
        }
        $ && $(E);
      });
    }
    return Object.setPrototypeOf && Object.setPrototypeOf(f, l), f;
  }(e.rename)), e.read = typeof e.read != "function" ? e.read : function(l) {
    function f(p, d, $, m, w, g) {
      var E;
      if (g && typeof g == "function") {
        var T = 0;
        E = function(k, M, W) {
          if (k && k.code === "EAGAIN" && T < 10)
            return T++, l.call(e, p, d, $, m, w, E);
          g.apply(this, arguments);
        };
      }
      return l.call(e, p, d, $, m, w, E);
    }
    return Object.setPrototypeOf && Object.setPrototypeOf(f, l), f;
  }(e.read), e.readSync = typeof e.readSync != "function" ? e.readSync : /* @__PURE__ */ function(l) {
    return function(f, p, d, $, m) {
      for (var w = 0; ; )
        try {
          return l.call(e, f, p, d, $, m);
        } catch (g) {
          if (g.code === "EAGAIN" && w < 10) {
            w++;
            continue;
          }
          throw g;
        }
    };
  }(e.readSync);
  function t(l) {
    l.lchmod = function(f, p, d) {
      l.open(
        f,
        Wr.O_WRONLY | Wr.O_SYMLINK,
        p,
        function($, m) {
          if ($) {
            d && d($);
            return;
          }
          l.fchmod(m, p, function(w) {
            l.close(m, function(g) {
              d && d(w || g);
            });
          });
        }
      );
    }, l.lchmodSync = function(f, p) {
      var d = l.openSync(f, Wr.O_WRONLY | Wr.O_SYMLINK, p), $ = !0, m;
      try {
        m = l.fchmodSync(d, p), $ = !1;
      } finally {
        if ($)
          try {
            l.closeSync(d);
          } catch {
          }
        else
          l.closeSync(d);
      }
      return m;
    };
  }
  function r(l) {
    Wr.hasOwnProperty("O_SYMLINK") && l.futimes ? (l.lutimes = function(f, p, d, $) {
      l.open(f, Wr.O_SYMLINK, function(m, w) {
        if (m) {
          $ && $(m);
          return;
        }
        l.futimes(w, p, d, function(g) {
          l.close(w, function(E) {
            $ && $(g || E);
          });
        });
      });
    }, l.lutimesSync = function(f, p, d) {
      var $ = l.openSync(f, Wr.O_SYMLINK), m, w = !0;
      try {
        m = l.futimesSync($, p, d), w = !1;
      } finally {
        if (w)
          try {
            l.closeSync($);
          } catch {
          }
        else
          l.closeSync($);
      }
      return m;
    }) : l.futimes && (l.lutimes = function(f, p, d, $) {
      $ && process.nextTick($);
    }, l.lutimesSync = function() {
    });
  }
  function n(l) {
    return l && function(f, p, d) {
      return l.call(e, f, p, function($) {
        u($) && ($ = null), d && d.apply(this, arguments);
      });
    };
  }
  function i(l) {
    return l && function(f, p) {
      try {
        return l.call(e, f, p);
      } catch (d) {
        if (!u(d)) throw d;
      }
    };
  }
  function s(l) {
    return l && function(f, p, d, $) {
      return l.call(e, f, p, d, function(m) {
        u(m) && (m = null), $ && $.apply(this, arguments);
      });
    };
  }
  function o(l) {
    return l && function(f, p, d) {
      try {
        return l.call(e, f, p, d);
      } catch ($) {
        if (!u($)) throw $;
      }
    };
  }
  function a(l) {
    return l && function(f, p, d) {
      typeof p == "function" && (d = p, p = null);
      function $(m, w) {
        w && (w.uid < 0 && (w.uid += 4294967296), w.gid < 0 && (w.gid += 4294967296)), d && d.apply(this, arguments);
      }
      return p ? l.call(e, f, p, $) : l.call(e, f, $);
    };
  }
  function c(l) {
    return l && function(f, p) {
      var d = p ? l.call(e, f, p) : l.call(e, f);
      return d && (d.uid < 0 && (d.uid += 4294967296), d.gid < 0 && (d.gid += 4294967296)), d;
    };
  }
  function u(l) {
    if (!l || l.code === "ENOSYS")
      return !0;
    var f = !process.getuid || process.getuid() !== 0;
    return !!(f && (l.code === "EINVAL" || l.code === "EPERM"));
  }
}
var um = Ks.Stream, Vk = qk;
function qk(e) {
  return {
    ReadStream: t,
    WriteStream: r
  };
  function t(n, i) {
    if (!(this instanceof t)) return new t(n, i);
    um.call(this);
    var s = this;
    this.path = n, this.fd = null, this.readable = !0, this.paused = !1, this.flags = "r", this.mode = 438, this.bufferSize = 64 * 1024, i = i || {};
    for (var o = Object.keys(i), a = 0, c = o.length; a < c; a++) {
      var u = o[a];
      this[u] = i[u];
    }
    if (this.encoding && this.setEncoding(this.encoding), this.start !== void 0) {
      if (typeof this.start != "number")
        throw TypeError("start must be a Number");
      if (this.end === void 0)
        this.end = 1 / 0;
      else if (typeof this.end != "number")
        throw TypeError("end must be a Number");
      if (this.start > this.end)
        throw new Error("start must be <= end");
      this.pos = this.start;
    }
    if (this.fd !== null) {
      process.nextTick(function() {
        s._read();
      });
      return;
    }
    e.open(this.path, this.flags, this.mode, function(l, f) {
      if (l) {
        s.emit("error", l), s.readable = !1;
        return;
      }
      s.fd = f, s.emit("open", f), s._read();
    });
  }
  function r(n, i) {
    if (!(this instanceof r)) return new r(n, i);
    um.call(this), this.path = n, this.fd = null, this.writable = !0, this.flags = "w", this.encoding = "binary", this.mode = 438, this.bytesWritten = 0, i = i || {};
    for (var s = Object.keys(i), o = 0, a = s.length; o < a; o++) {
      var c = s[o];
      this[c] = i[c];
    }
    if (this.start !== void 0) {
      if (typeof this.start != "number")
        throw TypeError("start must be a Number");
      if (this.start < 0)
        throw new Error("start must be >= zero");
      this.pos = this.start;
    }
    this.busy = !1, this._queue = [], this.fd === null && (this._open = e.open, this._queue.push([this._open, this.path, this.flags, this.mode, void 0]), this.flush());
  }
}
var Bk = Hk, Gk = Object.getPrototypeOf || function(e) {
  return e.__proto__;
};
function Hk(e) {
  if (e === null || typeof e != "object")
    return e;
  if (e instanceof Object)
    var t = { __proto__: Gk(e) };
  else
    var t = /* @__PURE__ */ Object.create(null);
  return Object.getOwnPropertyNames(e).forEach(function(r) {
    Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(e, r));
  }), t;
}
var je = fn, zk = Mk, Wk = Vk, Kk = Bk, qo = Au, rt, ka;
typeof Symbol == "function" && typeof Symbol.for == "function" ? (rt = Symbol.for("graceful-fs.queue"), ka = Symbol.for("graceful-fs.previous")) : (rt = "___graceful-fs.queue", ka = "___graceful-fs.previous");
function Yk() {
}
function ev(e, t) {
  Object.defineProperty(e, rt, {
    get: function() {
      return t;
    }
  });
}
var Ln = Yk;
qo.debuglog ? Ln = qo.debuglog("gfs4") : /\bgfs4\b/i.test(process.env.NODE_DEBUG || "") && (Ln = function() {
  var e = qo.format.apply(qo, arguments);
  e = "GFS4: " + e.split(/\n/).join(`
GFS4: `), console.error(e);
});
if (!je[rt]) {
  var Xk = vt[rt] || [];
  ev(je, Xk), je.close = function(e) {
    function t(r, n) {
      return e.call(je, r, function(i) {
        i || fm(), typeof n == "function" && n.apply(this, arguments);
      });
    }
    return Object.defineProperty(t, ka, {
      value: e
    }), t;
  }(je.close), je.closeSync = function(e) {
    function t(r) {
      e.apply(je, arguments), fm();
    }
    return Object.defineProperty(t, ka, {
      value: e
    }), t;
  }(je.closeSync), /\bgfs4\b/i.test(process.env.NODE_DEBUG || "") && process.on("exit", function() {
    Ln(je[rt]), oy.equal(je[rt].length, 0);
  });
}
vt[rt] || ev(vt, je[rt]);
var bt = Id(Kk(je));
process.env.TEST_GRACEFUL_FS_GLOBAL_PATCH && !je.__patched && (bt = Id(je), je.__patched = !0);
function Id(e) {
  zk(e), e.gracefulify = Id, e.createReadStream = M, e.createWriteStream = W;
  var t = e.readFile;
  e.readFile = r;
  function r(Y, C, z) {
    return typeof C == "function" && (z = C, C = null), K(Y, C, z);
    function K(ee, D, L, V) {
      return t(ee, D, function(U) {
        U && (U.code === "EMFILE" || U.code === "ENFILE") ? ei([K, [ee, D, L], U, V || Date.now(), Date.now()]) : typeof L == "function" && L.apply(this, arguments);
      });
    }
  }
  var n = e.writeFile;
  e.writeFile = i;
  function i(Y, C, z, K) {
    return typeof z == "function" && (K = z, z = null), ee(Y, C, z, K);
    function ee(D, L, V, U, q) {
      return n(D, L, V, function(x) {
        x && (x.code === "EMFILE" || x.code === "ENFILE") ? ei([ee, [D, L, V, U], x, q || Date.now(), Date.now()]) : typeof U == "function" && U.apply(this, arguments);
      });
    }
  }
  var s = e.appendFile;
  s && (e.appendFile = o);
  function o(Y, C, z, K) {
    return typeof z == "function" && (K = z, z = null), ee(Y, C, z, K);
    function ee(D, L, V, U, q) {
      return s(D, L, V, function(x) {
        x && (x.code === "EMFILE" || x.code === "ENFILE") ? ei([ee, [D, L, V, U], x, q || Date.now(), Date.now()]) : typeof U == "function" && U.apply(this, arguments);
      });
    }
  }
  var a = e.copyFile;
  a && (e.copyFile = c);
  function c(Y, C, z, K) {
    return typeof z == "function" && (K = z, z = 0), ee(Y, C, z, K);
    function ee(D, L, V, U, q) {
      return a(D, L, V, function(x) {
        x && (x.code === "EMFILE" || x.code === "ENFILE") ? ei([ee, [D, L, V, U], x, q || Date.now(), Date.now()]) : typeof U == "function" && U.apply(this, arguments);
      });
    }
  }
  var u = e.readdir;
  e.readdir = f;
  var l = /^v[0-5]\./;
  function f(Y, C, z) {
    typeof C == "function" && (z = C, C = null);
    var K = l.test(process.version) ? function(L, V, U, q) {
      return u(L, ee(
        L,
        V,
        U,
        q
      ));
    } : function(L, V, U, q) {
      return u(L, V, ee(
        L,
        V,
        U,
        q
      ));
    };
    return K(Y, C, z);
    function ee(D, L, V, U) {
      return function(q, x) {
        q && (q.code === "EMFILE" || q.code === "ENFILE") ? ei([
          K,
          [D, L, V],
          q,
          U || Date.now(),
          Date.now()
        ]) : (x && x.sort && x.sort(), typeof V == "function" && V.call(this, q, x));
      };
    }
  }
  if (process.version.substr(0, 4) === "v0.8") {
    var p = Wk(e);
    g = p.ReadStream, T = p.WriteStream;
  }
  var d = e.ReadStream;
  d && (g.prototype = Object.create(d.prototype), g.prototype.open = E);
  var $ = e.WriteStream;
  $ && (T.prototype = Object.create($.prototype), T.prototype.open = k), Object.defineProperty(e, "ReadStream", {
    get: function() {
      return g;
    },
    set: function(Y) {
      g = Y;
    },
    enumerable: !0,
    configurable: !0
  }), Object.defineProperty(e, "WriteStream", {
    get: function() {
      return T;
    },
    set: function(Y) {
      T = Y;
    },
    enumerable: !0,
    configurable: !0
  });
  var m = g;
  Object.defineProperty(e, "FileReadStream", {
    get: function() {
      return m;
    },
    set: function(Y) {
      m = Y;
    },
    enumerable: !0,
    configurable: !0
  });
  var w = T;
  Object.defineProperty(e, "FileWriteStream", {
    get: function() {
      return w;
    },
    set: function(Y) {
      w = Y;
    },
    enumerable: !0,
    configurable: !0
  });
  function g(Y, C) {
    return this instanceof g ? (d.apply(this, arguments), this) : g.apply(Object.create(g.prototype), arguments);
  }
  function E() {
    var Y = this;
    oe(Y.path, Y.flags, Y.mode, function(C, z) {
      C ? (Y.autoClose && Y.destroy(), Y.emit("error", C)) : (Y.fd = z, Y.emit("open", z), Y.read());
    });
  }
  function T(Y, C) {
    return this instanceof T ? ($.apply(this, arguments), this) : T.apply(Object.create(T.prototype), arguments);
  }
  function k() {
    var Y = this;
    oe(Y.path, Y.flags, Y.mode, function(C, z) {
      C ? (Y.destroy(), Y.emit("error", C)) : (Y.fd = z, Y.emit("open", z));
    });
  }
  function M(Y, C) {
    return new e.ReadStream(Y, C);
  }
  function W(Y, C) {
    return new e.WriteStream(Y, C);
  }
  var X = e.open;
  e.open = oe;
  function oe(Y, C, z, K) {
    return typeof z == "function" && (K = z, z = null), ee(Y, C, z, K);
    function ee(D, L, V, U, q) {
      return X(D, L, V, function(x, O) {
        x && (x.code === "EMFILE" || x.code === "ENFILE") ? ei([ee, [D, L, V, U], x, q || Date.now(), Date.now()]) : typeof U == "function" && U.apply(this, arguments);
      });
    }
  }
  return e;
}
function ei(e) {
  Ln("ENQUEUE", e[0].name, e[1]), je[rt].push(e), Cd();
}
var Bo;
function fm() {
  for (var e = Date.now(), t = 0; t < je[rt].length; ++t)
    je[rt][t].length > 2 && (je[rt][t][3] = e, je[rt][t][4] = e);
  Cd();
}
function Cd() {
  if (clearTimeout(Bo), Bo = void 0, je[rt].length !== 0) {
    var e = je[rt].shift(), t = e[0], r = e[1], n = e[2], i = e[3], s = e[4];
    if (i === void 0)
      Ln("RETRY", t.name, r), t.apply(null, r);
    else if (Date.now() - i >= 6e4) {
      Ln("TIMEOUT", t.name, r);
      var o = r.pop();
      typeof o == "function" && o.call(null, n);
    } else {
      var a = Date.now() - s, c = Math.max(s - i, 1), u = Math.min(c * 1.2, 100);
      a >= u ? (Ln("RETRY", t.name, r), t.apply(null, r.concat([i]))) : je[rt].push(e);
    }
    Bo === void 0 && (Bo = setTimeout(Cd, 0));
  }
}
(function(e) {
  const t = Et.fromCallback, r = bt, n = [
    "access",
    "appendFile",
    "chmod",
    "chown",
    "close",
    "copyFile",
    "fchmod",
    "fchown",
    "fdatasync",
    "fstat",
    "fsync",
    "ftruncate",
    "futimes",
    "lchmod",
    "lchown",
    "link",
    "lstat",
    "mkdir",
    "mkdtemp",
    "open",
    "opendir",
    "readdir",
    "readFile",
    "readlink",
    "realpath",
    "rename",
    "rm",
    "rmdir",
    "stat",
    "symlink",
    "truncate",
    "unlink",
    "utimes",
    "writeFile"
  ].filter((i) => typeof r[i] == "function");
  Object.assign(e, r), n.forEach((i) => {
    e[i] = t(r[i]);
  }), e.exists = function(i, s) {
    return typeof s == "function" ? r.exists(i, s) : new Promise((o) => r.exists(i, o));
  }, e.read = function(i, s, o, a, c, u) {
    return typeof u == "function" ? r.read(i, s, o, a, c, u) : new Promise((l, f) => {
      r.read(i, s, o, a, c, (p, d, $) => {
        if (p) return f(p);
        l({ bytesRead: d, buffer: $ });
      });
    });
  }, e.write = function(i, s, ...o) {
    return typeof o[o.length - 1] == "function" ? r.write(i, s, ...o) : new Promise((a, c) => {
      r.write(i, s, ...o, (u, l, f) => {
        if (u) return c(u);
        a({ bytesWritten: l, buffer: f });
      });
    });
  }, typeof r.writev == "function" && (e.writev = function(i, s, ...o) {
    return typeof o[o.length - 1] == "function" ? r.writev(i, s, ...o) : new Promise((a, c) => {
      r.writev(i, s, ...o, (u, l, f) => {
        if (u) return c(u);
        a({ bytesWritten: l, buffers: f });
      });
    });
  }), typeof r.realpath.native == "function" ? e.realpath.native = t(r.realpath.native) : process.emitWarning(
    "fs.realpath.native is not a function. Is fs being monkey-patched?",
    "Warning",
    "fs-extra-WARN0003"
  );
})(Bn);
var Dd = {}, tv = {};
const Jk = Me;
tv.checkPath = function(t) {
  if (process.platform === "win32" && /[<>:"|?*]/.test(t.replace(Jk.parse(t).root, ""))) {
    const n = new Error(`Path contains invalid characters: ${t}`);
    throw n.code = "EINVAL", n;
  }
};
const rv = Bn, { checkPath: nv } = tv, iv = (e) => {
  const t = { mode: 511 };
  return typeof e == "number" ? e : { ...t, ...e }.mode;
};
Dd.makeDir = async (e, t) => (nv(e), rv.mkdir(e, {
  mode: iv(t),
  recursive: !0
}));
Dd.makeDirSync = (e, t) => (nv(e), rv.mkdirSync(e, {
  mode: iv(t),
  recursive: !0
}));
const Qk = Et.fromPromise, { makeDir: Zk, makeDirSync: dl } = Dd, hl = Qk(Zk);
var $r = {
  mkdirs: hl,
  mkdirsSync: dl,
  // alias
  mkdirp: hl,
  mkdirpSync: dl,
  ensureDir: hl,
  ensureDirSync: dl
};
const eL = Et.fromPromise, sv = Bn;
function tL(e) {
  return sv.access(e).then(() => !0).catch(() => !1);
}
var Gn = {
  pathExists: eL(tL),
  pathExistsSync: sv.existsSync
};
const Si = bt;
function rL(e, t, r, n) {
  Si.open(e, "r+", (i, s) => {
    if (i) return n(i);
    Si.futimes(s, t, r, (o) => {
      Si.close(s, (a) => {
        n && n(o || a);
      });
    });
  });
}
function nL(e, t, r) {
  const n = Si.openSync(e, "r+");
  return Si.futimesSync(n, t, r), Si.closeSync(n);
}
var ov = {
  utimesMillis: rL,
  utimesMillisSync: nL
};
const Oi = Bn, Ye = Me, iL = Au;
function sL(e, t, r) {
  const n = r.dereference ? (i) => Oi.stat(i, { bigint: !0 }) : (i) => Oi.lstat(i, { bigint: !0 });
  return Promise.all([
    n(e),
    n(t).catch((i) => {
      if (i.code === "ENOENT") return null;
      throw i;
    })
  ]).then(([i, s]) => ({ srcStat: i, destStat: s }));
}
function oL(e, t, r) {
  let n;
  const i = r.dereference ? (o) => Oi.statSync(o, { bigint: !0 }) : (o) => Oi.lstatSync(o, { bigint: !0 }), s = i(e);
  try {
    n = i(t);
  } catch (o) {
    if (o.code === "ENOENT") return { srcStat: s, destStat: null };
    throw o;
  }
  return { srcStat: s, destStat: n };
}
function aL(e, t, r, n, i) {
  iL.callbackify(sL)(e, t, n, (s, o) => {
    if (s) return i(s);
    const { srcStat: a, destStat: c } = o;
    if (c) {
      if (no(a, c)) {
        const u = Ye.basename(e), l = Ye.basename(t);
        return r === "move" && u !== l && u.toLowerCase() === l.toLowerCase() ? i(null, { srcStat: a, destStat: c, isChangingCase: !0 }) : i(new Error("Source and destination must not be the same."));
      }
      if (a.isDirectory() && !c.isDirectory())
        return i(new Error(`Cannot overwrite non-directory '${t}' with directory '${e}'.`));
      if (!a.isDirectory() && c.isDirectory())
        return i(new Error(`Cannot overwrite directory '${t}' with non-directory '${e}'.`));
    }
    return a.isDirectory() && kd(e, t) ? i(new Error(pc(e, t, r))) : i(null, { srcStat: a, destStat: c });
  });
}
function cL(e, t, r, n) {
  const { srcStat: i, destStat: s } = oL(e, t, n);
  if (s) {
    if (no(i, s)) {
      const o = Ye.basename(e), a = Ye.basename(t);
      if (r === "move" && o !== a && o.toLowerCase() === a.toLowerCase())
        return { srcStat: i, destStat: s, isChangingCase: !0 };
      throw new Error("Source and destination must not be the same.");
    }
    if (i.isDirectory() && !s.isDirectory())
      throw new Error(`Cannot overwrite non-directory '${t}' with directory '${e}'.`);
    if (!i.isDirectory() && s.isDirectory())
      throw new Error(`Cannot overwrite directory '${t}' with non-directory '${e}'.`);
  }
  if (i.isDirectory() && kd(e, t))
    throw new Error(pc(e, t, r));
  return { srcStat: i, destStat: s };
}
function av(e, t, r, n, i) {
  const s = Ye.resolve(Ye.dirname(e)), o = Ye.resolve(Ye.dirname(r));
  if (o === s || o === Ye.parse(o).root) return i();
  Oi.stat(o, { bigint: !0 }, (a, c) => a ? a.code === "ENOENT" ? i() : i(a) : no(t, c) ? i(new Error(pc(e, r, n))) : av(e, t, o, n, i));
}
function cv(e, t, r, n) {
  const i = Ye.resolve(Ye.dirname(e)), s = Ye.resolve(Ye.dirname(r));
  if (s === i || s === Ye.parse(s).root) return;
  let o;
  try {
    o = Oi.statSync(s, { bigint: !0 });
  } catch (a) {
    if (a.code === "ENOENT") return;
    throw a;
  }
  if (no(t, o))
    throw new Error(pc(e, r, n));
  return cv(e, t, s, n);
}
function no(e, t) {
  return t.ino && t.dev && t.ino === e.ino && t.dev === e.dev;
}
function kd(e, t) {
  const r = Ye.resolve(e).split(Ye.sep).filter((i) => i), n = Ye.resolve(t).split(Ye.sep).filter((i) => i);
  return r.reduce((i, s, o) => i && n[o] === s, !0);
}
function pc(e, t, r) {
  return `Cannot ${r} '${e}' to a subdirectory of itself, '${t}'.`;
}
var qi = {
  checkPaths: aL,
  checkPathsSync: cL,
  checkParentPaths: av,
  checkParentPathsSync: cv,
  isSrcSubdir: kd,
  areIdentical: no
};
const At = bt, Ds = Me, lL = $r.mkdirs, uL = Gn.pathExists, fL = ov.utimesMillis, ks = qi;
function dL(e, t, r, n) {
  typeof r == "function" && !n ? (n = r, r = {}) : typeof r == "function" && (r = { filter: r }), n = n || function() {
  }, r = r || {}, r.clobber = "clobber" in r ? !!r.clobber : !0, r.overwrite = "overwrite" in r ? !!r.overwrite : r.clobber, r.preserveTimestamps && process.arch === "ia32" && process.emitWarning(
    `Using the preserveTimestamps option in 32-bit node is not recommended;

	see https://github.com/jprichardson/node-fs-extra/issues/269`,
    "Warning",
    "fs-extra-WARN0001"
  ), ks.checkPaths(e, t, "copy", r, (i, s) => {
    if (i) return n(i);
    const { srcStat: o, destStat: a } = s;
    ks.checkParentPaths(e, o, t, "copy", (c) => c ? n(c) : r.filter ? lv(dm, a, e, t, r, n) : dm(a, e, t, r, n));
  });
}
function dm(e, t, r, n, i) {
  const s = Ds.dirname(r);
  uL(s, (o, a) => {
    if (o) return i(o);
    if (a) return La(e, t, r, n, i);
    lL(s, (c) => c ? i(c) : La(e, t, r, n, i));
  });
}
function lv(e, t, r, n, i, s) {
  Promise.resolve(i.filter(r, n)).then((o) => o ? e(t, r, n, i, s) : s(), (o) => s(o));
}
function hL(e, t, r, n, i) {
  return n.filter ? lv(La, e, t, r, n, i) : La(e, t, r, n, i);
}
function La(e, t, r, n, i) {
  (n.dereference ? At.stat : At.lstat)(t, (o, a) => o ? i(o) : a.isDirectory() ? _L(a, e, t, r, n, i) : a.isFile() || a.isCharacterDevice() || a.isBlockDevice() ? pL(a, e, t, r, n, i) : a.isSymbolicLink() ? bL(e, t, r, n, i) : a.isSocket() ? i(new Error(`Cannot copy a socket file: ${t}`)) : a.isFIFO() ? i(new Error(`Cannot copy a FIFO pipe: ${t}`)) : i(new Error(`Unknown file: ${t}`)));
}
function pL(e, t, r, n, i, s) {
  return t ? mL(e, r, n, i, s) : uv(e, r, n, i, s);
}
function mL(e, t, r, n, i) {
  if (n.overwrite)
    At.unlink(r, (s) => s ? i(s) : uv(e, t, r, n, i));
  else return n.errorOnExist ? i(new Error(`'${r}' already exists`)) : i();
}
function uv(e, t, r, n, i) {
  At.copyFile(t, r, (s) => s ? i(s) : n.preserveTimestamps ? gL(e.mode, t, r, i) : mc(r, e.mode, i));
}
function gL(e, t, r, n) {
  return yL(e) ? vL(r, e, (i) => i ? n(i) : hm(e, t, r, n)) : hm(e, t, r, n);
}
function yL(e) {
  return (e & 128) === 0;
}
function vL(e, t, r) {
  return mc(e, t | 128, r);
}
function hm(e, t, r, n) {
  $L(t, r, (i) => i ? n(i) : mc(r, e, n));
}
function mc(e, t, r) {
  return At.chmod(e, t, r);
}
function $L(e, t, r) {
  At.stat(e, (n, i) => n ? r(n) : fL(t, i.atime, i.mtime, r));
}
function _L(e, t, r, n, i, s) {
  return t ? fv(r, n, i, s) : wL(e.mode, r, n, i, s);
}
function wL(e, t, r, n, i) {
  At.mkdir(r, (s) => {
    if (s) return i(s);
    fv(t, r, n, (o) => o ? i(o) : mc(r, e, i));
  });
}
function fv(e, t, r, n) {
  At.readdir(e, (i, s) => i ? n(i) : dv(s, e, t, r, n));
}
function dv(e, t, r, n, i) {
  const s = e.pop();
  return s ? EL(e, s, t, r, n, i) : i();
}
function EL(e, t, r, n, i, s) {
  const o = Ds.join(r, t), a = Ds.join(n, t);
  ks.checkPaths(o, a, "copy", i, (c, u) => {
    if (c) return s(c);
    const { destStat: l } = u;
    hL(l, o, a, i, (f) => f ? s(f) : dv(e, r, n, i, s));
  });
}
function bL(e, t, r, n, i) {
  At.readlink(t, (s, o) => {
    if (s) return i(s);
    if (n.dereference && (o = Ds.resolve(process.cwd(), o)), e)
      At.readlink(r, (a, c) => a ? a.code === "EINVAL" || a.code === "UNKNOWN" ? At.symlink(o, r, i) : i(a) : (n.dereference && (c = Ds.resolve(process.cwd(), c)), ks.isSrcSubdir(o, c) ? i(new Error(`Cannot copy '${o}' to a subdirectory of itself, '${c}'.`)) : e.isDirectory() && ks.isSrcSubdir(c, o) ? i(new Error(`Cannot overwrite '${c}' with '${o}'.`)) : SL(o, r, i)));
    else
      return At.symlink(o, r, i);
  });
}
function SL(e, t, r) {
  At.unlink(t, (n) => n ? r(n) : At.symlink(e, t, r));
}
var PL = dL;
const ut = bt, Ls = Me, TL = $r.mkdirsSync, RL = ov.utimesMillisSync, Fs = qi;
function NL(e, t, r) {
  typeof r == "function" && (r = { filter: r }), r = r || {}, r.clobber = "clobber" in r ? !!r.clobber : !0, r.overwrite = "overwrite" in r ? !!r.overwrite : r.clobber, r.preserveTimestamps && process.arch === "ia32" && process.emitWarning(
    `Using the preserveTimestamps option in 32-bit node is not recommended;

	see https://github.com/jprichardson/node-fs-extra/issues/269`,
    "Warning",
    "fs-extra-WARN0002"
  );
  const { srcStat: n, destStat: i } = Fs.checkPathsSync(e, t, "copy", r);
  return Fs.checkParentPathsSync(e, n, t, "copy"), OL(i, e, t, r);
}
function OL(e, t, r, n) {
  if (n.filter && !n.filter(t, r)) return;
  const i = Ls.dirname(r);
  return ut.existsSync(i) || TL(i), hv(e, t, r, n);
}
function AL(e, t, r, n) {
  if (!(n.filter && !n.filter(t, r)))
    return hv(e, t, r, n);
}
function hv(e, t, r, n) {
  const s = (n.dereference ? ut.statSync : ut.lstatSync)(t);
  if (s.isDirectory()) return jL(s, e, t, r, n);
  if (s.isFile() || s.isCharacterDevice() || s.isBlockDevice()) return IL(s, e, t, r, n);
  if (s.isSymbolicLink()) return xL(e, t, r, n);
  throw s.isSocket() ? new Error(`Cannot copy a socket file: ${t}`) : s.isFIFO() ? new Error(`Cannot copy a FIFO pipe: ${t}`) : new Error(`Unknown file: ${t}`);
}
function IL(e, t, r, n, i) {
  return t ? CL(e, r, n, i) : pv(e, r, n, i);
}
function CL(e, t, r, n) {
  if (n.overwrite)
    return ut.unlinkSync(r), pv(e, t, r, n);
  if (n.errorOnExist)
    throw new Error(`'${r}' already exists`);
}
function pv(e, t, r, n) {
  return ut.copyFileSync(t, r), n.preserveTimestamps && DL(e.mode, t, r), Ld(r, e.mode);
}
function DL(e, t, r) {
  return kL(e) && LL(r, e), FL(t, r);
}
function kL(e) {
  return (e & 128) === 0;
}
function LL(e, t) {
  return Ld(e, t | 128);
}
function Ld(e, t) {
  return ut.chmodSync(e, t);
}
function FL(e, t) {
  const r = ut.statSync(e);
  return RL(t, r.atime, r.mtime);
}
function jL(e, t, r, n, i) {
  return t ? mv(r, n, i) : UL(e.mode, r, n, i);
}
function UL(e, t, r, n) {
  return ut.mkdirSync(r), mv(t, r, n), Ld(r, e);
}
function mv(e, t, r) {
  ut.readdirSync(e).forEach((n) => ML(n, e, t, r));
}
function ML(e, t, r, n) {
  const i = Ls.join(t, e), s = Ls.join(r, e), { destStat: o } = Fs.checkPathsSync(i, s, "copy", n);
  return AL(o, i, s, n);
}
function xL(e, t, r, n) {
  let i = ut.readlinkSync(t);
  if (n.dereference && (i = Ls.resolve(process.cwd(), i)), e) {
    let s;
    try {
      s = ut.readlinkSync(r);
    } catch (o) {
      if (o.code === "EINVAL" || o.code === "UNKNOWN") return ut.symlinkSync(i, r);
      throw o;
    }
    if (n.dereference && (s = Ls.resolve(process.cwd(), s)), Fs.isSrcSubdir(i, s))
      throw new Error(`Cannot copy '${i}' to a subdirectory of itself, '${s}'.`);
    if (ut.statSync(r).isDirectory() && Fs.isSrcSubdir(s, i))
      throw new Error(`Cannot overwrite '${s}' with '${i}'.`);
    return VL(i, r);
  } else
    return ut.symlinkSync(i, r);
}
function VL(e, t) {
  return ut.unlinkSync(t), ut.symlinkSync(e, t);
}
var qL = NL;
const BL = Et.fromCallback;
var Fd = {
  copy: BL(PL),
  copySync: qL
};
const pm = bt, gv = Me, Oe = oy, js = process.platform === "win32";
function yv(e) {
  [
    "unlink",
    "chmod",
    "stat",
    "lstat",
    "rmdir",
    "readdir"
  ].forEach((r) => {
    e[r] = e[r] || pm[r], r = r + "Sync", e[r] = e[r] || pm[r];
  }), e.maxBusyTries = e.maxBusyTries || 3;
}
function jd(e, t, r) {
  let n = 0;
  typeof t == "function" && (r = t, t = {}), Oe(e, "rimraf: missing path"), Oe.strictEqual(typeof e, "string", "rimraf: path should be a string"), Oe.strictEqual(typeof r, "function", "rimraf: callback function required"), Oe(t, "rimraf: invalid options argument provided"), Oe.strictEqual(typeof t, "object", "rimraf: options should be object"), yv(t), mm(e, t, function i(s) {
    if (s) {
      if ((s.code === "EBUSY" || s.code === "ENOTEMPTY" || s.code === "EPERM") && n < t.maxBusyTries) {
        n++;
        const o = n * 100;
        return setTimeout(() => mm(e, t, i), o);
      }
      s.code === "ENOENT" && (s = null);
    }
    r(s);
  });
}
function mm(e, t, r) {
  Oe(e), Oe(t), Oe(typeof r == "function"), t.lstat(e, (n, i) => {
    if (n && n.code === "ENOENT")
      return r(null);
    if (n && n.code === "EPERM" && js)
      return gm(e, t, n, r);
    if (i && i.isDirectory())
      return $a(e, t, n, r);
    t.unlink(e, (s) => {
      if (s) {
        if (s.code === "ENOENT")
          return r(null);
        if (s.code === "EPERM")
          return js ? gm(e, t, s, r) : $a(e, t, s, r);
        if (s.code === "EISDIR")
          return $a(e, t, s, r);
      }
      return r(s);
    });
  });
}
function gm(e, t, r, n) {
  Oe(e), Oe(t), Oe(typeof n == "function"), t.chmod(e, 438, (i) => {
    i ? n(i.code === "ENOENT" ? null : r) : t.stat(e, (s, o) => {
      s ? n(s.code === "ENOENT" ? null : r) : o.isDirectory() ? $a(e, t, r, n) : t.unlink(e, n);
    });
  });
}
function ym(e, t, r) {
  let n;
  Oe(e), Oe(t);
  try {
    t.chmodSync(e, 438);
  } catch (i) {
    if (i.code === "ENOENT")
      return;
    throw r;
  }
  try {
    n = t.statSync(e);
  } catch (i) {
    if (i.code === "ENOENT")
      return;
    throw r;
  }
  n.isDirectory() ? _a(e, t, r) : t.unlinkSync(e);
}
function $a(e, t, r, n) {
  Oe(e), Oe(t), Oe(typeof n == "function"), t.rmdir(e, (i) => {
    i && (i.code === "ENOTEMPTY" || i.code === "EEXIST" || i.code === "EPERM") ? GL(e, t, n) : i && i.code === "ENOTDIR" ? n(r) : n(i);
  });
}
function GL(e, t, r) {
  Oe(e), Oe(t), Oe(typeof r == "function"), t.readdir(e, (n, i) => {
    if (n) return r(n);
    let s = i.length, o;
    if (s === 0) return t.rmdir(e, r);
    i.forEach((a) => {
      jd(gv.join(e, a), t, (c) => {
        if (!o) {
          if (c) return r(o = c);
          --s === 0 && t.rmdir(e, r);
        }
      });
    });
  });
}
function vv(e, t) {
  let r;
  t = t || {}, yv(t), Oe(e, "rimraf: missing path"), Oe.strictEqual(typeof e, "string", "rimraf: path should be a string"), Oe(t, "rimraf: missing options"), Oe.strictEqual(typeof t, "object", "rimraf: options should be object");
  try {
    r = t.lstatSync(e);
  } catch (n) {
    if (n.code === "ENOENT")
      return;
    n.code === "EPERM" && js && ym(e, t, n);
  }
  try {
    r && r.isDirectory() ? _a(e, t, null) : t.unlinkSync(e);
  } catch (n) {
    if (n.code === "ENOENT")
      return;
    if (n.code === "EPERM")
      return js ? ym(e, t, n) : _a(e, t, n);
    if (n.code !== "EISDIR")
      throw n;
    _a(e, t, n);
  }
}
function _a(e, t, r) {
  Oe(e), Oe(t);
  try {
    t.rmdirSync(e);
  } catch (n) {
    if (n.code === "ENOTDIR")
      throw r;
    if (n.code === "ENOTEMPTY" || n.code === "EEXIST" || n.code === "EPERM")
      HL(e, t);
    else if (n.code !== "ENOENT")
      throw n;
  }
}
function HL(e, t) {
  if (Oe(e), Oe(t), t.readdirSync(e).forEach((r) => vv(gv.join(e, r), t)), js) {
    const r = Date.now();
    do
      try {
        return t.rmdirSync(e, t);
      } catch {
      }
    while (Date.now() - r < 500);
  } else
    return t.rmdirSync(e, t);
}
var zL = jd;
jd.sync = vv;
const Fa = bt, WL = Et.fromCallback, $v = zL;
function KL(e, t) {
  if (Fa.rm) return Fa.rm(e, { recursive: !0, force: !0 }, t);
  $v(e, t);
}
function YL(e) {
  if (Fa.rmSync) return Fa.rmSync(e, { recursive: !0, force: !0 });
  $v.sync(e);
}
var gc = {
  remove: WL(KL),
  removeSync: YL
};
const XL = Et.fromPromise, _v = Bn, wv = Me, Ev = $r, bv = gc, vm = XL(async function(t) {
  let r;
  try {
    r = await _v.readdir(t);
  } catch {
    return Ev.mkdirs(t);
  }
  return Promise.all(r.map((n) => bv.remove(wv.join(t, n))));
});
function $m(e) {
  let t;
  try {
    t = _v.readdirSync(e);
  } catch {
    return Ev.mkdirsSync(e);
  }
  t.forEach((r) => {
    r = wv.join(e, r), bv.removeSync(r);
  });
}
var JL = {
  emptyDirSync: $m,
  emptydirSync: $m,
  emptyDir: vm,
  emptydir: vm
};
const QL = Et.fromCallback, Sv = Me, tn = bt, Pv = $r;
function ZL(e, t) {
  function r() {
    tn.writeFile(e, "", (n) => {
      if (n) return t(n);
      t();
    });
  }
  tn.stat(e, (n, i) => {
    if (!n && i.isFile()) return t();
    const s = Sv.dirname(e);
    tn.stat(s, (o, a) => {
      if (o)
        return o.code === "ENOENT" ? Pv.mkdirs(s, (c) => {
          if (c) return t(c);
          r();
        }) : t(o);
      a.isDirectory() ? r() : tn.readdir(s, (c) => {
        if (c) return t(c);
      });
    });
  });
}
function eF(e) {
  let t;
  try {
    t = tn.statSync(e);
  } catch {
  }
  if (t && t.isFile()) return;
  const r = Sv.dirname(e);
  try {
    tn.statSync(r).isDirectory() || tn.readdirSync(r);
  } catch (n) {
    if (n && n.code === "ENOENT") Pv.mkdirsSync(r);
    else throw n;
  }
  tn.writeFileSync(e, "");
}
var tF = {
  createFile: QL(ZL),
  createFileSync: eF
};
const rF = Et.fromCallback, Tv = Me, Jr = bt, Rv = $r, nF = Gn.pathExists, { areIdentical: Nv } = qi;
function iF(e, t, r) {
  function n(i, s) {
    Jr.link(i, s, (o) => {
      if (o) return r(o);
      r(null);
    });
  }
  Jr.lstat(t, (i, s) => {
    Jr.lstat(e, (o, a) => {
      if (o)
        return o.message = o.message.replace("lstat", "ensureLink"), r(o);
      if (s && Nv(a, s)) return r(null);
      const c = Tv.dirname(t);
      nF(c, (u, l) => {
        if (u) return r(u);
        if (l) return n(e, t);
        Rv.mkdirs(c, (f) => {
          if (f) return r(f);
          n(e, t);
        });
      });
    });
  });
}
function sF(e, t) {
  let r;
  try {
    r = Jr.lstatSync(t);
  } catch {
  }
  try {
    const s = Jr.lstatSync(e);
    if (r && Nv(s, r)) return;
  } catch (s) {
    throw s.message = s.message.replace("lstat", "ensureLink"), s;
  }
  const n = Tv.dirname(t);
  return Jr.existsSync(n) || Rv.mkdirsSync(n), Jr.linkSync(e, t);
}
var oF = {
  createLink: rF(iF),
  createLinkSync: sF
};
const rn = Me, Ts = bt, aF = Gn.pathExists;
function cF(e, t, r) {
  if (rn.isAbsolute(e))
    return Ts.lstat(e, (n) => n ? (n.message = n.message.replace("lstat", "ensureSymlink"), r(n)) : r(null, {
      toCwd: e,
      toDst: e
    }));
  {
    const n = rn.dirname(t), i = rn.join(n, e);
    return aF(i, (s, o) => s ? r(s) : o ? r(null, {
      toCwd: i,
      toDst: e
    }) : Ts.lstat(e, (a) => a ? (a.message = a.message.replace("lstat", "ensureSymlink"), r(a)) : r(null, {
      toCwd: e,
      toDst: rn.relative(n, e)
    })));
  }
}
function lF(e, t) {
  let r;
  if (rn.isAbsolute(e)) {
    if (r = Ts.existsSync(e), !r) throw new Error("absolute srcpath does not exist");
    return {
      toCwd: e,
      toDst: e
    };
  } else {
    const n = rn.dirname(t), i = rn.join(n, e);
    if (r = Ts.existsSync(i), r)
      return {
        toCwd: i,
        toDst: e
      };
    if (r = Ts.existsSync(e), !r) throw new Error("relative srcpath does not exist");
    return {
      toCwd: e,
      toDst: rn.relative(n, e)
    };
  }
}
var uF = {
  symlinkPaths: cF,
  symlinkPathsSync: lF
};
const Ov = bt;
function fF(e, t, r) {
  if (r = typeof t == "function" ? t : r, t = typeof t == "function" ? !1 : t, t) return r(null, t);
  Ov.lstat(e, (n, i) => {
    if (n) return r(null, "file");
    t = i && i.isDirectory() ? "dir" : "file", r(null, t);
  });
}
function dF(e, t) {
  let r;
  if (t) return t;
  try {
    r = Ov.lstatSync(e);
  } catch {
    return "file";
  }
  return r && r.isDirectory() ? "dir" : "file";
}
var hF = {
  symlinkType: fF,
  symlinkTypeSync: dF
};
const pF = Et.fromCallback, Av = Me, Jt = Bn, Iv = $r, mF = Iv.mkdirs, gF = Iv.mkdirsSync, Cv = uF, yF = Cv.symlinkPaths, vF = Cv.symlinkPathsSync, Dv = hF, $F = Dv.symlinkType, _F = Dv.symlinkTypeSync, wF = Gn.pathExists, { areIdentical: kv } = qi;
function EF(e, t, r, n) {
  n = typeof r == "function" ? r : n, r = typeof r == "function" ? !1 : r, Jt.lstat(t, (i, s) => {
    !i && s.isSymbolicLink() ? Promise.all([
      Jt.stat(e),
      Jt.stat(t)
    ]).then(([o, a]) => {
      if (kv(o, a)) return n(null);
      _m(e, t, r, n);
    }) : _m(e, t, r, n);
  });
}
function _m(e, t, r, n) {
  yF(e, t, (i, s) => {
    if (i) return n(i);
    e = s.toDst, $F(s.toCwd, r, (o, a) => {
      if (o) return n(o);
      const c = Av.dirname(t);
      wF(c, (u, l) => {
        if (u) return n(u);
        if (l) return Jt.symlink(e, t, a, n);
        mF(c, (f) => {
          if (f) return n(f);
          Jt.symlink(e, t, a, n);
        });
      });
    });
  });
}
function bF(e, t, r) {
  let n;
  try {
    n = Jt.lstatSync(t);
  } catch {
  }
  if (n && n.isSymbolicLink()) {
    const a = Jt.statSync(e), c = Jt.statSync(t);
    if (kv(a, c)) return;
  }
  const i = vF(e, t);
  e = i.toDst, r = _F(i.toCwd, r);
  const s = Av.dirname(t);
  return Jt.existsSync(s) || gF(s), Jt.symlinkSync(e, t, r);
}
var SF = {
  createSymlink: pF(EF),
  createSymlinkSync: bF
};
const { createFile: wm, createFileSync: Em } = tF, { createLink: bm, createLinkSync: Sm } = oF, { createSymlink: Pm, createSymlinkSync: Tm } = SF;
var PF = {
  // file
  createFile: wm,
  createFileSync: Em,
  ensureFile: wm,
  ensureFileSync: Em,
  // link
  createLink: bm,
  createLinkSync: Sm,
  ensureLink: bm,
  ensureLinkSync: Sm,
  // symlink
  createSymlink: Pm,
  createSymlinkSync: Tm,
  ensureSymlink: Pm,
  ensureSymlinkSync: Tm
};
function TF(e, { EOL: t = `
`, finalEOL: r = !0, replacer: n = null, spaces: i } = {}) {
  const s = r ? t : "";
  return JSON.stringify(e, n, i).replace(/\n/g, t) + s;
}
function RF(e) {
  return Buffer.isBuffer(e) && (e = e.toString("utf8")), e.replace(/^\uFEFF/, "");
}
var Ud = { stringify: TF, stripBom: RF };
let Ai;
try {
  Ai = bt;
} catch {
  Ai = fn;
}
const yc = Et, { stringify: Lv, stripBom: Fv } = Ud;
async function NF(e, t = {}) {
  typeof t == "string" && (t = { encoding: t });
  const r = t.fs || Ai, n = "throws" in t ? t.throws : !0;
  let i = await yc.fromCallback(r.readFile)(e, t);
  i = Fv(i);
  let s;
  try {
    s = JSON.parse(i, t ? t.reviver : null);
  } catch (o) {
    if (n)
      throw o.message = `${e}: ${o.message}`, o;
    return null;
  }
  return s;
}
const OF = yc.fromPromise(NF);
function AF(e, t = {}) {
  typeof t == "string" && (t = { encoding: t });
  const r = t.fs || Ai, n = "throws" in t ? t.throws : !0;
  try {
    let i = r.readFileSync(e, t);
    return i = Fv(i), JSON.parse(i, t.reviver);
  } catch (i) {
    if (n)
      throw i.message = `${e}: ${i.message}`, i;
    return null;
  }
}
async function IF(e, t, r = {}) {
  const n = r.fs || Ai, i = Lv(t, r);
  await yc.fromCallback(n.writeFile)(e, i, r);
}
const CF = yc.fromPromise(IF);
function DF(e, t, r = {}) {
  const n = r.fs || Ai, i = Lv(t, r);
  return n.writeFileSync(e, i, r);
}
var kF = {
  readFile: OF,
  readFileSync: AF,
  writeFile: CF,
  writeFileSync: DF
};
const Go = kF;
var LF = {
  // jsonfile exports
  readJson: Go.readFile,
  readJsonSync: Go.readFileSync,
  writeJson: Go.writeFile,
  writeJsonSync: Go.writeFileSync
};
const FF = Et.fromCallback, Rs = bt, jv = Me, Uv = $r, jF = Gn.pathExists;
function UF(e, t, r, n) {
  typeof r == "function" && (n = r, r = "utf8");
  const i = jv.dirname(e);
  jF(i, (s, o) => {
    if (s) return n(s);
    if (o) return Rs.writeFile(e, t, r, n);
    Uv.mkdirs(i, (a) => {
      if (a) return n(a);
      Rs.writeFile(e, t, r, n);
    });
  });
}
function MF(e, ...t) {
  const r = jv.dirname(e);
  if (Rs.existsSync(r))
    return Rs.writeFileSync(e, ...t);
  Uv.mkdirsSync(r), Rs.writeFileSync(e, ...t);
}
var Md = {
  outputFile: FF(UF),
  outputFileSync: MF
};
const { stringify: xF } = Ud, { outputFile: VF } = Md;
async function qF(e, t, r = {}) {
  const n = xF(t, r);
  await VF(e, n, r);
}
var BF = qF;
const { stringify: GF } = Ud, { outputFileSync: HF } = Md;
function zF(e, t, r) {
  const n = GF(t, r);
  HF(e, n, r);
}
var WF = zF;
const KF = Et.fromPromise, _t = LF;
_t.outputJson = KF(BF);
_t.outputJsonSync = WF;
_t.outputJSON = _t.outputJson;
_t.outputJSONSync = _t.outputJsonSync;
_t.writeJSON = _t.writeJson;
_t.writeJSONSync = _t.writeJsonSync;
_t.readJSON = _t.readJson;
_t.readJSONSync = _t.readJsonSync;
var YF = _t;
const XF = bt, hu = Me, JF = Fd.copy, Mv = gc.remove, QF = $r.mkdirp, ZF = Gn.pathExists, Rm = qi;
function ej(e, t, r, n) {
  typeof r == "function" && (n = r, r = {}), r = r || {};
  const i = r.overwrite || r.clobber || !1;
  Rm.checkPaths(e, t, "move", r, (s, o) => {
    if (s) return n(s);
    const { srcStat: a, isChangingCase: c = !1 } = o;
    Rm.checkParentPaths(e, a, t, "move", (u) => {
      if (u) return n(u);
      if (tj(t)) return Nm(e, t, i, c, n);
      QF(hu.dirname(t), (l) => l ? n(l) : Nm(e, t, i, c, n));
    });
  });
}
function tj(e) {
  const t = hu.dirname(e);
  return hu.parse(t).root === t;
}
function Nm(e, t, r, n, i) {
  if (n) return pl(e, t, r, i);
  if (r)
    return Mv(t, (s) => s ? i(s) : pl(e, t, r, i));
  ZF(t, (s, o) => s ? i(s) : o ? i(new Error("dest already exists.")) : pl(e, t, r, i));
}
function pl(e, t, r, n) {
  XF.rename(e, t, (i) => i ? i.code !== "EXDEV" ? n(i) : rj(e, t, r, n) : n());
}
function rj(e, t, r, n) {
  JF(e, t, {
    overwrite: r,
    errorOnExist: !0
  }, (s) => s ? n(s) : Mv(e, n));
}
var nj = ej;
const xv = bt, pu = Me, ij = Fd.copySync, Vv = gc.removeSync, sj = $r.mkdirpSync, Om = qi;
function oj(e, t, r) {
  r = r || {};
  const n = r.overwrite || r.clobber || !1, { srcStat: i, isChangingCase: s = !1 } = Om.checkPathsSync(e, t, "move", r);
  return Om.checkParentPathsSync(e, i, t, "move"), aj(t) || sj(pu.dirname(t)), cj(e, t, n, s);
}
function aj(e) {
  const t = pu.dirname(e);
  return pu.parse(t).root === t;
}
function cj(e, t, r, n) {
  if (n) return ml(e, t, r);
  if (r)
    return Vv(t), ml(e, t, r);
  if (xv.existsSync(t)) throw new Error("dest already exists.");
  return ml(e, t, r);
}
function ml(e, t, r) {
  try {
    xv.renameSync(e, t);
  } catch (n) {
    if (n.code !== "EXDEV") throw n;
    return lj(e, t, r);
  }
}
function lj(e, t, r) {
  return ij(e, t, {
    overwrite: r,
    errorOnExist: !0
  }), Vv(e);
}
var uj = oj;
const fj = Et.fromCallback;
var dj = {
  move: fj(nj),
  moveSync: uj
}, hn = {
  // Export promiseified graceful-fs:
  ...Bn,
  // Export extra methods:
  ...Fd,
  ...JL,
  ...PF,
  ...YF,
  ...$r,
  ...dj,
  ...Md,
  ...Gn,
  ...gc
}, Hn = {}, on = {}, We = {}, an = {};
Object.defineProperty(an, "__esModule", { value: !0 });
an.CancellationError = an.CancellationToken = void 0;
const hj = ay;
class pj extends hj.EventEmitter {
  get cancelled() {
    return this._cancelled || this._parent != null && this._parent.cancelled;
  }
  set parent(t) {
    this.removeParentCancelHandler(), this._parent = t, this.parentCancelHandler = () => this.cancel(), this._parent.onCancel(this.parentCancelHandler);
  }
  // babel cannot compile ... correctly for super calls
  constructor(t) {
    super(), this.parentCancelHandler = null, this._parent = null, this._cancelled = !1, t != null && (this.parent = t);
  }
  cancel() {
    this._cancelled = !0, this.emit("cancel");
  }
  onCancel(t) {
    this.cancelled ? t() : this.once("cancel", t);
  }
  createPromise(t) {
    if (this.cancelled)
      return Promise.reject(new mu());
    const r = () => {
      if (n != null)
        try {
          this.removeListener("cancel", n), n = null;
        } catch {
        }
    };
    let n = null;
    return new Promise((i, s) => {
      let o = null;
      if (n = () => {
        try {
          o != null && (o(), o = null);
        } finally {
          s(new mu());
        }
      }, this.cancelled) {
        n();
        return;
      }
      this.onCancel(n), t(i, s, (a) => {
        o = a;
      });
    }).then((i) => (r(), i)).catch((i) => {
      throw r(), i;
    });
  }
  removeParentCancelHandler() {
    const t = this._parent;
    t != null && this.parentCancelHandler != null && (t.removeListener("cancel", this.parentCancelHandler), this.parentCancelHandler = null);
  }
  dispose() {
    try {
      this.removeParentCancelHandler();
    } finally {
      this.removeAllListeners(), this._parent = null;
    }
  }
}
an.CancellationToken = pj;
class mu extends Error {
  constructor() {
    super("cancelled");
  }
}
an.CancellationError = mu;
var Bi = {};
Object.defineProperty(Bi, "__esModule", { value: !0 });
Bi.newError = mj;
function mj(e, t) {
  const r = new Error(e);
  return r.code = t, r;
}
var $t = {}, gu = { exports: {} }, Ho = { exports: {} }, gl, Am;
function gj() {
  if (Am) return gl;
  Am = 1;
  var e = 1e3, t = e * 60, r = t * 60, n = r * 24, i = n * 7, s = n * 365.25;
  gl = function(l, f) {
    f = f || {};
    var p = typeof l;
    if (p === "string" && l.length > 0)
      return o(l);
    if (p === "number" && isFinite(l))
      return f.long ? c(l) : a(l);
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(l)
    );
  };
  function o(l) {
    if (l = String(l), !(l.length > 100)) {
      var f = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(
        l
      );
      if (f) {
        var p = parseFloat(f[1]), d = (f[2] || "ms").toLowerCase();
        switch (d) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return p * s;
          case "weeks":
          case "week":
          case "w":
            return p * i;
          case "days":
          case "day":
          case "d":
            return p * n;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return p * r;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return p * t;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return p * e;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return p;
          default:
            return;
        }
      }
    }
  }
  function a(l) {
    var f = Math.abs(l);
    return f >= n ? Math.round(l / n) + "d" : f >= r ? Math.round(l / r) + "h" : f >= t ? Math.round(l / t) + "m" : f >= e ? Math.round(l / e) + "s" : l + "ms";
  }
  function c(l) {
    var f = Math.abs(l);
    return f >= n ? u(l, f, n, "day") : f >= r ? u(l, f, r, "hour") : f >= t ? u(l, f, t, "minute") : f >= e ? u(l, f, e, "second") : l + " ms";
  }
  function u(l, f, p, d) {
    var $ = f >= p * 1.5;
    return Math.round(l / p) + " " + d + ($ ? "s" : "");
  }
  return gl;
}
var yl, Im;
function qv() {
  if (Im) return yl;
  Im = 1;
  function e(t) {
    n.debug = n, n.default = n, n.coerce = u, n.disable = a, n.enable = s, n.enabled = c, n.humanize = gj(), n.destroy = l, Object.keys(t).forEach((f) => {
      n[f] = t[f];
    }), n.names = [], n.skips = [], n.formatters = {};
    function r(f) {
      let p = 0;
      for (let d = 0; d < f.length; d++)
        p = (p << 5) - p + f.charCodeAt(d), p |= 0;
      return n.colors[Math.abs(p) % n.colors.length];
    }
    n.selectColor = r;
    function n(f) {
      let p, d = null, $, m;
      function w(...g) {
        if (!w.enabled)
          return;
        const E = w, T = Number(/* @__PURE__ */ new Date()), k = T - (p || T);
        E.diff = k, E.prev = p, E.curr = T, p = T, g[0] = n.coerce(g[0]), typeof g[0] != "string" && g.unshift("%O");
        let M = 0;
        g[0] = g[0].replace(/%([a-zA-Z%])/g, (X, oe) => {
          if (X === "%%")
            return "%";
          M++;
          const Y = n.formatters[oe];
          if (typeof Y == "function") {
            const C = g[M];
            X = Y.call(E, C), g.splice(M, 1), M--;
          }
          return X;
        }), n.formatArgs.call(E, g), (E.log || n.log).apply(E, g);
      }
      return w.namespace = f, w.useColors = n.useColors(), w.color = n.selectColor(f), w.extend = i, w.destroy = n.destroy, Object.defineProperty(w, "enabled", {
        enumerable: !0,
        configurable: !1,
        get: () => d !== null ? d : ($ !== n.namespaces && ($ = n.namespaces, m = n.enabled(f)), m),
        set: (g) => {
          d = g;
        }
      }), typeof n.init == "function" && n.init(w), w;
    }
    function i(f, p) {
      const d = n(this.namespace + (typeof p > "u" ? ":" : p) + f);
      return d.log = this.log, d;
    }
    function s(f) {
      n.save(f), n.namespaces = f, n.names = [], n.skips = [];
      const p = (typeof f == "string" ? f : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
      for (const d of p)
        d[0] === "-" ? n.skips.push(d.slice(1)) : n.names.push(d);
    }
    function o(f, p) {
      let d = 0, $ = 0, m = -1, w = 0;
      for (; d < f.length; )
        if ($ < p.length && (p[$] === f[d] || p[$] === "*"))
          p[$] === "*" ? (m = $, w = d, $++) : (d++, $++);
        else if (m !== -1)
          $ = m + 1, w++, d = w;
        else
          return !1;
      for (; $ < p.length && p[$] === "*"; )
        $++;
      return $ === p.length;
    }
    function a() {
      const f = [
        ...n.names,
        ...n.skips.map((p) => "-" + p)
      ].join(",");
      return n.enable(""), f;
    }
    function c(f) {
      for (const p of n.skips)
        if (o(f, p))
          return !1;
      for (const p of n.names)
        if (o(f, p))
          return !0;
      return !1;
    }
    function u(f) {
      return f instanceof Error ? f.stack || f.message : f;
    }
    function l() {
      console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
    }
    return n.enable(n.load()), n;
  }
  return yl = e, yl;
}
var Cm;
function yj() {
  return Cm || (Cm = 1, function(e, t) {
    t.formatArgs = n, t.save = i, t.load = s, t.useColors = r, t.storage = o(), t.destroy = /* @__PURE__ */ (() => {
      let c = !1;
      return () => {
        c || (c = !0, console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."));
      };
    })(), t.colors = [
      "#0000CC",
      "#0000FF",
      "#0033CC",
      "#0033FF",
      "#0066CC",
      "#0066FF",
      "#0099CC",
      "#0099FF",
      "#00CC00",
      "#00CC33",
      "#00CC66",
      "#00CC99",
      "#00CCCC",
      "#00CCFF",
      "#3300CC",
      "#3300FF",
      "#3333CC",
      "#3333FF",
      "#3366CC",
      "#3366FF",
      "#3399CC",
      "#3399FF",
      "#33CC00",
      "#33CC33",
      "#33CC66",
      "#33CC99",
      "#33CCCC",
      "#33CCFF",
      "#6600CC",
      "#6600FF",
      "#6633CC",
      "#6633FF",
      "#66CC00",
      "#66CC33",
      "#9900CC",
      "#9900FF",
      "#9933CC",
      "#9933FF",
      "#99CC00",
      "#99CC33",
      "#CC0000",
      "#CC0033",
      "#CC0066",
      "#CC0099",
      "#CC00CC",
      "#CC00FF",
      "#CC3300",
      "#CC3333",
      "#CC3366",
      "#CC3399",
      "#CC33CC",
      "#CC33FF",
      "#CC6600",
      "#CC6633",
      "#CC9900",
      "#CC9933",
      "#CCCC00",
      "#CCCC33",
      "#FF0000",
      "#FF0033",
      "#FF0066",
      "#FF0099",
      "#FF00CC",
      "#FF00FF",
      "#FF3300",
      "#FF3333",
      "#FF3366",
      "#FF3399",
      "#FF33CC",
      "#FF33FF",
      "#FF6600",
      "#FF6633",
      "#FF9900",
      "#FF9933",
      "#FFCC00",
      "#FFCC33"
    ];
    function r() {
      if (typeof window < "u" && window.process && (window.process.type === "renderer" || window.process.__nwjs))
        return !0;
      if (typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/))
        return !1;
      let c;
      return typeof document < "u" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // Is firebug? http://stackoverflow.com/a/398120/376773
      typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // Is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator < "u" && navigator.userAgent && (c = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(c[1], 10) >= 31 || // Double check webkit in userAgent just in case we are in a worker
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    function n(c) {
      if (c[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + c[0] + (this.useColors ? "%c " : " ") + "+" + e.exports.humanize(this.diff), !this.useColors)
        return;
      const u = "color: " + this.color;
      c.splice(1, 0, u, "color: inherit");
      let l = 0, f = 0;
      c[0].replace(/%[a-zA-Z%]/g, (p) => {
        p !== "%%" && (l++, p === "%c" && (f = l));
      }), c.splice(f, 0, u);
    }
    t.log = console.debug || console.log || (() => {
    });
    function i(c) {
      try {
        c ? t.storage.setItem("debug", c) : t.storage.removeItem("debug");
      } catch {
      }
    }
    function s() {
      let c;
      try {
        c = t.storage.getItem("debug") || t.storage.getItem("DEBUG");
      } catch {
      }
      return !c && typeof process < "u" && "env" in process && (c = process.env.DEBUG), c;
    }
    function o() {
      try {
        return localStorage;
      } catch {
      }
    }
    e.exports = qv()(t);
    const { formatters: a } = e.exports;
    a.j = function(c) {
      try {
        return JSON.stringify(c);
      } catch (u) {
        return "[UnexpectedJSONParseError]: " + u.message;
      }
    };
  }(Ho, Ho.exports)), Ho.exports;
}
var zo = { exports: {} }, vl, Dm;
function vj() {
  return Dm || (Dm = 1, vl = (e, t = process.argv) => {
    const r = e.startsWith("-") ? "" : e.length === 1 ? "-" : "--", n = t.indexOf(r + e), i = t.indexOf("--");
    return n !== -1 && (i === -1 || n < i);
  }), vl;
}
var $l, km;
function $j() {
  if (km) return $l;
  km = 1;
  const e = Wa, t = cy, r = vj(), { env: n } = process;
  let i;
  r("no-color") || r("no-colors") || r("color=false") || r("color=never") ? i = 0 : (r("color") || r("colors") || r("color=true") || r("color=always")) && (i = 1), "FORCE_COLOR" in n && (n.FORCE_COLOR === "true" ? i = 1 : n.FORCE_COLOR === "false" ? i = 0 : i = n.FORCE_COLOR.length === 0 ? 1 : Math.min(parseInt(n.FORCE_COLOR, 10), 3));
  function s(c) {
    return c === 0 ? !1 : {
      level: c,
      hasBasic: !0,
      has256: c >= 2,
      has16m: c >= 3
    };
  }
  function o(c, u) {
    if (i === 0)
      return 0;
    if (r("color=16m") || r("color=full") || r("color=truecolor"))
      return 3;
    if (r("color=256"))
      return 2;
    if (c && !u && i === void 0)
      return 0;
    const l = i || 0;
    if (n.TERM === "dumb")
      return l;
    if (process.platform === "win32") {
      const f = e.release().split(".");
      return Number(f[0]) >= 10 && Number(f[2]) >= 10586 ? Number(f[2]) >= 14931 ? 3 : 2 : 1;
    }
    if ("CI" in n)
      return ["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI", "GITHUB_ACTIONS", "BUILDKITE"].some((f) => f in n) || n.CI_NAME === "codeship" ? 1 : l;
    if ("TEAMCITY_VERSION" in n)
      return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(n.TEAMCITY_VERSION) ? 1 : 0;
    if (n.COLORTERM === "truecolor")
      return 3;
    if ("TERM_PROGRAM" in n) {
      const f = parseInt((n.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
      switch (n.TERM_PROGRAM) {
        case "iTerm.app":
          return f >= 3 ? 3 : 2;
        case "Apple_Terminal":
          return 2;
      }
    }
    return /-256(color)?$/i.test(n.TERM) ? 2 : /^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(n.TERM) || "COLORTERM" in n ? 1 : l;
  }
  function a(c) {
    const u = o(c, c && c.isTTY);
    return s(u);
  }
  return $l = {
    supportsColor: a,
    stdout: s(o(!0, t.isatty(1))),
    stderr: s(o(!0, t.isatty(2)))
  }, $l;
}
var Lm;
function _j() {
  return Lm || (Lm = 1, function(e, t) {
    const r = cy, n = Au;
    t.init = l, t.log = a, t.formatArgs = s, t.save = c, t.load = u, t.useColors = i, t.destroy = n.deprecate(
      () => {
      },
      "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."
    ), t.colors = [6, 2, 3, 4, 5, 1];
    try {
      const p = $j();
      p && (p.stderr || p).level >= 2 && (t.colors = [
        20,
        21,
        26,
        27,
        32,
        33,
        38,
        39,
        40,
        41,
        42,
        43,
        44,
        45,
        56,
        57,
        62,
        63,
        68,
        69,
        74,
        75,
        76,
        77,
        78,
        79,
        80,
        81,
        92,
        93,
        98,
        99,
        112,
        113,
        128,
        129,
        134,
        135,
        148,
        149,
        160,
        161,
        162,
        163,
        164,
        165,
        166,
        167,
        168,
        169,
        170,
        171,
        172,
        173,
        178,
        179,
        184,
        185,
        196,
        197,
        198,
        199,
        200,
        201,
        202,
        203,
        204,
        205,
        206,
        207,
        208,
        209,
        214,
        215,
        220,
        221
      ]);
    } catch {
    }
    t.inspectOpts = Object.keys(process.env).filter((p) => /^debug_/i.test(p)).reduce((p, d) => {
      const $ = d.substring(6).toLowerCase().replace(/_([a-z])/g, (w, g) => g.toUpperCase());
      let m = process.env[d];
      return /^(yes|on|true|enabled)$/i.test(m) ? m = !0 : /^(no|off|false|disabled)$/i.test(m) ? m = !1 : m === "null" ? m = null : m = Number(m), p[$] = m, p;
    }, {});
    function i() {
      return "colors" in t.inspectOpts ? !!t.inspectOpts.colors : r.isatty(process.stderr.fd);
    }
    function s(p) {
      const { namespace: d, useColors: $ } = this;
      if ($) {
        const m = this.color, w = "\x1B[3" + (m < 8 ? m : "8;5;" + m), g = `  ${w};1m${d} \x1B[0m`;
        p[0] = g + p[0].split(`
`).join(`
` + g), p.push(w + "m+" + e.exports.humanize(this.diff) + "\x1B[0m");
      } else
        p[0] = o() + d + " " + p[0];
    }
    function o() {
      return t.inspectOpts.hideDate ? "" : (/* @__PURE__ */ new Date()).toISOString() + " ";
    }
    function a(...p) {
      return process.stderr.write(n.formatWithOptions(t.inspectOpts, ...p) + `
`);
    }
    function c(p) {
      p ? process.env.DEBUG = p : delete process.env.DEBUG;
    }
    function u() {
      return process.env.DEBUG;
    }
    function l(p) {
      p.inspectOpts = {};
      const d = Object.keys(t.inspectOpts);
      for (let $ = 0; $ < d.length; $++)
        p.inspectOpts[d[$]] = t.inspectOpts[d[$]];
    }
    e.exports = qv()(t);
    const { formatters: f } = e.exports;
    f.o = function(p) {
      return this.inspectOpts.colors = this.useColors, n.inspect(p, this.inspectOpts).split(`
`).map((d) => d.trim()).join(" ");
    }, f.O = function(p) {
      return this.inspectOpts.colors = this.useColors, n.inspect(p, this.inspectOpts);
    };
  }(zo, zo.exports)), zo.exports;
}
typeof process > "u" || process.type === "renderer" || process.browser === !0 || process.__nwjs ? gu.exports = yj() : gu.exports = _j();
var wj = gu.exports, io = {};
Object.defineProperty(io, "__esModule", { value: !0 });
io.ProgressCallbackTransform = void 0;
const Ej = Ks;
class bj extends Ej.Transform {
  constructor(t, r, n) {
    super(), this.total = t, this.cancellationToken = r, this.onProgress = n, this.start = Date.now(), this.transferred = 0, this.delta = 0, this.nextUpdate = this.start + 1e3;
  }
  _transform(t, r, n) {
    if (this.cancellationToken.cancelled) {
      n(new Error("cancelled"), null);
      return;
    }
    this.transferred += t.length, this.delta += t.length;
    const i = Date.now();
    i >= this.nextUpdate && this.transferred !== this.total && (this.nextUpdate = i + 1e3, this.onProgress({
      total: this.total,
      delta: this.delta,
      transferred: this.transferred,
      percent: this.transferred / this.total * 100,
      bytesPerSecond: Math.round(this.transferred / ((i - this.start) / 1e3))
    }), this.delta = 0), n(null, t);
  }
  _flush(t) {
    if (this.cancellationToken.cancelled) {
      t(new Error("cancelled"));
      return;
    }
    this.onProgress({
      total: this.total,
      delta: this.delta,
      transferred: this.total,
      percent: 100,
      bytesPerSecond: Math.round(this.transferred / ((Date.now() - this.start) / 1e3))
    }), this.delta = 0, t(null);
  }
}
io.ProgressCallbackTransform = bj;
Object.defineProperty($t, "__esModule", { value: !0 });
$t.DigestTransform = $t.HttpExecutor = $t.HttpError = void 0;
$t.createHttpError = vu;
$t.parseJson = Ij;
$t.configureRequestOptionsFromUrl = Gv;
$t.configureRequestUrl = Vd;
$t.safeGetHeader = Pi;
$t.configureRequestOptions = ja;
$t.safeStringifyJson = Ua;
const Sj = Ys, Pj = wj, Tj = fn, Rj = Ks, yu = dn, Nj = an, Fm = Bi, Oj = io, bn = (0, Pj.default)("electron-builder");
function vu(e, t = null) {
  return new xd(e.statusCode || -1, `${e.statusCode} ${e.statusMessage}` + (t == null ? "" : `
` + JSON.stringify(t, null, "  ")) + `
Headers: ` + Ua(e.headers), t);
}
const Aj = /* @__PURE__ */ new Map([
  [429, "Too many requests"],
  [400, "Bad request"],
  [403, "Forbidden"],
  [404, "Not found"],
  [405, "Method not allowed"],
  [406, "Not acceptable"],
  [408, "Request timeout"],
  [413, "Request entity too large"],
  [500, "Internal server error"],
  [502, "Bad gateway"],
  [503, "Service unavailable"],
  [504, "Gateway timeout"],
  [505, "HTTP version not supported"]
]);
class xd extends Error {
  constructor(t, r = `HTTP error: ${Aj.get(t) || t}`, n = null) {
    super(r), this.statusCode = t, this.description = n, this.name = "HttpError", this.code = `HTTP_ERROR_${t}`;
  }
  isServerError() {
    return this.statusCode >= 500 && this.statusCode <= 599;
  }
}
$t.HttpError = xd;
function Ij(e) {
  return e.then((t) => t == null || t.length === 0 ? null : JSON.parse(t));
}
class pi {
  constructor() {
    this.maxRedirects = 10;
  }
  request(t, r = new Nj.CancellationToken(), n) {
    ja(t);
    const i = n == null ? void 0 : JSON.stringify(n), s = i ? Buffer.from(i) : void 0;
    if (s != null) {
      bn(i);
      const { headers: o, ...a } = t;
      t = {
        method: "post",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": s.length,
          ...o
        },
        ...a
      };
    }
    return this.doApiRequest(t, r, (o) => o.end(s));
  }
  doApiRequest(t, r, n, i = 0) {
    return bn.enabled && bn(`Request: ${Ua(t)}`), r.createPromise((s, o, a) => {
      const c = this.createRequest(t, (u) => {
        try {
          this.handleResponse(u, t, r, s, o, i, n);
        } catch (l) {
          o(l);
        }
      });
      this.addErrorAndTimeoutHandlers(c, o, t.timeout), this.addRedirectHandlers(c, t, o, i, (u) => {
        this.doApiRequest(u, r, n, i).then(s).catch(o);
      }), n(c, o), a(() => c.abort());
    });
  }
  // noinspection JSUnusedLocalSymbols
  // eslint-disable-next-line
  addRedirectHandlers(t, r, n, i, s) {
  }
  addErrorAndTimeoutHandlers(t, r, n = 60 * 1e3) {
    this.addTimeOutHandler(t, r, n), t.on("error", r), t.on("aborted", () => {
      r(new Error("Request has been aborted by the server"));
    });
  }
  handleResponse(t, r, n, i, s, o, a) {
    var c;
    if (bn.enabled && bn(`Response: ${t.statusCode} ${t.statusMessage}, request options: ${Ua(r)}`), t.statusCode === 404) {
      s(vu(t, `method: ${r.method || "GET"} url: ${r.protocol || "https:"}//${r.hostname}${r.port ? `:${r.port}` : ""}${r.path}

Please double check that your authentication token is correct. Due to security reasons, actual status maybe not reported, but 404.
`));
      return;
    } else if (t.statusCode === 204) {
      i();
      return;
    }
    const u = (c = t.statusCode) !== null && c !== void 0 ? c : 0, l = u >= 300 && u < 400, f = Pi(t, "location");
    if (l && f != null) {
      if (o > this.maxRedirects) {
        s(this.createMaxRedirectError());
        return;
      }
      this.doApiRequest(pi.prepareRedirectUrlOptions(f, r), n, a, o).then(i).catch(s);
      return;
    }
    t.setEncoding("utf8");
    let p = "";
    t.on("error", s), t.on("data", (d) => p += d), t.on("end", () => {
      try {
        if (t.statusCode != null && t.statusCode >= 400) {
          const d = Pi(t, "content-type"), $ = d != null && (Array.isArray(d) ? d.find((m) => m.includes("json")) != null : d.includes("json"));
          s(vu(t, `method: ${r.method || "GET"} url: ${r.protocol || "https:"}//${r.hostname}${r.port ? `:${r.port}` : ""}${r.path}

          Data:
          ${$ ? JSON.stringify(JSON.parse(p)) : p}
          `));
        } else
          i(p.length === 0 ? null : p);
      } catch (d) {
        s(d);
      }
    });
  }
  async downloadToBuffer(t, r) {
    return await r.cancellationToken.createPromise((n, i, s) => {
      const o = [], a = {
        headers: r.headers || void 0,
        // because PrivateGitHubProvider requires HttpExecutor.prepareRedirectUrlOptions logic, so, we need to redirect manually
        redirect: "manual"
      };
      Vd(t, a), ja(a), this.doDownload(a, {
        destination: null,
        options: r,
        onCancel: s,
        callback: (c) => {
          c == null ? n(Buffer.concat(o)) : i(c);
        },
        responseHandler: (c, u) => {
          let l = 0;
          c.on("data", (f) => {
            if (l += f.length, l > 524288e3) {
              u(new Error("Maximum allowed size is 500 MB"));
              return;
            }
            o.push(f);
          }), c.on("end", () => {
            u(null);
          });
        }
      }, 0);
    });
  }
  doDownload(t, r, n) {
    const i = this.createRequest(t, (s) => {
      if (s.statusCode >= 400) {
        r.callback(new Error(`Cannot download "${t.protocol || "https:"}//${t.hostname}${t.path}", status ${s.statusCode}: ${s.statusMessage}`));
        return;
      }
      s.on("error", r.callback);
      const o = Pi(s, "location");
      if (o != null) {
        n < this.maxRedirects ? this.doDownload(pi.prepareRedirectUrlOptions(o, t), r, n++) : r.callback(this.createMaxRedirectError());
        return;
      }
      r.responseHandler == null ? Dj(r, s) : r.responseHandler(s, r.callback);
    });
    this.addErrorAndTimeoutHandlers(i, r.callback, t.timeout), this.addRedirectHandlers(i, t, r.callback, n, (s) => {
      this.doDownload(s, r, n++);
    }), i.end();
  }
  createMaxRedirectError() {
    return new Error(`Too many redirects (> ${this.maxRedirects})`);
  }
  addTimeOutHandler(t, r, n) {
    t.on("socket", (i) => {
      i.setTimeout(n, () => {
        t.abort(), r(new Error("Request timed out"));
      });
    });
  }
  static prepareRedirectUrlOptions(t, r) {
    const n = Gv(t, { ...r }), i = n.headers;
    if (i != null && i.authorization) {
      const s = pi.reconstructOriginalUrl(r), o = Bv(t, r);
      pi.isCrossOriginRedirect(s, o) && (bn.enabled && bn(`Given the cross-origin redirect (from ${s.host} to ${o.host}), the Authorization header will be stripped out.`), delete i.authorization);
    }
    return n;
  }
  static reconstructOriginalUrl(t) {
    const r = t.protocol || "https:";
    if (!t.hostname)
      throw new Error("Missing hostname in request options");
    const n = t.hostname, i = t.port ? `:${t.port}` : "", s = t.path || "/";
    return new yu.URL(`${r}//${n}${i}${s}`);
  }
  static isCrossOriginRedirect(t, r) {
    if (t.hostname.toLowerCase() !== r.hostname.toLowerCase())
      return !0;
    if (t.protocol === "http:" && // This can be replaced with `!originalUrl.port`, but for the sake of clarity.
    ["80", ""].includes(t.port) && r.protocol === "https:" && // This can be replaced with `!redirectUrl.port`, but for the sake of clarity.
    ["443", ""].includes(r.port))
      return !1;
    if (t.protocol !== r.protocol)
      return !0;
    const n = t.port, i = r.port;
    return n !== i;
  }
  static retryOnServerError(t, r = 3) {
    for (let n = 0; ; n++)
      try {
        return t();
      } catch (i) {
        if (n < r && (i instanceof xd && i.isServerError() || i.code === "EPIPE"))
          continue;
        throw i;
      }
  }
}
$t.HttpExecutor = pi;
function Bv(e, t) {
  try {
    return new yu.URL(e);
  } catch {
    const r = t.hostname, n = t.protocol || "https:", i = t.port ? `:${t.port}` : "", s = `${n}//${r}${i}`;
    return new yu.URL(e, s);
  }
}
function Gv(e, t) {
  const r = ja(t), n = Bv(e, t);
  return Vd(n, r), r;
}
function Vd(e, t) {
  t.protocol = e.protocol, t.hostname = e.hostname, e.port ? t.port = e.port : t.port && delete t.port, t.path = e.pathname + e.search;
}
class $u extends Rj.Transform {
  // noinspection JSUnusedGlobalSymbols
  get actual() {
    return this._actual;
  }
  constructor(t, r = "sha512", n = "base64") {
    super(), this.expected = t, this.algorithm = r, this.encoding = n, this._actual = null, this.isValidateOnEnd = !0, this.digester = (0, Sj.createHash)(r);
  }
  // noinspection JSUnusedGlobalSymbols
  _transform(t, r, n) {
    this.digester.update(t), n(null, t);
  }
  // noinspection JSUnusedGlobalSymbols
  _flush(t) {
    if (this._actual = this.digester.digest(this.encoding), this.isValidateOnEnd)
      try {
        this.validate();
      } catch (r) {
        t(r);
        return;
      }
    t(null);
  }
  validate() {
    if (this._actual == null)
      throw (0, Fm.newError)("Not finished yet", "ERR_STREAM_NOT_FINISHED");
    if (this._actual !== this.expected)
      throw (0, Fm.newError)(`${this.algorithm} checksum mismatch, expected ${this.expected}, got ${this._actual}`, "ERR_CHECKSUM_MISMATCH");
    return null;
  }
}
$t.DigestTransform = $u;
function Cj(e, t, r) {
  return e != null && t != null && e !== t ? (r(new Error(`checksum mismatch: expected ${t} but got ${e} (X-Checksum-Sha2 header)`)), !1) : !0;
}
function Pi(e, t) {
  const r = e.headers[t];
  return r == null ? null : Array.isArray(r) ? r.length === 0 ? null : r[r.length - 1] : r;
}
function Dj(e, t) {
  if (!Cj(Pi(t, "X-Checksum-Sha2"), e.options.sha2, e.callback))
    return;
  const r = [];
  if (e.options.onProgress != null) {
    const o = Pi(t, "content-length");
    o != null && r.push(new Oj.ProgressCallbackTransform(parseInt(o, 10), e.options.cancellationToken, e.options.onProgress));
  }
  const n = e.options.sha512;
  n != null ? r.push(new $u(n, "sha512", n.length === 128 && !n.includes("+") && !n.includes("Z") && !n.includes("=") ? "hex" : "base64")) : e.options.sha2 != null && r.push(new $u(e.options.sha2, "sha256", "hex"));
  const i = (0, Tj.createWriteStream)(e.destination);
  r.push(i);
  let s = t;
  for (const o of r)
    o.on("error", (a) => {
      i.close(), e.options.cancellationToken.cancelled || e.callback(a);
    }), s = s.pipe(o);
  i.on("finish", () => {
    i.close(e.callback);
  });
}
function ja(e, t, r) {
  r != null && (e.method = r), e.headers = { ...e.headers };
  const n = e.headers;
  return t != null && (n.authorization = t.startsWith("Basic") || t.startsWith("Bearer") ? t : `token ${t}`), n["User-Agent"] == null && (n["User-Agent"] = "electron-builder"), (r == null || r === "GET" || n["Cache-Control"] == null) && (n["Cache-Control"] = "no-cache"), e.protocol == null && process.versions.electron != null && (e.protocol = "https:"), e;
}
function Ua(e, t) {
  return JSON.stringify(e, (r, n) => r.endsWith("Authorization") || r.endsWith("authorization") || r.endsWith("Password") || r.endsWith("PASSWORD") || r.endsWith("Token") || r.includes("password") || r.includes("token") || t != null && t.has(r) ? "<stripped sensitive data>" : n, 2);
}
var vc = {};
Object.defineProperty(vc, "__esModule", { value: !0 });
vc.MemoLazy = void 0;
class kj {
  constructor(t, r) {
    this.selector = t, this.creator = r, this.selected = void 0, this._value = void 0;
  }
  get hasValue() {
    return this._value !== void 0;
  }
  get value() {
    const t = this.selector();
    if (this._value !== void 0 && Hv(this.selected, t))
      return this._value;
    this.selected = t;
    const r = this.creator(t);
    return this.value = r, r;
  }
  set value(t) {
    this._value = t;
  }
}
vc.MemoLazy = kj;
function Hv(e, t) {
  if (typeof e == "object" && e !== null && (typeof t == "object" && t !== null)) {
    const i = Object.keys(e), s = Object.keys(t);
    return i.length === s.length && i.every((o) => Hv(e[o], t[o]));
  }
  return e === t;
}
var so = {};
Object.defineProperty(so, "__esModule", { value: !0 });
so.githubUrl = Lj;
so.githubTagPrefix = Fj;
so.getS3LikeProviderBaseUrl = jj;
function Lj(e, t = "github.com") {
  return `${e.protocol || "https"}://${e.host || t}`;
}
function Fj(e) {
  var t;
  return e.tagNamePrefix ? e.tagNamePrefix : !((t = e.vPrefixedTagName) !== null && t !== void 0) || t ? "v" : "";
}
function jj(e) {
  const t = e.provider;
  if (t === "s3")
    return Uj(e);
  if (t === "spaces")
    return Mj(e);
  throw new Error(`Not supported provider: ${t}`);
}
function Uj(e) {
  let t;
  if (e.accelerate == !0)
    t = `https://${e.bucket}.s3-accelerate.amazonaws.com`;
  else if (e.endpoint != null)
    t = `${e.endpoint}/${e.bucket}`;
  else if (e.bucket.includes(".")) {
    if (e.region == null)
      throw new Error(`Bucket name "${e.bucket}" includes a dot, but S3 region is missing`);
    e.region === "us-east-1" ? t = `https://s3.amazonaws.com/${e.bucket}` : t = `https://s3-${e.region}.amazonaws.com/${e.bucket}`;
  } else e.region === "cn-north-1" ? t = `https://${e.bucket}.s3.${e.region}.amazonaws.com.cn` : t = `https://${e.bucket}.s3.amazonaws.com`;
  return zv(t, e.path);
}
function zv(e, t) {
  return t != null && t.length > 0 && (t.startsWith("/") || (e += "/"), e += t), e;
}
function Mj(e) {
  if (e.name == null)
    throw new Error("name is missing");
  if (e.region == null)
    throw new Error("region is missing");
  return zv(`https://${e.name}.${e.region}.digitaloceanspaces.com`, e.path);
}
var qd = {};
Object.defineProperty(qd, "__esModule", { value: !0 });
qd.retry = Wv;
const xj = an;
async function Wv(e, t) {
  var r;
  const { retries: n, interval: i, backoff: s = 0, attempt: o = 0, shouldRetry: a, cancellationToken: c = new xj.CancellationToken() } = t;
  try {
    return await e();
  } catch (u) {
    if (await Promise.resolve((r = a == null ? void 0 : a(u)) !== null && r !== void 0 ? r : !0) && n > 0 && !c.cancelled)
      return await new Promise((l) => setTimeout(l, i + s * o)), await Wv(e, { ...t, retries: n - 1, attempt: o + 1 });
    throw u;
  }
}
var Bd = {};
Object.defineProperty(Bd, "__esModule", { value: !0 });
Bd.parseDn = Vj;
function Vj(e) {
  let t = !1, r = null, n = "", i = 0;
  e = e.trim();
  const s = /* @__PURE__ */ new Map();
  for (let o = 0; o <= e.length; o++) {
    if (o === e.length) {
      r !== null && s.set(r, n);
      break;
    }
    const a = e[o];
    if (t) {
      if (a === '"') {
        t = !1;
        continue;
      }
    } else {
      if (a === '"') {
        t = !0;
        continue;
      }
      if (a === "\\") {
        o++;
        const c = parseInt(e.slice(o, o + 2), 16);
        Number.isNaN(c) ? n += e[o] : (o++, n += String.fromCharCode(c));
        continue;
      }
      if (r === null && a === "=") {
        r = n, n = "";
        continue;
      }
      if (a === "," || a === ";" || a === "+") {
        r !== null && s.set(r, n), r = null, n = "";
        continue;
      }
    }
    if (a === " " && !t) {
      if (n.length === 0)
        continue;
      if (o > i) {
        let c = o;
        for (; e[c] === " "; )
          c++;
        i = c;
      }
      if (i >= e.length || e[i] === "," || e[i] === ";" || r === null && e[i] === "=" || r !== null && e[i] === "+") {
        o = i - 1;
        continue;
      }
    }
    n += a;
  }
  return s;
}
var Ii = {};
Object.defineProperty(Ii, "__esModule", { value: !0 });
Ii.nil = Ii.UUID = void 0;
const Kv = Ys, Yv = Bi, qj = "options.name must be either a string or a Buffer", jm = (0, Kv.randomBytes)(16);
jm[0] = jm[0] | 1;
const wa = {}, Ee = [];
for (let e = 0; e < 256; e++) {
  const t = (e + 256).toString(16).substr(1);
  wa[t] = e, Ee[e] = t;
}
class qn {
  constructor(t) {
    this.ascii = null, this.binary = null;
    const r = qn.check(t);
    if (!r)
      throw new Error("not a UUID");
    this.version = r.version, r.format === "ascii" ? this.ascii = t : this.binary = t;
  }
  static v5(t, r) {
    return Bj(t, "sha1", 80, r);
  }
  toString() {
    return this.ascii == null && (this.ascii = Gj(this.binary)), this.ascii;
  }
  inspect() {
    return `UUID v${this.version} ${this.toString()}`;
  }
  static check(t, r = 0) {
    if (typeof t == "string")
      return t = t.toLowerCase(), /^[a-f0-9]{8}(-[a-f0-9]{4}){3}-([a-f0-9]{12})$/.test(t) ? t === "00000000-0000-0000-0000-000000000000" ? { version: void 0, variant: "nil", format: "ascii" } : {
        version: (wa[t[14] + t[15]] & 240) >> 4,
        variant: Um((wa[t[19] + t[20]] & 224) >> 5),
        format: "ascii"
      } : !1;
    if (Buffer.isBuffer(t)) {
      if (t.length < r + 16)
        return !1;
      let n = 0;
      for (; n < 16 && t[r + n] === 0; n++)
        ;
      return n === 16 ? { version: void 0, variant: "nil", format: "binary" } : {
        version: (t[r + 6] & 240) >> 4,
        variant: Um((t[r + 8] & 224) >> 5),
        format: "binary"
      };
    }
    throw (0, Yv.newError)("Unknown type of uuid", "ERR_UNKNOWN_UUID_TYPE");
  }
  // read stringified uuid into a Buffer
  static parse(t) {
    const r = Buffer.allocUnsafe(16);
    let n = 0;
    for (let i = 0; i < 16; i++)
      r[i] = wa[t[n++] + t[n++]], (i === 3 || i === 5 || i === 7 || i === 9) && (n += 1);
    return r;
  }
}
Ii.UUID = qn;
qn.OID = qn.parse("6ba7b812-9dad-11d1-80b4-00c04fd430c8");
function Um(e) {
  switch (e) {
    case 0:
    case 1:
    case 3:
      return "ncs";
    case 4:
    case 5:
      return "rfc4122";
    case 6:
      return "microsoft";
    default:
      return "future";
  }
}
var Ns;
(function(e) {
  e[e.ASCII = 0] = "ASCII", e[e.BINARY = 1] = "BINARY", e[e.OBJECT = 2] = "OBJECT";
})(Ns || (Ns = {}));
function Bj(e, t, r, n, i = Ns.ASCII) {
  const s = (0, Kv.createHash)(t);
  if (typeof e != "string" && !Buffer.isBuffer(e))
    throw (0, Yv.newError)(qj, "ERR_INVALID_UUID_NAME");
  s.update(n), s.update(e);
  const a = s.digest();
  let c;
  switch (i) {
    case Ns.BINARY:
      a[6] = a[6] & 15 | r, a[8] = a[8] & 63 | 128, c = a;
      break;
    case Ns.OBJECT:
      a[6] = a[6] & 15 | r, a[8] = a[8] & 63 | 128, c = new qn(a);
      break;
    default:
      c = Ee[a[0]] + Ee[a[1]] + Ee[a[2]] + Ee[a[3]] + "-" + Ee[a[4]] + Ee[a[5]] + "-" + Ee[a[6] & 15 | r] + Ee[a[7]] + "-" + Ee[a[8] & 63 | 128] + Ee[a[9]] + "-" + Ee[a[10]] + Ee[a[11]] + Ee[a[12]] + Ee[a[13]] + Ee[a[14]] + Ee[a[15]];
      break;
  }
  return c;
}
function Gj(e) {
  return Ee[e[0]] + Ee[e[1]] + Ee[e[2]] + Ee[e[3]] + "-" + Ee[e[4]] + Ee[e[5]] + "-" + Ee[e[6]] + Ee[e[7]] + "-" + Ee[e[8]] + Ee[e[9]] + "-" + Ee[e[10]] + Ee[e[11]] + Ee[e[12]] + Ee[e[13]] + Ee[e[14]] + Ee[e[15]];
}
Ii.nil = new qn("00000000-0000-0000-0000-000000000000");
var oo = {}, Xv = {};
(function(e) {
  (function(t) {
    t.parser = function(v, y) {
      return new n(v, y);
    }, t.SAXParser = n, t.SAXStream = f, t.createStream = u, t.MAX_BUFFER_LENGTH = 64 * 1024;
    var r = [
      "comment",
      "sgmlDecl",
      "textNode",
      "tagName",
      "doctype",
      "procInstName",
      "procInstBody",
      "entity",
      "attribName",
      "attribValue",
      "cdata",
      "script"
    ];
    t.EVENTS = [
      "text",
      "processinginstruction",
      "sgmldeclaration",
      "doctype",
      "comment",
      "opentagstart",
      "attribute",
      "opentag",
      "closetag",
      "opencdata",
      "cdata",
      "closecdata",
      "error",
      "end",
      "ready",
      "script",
      "opennamespace",
      "closenamespace"
    ];
    function n(v, y) {
      if (!(this instanceof n))
        return new n(v, y);
      var I = this;
      s(I), I.q = I.c = "", I.bufferCheckPosition = t.MAX_BUFFER_LENGTH, I.encoding = null, I.opt = y || {}, I.opt.lowercase = I.opt.lowercase || I.opt.lowercasetags, I.looseCase = I.opt.lowercase ? "toLowerCase" : "toUpperCase", I.opt.maxEntityCount = I.opt.maxEntityCount || 512, I.opt.maxEntityDepth = I.opt.maxEntityDepth || 4, I.entityCount = I.entityDepth = 0, I.tags = [], I.closed = I.closedRoot = I.sawRoot = !1, I.tag = I.error = null, I.strict = !!v, I.noscript = !!(v || I.opt.noscript), I.state = C.BEGIN, I.strictEntities = I.opt.strictEntities, I.ENTITIES = I.strictEntities ? Object.create(t.XML_ENTITIES) : Object.create(t.ENTITIES), I.attribList = [], I.opt.xmlns && (I.ns = Object.create(w)), I.opt.unquotedAttributeValues === void 0 && (I.opt.unquotedAttributeValues = !v), I.trackPosition = I.opt.position !== !1, I.trackPosition && (I.position = I.line = I.column = 0), K(I, "onready");
    }
    Object.create || (Object.create = function(v) {
      function y() {
      }
      y.prototype = v;
      var I = new y();
      return I;
    }), Object.keys || (Object.keys = function(v) {
      var y = [];
      for (var I in v) v.hasOwnProperty(I) && y.push(I);
      return y;
    });
    function i(v) {
      for (var y = Math.max(t.MAX_BUFFER_LENGTH, 10), I = 0, A = 0, J = r.length; A < J; A++) {
        var ce = v[r[A]].length;
        if (ce > y)
          switch (r[A]) {
            case "textNode":
              q(v);
              break;
            case "cdata":
              U(v, "oncdata", v.cdata), v.cdata = "";
              break;
            case "script":
              U(v, "onscript", v.script), v.script = "";
              break;
            default:
              O(v, "Max buffer length exceeded: " + r[A]);
          }
        I = Math.max(I, ce);
      }
      var ve = t.MAX_BUFFER_LENGTH - I;
      v.bufferCheckPosition = ve + v.position;
    }
    function s(v) {
      for (var y = 0, I = r.length; y < I; y++)
        v[r[y]] = "";
    }
    function o(v) {
      q(v), v.cdata !== "" && (U(v, "oncdata", v.cdata), v.cdata = ""), v.script !== "" && (U(v, "onscript", v.script), v.script = "");
    }
    n.prototype = {
      end: function() {
        b(this);
      },
      write: F,
      resume: function() {
        return this.error = null, this;
      },
      close: function() {
        return this.write(null);
      },
      flush: function() {
        o(this);
      }
    };
    var a;
    try {
      a = require("stream").Stream;
    } catch {
      a = function() {
      };
    }
    a || (a = function() {
    });
    var c = t.EVENTS.filter(function(v) {
      return v !== "error" && v !== "end";
    });
    function u(v, y) {
      return new f(v, y);
    }
    function l(v, y) {
      if (v.length >= 2) {
        if (v[0] === 255 && v[1] === 254)
          return "utf-16le";
        if (v[0] === 254 && v[1] === 255)
          return "utf-16be";
      }
      return v.length >= 3 && v[0] === 239 && v[1] === 187 && v[2] === 191 ? "utf8" : v.length >= 4 ? v[0] === 60 && v[1] === 0 && v[2] === 63 && v[3] === 0 ? "utf-16le" : v[0] === 0 && v[1] === 60 && v[2] === 0 && v[3] === 63 ? "utf-16be" : "utf8" : y ? "utf8" : null;
    }
    function f(v, y) {
      if (!(this instanceof f))
        return new f(v, y);
      a.apply(this), this._parser = new n(v, y), this.writable = !0, this.readable = !0;
      var I = this;
      this._parser.onend = function() {
        I.emit("end");
      }, this._parser.onerror = function(A) {
        I.emit("error", A), I._parser.error = null;
      }, this._decoder = null, this._decoderBuffer = null, c.forEach(function(A) {
        Object.defineProperty(I, "on" + A, {
          get: function() {
            return I._parser["on" + A];
          },
          set: function(J) {
            if (!J)
              return I.removeAllListeners(A), I._parser["on" + A] = J, J;
            I.on(A, J);
          },
          enumerable: !0,
          configurable: !1
        });
      });
    }
    f.prototype = Object.create(a.prototype, {
      constructor: {
        value: f
      }
    }), f.prototype._decodeBuffer = function(v, y) {
      if (this._decoderBuffer && (v = Buffer.concat([this._decoderBuffer, v]), this._decoderBuffer = null), !this._decoder) {
        var I = l(v, y);
        if (!I)
          return this._decoderBuffer = v, "";
        this._parser.encoding = I, this._decoder = new TextDecoder(I);
      }
      return this._decoder.decode(v, { stream: !y });
    }, f.prototype.write = function(v) {
      if (typeof Buffer == "function" && typeof Buffer.isBuffer == "function" && Buffer.isBuffer(v))
        v = this._decodeBuffer(v, !1);
      else if (this._decoderBuffer) {
        var y = this._decodeBuffer(Buffer.alloc(0), !0);
        y && (this._parser.write(y), this.emit("data", y));
      }
      return this._parser.write(v.toString()), this.emit("data", v), !0;
    }, f.prototype.end = function(v) {
      if (v && v.length && this.write(v), this._decoderBuffer) {
        var y = this._decodeBuffer(Buffer.alloc(0), !0);
        y && (this._parser.write(y), this.emit("data", y));
      } else if (this._decoder) {
        var I = this._decoder.decode();
        I && (this._parser.write(I), this.emit("data", I));
      }
      return this._parser.end(), !0;
    }, f.prototype.on = function(v, y) {
      var I = this;
      return !I._parser["on" + v] && c.indexOf(v) !== -1 && (I._parser["on" + v] = function() {
        var A = arguments.length === 1 ? [arguments[0]] : Array.apply(null, arguments);
        A.splice(0, 0, v), I.emit.apply(I, A);
      }), a.prototype.on.call(I, v, y);
    };
    var p = "[CDATA[", d = "DOCTYPE", $ = "http://www.w3.org/XML/1998/namespace", m = "http://www.w3.org/2000/xmlns/", w = { xml: $, xmlns: m }, g = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, E = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/, T = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, k = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/;
    function M(v) {
      return v === " " || v === `
` || v === "\r" || v === "	";
    }
    function W(v) {
      return v === '"' || v === "'";
    }
    function X(v) {
      return v === ">" || M(v);
    }
    function oe(v, y) {
      return v.test(y);
    }
    function Y(v, y) {
      return !oe(v, y);
    }
    var C = 0;
    t.STATE = {
      BEGIN: C++,
      // leading byte order mark or whitespace
      BEGIN_WHITESPACE: C++,
      // leading whitespace
      TEXT: C++,
      // general stuff
      TEXT_ENTITY: C++,
      // &amp and such.
      OPEN_WAKA: C++,
      // <
      SGML_DECL: C++,
      // <!BLARG
      SGML_DECL_QUOTED: C++,
      // <!BLARG foo "bar
      DOCTYPE: C++,
      // <!DOCTYPE
      DOCTYPE_QUOTED: C++,
      // <!DOCTYPE "//blah
      DOCTYPE_DTD: C++,
      // <!DOCTYPE "//blah" [ ...
      DOCTYPE_DTD_QUOTED: C++,
      // <!DOCTYPE "//blah" [ "foo
      COMMENT_STARTING: C++,
      // <!-
      COMMENT: C++,
      // <!--
      COMMENT_ENDING: C++,
      // <!-- blah -
      COMMENT_ENDED: C++,
      // <!-- blah --
      CDATA: C++,
      // <![CDATA[ something
      CDATA_ENDING: C++,
      // ]
      CDATA_ENDING_2: C++,
      // ]]
      PROC_INST: C++,
      // <?hi
      PROC_INST_BODY: C++,
      // <?hi there
      PROC_INST_ENDING: C++,
      // <?hi "there" ?
      OPEN_TAG: C++,
      // <strong
      OPEN_TAG_SLASH: C++,
      // <strong /
      ATTRIB: C++,
      // <a
      ATTRIB_NAME: C++,
      // <a foo
      ATTRIB_NAME_SAW_WHITE: C++,
      // <a foo _
      ATTRIB_VALUE: C++,
      // <a foo=
      ATTRIB_VALUE_QUOTED: C++,
      // <a foo="bar
      ATTRIB_VALUE_CLOSED: C++,
      // <a foo="bar"
      ATTRIB_VALUE_UNQUOTED: C++,
      // <a foo=bar
      ATTRIB_VALUE_ENTITY_Q: C++,
      // <foo bar="&quot;"
      ATTRIB_VALUE_ENTITY_U: C++,
      // <foo bar=&quot
      CLOSE_TAG: C++,
      // </a
      CLOSE_TAG_SAW_WHITE: C++,
      // </a   >
      SCRIPT: C++,
      // <script> ...
      SCRIPT_ENDING: C++
      // <script> ... <
    }, t.XML_ENTITIES = {
      amp: "&",
      gt: ">",
      lt: "<",
      quot: '"',
      apos: "'"
    }, t.ENTITIES = {
      amp: "&",
      gt: ">",
      lt: "<",
      quot: '"',
      apos: "'",
      AElig: 198,
      Aacute: 193,
      Acirc: 194,
      Agrave: 192,
      Aring: 197,
      Atilde: 195,
      Auml: 196,
      Ccedil: 199,
      ETH: 208,
      Eacute: 201,
      Ecirc: 202,
      Egrave: 200,
      Euml: 203,
      Iacute: 205,
      Icirc: 206,
      Igrave: 204,
      Iuml: 207,
      Ntilde: 209,
      Oacute: 211,
      Ocirc: 212,
      Ograve: 210,
      Oslash: 216,
      Otilde: 213,
      Ouml: 214,
      THORN: 222,
      Uacute: 218,
      Ucirc: 219,
      Ugrave: 217,
      Uuml: 220,
      Yacute: 221,
      aacute: 225,
      acirc: 226,
      aelig: 230,
      agrave: 224,
      aring: 229,
      atilde: 227,
      auml: 228,
      ccedil: 231,
      eacute: 233,
      ecirc: 234,
      egrave: 232,
      eth: 240,
      euml: 235,
      iacute: 237,
      icirc: 238,
      igrave: 236,
      iuml: 239,
      ntilde: 241,
      oacute: 243,
      ocirc: 244,
      ograve: 242,
      oslash: 248,
      otilde: 245,
      ouml: 246,
      szlig: 223,
      thorn: 254,
      uacute: 250,
      ucirc: 251,
      ugrave: 249,
      uuml: 252,
      yacute: 253,
      yuml: 255,
      copy: 169,
      reg: 174,
      nbsp: 160,
      iexcl: 161,
      cent: 162,
      pound: 163,
      curren: 164,
      yen: 165,
      brvbar: 166,
      sect: 167,
      uml: 168,
      ordf: 170,
      laquo: 171,
      not: 172,
      shy: 173,
      macr: 175,
      deg: 176,
      plusmn: 177,
      sup1: 185,
      sup2: 178,
      sup3: 179,
      acute: 180,
      micro: 181,
      para: 182,
      middot: 183,
      cedil: 184,
      ordm: 186,
      raquo: 187,
      frac14: 188,
      frac12: 189,
      frac34: 190,
      iquest: 191,
      times: 215,
      divide: 247,
      OElig: 338,
      oelig: 339,
      Scaron: 352,
      scaron: 353,
      Yuml: 376,
      fnof: 402,
      circ: 710,
      tilde: 732,
      Alpha: 913,
      Beta: 914,
      Gamma: 915,
      Delta: 916,
      Epsilon: 917,
      Zeta: 918,
      Eta: 919,
      Theta: 920,
      Iota: 921,
      Kappa: 922,
      Lambda: 923,
      Mu: 924,
      Nu: 925,
      Xi: 926,
      Omicron: 927,
      Pi: 928,
      Rho: 929,
      Sigma: 931,
      Tau: 932,
      Upsilon: 933,
      Phi: 934,
      Chi: 935,
      Psi: 936,
      Omega: 937,
      alpha: 945,
      beta: 946,
      gamma: 947,
      delta: 948,
      epsilon: 949,
      zeta: 950,
      eta: 951,
      theta: 952,
      iota: 953,
      kappa: 954,
      lambda: 955,
      mu: 956,
      nu: 957,
      xi: 958,
      omicron: 959,
      pi: 960,
      rho: 961,
      sigmaf: 962,
      sigma: 963,
      tau: 964,
      upsilon: 965,
      phi: 966,
      chi: 967,
      psi: 968,
      omega: 969,
      thetasym: 977,
      upsih: 978,
      piv: 982,
      ensp: 8194,
      emsp: 8195,
      thinsp: 8201,
      zwnj: 8204,
      zwj: 8205,
      lrm: 8206,
      rlm: 8207,
      ndash: 8211,
      mdash: 8212,
      lsquo: 8216,
      rsquo: 8217,
      sbquo: 8218,
      ldquo: 8220,
      rdquo: 8221,
      bdquo: 8222,
      dagger: 8224,
      Dagger: 8225,
      bull: 8226,
      hellip: 8230,
      permil: 8240,
      prime: 8242,
      Prime: 8243,
      lsaquo: 8249,
      rsaquo: 8250,
      oline: 8254,
      frasl: 8260,
      euro: 8364,
      image: 8465,
      weierp: 8472,
      real: 8476,
      trade: 8482,
      alefsym: 8501,
      larr: 8592,
      uarr: 8593,
      rarr: 8594,
      darr: 8595,
      harr: 8596,
      crarr: 8629,
      lArr: 8656,
      uArr: 8657,
      rArr: 8658,
      dArr: 8659,
      hArr: 8660,
      forall: 8704,
      part: 8706,
      exist: 8707,
      empty: 8709,
      nabla: 8711,
      isin: 8712,
      notin: 8713,
      ni: 8715,
      prod: 8719,
      sum: 8721,
      minus: 8722,
      lowast: 8727,
      radic: 8730,
      prop: 8733,
      infin: 8734,
      ang: 8736,
      and: 8743,
      or: 8744,
      cap: 8745,
      cup: 8746,
      int: 8747,
      there4: 8756,
      sim: 8764,
      cong: 8773,
      asymp: 8776,
      ne: 8800,
      equiv: 8801,
      le: 8804,
      ge: 8805,
      sub: 8834,
      sup: 8835,
      nsub: 8836,
      sube: 8838,
      supe: 8839,
      oplus: 8853,
      otimes: 8855,
      perp: 8869,
      sdot: 8901,
      lceil: 8968,
      rceil: 8969,
      lfloor: 8970,
      rfloor: 8971,
      lang: 9001,
      rang: 9002,
      loz: 9674,
      spades: 9824,
      clubs: 9827,
      hearts: 9829,
      diams: 9830
    }, Object.keys(t.ENTITIES).forEach(function(v) {
      var y = t.ENTITIES[v], I = typeof y == "number" ? String.fromCharCode(y) : y;
      t.ENTITIES[v] = I;
    });
    for (var z in t.STATE)
      t.STATE[t.STATE[z]] = z;
    C = t.STATE;
    function K(v, y, I) {
      v[y] && v[y](I);
    }
    function ee(v) {
      var y = v && v.match(/(?:^|\s)encoding\s*=\s*(['"])([^'"]+)\1/i);
      return y ? y[2] : null;
    }
    function D(v) {
      return v ? v.toLowerCase().replace(/[^a-z0-9]/g, "") : null;
    }
    function L(v, y) {
      const I = D(v), A = D(y);
      return !I || !A ? !0 : A === "utf16" ? I === "utf16le" || I === "utf16be" : I === A;
    }
    function V(v, y) {
      if (!(!v.strict || !v.encoding || !y || y.name !== "xml")) {
        var I = ee(y.body);
        I && !L(v.encoding, I) && P(
          v,
          "XML declaration encoding " + I + " does not match detected stream encoding " + v.encoding.toUpperCase()
        );
      }
    }
    function U(v, y, I) {
      v.textNode && q(v), K(v, y, I);
    }
    function q(v) {
      v.textNode = x(v.opt, v.textNode), v.textNode && K(v, "ontext", v.textNode), v.textNode = "";
    }
    function x(v, y) {
      return v.trim && (y = y.trim()), v.normalize && (y = y.replace(/\s+/g, " ")), y;
    }
    function O(v, y) {
      return q(v), v.trackPosition && (y += `
Line: ` + v.line + `
Column: ` + v.column + `
Char: ` + v.c), y = new Error(y), v.error = y, K(v, "onerror", y), v;
    }
    function b(v) {
      return v.sawRoot && !v.closedRoot && P(v, "Unclosed root tag"), v.state !== C.BEGIN && v.state !== C.BEGIN_WHITESPACE && v.state !== C.TEXT && O(v, "Unexpected end"), q(v), v.c = "", v.closed = !0, K(v, "onend"), n.call(v, v.strict, v.opt), v;
    }
    function P(v, y) {
      if (typeof v != "object" || !(v instanceof n))
        throw new Error("bad call to strictFail");
      v.strict && O(v, y);
    }
    function S(v) {
      v.strict || (v.tagName = v.tagName[v.looseCase]());
      var y = v.tags[v.tags.length - 1] || v, I = v.tag = { name: v.tagName, attributes: {} };
      v.opt.xmlns && (I.ns = y.ns), v.attribList.length = 0, U(v, "onopentagstart", I);
    }
    function h(v, y) {
      var I = v.indexOf(":"), A = I < 0 ? ["", v] : v.split(":"), J = A[0], ce = A[1];
      return y && v === "xmlns" && (J = "xmlns", ce = ""), { prefix: J, local: ce };
    }
    function _(v) {
      if (v.strict || (v.attribName = v.attribName[v.looseCase]()), v.attribList.indexOf(v.attribName) !== -1 || v.tag.attributes.hasOwnProperty(v.attribName)) {
        v.attribName = v.attribValue = "";
        return;
      }
      if (v.opt.xmlns) {
        var y = h(v.attribName, !0), I = y.prefix, A = y.local;
        if (I === "xmlns")
          if (A === "xml" && v.attribValue !== $)
            P(
              v,
              "xml: prefix must be bound to " + $ + `
Actual: ` + v.attribValue
            );
          else if (A === "xmlns" && v.attribValue !== m)
            P(
              v,
              "xmlns: prefix must be bound to " + m + `
Actual: ` + v.attribValue
            );
          else {
            var J = v.tag, ce = v.tags[v.tags.length - 1] || v;
            J.ns === ce.ns && (J.ns = Object.create(ce.ns)), J.ns[A] = v.attribValue;
          }
        v.attribList.push([v.attribName, v.attribValue]);
      } else
        v.tag.attributes[v.attribName] = v.attribValue, U(v, "onattribute", {
          name: v.attribName,
          value: v.attribValue
        });
      v.attribName = v.attribValue = "";
    }
    function N(v, y) {
      if (v.opt.xmlns) {
        var I = v.tag, A = h(v.tagName);
        I.prefix = A.prefix, I.local = A.local, I.uri = I.ns[A.prefix] || "", I.prefix && !I.uri && (P(
          v,
          "Unbound namespace prefix: " + JSON.stringify(v.tagName)
        ), I.uri = A.prefix);
        var J = v.tags[v.tags.length - 1] || v;
        I.ns && J.ns !== I.ns && Object.keys(I.ns).forEach(function(ht) {
          U(v, "onopennamespace", {
            prefix: ht,
            uri: I.ns[ht]
          });
        });
        for (var ce = 0, ve = v.attribList.length; ce < ve; ce++) {
          var $e = v.attribList[ce], _e = $e[0], we = $e[1], Se = h(_e, !0), Te = Se.prefix, qt = Se.local, Ft = Te === "" ? "" : I.ns[Te] || "", Xe = {
            name: _e,
            value: we,
            prefix: Te,
            local: qt,
            uri: Ft
          };
          Te && Te !== "xmlns" && !Ft && (P(
            v,
            "Unbound namespace prefix: " + JSON.stringify(Te)
          ), Xe.uri = Te), v.tag.attributes[_e] = Xe, U(v, "onattribute", Xe);
        }
        v.attribList.length = 0;
      }
      v.tag.isSelfClosing = !!y, v.sawRoot = !0, v.tags.push(v.tag), U(v, "onopentag", v.tag), y || (!v.noscript && v.tagName.toLowerCase() === "script" ? v.state = C.SCRIPT : v.state = C.TEXT, v.tag = null, v.tagName = ""), v.attribName = v.attribValue = "", v.attribList.length = 0;
    }
    function B(v) {
      if (!v.tagName) {
        P(v, "Weird empty close tag."), v.textNode += "</>", v.state = C.TEXT;
        return;
      }
      if (v.script) {
        if (v.tagName !== "script") {
          v.script += "</" + v.tagName + ">", v.tagName = "", v.state = C.SCRIPT;
          return;
        }
        U(v, "onscript", v.script), v.script = "";
      }
      var y = v.tags.length, I = v.tagName;
      v.strict || (I = I[v.looseCase]());
      for (var A = I; y--; ) {
        var J = v.tags[y];
        if (J.name !== A)
          P(v, "Unexpected close tag");
        else
          break;
      }
      if (y < 0) {
        P(v, "Unmatched closing tag: " + v.tagName), v.textNode += "</" + v.tagName + ">", v.state = C.TEXT;
        return;
      }
      v.tagName = I;
      for (var ce = v.tags.length; ce-- > y; ) {
        var ve = v.tag = v.tags.pop();
        v.tagName = v.tag.name, U(v, "onclosetag", v.tagName);
        var $e = {};
        for (var _e in ve.ns)
          $e[_e] = ve.ns[_e];
        var we = v.tags[v.tags.length - 1] || v;
        v.opt.xmlns && ve.ns !== we.ns && Object.keys(ve.ns).forEach(function(Se) {
          var Te = ve.ns[Se];
          U(v, "onclosenamespace", { prefix: Se, uri: Te });
        });
      }
      y === 0 && (v.closedRoot = !0), v.tagName = v.attribValue = v.attribName = "", v.attribList.length = 0, v.state = C.TEXT;
    }
    function G(v) {
      var y = v.entity, I = y.toLowerCase(), A, J = "";
      return v.ENTITIES[y] ? v.ENTITIES[y] : v.ENTITIES[I] ? v.ENTITIES[I] : (y = I, y.charAt(0) === "#" && (y.charAt(1) === "x" ? (y = y.slice(2), A = parseInt(y, 16), J = A.toString(16)) : (y = y.slice(1), A = parseInt(y, 10), J = A.toString(10))), y = y.replace(/^0+/, ""), isNaN(A) || J.toLowerCase() !== y || A < 0 || A > 1114111 ? (P(v, "Invalid character entity"), "&" + v.entity + ";") : String.fromCodePoint(A));
    }
    function re(v, y) {
      y === "<" ? (v.state = C.OPEN_WAKA, v.startTagPosition = v.position) : M(y) || (P(v, "Non-whitespace before first tag."), v.textNode = y, v.state = C.TEXT);
    }
    function Z(v, y) {
      var I = "";
      return y < v.length && (I = v.charAt(y)), I;
    }
    function F(v) {
      var y = this;
      if (this.error)
        throw this.error;
      if (y.closed)
        return O(
          y,
          "Cannot write after close. Assign an onready handler."
        );
      if (v === null)
        return b(y);
      typeof v == "object" && (v = v.toString());
      for (var I = 0, A = ""; A = Z(v, I++), y.c = A, !!A; )
        switch (y.trackPosition && (y.position++, A === `
` ? (y.line++, y.column = 0) : y.column++), y.state) {
          case C.BEGIN:
            if (y.state = C.BEGIN_WHITESPACE, A === "\uFEFF")
              continue;
            re(y, A);
            continue;
          case C.BEGIN_WHITESPACE:
            re(y, A);
            continue;
          case C.TEXT:
            if (y.sawRoot && !y.closedRoot) {
              for (var ce = I - 1; A && A !== "<" && A !== "&"; )
                A = Z(v, I++), A && y.trackPosition && (y.position++, A === `
` ? (y.line++, y.column = 0) : y.column++);
              y.textNode += v.substring(ce, I - 1);
            }
            A === "<" && !(y.sawRoot && y.closedRoot && !y.strict) ? (y.state = C.OPEN_WAKA, y.startTagPosition = y.position) : (!M(A) && (!y.sawRoot || y.closedRoot) && P(y, "Text data outside of root node."), A === "&" ? y.state = C.TEXT_ENTITY : y.textNode += A);
            continue;
          case C.SCRIPT:
            A === "<" ? y.state = C.SCRIPT_ENDING : y.script += A;
            continue;
          case C.SCRIPT_ENDING:
            A === "/" ? y.state = C.CLOSE_TAG : (y.script += "<" + A, y.state = C.SCRIPT);
            continue;
          case C.OPEN_WAKA:
            if (A === "!")
              y.state = C.SGML_DECL, y.sgmlDecl = "";
            else if (!M(A)) if (oe(g, A))
              y.state = C.OPEN_TAG, y.tagName = A;
            else if (A === "/")
              y.state = C.CLOSE_TAG, y.tagName = "";
            else if (A === "?")
              y.state = C.PROC_INST, y.procInstName = y.procInstBody = "";
            else {
              if (P(y, "Unencoded <"), y.startTagPosition + 1 < y.position) {
                var J = y.position - y.startTagPosition;
                A = new Array(J).join(" ") + A;
              }
              y.textNode += "<" + A, y.state = C.TEXT;
            }
            continue;
          case C.SGML_DECL:
            if (y.sgmlDecl + A === "--") {
              y.state = C.COMMENT, y.comment = "", y.sgmlDecl = "";
              continue;
            }
            y.doctype && y.doctype !== !0 && y.sgmlDecl ? (y.state = C.DOCTYPE_DTD, y.doctype += "<!" + y.sgmlDecl + A, y.sgmlDecl = "") : (y.sgmlDecl + A).toUpperCase() === p ? (U(y, "onopencdata"), y.state = C.CDATA, y.sgmlDecl = "", y.cdata = "") : (y.sgmlDecl + A).toUpperCase() === d ? (y.state = C.DOCTYPE, (y.doctype || y.sawRoot) && P(
              y,
              "Inappropriately located doctype declaration"
            ), y.doctype = "", y.sgmlDecl = "") : A === ">" ? (U(y, "onsgmldeclaration", y.sgmlDecl), y.sgmlDecl = "", y.state = C.TEXT) : (W(A) && (y.state = C.SGML_DECL_QUOTED), y.sgmlDecl += A);
            continue;
          case C.SGML_DECL_QUOTED:
            A === y.q && (y.state = C.SGML_DECL, y.q = ""), y.sgmlDecl += A;
            continue;
          case C.DOCTYPE:
            A === ">" ? (y.state = C.TEXT, U(y, "ondoctype", y.doctype), y.doctype = !0) : (y.doctype += A, A === "[" ? y.state = C.DOCTYPE_DTD : W(A) && (y.state = C.DOCTYPE_QUOTED, y.q = A));
            continue;
          case C.DOCTYPE_QUOTED:
            y.doctype += A, A === y.q && (y.q = "", y.state = C.DOCTYPE);
            continue;
          case C.DOCTYPE_DTD:
            A === "]" ? (y.doctype += A, y.state = C.DOCTYPE) : A === "<" ? (y.state = C.OPEN_WAKA, y.startTagPosition = y.position) : W(A) ? (y.doctype += A, y.state = C.DOCTYPE_DTD_QUOTED, y.q = A) : y.doctype += A;
            continue;
          case C.DOCTYPE_DTD_QUOTED:
            y.doctype += A, A === y.q && (y.state = C.DOCTYPE_DTD, y.q = "");
            continue;
          case C.COMMENT:
            A === "-" ? y.state = C.COMMENT_ENDING : y.comment += A;
            continue;
          case C.COMMENT_ENDING:
            A === "-" ? (y.state = C.COMMENT_ENDED, y.comment = x(y.opt, y.comment), y.comment && U(y, "oncomment", y.comment), y.comment = "") : (y.comment += "-" + A, y.state = C.COMMENT);
            continue;
          case C.COMMENT_ENDED:
            A !== ">" ? (P(y, "Malformed comment"), y.comment += "--" + A, y.state = C.COMMENT) : y.doctype && y.doctype !== !0 ? y.state = C.DOCTYPE_DTD : y.state = C.TEXT;
            continue;
          case C.CDATA:
            for (var ce = I - 1; A && A !== "]"; )
              A = Z(v, I++), A && y.trackPosition && (y.position++, A === `
` ? (y.line++, y.column = 0) : y.column++);
            y.cdata += v.substring(ce, I - 1), A === "]" && (y.state = C.CDATA_ENDING);
            continue;
          case C.CDATA_ENDING:
            A === "]" ? y.state = C.CDATA_ENDING_2 : (y.cdata += "]" + A, y.state = C.CDATA);
            continue;
          case C.CDATA_ENDING_2:
            A === ">" ? (y.cdata && U(y, "oncdata", y.cdata), U(y, "onclosecdata"), y.cdata = "", y.state = C.TEXT) : A === "]" ? y.cdata += "]" : (y.cdata += "]]" + A, y.state = C.CDATA);
            continue;
          case C.PROC_INST:
            A === "?" ? y.state = C.PROC_INST_ENDING : M(A) ? y.state = C.PROC_INST_BODY : y.procInstName += A;
            continue;
          case C.PROC_INST_BODY:
            if (!y.procInstBody && M(A))
              continue;
            A === "?" ? y.state = C.PROC_INST_ENDING : y.procInstBody += A;
            continue;
          case C.PROC_INST_ENDING:
            if (A === ">") {
              const we = {
                name: y.procInstName,
                body: y.procInstBody
              };
              V(y, we), U(y, "onprocessinginstruction", we), y.procInstName = y.procInstBody = "", y.state = C.TEXT;
            } else
              y.procInstBody += "?" + A, y.state = C.PROC_INST_BODY;
            continue;
          case C.OPEN_TAG:
            oe(E, A) ? y.tagName += A : (S(y), A === ">" ? N(y) : A === "/" ? y.state = C.OPEN_TAG_SLASH : (M(A) || P(y, "Invalid character in tag name"), y.state = C.ATTRIB));
            continue;
          case C.OPEN_TAG_SLASH:
            A === ">" ? (N(y, !0), B(y)) : (P(
              y,
              "Forward-slash in opening tag not followed by >"
            ), y.state = C.ATTRIB);
            continue;
          case C.ATTRIB:
            if (M(A))
              continue;
            A === ">" ? N(y) : A === "/" ? y.state = C.OPEN_TAG_SLASH : oe(g, A) ? (y.attribName = A, y.attribValue = "", y.state = C.ATTRIB_NAME) : P(y, "Invalid attribute name");
            continue;
          case C.ATTRIB_NAME:
            A === "=" ? y.state = C.ATTRIB_VALUE : A === ">" ? (P(y, "Attribute without value"), y.attribValue = y.attribName, _(y), N(y)) : M(A) ? y.state = C.ATTRIB_NAME_SAW_WHITE : oe(E, A) ? y.attribName += A : P(y, "Invalid attribute name");
            continue;
          case C.ATTRIB_NAME_SAW_WHITE:
            if (A === "=")
              y.state = C.ATTRIB_VALUE;
            else {
              if (M(A))
                continue;
              P(y, "Attribute without value"), y.tag.attributes[y.attribName] = "", y.attribValue = "", U(y, "onattribute", {
                name: y.attribName,
                value: ""
              }), y.attribName = "", A === ">" ? N(y) : oe(g, A) ? (y.attribName = A, y.state = C.ATTRIB_NAME) : (P(y, "Invalid attribute name"), y.state = C.ATTRIB);
            }
            continue;
          case C.ATTRIB_VALUE:
            if (M(A))
              continue;
            W(A) ? (y.q = A, y.state = C.ATTRIB_VALUE_QUOTED) : (y.opt.unquotedAttributeValues || O(y, "Unquoted attribute value"), y.state = C.ATTRIB_VALUE_UNQUOTED, y.attribValue = A);
            continue;
          case C.ATTRIB_VALUE_QUOTED:
            if (A !== y.q) {
              A === "&" ? y.state = C.ATTRIB_VALUE_ENTITY_Q : y.attribValue += A;
              continue;
            }
            _(y), y.q = "", y.state = C.ATTRIB_VALUE_CLOSED;
            continue;
          case C.ATTRIB_VALUE_CLOSED:
            M(A) ? y.state = C.ATTRIB : A === ">" ? N(y) : A === "/" ? y.state = C.OPEN_TAG_SLASH : oe(g, A) ? (P(y, "No whitespace between attributes"), y.attribName = A, y.attribValue = "", y.state = C.ATTRIB_NAME) : P(y, "Invalid attribute name");
            continue;
          case C.ATTRIB_VALUE_UNQUOTED:
            if (!X(A)) {
              A === "&" ? y.state = C.ATTRIB_VALUE_ENTITY_U : y.attribValue += A;
              continue;
            }
            _(y), A === ">" ? N(y) : y.state = C.ATTRIB;
            continue;
          case C.CLOSE_TAG:
            if (y.tagName)
              A === ">" ? B(y) : oe(E, A) ? y.tagName += A : y.script ? (y.script += "</" + y.tagName + A, y.tagName = "", y.state = C.SCRIPT) : (M(A) || P(y, "Invalid tagname in closing tag"), y.state = C.CLOSE_TAG_SAW_WHITE);
            else {
              if (M(A))
                continue;
              Y(g, A) ? y.script ? (y.script += "</" + A, y.state = C.SCRIPT) : P(y, "Invalid tagname in closing tag.") : y.tagName = A;
            }
            continue;
          case C.CLOSE_TAG_SAW_WHITE:
            if (M(A))
              continue;
            A === ">" ? B(y) : P(y, "Invalid characters in closing tag");
            continue;
          case C.TEXT_ENTITY:
          case C.ATTRIB_VALUE_ENTITY_Q:
          case C.ATTRIB_VALUE_ENTITY_U:
            var ve, $e;
            switch (y.state) {
              case C.TEXT_ENTITY:
                ve = C.TEXT, $e = "textNode";
                break;
              case C.ATTRIB_VALUE_ENTITY_Q:
                ve = C.ATTRIB_VALUE_QUOTED, $e = "attribValue";
                break;
              case C.ATTRIB_VALUE_ENTITY_U:
                ve = C.ATTRIB_VALUE_UNQUOTED, $e = "attribValue";
                break;
            }
            if (A === ";") {
              var _e = G(y);
              y.opt.unparsedEntities && !Object.values(t.XML_ENTITIES).includes(_e) ? ((y.entityCount += 1) > y.opt.maxEntityCount && O(
                y,
                "Parsed entity count exceeds max entity count"
              ), (y.entityDepth += 1) > y.opt.maxEntityDepth && O(
                y,
                "Parsed entity depth exceeds max entity depth"
              ), y.entity = "", y.state = ve, y.write(_e), y.entityDepth -= 1) : (y[$e] += _e, y.entity = "", y.state = ve);
            } else oe(y.entity.length ? k : T, A) ? y.entity += A : (P(y, "Invalid character in entity name"), y[$e] += "&" + y.entity + A, y.entity = "", y.state = ve);
            continue;
          default:
            throw new Error(y, "Unknown state: " + y.state);
        }
      return y.position >= y.bufferCheckPosition && i(y), y;
    }
    /*! http://mths.be/fromcodepoint v0.1.0 by @mathias */
    String.fromCodePoint || function() {
      var v = String.fromCharCode, y = Math.floor, I = function() {
        var A = 16384, J = [], ce, ve, $e = -1, _e = arguments.length;
        if (!_e)
          return "";
        for (var we = ""; ++$e < _e; ) {
          var Se = Number(arguments[$e]);
          if (!isFinite(Se) || // `NaN`, `+Infinity`, or `-Infinity`
          Se < 0 || // not a valid Unicode code point
          Se > 1114111 || // not a valid Unicode code point
          y(Se) !== Se)
            throw RangeError("Invalid code point: " + Se);
          Se <= 65535 ? J.push(Se) : (Se -= 65536, ce = (Se >> 10) + 55296, ve = Se % 1024 + 56320, J.push(ce, ve)), ($e + 1 === _e || J.length > A) && (we += v.apply(null, J), J.length = 0);
        }
        return we;
      };
      Object.defineProperty ? Object.defineProperty(String, "fromCodePoint", {
        value: I,
        configurable: !0,
        writable: !0
      }) : String.fromCodePoint = I;
    }();
  })(e);
})(Xv);
Object.defineProperty(oo, "__esModule", { value: !0 });
oo.XElement = void 0;
oo.parseXml = Kj;
const Hj = Xv, Wo = Bi;
class Jv {
  constructor(t) {
    if (this.name = t, this.value = "", this.attributes = null, this.isCData = !1, this.elements = null, !t)
      throw (0, Wo.newError)("Element name cannot be empty", "ERR_XML_ELEMENT_NAME_EMPTY");
    if (!Wj(t))
      throw (0, Wo.newError)(`Invalid element name: ${t}`, "ERR_XML_ELEMENT_INVALID_NAME");
  }
  attribute(t) {
    const r = this.attributes === null ? null : this.attributes[t];
    if (r == null)
      throw (0, Wo.newError)(`No attribute "${t}"`, "ERR_XML_MISSED_ATTRIBUTE");
    return r;
  }
  removeAttribute(t) {
    this.attributes !== null && delete this.attributes[t];
  }
  element(t, r = !1, n = null) {
    const i = this.elementOrNull(t, r);
    if (i === null)
      throw (0, Wo.newError)(n || `No element "${t}"`, "ERR_XML_MISSED_ELEMENT");
    return i;
  }
  elementOrNull(t, r = !1) {
    if (this.elements === null)
      return null;
    for (const n of this.elements)
      if (Mm(n, t, r))
        return n;
    return null;
  }
  getElements(t, r = !1) {
    return this.elements === null ? [] : this.elements.filter((n) => Mm(n, t, r));
  }
  elementValueOrEmpty(t, r = !1) {
    const n = this.elementOrNull(t, r);
    return n === null ? "" : n.value;
  }
}
oo.XElement = Jv;
const zj = new RegExp(/^[A-Za-z_][:A-Za-z0-9_-]*$/i);
function Wj(e) {
  return zj.test(e);
}
function Mm(e, t, r) {
  const n = e.name;
  return n === t || r === !0 && n.length === t.length && n.toLowerCase() === t.toLowerCase();
}
function Kj(e) {
  let t = null;
  const r = Hj.parser(!0, {}), n = [];
  return r.onopentag = (i) => {
    const s = new Jv(i.name);
    if (s.attributes = i.attributes, t === null)
      t = s;
    else {
      const o = n[n.length - 1];
      o.elements == null && (o.elements = []), o.elements.push(s);
    }
    n.push(s);
  }, r.onclosetag = () => {
    n.pop();
  }, r.ontext = (i) => {
    n.length > 0 && (n[n.length - 1].value = i);
  }, r.oncdata = (i) => {
    const s = n[n.length - 1];
    s.value = i, s.isCData = !0;
  }, r.onerror = (i) => {
    throw i;
  }, r.write(e), t;
}
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.CURRENT_APP_PACKAGE_FILE_NAME = e.CURRENT_APP_INSTALLER_FILE_NAME = e.XElement = e.parseXml = e.UUID = e.parseDn = e.retry = e.githubTagPrefix = e.githubUrl = e.getS3LikeProviderBaseUrl = e.ProgressCallbackTransform = e.MemoLazy = e.safeStringifyJson = e.safeGetHeader = e.parseJson = e.HttpExecutor = e.HttpError = e.DigestTransform = e.createHttpError = e.configureRequestUrl = e.configureRequestOptionsFromUrl = e.configureRequestOptions = e.newError = e.CancellationToken = e.CancellationError = void 0, e.asArray = f;
  var t = an;
  Object.defineProperty(e, "CancellationError", { enumerable: !0, get: function() {
    return t.CancellationError;
  } }), Object.defineProperty(e, "CancellationToken", { enumerable: !0, get: function() {
    return t.CancellationToken;
  } });
  var r = Bi;
  Object.defineProperty(e, "newError", { enumerable: !0, get: function() {
    return r.newError;
  } });
  var n = $t;
  Object.defineProperty(e, "configureRequestOptions", { enumerable: !0, get: function() {
    return n.configureRequestOptions;
  } }), Object.defineProperty(e, "configureRequestOptionsFromUrl", { enumerable: !0, get: function() {
    return n.configureRequestOptionsFromUrl;
  } }), Object.defineProperty(e, "configureRequestUrl", { enumerable: !0, get: function() {
    return n.configureRequestUrl;
  } }), Object.defineProperty(e, "createHttpError", { enumerable: !0, get: function() {
    return n.createHttpError;
  } }), Object.defineProperty(e, "DigestTransform", { enumerable: !0, get: function() {
    return n.DigestTransform;
  } }), Object.defineProperty(e, "HttpError", { enumerable: !0, get: function() {
    return n.HttpError;
  } }), Object.defineProperty(e, "HttpExecutor", { enumerable: !0, get: function() {
    return n.HttpExecutor;
  } }), Object.defineProperty(e, "parseJson", { enumerable: !0, get: function() {
    return n.parseJson;
  } }), Object.defineProperty(e, "safeGetHeader", { enumerable: !0, get: function() {
    return n.safeGetHeader;
  } }), Object.defineProperty(e, "safeStringifyJson", { enumerable: !0, get: function() {
    return n.safeStringifyJson;
  } });
  var i = vc;
  Object.defineProperty(e, "MemoLazy", { enumerable: !0, get: function() {
    return i.MemoLazy;
  } });
  var s = io;
  Object.defineProperty(e, "ProgressCallbackTransform", { enumerable: !0, get: function() {
    return s.ProgressCallbackTransform;
  } });
  var o = so;
  Object.defineProperty(e, "getS3LikeProviderBaseUrl", { enumerable: !0, get: function() {
    return o.getS3LikeProviderBaseUrl;
  } }), Object.defineProperty(e, "githubUrl", { enumerable: !0, get: function() {
    return o.githubUrl;
  } }), Object.defineProperty(e, "githubTagPrefix", { enumerable: !0, get: function() {
    return o.githubTagPrefix;
  } });
  var a = qd;
  Object.defineProperty(e, "retry", { enumerable: !0, get: function() {
    return a.retry;
  } });
  var c = Bd;
  Object.defineProperty(e, "parseDn", { enumerable: !0, get: function() {
    return c.parseDn;
  } });
  var u = Ii;
  Object.defineProperty(e, "UUID", { enumerable: !0, get: function() {
    return u.UUID;
  } });
  var l = oo;
  Object.defineProperty(e, "parseXml", { enumerable: !0, get: function() {
    return l.parseXml;
  } }), Object.defineProperty(e, "XElement", { enumerable: !0, get: function() {
    return l.XElement;
  } }), e.CURRENT_APP_INSTALLER_FILE_NAME = "installer.exe", e.CURRENT_APP_PACKAGE_FILE_NAME = "package.7z";
  function f(p) {
    return p == null ? [] : Array.isArray(p) ? p : [p];
  }
})(We);
var nt = {}, Gd = {}, sr = {};
function Qv(e) {
  return typeof e > "u" || e === null;
}
function Yj(e) {
  return typeof e == "object" && e !== null;
}
function Xj(e) {
  return Array.isArray(e) ? e : Qv(e) ? [] : [e];
}
function Jj(e, t) {
  var r, n, i, s;
  if (t)
    for (s = Object.keys(t), r = 0, n = s.length; r < n; r += 1)
      i = s[r], e[i] = t[i];
  return e;
}
function Qj(e, t) {
  var r = "", n;
  for (n = 0; n < t; n += 1)
    r += e;
  return r;
}
function Zj(e) {
  return e === 0 && Number.NEGATIVE_INFINITY === 1 / e;
}
sr.isNothing = Qv;
sr.isObject = Yj;
sr.toArray = Xj;
sr.repeat = Qj;
sr.isNegativeZero = Zj;
sr.extend = Jj;
function Zv(e, t) {
  var r = "", n = e.reason || "(unknown reason)";
  return e.mark ? (e.mark.name && (r += 'in "' + e.mark.name + '" '), r += "(" + (e.mark.line + 1) + ":" + (e.mark.column + 1) + ")", !t && e.mark.snippet && (r += `

` + e.mark.snippet), n + " " + r) : n;
}
function Us(e, t) {
  Error.call(this), this.name = "YAMLException", this.reason = e, this.mark = t, this.message = Zv(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack || "";
}
Us.prototype = Object.create(Error.prototype);
Us.prototype.constructor = Us;
Us.prototype.toString = function(t) {
  return this.name + ": " + Zv(this, t);
};
var ao = Us, ms = sr;
function _l(e, t, r, n, i) {
  var s = "", o = "", a = Math.floor(i / 2) - 1;
  return n - t > a && (s = " ... ", t = n - a + s.length), r - n > a && (o = " ...", r = n + a - o.length), {
    str: s + e.slice(t, r).replace(/\t/g, "→") + o,
    pos: n - t + s.length
    // relative position
  };
}
function wl(e, t) {
  return ms.repeat(" ", t - e.length) + e;
}
function eU(e, t) {
  if (t = Object.create(t || null), !e.buffer) return null;
  t.maxLength || (t.maxLength = 79), typeof t.indent != "number" && (t.indent = 1), typeof t.linesBefore != "number" && (t.linesBefore = 3), typeof t.linesAfter != "number" && (t.linesAfter = 2);
  for (var r = /\r?\n|\r|\0/g, n = [0], i = [], s, o = -1; s = r.exec(e.buffer); )
    i.push(s.index), n.push(s.index + s[0].length), e.position <= s.index && o < 0 && (o = n.length - 2);
  o < 0 && (o = n.length - 1);
  var a = "", c, u, l = Math.min(e.line + t.linesAfter, i.length).toString().length, f = t.maxLength - (t.indent + l + 3);
  for (c = 1; c <= t.linesBefore && !(o - c < 0); c++)
    u = _l(
      e.buffer,
      n[o - c],
      i[o - c],
      e.position - (n[o] - n[o - c]),
      f
    ), a = ms.repeat(" ", t.indent) + wl((e.line - c + 1).toString(), l) + " | " + u.str + `
` + a;
  for (u = _l(e.buffer, n[o], i[o], e.position, f), a += ms.repeat(" ", t.indent) + wl((e.line + 1).toString(), l) + " | " + u.str + `
`, a += ms.repeat("-", t.indent + l + 3 + u.pos) + `^
`, c = 1; c <= t.linesAfter && !(o + c >= i.length); c++)
    u = _l(
      e.buffer,
      n[o + c],
      i[o + c],
      e.position - (n[o] - n[o + c]),
      f
    ), a += ms.repeat(" ", t.indent) + wl((e.line + c + 1).toString(), l) + " | " + u.str + `
`;
  return a.replace(/\n$/, "");
}
var tU = eU, xm = ao, rU = [
  "kind",
  "multi",
  "resolve",
  "construct",
  "instanceOf",
  "predicate",
  "represent",
  "representName",
  "defaultStyle",
  "styleAliases"
], nU = [
  "scalar",
  "sequence",
  "mapping"
];
function iU(e) {
  var t = {};
  return e !== null && Object.keys(e).forEach(function(r) {
    e[r].forEach(function(n) {
      t[String(n)] = r;
    });
  }), t;
}
function sU(e, t) {
  if (t = t || {}, Object.keys(t).forEach(function(r) {
    if (rU.indexOf(r) === -1)
      throw new xm('Unknown option "' + r + '" is met in definition of "' + e + '" YAML type.');
  }), this.options = t, this.tag = e, this.kind = t.kind || null, this.resolve = t.resolve || function() {
    return !0;
  }, this.construct = t.construct || function(r) {
    return r;
  }, this.instanceOf = t.instanceOf || null, this.predicate = t.predicate || null, this.represent = t.represent || null, this.representName = t.representName || null, this.defaultStyle = t.defaultStyle || null, this.multi = t.multi || !1, this.styleAliases = iU(t.styleAliases || null), nU.indexOf(this.kind) === -1)
    throw new xm('Unknown kind "' + this.kind + '" is specified for "' + e + '" YAML type.');
}
var St = sU, cs = ao, El = St;
function Vm(e, t) {
  var r = [];
  return e[t].forEach(function(n) {
    var i = r.length;
    r.forEach(function(s, o) {
      s.tag === n.tag && s.kind === n.kind && s.multi === n.multi && (i = o);
    }), r[i] = n;
  }), r;
}
function oU() {
  var e = {
    scalar: {},
    sequence: {},
    mapping: {},
    fallback: {},
    multi: {
      scalar: [],
      sequence: [],
      mapping: [],
      fallback: []
    }
  }, t, r;
  function n(i) {
    i.multi ? (e.multi[i.kind].push(i), e.multi.fallback.push(i)) : e[i.kind][i.tag] = e.fallback[i.tag] = i;
  }
  for (t = 0, r = arguments.length; t < r; t += 1)
    arguments[t].forEach(n);
  return e;
}
function _u(e) {
  return this.extend(e);
}
_u.prototype.extend = function(t) {
  var r = [], n = [];
  if (t instanceof El)
    n.push(t);
  else if (Array.isArray(t))
    n = n.concat(t);
  else if (t && (Array.isArray(t.implicit) || Array.isArray(t.explicit)))
    t.implicit && (r = r.concat(t.implicit)), t.explicit && (n = n.concat(t.explicit));
  else
    throw new cs("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
  r.forEach(function(s) {
    if (!(s instanceof El))
      throw new cs("Specified list of YAML types (or a single Type object) contains a non-Type object.");
    if (s.loadKind && s.loadKind !== "scalar")
      throw new cs("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
    if (s.multi)
      throw new cs("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
  }), n.forEach(function(s) {
    if (!(s instanceof El))
      throw new cs("Specified list of YAML types (or a single Type object) contains a non-Type object.");
  });
  var i = Object.create(_u.prototype);
  return i.implicit = (this.implicit || []).concat(r), i.explicit = (this.explicit || []).concat(n), i.compiledImplicit = Vm(i, "implicit"), i.compiledExplicit = Vm(i, "explicit"), i.compiledTypeMap = oU(i.compiledImplicit, i.compiledExplicit), i;
};
var e$ = _u, aU = St, t$ = new aU("tag:yaml.org,2002:str", {
  kind: "scalar",
  construct: function(e) {
    return e !== null ? e : "";
  }
}), cU = St, r$ = new cU("tag:yaml.org,2002:seq", {
  kind: "sequence",
  construct: function(e) {
    return e !== null ? e : [];
  }
}), lU = St, n$ = new lU("tag:yaml.org,2002:map", {
  kind: "mapping",
  construct: function(e) {
    return e !== null ? e : {};
  }
}), uU = e$, i$ = new uU({
  explicit: [
    t$,
    r$,
    n$
  ]
}), fU = St;
function dU(e) {
  if (e === null) return !0;
  var t = e.length;
  return t === 1 && e === "~" || t === 4 && (e === "null" || e === "Null" || e === "NULL");
}
function hU() {
  return null;
}
function pU(e) {
  return e === null;
}
var s$ = new fU("tag:yaml.org,2002:null", {
  kind: "scalar",
  resolve: dU,
  construct: hU,
  predicate: pU,
  represent: {
    canonical: function() {
      return "~";
    },
    lowercase: function() {
      return "null";
    },
    uppercase: function() {
      return "NULL";
    },
    camelcase: function() {
      return "Null";
    },
    empty: function() {
      return "";
    }
  },
  defaultStyle: "lowercase"
}), mU = St;
function gU(e) {
  if (e === null) return !1;
  var t = e.length;
  return t === 4 && (e === "true" || e === "True" || e === "TRUE") || t === 5 && (e === "false" || e === "False" || e === "FALSE");
}
function yU(e) {
  return e === "true" || e === "True" || e === "TRUE";
}
function vU(e) {
  return Object.prototype.toString.call(e) === "[object Boolean]";
}
var o$ = new mU("tag:yaml.org,2002:bool", {
  kind: "scalar",
  resolve: gU,
  construct: yU,
  predicate: vU,
  represent: {
    lowercase: function(e) {
      return e ? "true" : "false";
    },
    uppercase: function(e) {
      return e ? "TRUE" : "FALSE";
    },
    camelcase: function(e) {
      return e ? "True" : "False";
    }
  },
  defaultStyle: "lowercase"
}), $U = sr, _U = St;
function wU(e) {
  return 48 <= e && e <= 57 || 65 <= e && e <= 70 || 97 <= e && e <= 102;
}
function EU(e) {
  return 48 <= e && e <= 55;
}
function bU(e) {
  return 48 <= e && e <= 57;
}
function SU(e) {
  if (e === null) return !1;
  var t = e.length, r = 0, n = !1, i;
  if (!t) return !1;
  if (i = e[r], (i === "-" || i === "+") && (i = e[++r]), i === "0") {
    if (r + 1 === t) return !0;
    if (i = e[++r], i === "b") {
      for (r++; r < t; r++)
        if (i = e[r], i !== "_") {
          if (i !== "0" && i !== "1") return !1;
          n = !0;
        }
      return n && i !== "_";
    }
    if (i === "x") {
      for (r++; r < t; r++)
        if (i = e[r], i !== "_") {
          if (!wU(e.charCodeAt(r))) return !1;
          n = !0;
        }
      return n && i !== "_";
    }
    if (i === "o") {
      for (r++; r < t; r++)
        if (i = e[r], i !== "_") {
          if (!EU(e.charCodeAt(r))) return !1;
          n = !0;
        }
      return n && i !== "_";
    }
  }
  if (i === "_") return !1;
  for (; r < t; r++)
    if (i = e[r], i !== "_") {
      if (!bU(e.charCodeAt(r)))
        return !1;
      n = !0;
    }
  return !(!n || i === "_");
}
function PU(e) {
  var t = e, r = 1, n;
  if (t.indexOf("_") !== -1 && (t = t.replace(/_/g, "")), n = t[0], (n === "-" || n === "+") && (n === "-" && (r = -1), t = t.slice(1), n = t[0]), t === "0") return 0;
  if (n === "0") {
    if (t[1] === "b") return r * parseInt(t.slice(2), 2);
    if (t[1] === "x") return r * parseInt(t.slice(2), 16);
    if (t[1] === "o") return r * parseInt(t.slice(2), 8);
  }
  return r * parseInt(t, 10);
}
function TU(e) {
  return Object.prototype.toString.call(e) === "[object Number]" && e % 1 === 0 && !$U.isNegativeZero(e);
}
var a$ = new _U("tag:yaml.org,2002:int", {
  kind: "scalar",
  resolve: SU,
  construct: PU,
  predicate: TU,
  represent: {
    binary: function(e) {
      return e >= 0 ? "0b" + e.toString(2) : "-0b" + e.toString(2).slice(1);
    },
    octal: function(e) {
      return e >= 0 ? "0o" + e.toString(8) : "-0o" + e.toString(8).slice(1);
    },
    decimal: function(e) {
      return e.toString(10);
    },
    /* eslint-disable max-len */
    hexadecimal: function(e) {
      return e >= 0 ? "0x" + e.toString(16).toUpperCase() : "-0x" + e.toString(16).toUpperCase().slice(1);
    }
  },
  defaultStyle: "decimal",
  styleAliases: {
    binary: [2, "bin"],
    octal: [8, "oct"],
    decimal: [10, "dec"],
    hexadecimal: [16, "hex"]
  }
}), c$ = sr, RU = St, NU = new RegExp(
  // 2.5e4, 2.5 and integers
  "^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"
);
function OU(e) {
  return !(e === null || !NU.test(e) || // Quick hack to not allow integers end with `_`
  // Probably should update regexp & check speed
  e[e.length - 1] === "_");
}
function AU(e) {
  var t, r;
  return t = e.replace(/_/g, "").toLowerCase(), r = t[0] === "-" ? -1 : 1, "+-".indexOf(t[0]) >= 0 && (t = t.slice(1)), t === ".inf" ? r === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY : t === ".nan" ? NaN : r * parseFloat(t, 10);
}
var IU = /^[-+]?[0-9]+e/;
function CU(e, t) {
  var r;
  if (isNaN(e))
    switch (t) {
      case "lowercase":
        return ".nan";
      case "uppercase":
        return ".NAN";
      case "camelcase":
        return ".NaN";
    }
  else if (Number.POSITIVE_INFINITY === e)
    switch (t) {
      case "lowercase":
        return ".inf";
      case "uppercase":
        return ".INF";
      case "camelcase":
        return ".Inf";
    }
  else if (Number.NEGATIVE_INFINITY === e)
    switch (t) {
      case "lowercase":
        return "-.inf";
      case "uppercase":
        return "-.INF";
      case "camelcase":
        return "-.Inf";
    }
  else if (c$.isNegativeZero(e))
    return "-0.0";
  return r = e.toString(10), IU.test(r) ? r.replace("e", ".e") : r;
}
function DU(e) {
  return Object.prototype.toString.call(e) === "[object Number]" && (e % 1 !== 0 || c$.isNegativeZero(e));
}
var l$ = new RU("tag:yaml.org,2002:float", {
  kind: "scalar",
  resolve: OU,
  construct: AU,
  predicate: DU,
  represent: CU,
  defaultStyle: "lowercase"
}), u$ = i$.extend({
  implicit: [
    s$,
    o$,
    a$,
    l$
  ]
}), f$ = u$, kU = St, d$ = new RegExp(
  "^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"
), h$ = new RegExp(
  "^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$"
);
function LU(e) {
  return e === null ? !1 : d$.exec(e) !== null || h$.exec(e) !== null;
}
function FU(e) {
  var t, r, n, i, s, o, a, c = 0, u = null, l, f, p;
  if (t = d$.exec(e), t === null && (t = h$.exec(e)), t === null) throw new Error("Date resolve error");
  if (r = +t[1], n = +t[2] - 1, i = +t[3], !t[4])
    return new Date(Date.UTC(r, n, i));
  if (s = +t[4], o = +t[5], a = +t[6], t[7]) {
    for (c = t[7].slice(0, 3); c.length < 3; )
      c += "0";
    c = +c;
  }
  return t[9] && (l = +t[10], f = +(t[11] || 0), u = (l * 60 + f) * 6e4, t[9] === "-" && (u = -u)), p = new Date(Date.UTC(r, n, i, s, o, a, c)), u && p.setTime(p.getTime() - u), p;
}
function jU(e) {
  return e.toISOString();
}
var p$ = new kU("tag:yaml.org,2002:timestamp", {
  kind: "scalar",
  resolve: LU,
  construct: FU,
  instanceOf: Date,
  represent: jU
}), UU = St;
function MU(e) {
  return e === "<<" || e === null;
}
var m$ = new UU("tag:yaml.org,2002:merge", {
  kind: "scalar",
  resolve: MU
}), xU = St, Hd = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;
function VU(e) {
  if (e === null) return !1;
  var t, r, n = 0, i = e.length, s = Hd;
  for (r = 0; r < i; r++)
    if (t = s.indexOf(e.charAt(r)), !(t > 64)) {
      if (t < 0) return !1;
      n += 6;
    }
  return n % 8 === 0;
}
function qU(e) {
  var t, r, n = e.replace(/[\r\n=]/g, ""), i = n.length, s = Hd, o = 0, a = [];
  for (t = 0; t < i; t++)
    t % 4 === 0 && t && (a.push(o >> 16 & 255), a.push(o >> 8 & 255), a.push(o & 255)), o = o << 6 | s.indexOf(n.charAt(t));
  return r = i % 4 * 6, r === 0 ? (a.push(o >> 16 & 255), a.push(o >> 8 & 255), a.push(o & 255)) : r === 18 ? (a.push(o >> 10 & 255), a.push(o >> 2 & 255)) : r === 12 && a.push(o >> 4 & 255), new Uint8Array(a);
}
function BU(e) {
  var t = "", r = 0, n, i, s = e.length, o = Hd;
  for (n = 0; n < s; n++)
    n % 3 === 0 && n && (t += o[r >> 18 & 63], t += o[r >> 12 & 63], t += o[r >> 6 & 63], t += o[r & 63]), r = (r << 8) + e[n];
  return i = s % 3, i === 0 ? (t += o[r >> 18 & 63], t += o[r >> 12 & 63], t += o[r >> 6 & 63], t += o[r & 63]) : i === 2 ? (t += o[r >> 10 & 63], t += o[r >> 4 & 63], t += o[r << 2 & 63], t += o[64]) : i === 1 && (t += o[r >> 2 & 63], t += o[r << 4 & 63], t += o[64], t += o[64]), t;
}
function GU(e) {
  return Object.prototype.toString.call(e) === "[object Uint8Array]";
}
var g$ = new xU("tag:yaml.org,2002:binary", {
  kind: "scalar",
  resolve: VU,
  construct: qU,
  predicate: GU,
  represent: BU
}), HU = St, zU = Object.prototype.hasOwnProperty, WU = Object.prototype.toString;
function KU(e) {
  if (e === null) return !0;
  var t = [], r, n, i, s, o, a = e;
  for (r = 0, n = a.length; r < n; r += 1) {
    if (i = a[r], o = !1, WU.call(i) !== "[object Object]") return !1;
    for (s in i)
      if (zU.call(i, s))
        if (!o) o = !0;
        else return !1;
    if (!o) return !1;
    if (t.indexOf(s) === -1) t.push(s);
    else return !1;
  }
  return !0;
}
function YU(e) {
  return e !== null ? e : [];
}
var y$ = new HU("tag:yaml.org,2002:omap", {
  kind: "sequence",
  resolve: KU,
  construct: YU
}), XU = St, JU = Object.prototype.toString;
function QU(e) {
  if (e === null) return !0;
  var t, r, n, i, s, o = e;
  for (s = new Array(o.length), t = 0, r = o.length; t < r; t += 1) {
    if (n = o[t], JU.call(n) !== "[object Object]" || (i = Object.keys(n), i.length !== 1)) return !1;
    s[t] = [i[0], n[i[0]]];
  }
  return !0;
}
function ZU(e) {
  if (e === null) return [];
  var t, r, n, i, s, o = e;
  for (s = new Array(o.length), t = 0, r = o.length; t < r; t += 1)
    n = o[t], i = Object.keys(n), s[t] = [i[0], n[i[0]]];
  return s;
}
var v$ = new XU("tag:yaml.org,2002:pairs", {
  kind: "sequence",
  resolve: QU,
  construct: ZU
}), e2 = St, t2 = Object.prototype.hasOwnProperty;
function r2(e) {
  if (e === null) return !0;
  var t, r = e;
  for (t in r)
    if (t2.call(r, t) && r[t] !== null)
      return !1;
  return !0;
}
function n2(e) {
  return e !== null ? e : {};
}
var $$ = new e2("tag:yaml.org,2002:set", {
  kind: "mapping",
  resolve: r2,
  construct: n2
}), zd = f$.extend({
  implicit: [
    p$,
    m$
  ],
  explicit: [
    g$,
    y$,
    v$,
    $$
  ]
}), Cn = sr, _$ = ao, i2 = tU, s2 = zd, cn = Object.prototype.hasOwnProperty, Ma = 1, w$ = 2, E$ = 3, xa = 4, bl = 1, o2 = 2, qm = 3, a2 = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, c2 = /[\x85\u2028\u2029]/, l2 = /[,\[\]\{\}]/, b$ = /^(?:!|!!|![a-z\-]+!)$/i, S$ = /^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;
function Bm(e) {
  return Object.prototype.toString.call(e);
}
function yr(e) {
  return e === 10 || e === 13;
}
function Fn(e) {
  return e === 9 || e === 32;
}
function It(e) {
  return e === 9 || e === 32 || e === 10 || e === 13;
}
function mi(e) {
  return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
}
function u2(e) {
  var t;
  return 48 <= e && e <= 57 ? e - 48 : (t = e | 32, 97 <= t && t <= 102 ? t - 97 + 10 : -1);
}
function f2(e) {
  return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
}
function d2(e) {
  return 48 <= e && e <= 57 ? e - 48 : -1;
}
function Gm(e) {
  return e === 48 ? "\0" : e === 97 ? "\x07" : e === 98 ? "\b" : e === 116 || e === 9 ? "	" : e === 110 ? `
` : e === 118 ? "\v" : e === 102 ? "\f" : e === 114 ? "\r" : e === 101 ? "\x1B" : e === 32 ? " " : e === 34 ? '"' : e === 47 ? "/" : e === 92 ? "\\" : e === 78 ? "" : e === 95 ? " " : e === 76 ? "\u2028" : e === 80 ? "\u2029" : "";
}
function h2(e) {
  return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode(
    (e - 65536 >> 10) + 55296,
    (e - 65536 & 1023) + 56320
  );
}
function P$(e, t, r) {
  t === "__proto__" ? Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    value: r
  }) : e[t] = r;
}
var T$ = new Array(256), R$ = new Array(256);
for (var ti = 0; ti < 256; ti++)
  T$[ti] = Gm(ti) ? 1 : 0, R$[ti] = Gm(ti);
function p2(e, t) {
  this.input = e, this.filename = t.filename || null, this.schema = t.schema || s2, this.onWarning = t.onWarning || null, this.legacy = t.legacy || !1, this.json = t.json || !1, this.listener = t.listener || null, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = e.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.firstTabInLine = -1, this.documents = [];
}
function N$(e, t) {
  var r = {
    name: e.filename,
    buffer: e.input.slice(0, -1),
    // omit trailing \0
    position: e.position,
    line: e.line,
    column: e.position - e.lineStart
  };
  return r.snippet = i2(r), new _$(t, r);
}
function se(e, t) {
  throw N$(e, t);
}
function Va(e, t) {
  e.onWarning && e.onWarning.call(null, N$(e, t));
}
var Hm = {
  YAML: function(t, r, n) {
    var i, s, o;
    t.version !== null && se(t, "duplication of %YAML directive"), n.length !== 1 && se(t, "YAML directive accepts exactly one argument"), i = /^([0-9]+)\.([0-9]+)$/.exec(n[0]), i === null && se(t, "ill-formed argument of the YAML directive"), s = parseInt(i[1], 10), o = parseInt(i[2], 10), s !== 1 && se(t, "unacceptable YAML version of the document"), t.version = n[0], t.checkLineBreaks = o < 2, o !== 1 && o !== 2 && Va(t, "unsupported YAML version of the document");
  },
  TAG: function(t, r, n) {
    var i, s;
    n.length !== 2 && se(t, "TAG directive accepts exactly two arguments"), i = n[0], s = n[1], b$.test(i) || se(t, "ill-formed tag handle (first argument) of the TAG directive"), cn.call(t.tagMap, i) && se(t, 'there is a previously declared suffix for "' + i + '" tag handle'), S$.test(s) || se(t, "ill-formed tag prefix (second argument) of the TAG directive");
    try {
      s = decodeURIComponent(s);
    } catch {
      se(t, "tag prefix is malformed: " + s);
    }
    t.tagMap[i] = s;
  }
};
function sn(e, t, r, n) {
  var i, s, o, a;
  if (t < r) {
    if (a = e.input.slice(t, r), n)
      for (i = 0, s = a.length; i < s; i += 1)
        o = a.charCodeAt(i), o === 9 || 32 <= o && o <= 1114111 || se(e, "expected valid JSON character");
    else a2.test(a) && se(e, "the stream contains non-printable characters");
    e.result += a;
  }
}
function zm(e, t, r, n) {
  var i, s, o, a;
  for (Cn.isObject(r) || se(e, "cannot merge mappings; the provided source object is unacceptable"), i = Object.keys(r), o = 0, a = i.length; o < a; o += 1)
    s = i[o], cn.call(t, s) || (P$(t, s, r[s]), n[s] = !0);
}
function gi(e, t, r, n, i, s, o, a, c) {
  var u, l;
  if (Array.isArray(i))
    for (i = Array.prototype.slice.call(i), u = 0, l = i.length; u < l; u += 1)
      Array.isArray(i[u]) && se(e, "nested arrays are not supported inside keys"), typeof i == "object" && Bm(i[u]) === "[object Object]" && (i[u] = "[object Object]");
  if (typeof i == "object" && Bm(i) === "[object Object]" && (i = "[object Object]"), i = String(i), t === null && (t = {}), n === "tag:yaml.org,2002:merge")
    if (Array.isArray(s))
      for (u = 0, l = s.length; u < l; u += 1)
        zm(e, t, s[u], r);
    else
      zm(e, t, s, r);
  else
    !e.json && !cn.call(r, i) && cn.call(t, i) && (e.line = o || e.line, e.lineStart = a || e.lineStart, e.position = c || e.position, se(e, "duplicated mapping key")), P$(t, i, s), delete r[i];
  return t;
}
function Wd(e) {
  var t;
  t = e.input.charCodeAt(e.position), t === 10 ? e.position++ : t === 13 ? (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++) : se(e, "a line break is expected"), e.line += 1, e.lineStart = e.position, e.firstTabInLine = -1;
}
function Be(e, t, r) {
  for (var n = 0, i = e.input.charCodeAt(e.position); i !== 0; ) {
    for (; Fn(i); )
      i === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position), i = e.input.charCodeAt(++e.position);
    if (t && i === 35)
      do
        i = e.input.charCodeAt(++e.position);
      while (i !== 10 && i !== 13 && i !== 0);
    if (yr(i))
      for (Wd(e), i = e.input.charCodeAt(e.position), n++, e.lineIndent = 0; i === 32; )
        e.lineIndent++, i = e.input.charCodeAt(++e.position);
    else
      break;
  }
  return r !== -1 && n !== 0 && e.lineIndent < r && Va(e, "deficient indentation"), n;
}
function $c(e) {
  var t = e.position, r;
  return r = e.input.charCodeAt(t), !!((r === 45 || r === 46) && r === e.input.charCodeAt(t + 1) && r === e.input.charCodeAt(t + 2) && (t += 3, r = e.input.charCodeAt(t), r === 0 || It(r)));
}
function Kd(e, t) {
  t === 1 ? e.result += " " : t > 1 && (e.result += Cn.repeat(`
`, t - 1));
}
function m2(e, t, r) {
  var n, i, s, o, a, c, u, l, f = e.kind, p = e.result, d;
  if (d = e.input.charCodeAt(e.position), It(d) || mi(d) || d === 35 || d === 38 || d === 42 || d === 33 || d === 124 || d === 62 || d === 39 || d === 34 || d === 37 || d === 64 || d === 96 || (d === 63 || d === 45) && (i = e.input.charCodeAt(e.position + 1), It(i) || r && mi(i)))
    return !1;
  for (e.kind = "scalar", e.result = "", s = o = e.position, a = !1; d !== 0; ) {
    if (d === 58) {
      if (i = e.input.charCodeAt(e.position + 1), It(i) || r && mi(i))
        break;
    } else if (d === 35) {
      if (n = e.input.charCodeAt(e.position - 1), It(n))
        break;
    } else {
      if (e.position === e.lineStart && $c(e) || r && mi(d))
        break;
      if (yr(d))
        if (c = e.line, u = e.lineStart, l = e.lineIndent, Be(e, !1, -1), e.lineIndent >= t) {
          a = !0, d = e.input.charCodeAt(e.position);
          continue;
        } else {
          e.position = o, e.line = c, e.lineStart = u, e.lineIndent = l;
          break;
        }
    }
    a && (sn(e, s, o, !1), Kd(e, e.line - c), s = o = e.position, a = !1), Fn(d) || (o = e.position + 1), d = e.input.charCodeAt(++e.position);
  }
  return sn(e, s, o, !1), e.result ? !0 : (e.kind = f, e.result = p, !1);
}
function g2(e, t) {
  var r, n, i;
  if (r = e.input.charCodeAt(e.position), r !== 39)
    return !1;
  for (e.kind = "scalar", e.result = "", e.position++, n = i = e.position; (r = e.input.charCodeAt(e.position)) !== 0; )
    if (r === 39)
      if (sn(e, n, e.position, !0), r = e.input.charCodeAt(++e.position), r === 39)
        n = e.position, e.position++, i = e.position;
      else
        return !0;
    else yr(r) ? (sn(e, n, i, !0), Kd(e, Be(e, !1, t)), n = i = e.position) : e.position === e.lineStart && $c(e) ? se(e, "unexpected end of the document within a single quoted scalar") : (e.position++, i = e.position);
  se(e, "unexpected end of the stream within a single quoted scalar");
}
function y2(e, t) {
  var r, n, i, s, o, a;
  if (a = e.input.charCodeAt(e.position), a !== 34)
    return !1;
  for (e.kind = "scalar", e.result = "", e.position++, r = n = e.position; (a = e.input.charCodeAt(e.position)) !== 0; ) {
    if (a === 34)
      return sn(e, r, e.position, !0), e.position++, !0;
    if (a === 92) {
      if (sn(e, r, e.position, !0), a = e.input.charCodeAt(++e.position), yr(a))
        Be(e, !1, t);
      else if (a < 256 && T$[a])
        e.result += R$[a], e.position++;
      else if ((o = f2(a)) > 0) {
        for (i = o, s = 0; i > 0; i--)
          a = e.input.charCodeAt(++e.position), (o = u2(a)) >= 0 ? s = (s << 4) + o : se(e, "expected hexadecimal character");
        e.result += h2(s), e.position++;
      } else
        se(e, "unknown escape sequence");
      r = n = e.position;
    } else yr(a) ? (sn(e, r, n, !0), Kd(e, Be(e, !1, t)), r = n = e.position) : e.position === e.lineStart && $c(e) ? se(e, "unexpected end of the document within a double quoted scalar") : (e.position++, n = e.position);
  }
  se(e, "unexpected end of the stream within a double quoted scalar");
}
function v2(e, t) {
  var r = !0, n, i, s, o = e.tag, a, c = e.anchor, u, l, f, p, d, $ = /* @__PURE__ */ Object.create(null), m, w, g, E;
  if (E = e.input.charCodeAt(e.position), E === 91)
    l = 93, d = !1, a = [];
  else if (E === 123)
    l = 125, d = !0, a = {};
  else
    return !1;
  for (e.anchor !== null && (e.anchorMap[e.anchor] = a), E = e.input.charCodeAt(++e.position); E !== 0; ) {
    if (Be(e, !0, t), E = e.input.charCodeAt(e.position), E === l)
      return e.position++, e.tag = o, e.anchor = c, e.kind = d ? "mapping" : "sequence", e.result = a, !0;
    r ? E === 44 && se(e, "expected the node content, but found ','") : se(e, "missed comma between flow collection entries"), w = m = g = null, f = p = !1, E === 63 && (u = e.input.charCodeAt(e.position + 1), It(u) && (f = p = !0, e.position++, Be(e, !0, t))), n = e.line, i = e.lineStart, s = e.position, Ci(e, t, Ma, !1, !0), w = e.tag, m = e.result, Be(e, !0, t), E = e.input.charCodeAt(e.position), (p || e.line === n) && E === 58 && (f = !0, E = e.input.charCodeAt(++e.position), Be(e, !0, t), Ci(e, t, Ma, !1, !0), g = e.result), d ? gi(e, a, $, w, m, g, n, i, s) : f ? a.push(gi(e, null, $, w, m, g, n, i, s)) : a.push(m), Be(e, !0, t), E = e.input.charCodeAt(e.position), E === 44 ? (r = !0, E = e.input.charCodeAt(++e.position)) : r = !1;
  }
  se(e, "unexpected end of the stream within a flow collection");
}
function $2(e, t) {
  var r, n, i = bl, s = !1, o = !1, a = t, c = 0, u = !1, l, f;
  if (f = e.input.charCodeAt(e.position), f === 124)
    n = !1;
  else if (f === 62)
    n = !0;
  else
    return !1;
  for (e.kind = "scalar", e.result = ""; f !== 0; )
    if (f = e.input.charCodeAt(++e.position), f === 43 || f === 45)
      bl === i ? i = f === 43 ? qm : o2 : se(e, "repeat of a chomping mode identifier");
    else if ((l = d2(f)) >= 0)
      l === 0 ? se(e, "bad explicit indentation width of a block scalar; it cannot be less than one") : o ? se(e, "repeat of an indentation width identifier") : (a = t + l - 1, o = !0);
    else
      break;
  if (Fn(f)) {
    do
      f = e.input.charCodeAt(++e.position);
    while (Fn(f));
    if (f === 35)
      do
        f = e.input.charCodeAt(++e.position);
      while (!yr(f) && f !== 0);
  }
  for (; f !== 0; ) {
    for (Wd(e), e.lineIndent = 0, f = e.input.charCodeAt(e.position); (!o || e.lineIndent < a) && f === 32; )
      e.lineIndent++, f = e.input.charCodeAt(++e.position);
    if (!o && e.lineIndent > a && (a = e.lineIndent), yr(f)) {
      c++;
      continue;
    }
    if (e.lineIndent < a) {
      i === qm ? e.result += Cn.repeat(`
`, s ? 1 + c : c) : i === bl && s && (e.result += `
`);
      break;
    }
    for (n ? Fn(f) ? (u = !0, e.result += Cn.repeat(`
`, s ? 1 + c : c)) : u ? (u = !1, e.result += Cn.repeat(`
`, c + 1)) : c === 0 ? s && (e.result += " ") : e.result += Cn.repeat(`
`, c) : e.result += Cn.repeat(`
`, s ? 1 + c : c), s = !0, o = !0, c = 0, r = e.position; !yr(f) && f !== 0; )
      f = e.input.charCodeAt(++e.position);
    sn(e, r, e.position, !1);
  }
  return !0;
}
function Wm(e, t) {
  var r, n = e.tag, i = e.anchor, s = [], o, a = !1, c;
  if (e.firstTabInLine !== -1) return !1;
  for (e.anchor !== null && (e.anchorMap[e.anchor] = s), c = e.input.charCodeAt(e.position); c !== 0 && (e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, se(e, "tab characters must not be used in indentation")), !(c !== 45 || (o = e.input.charCodeAt(e.position + 1), !It(o)))); ) {
    if (a = !0, e.position++, Be(e, !0, -1) && e.lineIndent <= t) {
      s.push(null), c = e.input.charCodeAt(e.position);
      continue;
    }
    if (r = e.line, Ci(e, t, E$, !1, !0), s.push(e.result), Be(e, !0, -1), c = e.input.charCodeAt(e.position), (e.line === r || e.lineIndent > t) && c !== 0)
      se(e, "bad indentation of a sequence entry");
    else if (e.lineIndent < t)
      break;
  }
  return a ? (e.tag = n, e.anchor = i, e.kind = "sequence", e.result = s, !0) : !1;
}
function _2(e, t, r) {
  var n, i, s, o, a, c, u = e.tag, l = e.anchor, f = {}, p = /* @__PURE__ */ Object.create(null), d = null, $ = null, m = null, w = !1, g = !1, E;
  if (e.firstTabInLine !== -1) return !1;
  for (e.anchor !== null && (e.anchorMap[e.anchor] = f), E = e.input.charCodeAt(e.position); E !== 0; ) {
    if (!w && e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, se(e, "tab characters must not be used in indentation")), n = e.input.charCodeAt(e.position + 1), s = e.line, (E === 63 || E === 58) && It(n))
      E === 63 ? (w && (gi(e, f, p, d, $, null, o, a, c), d = $ = m = null), g = !0, w = !0, i = !0) : w ? (w = !1, i = !0) : se(e, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), e.position += 1, E = n;
    else {
      if (o = e.line, a = e.lineStart, c = e.position, !Ci(e, r, w$, !1, !0))
        break;
      if (e.line === s) {
        for (E = e.input.charCodeAt(e.position); Fn(E); )
          E = e.input.charCodeAt(++e.position);
        if (E === 58)
          E = e.input.charCodeAt(++e.position), It(E) || se(e, "a whitespace character is expected after the key-value separator within a block mapping"), w && (gi(e, f, p, d, $, null, o, a, c), d = $ = m = null), g = !0, w = !1, i = !1, d = e.tag, $ = e.result;
        else if (g)
          se(e, "can not read an implicit mapping pair; a colon is missed");
        else
          return e.tag = u, e.anchor = l, !0;
      } else if (g)
        se(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
      else
        return e.tag = u, e.anchor = l, !0;
    }
    if ((e.line === s || e.lineIndent > t) && (w && (o = e.line, a = e.lineStart, c = e.position), Ci(e, t, xa, !0, i) && (w ? $ = e.result : m = e.result), w || (gi(e, f, p, d, $, m, o, a, c), d = $ = m = null), Be(e, !0, -1), E = e.input.charCodeAt(e.position)), (e.line === s || e.lineIndent > t) && E !== 0)
      se(e, "bad indentation of a mapping entry");
    else if (e.lineIndent < t)
      break;
  }
  return w && gi(e, f, p, d, $, null, o, a, c), g && (e.tag = u, e.anchor = l, e.kind = "mapping", e.result = f), g;
}
function w2(e) {
  var t, r = !1, n = !1, i, s, o;
  if (o = e.input.charCodeAt(e.position), o !== 33) return !1;
  if (e.tag !== null && se(e, "duplication of a tag property"), o = e.input.charCodeAt(++e.position), o === 60 ? (r = !0, o = e.input.charCodeAt(++e.position)) : o === 33 ? (n = !0, i = "!!", o = e.input.charCodeAt(++e.position)) : i = "!", t = e.position, r) {
    do
      o = e.input.charCodeAt(++e.position);
    while (o !== 0 && o !== 62);
    e.position < e.length ? (s = e.input.slice(t, e.position), o = e.input.charCodeAt(++e.position)) : se(e, "unexpected end of the stream within a verbatim tag");
  } else {
    for (; o !== 0 && !It(o); )
      o === 33 && (n ? se(e, "tag suffix cannot contain exclamation marks") : (i = e.input.slice(t - 1, e.position + 1), b$.test(i) || se(e, "named tag handle cannot contain such characters"), n = !0, t = e.position + 1)), o = e.input.charCodeAt(++e.position);
    s = e.input.slice(t, e.position), l2.test(s) && se(e, "tag suffix cannot contain flow indicator characters");
  }
  s && !S$.test(s) && se(e, "tag name cannot contain such characters: " + s);
  try {
    s = decodeURIComponent(s);
  } catch {
    se(e, "tag name is malformed: " + s);
  }
  return r ? e.tag = s : cn.call(e.tagMap, i) ? e.tag = e.tagMap[i] + s : i === "!" ? e.tag = "!" + s : i === "!!" ? e.tag = "tag:yaml.org,2002:" + s : se(e, 'undeclared tag handle "' + i + '"'), !0;
}
function E2(e) {
  var t, r;
  if (r = e.input.charCodeAt(e.position), r !== 38) return !1;
  for (e.anchor !== null && se(e, "duplication of an anchor property"), r = e.input.charCodeAt(++e.position), t = e.position; r !== 0 && !It(r) && !mi(r); )
    r = e.input.charCodeAt(++e.position);
  return e.position === t && se(e, "name of an anchor node must contain at least one character"), e.anchor = e.input.slice(t, e.position), !0;
}
function b2(e) {
  var t, r, n;
  if (n = e.input.charCodeAt(e.position), n !== 42) return !1;
  for (n = e.input.charCodeAt(++e.position), t = e.position; n !== 0 && !It(n) && !mi(n); )
    n = e.input.charCodeAt(++e.position);
  return e.position === t && se(e, "name of an alias node must contain at least one character"), r = e.input.slice(t, e.position), cn.call(e.anchorMap, r) || se(e, 'unidentified alias "' + r + '"'), e.result = e.anchorMap[r], Be(e, !0, -1), !0;
}
function Ci(e, t, r, n, i) {
  var s, o, a, c = 1, u = !1, l = !1, f, p, d, $, m, w;
  if (e.listener !== null && e.listener("open", e), e.tag = null, e.anchor = null, e.kind = null, e.result = null, s = o = a = xa === r || E$ === r, n && Be(e, !0, -1) && (u = !0, e.lineIndent > t ? c = 1 : e.lineIndent === t ? c = 0 : e.lineIndent < t && (c = -1)), c === 1)
    for (; w2(e) || E2(e); )
      Be(e, !0, -1) ? (u = !0, a = s, e.lineIndent > t ? c = 1 : e.lineIndent === t ? c = 0 : e.lineIndent < t && (c = -1)) : a = !1;
  if (a && (a = u || i), (c === 1 || xa === r) && (Ma === r || w$ === r ? m = t : m = t + 1, w = e.position - e.lineStart, c === 1 ? a && (Wm(e, w) || _2(e, w, m)) || v2(e, m) ? l = !0 : (o && $2(e, m) || g2(e, m) || y2(e, m) ? l = !0 : b2(e) ? (l = !0, (e.tag !== null || e.anchor !== null) && se(e, "alias node should not have any properties")) : m2(e, m, Ma === r) && (l = !0, e.tag === null && (e.tag = "?")), e.anchor !== null && (e.anchorMap[e.anchor] = e.result)) : c === 0 && (l = a && Wm(e, w))), e.tag === null)
    e.anchor !== null && (e.anchorMap[e.anchor] = e.result);
  else if (e.tag === "?") {
    for (e.result !== null && e.kind !== "scalar" && se(e, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + e.kind + '"'), f = 0, p = e.implicitTypes.length; f < p; f += 1)
      if ($ = e.implicitTypes[f], $.resolve(e.result)) {
        e.result = $.construct(e.result), e.tag = $.tag, e.anchor !== null && (e.anchorMap[e.anchor] = e.result);
        break;
      }
  } else if (e.tag !== "!") {
    if (cn.call(e.typeMap[e.kind || "fallback"], e.tag))
      $ = e.typeMap[e.kind || "fallback"][e.tag];
    else
      for ($ = null, d = e.typeMap.multi[e.kind || "fallback"], f = 0, p = d.length; f < p; f += 1)
        if (e.tag.slice(0, d[f].tag.length) === d[f].tag) {
          $ = d[f];
          break;
        }
    $ || se(e, "unknown tag !<" + e.tag + ">"), e.result !== null && $.kind !== e.kind && se(e, "unacceptable node kind for !<" + e.tag + '> tag; it should be "' + $.kind + '", not "' + e.kind + '"'), $.resolve(e.result, e.tag) ? (e.result = $.construct(e.result, e.tag), e.anchor !== null && (e.anchorMap[e.anchor] = e.result)) : se(e, "cannot resolve a node with !<" + e.tag + "> explicit tag");
  }
  return e.listener !== null && e.listener("close", e), e.tag !== null || e.anchor !== null || l;
}
function S2(e) {
  var t = e.position, r, n, i, s = !1, o;
  for (e.version = null, e.checkLineBreaks = e.legacy, e.tagMap = /* @__PURE__ */ Object.create(null), e.anchorMap = /* @__PURE__ */ Object.create(null); (o = e.input.charCodeAt(e.position)) !== 0 && (Be(e, !0, -1), o = e.input.charCodeAt(e.position), !(e.lineIndent > 0 || o !== 37)); ) {
    for (s = !0, o = e.input.charCodeAt(++e.position), r = e.position; o !== 0 && !It(o); )
      o = e.input.charCodeAt(++e.position);
    for (n = e.input.slice(r, e.position), i = [], n.length < 1 && se(e, "directive name must not be less than one character in length"); o !== 0; ) {
      for (; Fn(o); )
        o = e.input.charCodeAt(++e.position);
      if (o === 35) {
        do
          o = e.input.charCodeAt(++e.position);
        while (o !== 0 && !yr(o));
        break;
      }
      if (yr(o)) break;
      for (r = e.position; o !== 0 && !It(o); )
        o = e.input.charCodeAt(++e.position);
      i.push(e.input.slice(r, e.position));
    }
    o !== 0 && Wd(e), cn.call(Hm, n) ? Hm[n](e, n, i) : Va(e, 'unknown document directive "' + n + '"');
  }
  if (Be(e, !0, -1), e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 ? (e.position += 3, Be(e, !0, -1)) : s && se(e, "directives end mark is expected"), Ci(e, e.lineIndent - 1, xa, !1, !0), Be(e, !0, -1), e.checkLineBreaks && c2.test(e.input.slice(t, e.position)) && Va(e, "non-ASCII line breaks are interpreted as content"), e.documents.push(e.result), e.position === e.lineStart && $c(e)) {
    e.input.charCodeAt(e.position) === 46 && (e.position += 3, Be(e, !0, -1));
    return;
  }
  if (e.position < e.length - 1)
    se(e, "end of the stream or a document separator is expected");
  else
    return;
}
function O$(e, t) {
  e = String(e), t = t || {}, e.length !== 0 && (e.charCodeAt(e.length - 1) !== 10 && e.charCodeAt(e.length - 1) !== 13 && (e += `
`), e.charCodeAt(0) === 65279 && (e = e.slice(1)));
  var r = new p2(e, t), n = e.indexOf("\0");
  for (n !== -1 && (r.position = n, se(r, "null byte is not allowed in input")), r.input += "\0"; r.input.charCodeAt(r.position) === 32; )
    r.lineIndent += 1, r.position += 1;
  for (; r.position < r.length - 1; )
    S2(r);
  return r.documents;
}
function P2(e, t, r) {
  t !== null && typeof t == "object" && typeof r > "u" && (r = t, t = null);
  var n = O$(e, r);
  if (typeof t != "function")
    return n;
  for (var i = 0, s = n.length; i < s; i += 1)
    t(n[i]);
}
function T2(e, t) {
  var r = O$(e, t);
  if (r.length !== 0) {
    if (r.length === 1)
      return r[0];
    throw new _$("expected a single document in the stream, but found more");
  }
}
Gd.loadAll = P2;
Gd.load = T2;
var A$ = {}, _c = sr, co = ao, R2 = zd, I$ = Object.prototype.toString, C$ = Object.prototype.hasOwnProperty, Yd = 65279, N2 = 9, Ms = 10, O2 = 13, A2 = 32, I2 = 33, C2 = 34, wu = 35, D2 = 37, k2 = 38, L2 = 39, F2 = 42, D$ = 44, j2 = 45, qa = 58, U2 = 61, M2 = 62, x2 = 63, V2 = 64, k$ = 91, L$ = 93, q2 = 96, F$ = 123, B2 = 124, j$ = 125, dt = {};
dt[0] = "\\0";
dt[7] = "\\a";
dt[8] = "\\b";
dt[9] = "\\t";
dt[10] = "\\n";
dt[11] = "\\v";
dt[12] = "\\f";
dt[13] = "\\r";
dt[27] = "\\e";
dt[34] = '\\"';
dt[92] = "\\\\";
dt[133] = "\\N";
dt[160] = "\\_";
dt[8232] = "\\L";
dt[8233] = "\\P";
var G2 = [
  "y",
  "Y",
  "yes",
  "Yes",
  "YES",
  "on",
  "On",
  "ON",
  "n",
  "N",
  "no",
  "No",
  "NO",
  "off",
  "Off",
  "OFF"
], H2 = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
function z2(e, t) {
  var r, n, i, s, o, a, c;
  if (t === null) return {};
  for (r = {}, n = Object.keys(t), i = 0, s = n.length; i < s; i += 1)
    o = n[i], a = String(t[o]), o.slice(0, 2) === "!!" && (o = "tag:yaml.org,2002:" + o.slice(2)), c = e.compiledTypeMap.fallback[o], c && C$.call(c.styleAliases, a) && (a = c.styleAliases[a]), r[o] = a;
  return r;
}
function W2(e) {
  var t, r, n;
  if (t = e.toString(16).toUpperCase(), e <= 255)
    r = "x", n = 2;
  else if (e <= 65535)
    r = "u", n = 4;
  else if (e <= 4294967295)
    r = "U", n = 8;
  else
    throw new co("code point within a string may not be greater than 0xFFFFFFFF");
  return "\\" + r + _c.repeat("0", n - t.length) + t;
}
var K2 = 1, xs = 2;
function Y2(e) {
  this.schema = e.schema || R2, this.indent = Math.max(1, e.indent || 2), this.noArrayIndent = e.noArrayIndent || !1, this.skipInvalid = e.skipInvalid || !1, this.flowLevel = _c.isNothing(e.flowLevel) ? -1 : e.flowLevel, this.styleMap = z2(this.schema, e.styles || null), this.sortKeys = e.sortKeys || !1, this.lineWidth = e.lineWidth || 80, this.noRefs = e.noRefs || !1, this.noCompatMode = e.noCompatMode || !1, this.condenseFlow = e.condenseFlow || !1, this.quotingType = e.quotingType === '"' ? xs : K2, this.forceQuotes = e.forceQuotes || !1, this.replacer = typeof e.replacer == "function" ? e.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
}
function Km(e, t) {
  for (var r = _c.repeat(" ", t), n = 0, i = -1, s = "", o, a = e.length; n < a; )
    i = e.indexOf(`
`, n), i === -1 ? (o = e.slice(n), n = a) : (o = e.slice(n, i + 1), n = i + 1), o.length && o !== `
` && (s += r), s += o;
  return s;
}
function Eu(e, t) {
  return `
` + _c.repeat(" ", e.indent * t);
}
function X2(e, t) {
  var r, n, i;
  for (r = 0, n = e.implicitTypes.length; r < n; r += 1)
    if (i = e.implicitTypes[r], i.resolve(t))
      return !0;
  return !1;
}
function Ba(e) {
  return e === A2 || e === N2;
}
function Vs(e) {
  return 32 <= e && e <= 126 || 161 <= e && e <= 55295 && e !== 8232 && e !== 8233 || 57344 <= e && e <= 65533 && e !== Yd || 65536 <= e && e <= 1114111;
}
function Ym(e) {
  return Vs(e) && e !== Yd && e !== O2 && e !== Ms;
}
function Xm(e, t, r) {
  var n = Ym(e), i = n && !Ba(e);
  return (
    // ns-plain-safe
    (r ? (
      // c = flow-in
      n
    ) : n && e !== D$ && e !== k$ && e !== L$ && e !== F$ && e !== j$) && e !== wu && !(t === qa && !i) || Ym(t) && !Ba(t) && e === wu || t === qa && i
  );
}
function J2(e) {
  return Vs(e) && e !== Yd && !Ba(e) && e !== j2 && e !== x2 && e !== qa && e !== D$ && e !== k$ && e !== L$ && e !== F$ && e !== j$ && e !== wu && e !== k2 && e !== F2 && e !== I2 && e !== B2 && e !== U2 && e !== M2 && e !== L2 && e !== C2 && e !== D2 && e !== V2 && e !== q2;
}
function Q2(e) {
  return !Ba(e) && e !== qa;
}
function gs(e, t) {
  var r = e.charCodeAt(t), n;
  return r >= 55296 && r <= 56319 && t + 1 < e.length && (n = e.charCodeAt(t + 1), n >= 56320 && n <= 57343) ? (r - 55296) * 1024 + n - 56320 + 65536 : r;
}
function U$(e) {
  var t = /^\n* /;
  return t.test(e);
}
var M$ = 1, bu = 2, x$ = 3, V$ = 4, li = 5;
function Z2(e, t, r, n, i, s, o, a) {
  var c, u = 0, l = null, f = !1, p = !1, d = n !== -1, $ = -1, m = J2(gs(e, 0)) && Q2(gs(e, e.length - 1));
  if (t || o)
    for (c = 0; c < e.length; u >= 65536 ? c += 2 : c++) {
      if (u = gs(e, c), !Vs(u))
        return li;
      m = m && Xm(u, l, a), l = u;
    }
  else {
    for (c = 0; c < e.length; u >= 65536 ? c += 2 : c++) {
      if (u = gs(e, c), u === Ms)
        f = !0, d && (p = p || // Foldable line = too long, and not more-indented.
        c - $ - 1 > n && e[$ + 1] !== " ", $ = c);
      else if (!Vs(u))
        return li;
      m = m && Xm(u, l, a), l = u;
    }
    p = p || d && c - $ - 1 > n && e[$ + 1] !== " ";
  }
  return !f && !p ? m && !o && !i(e) ? M$ : s === xs ? li : bu : r > 9 && U$(e) ? li : o ? s === xs ? li : bu : p ? V$ : x$;
}
function eM(e, t, r, n, i) {
  e.dump = function() {
    if (t.length === 0)
      return e.quotingType === xs ? '""' : "''";
    if (!e.noCompatMode && (G2.indexOf(t) !== -1 || H2.test(t)))
      return e.quotingType === xs ? '"' + t + '"' : "'" + t + "'";
    var s = e.indent * Math.max(1, r), o = e.lineWidth === -1 ? -1 : Math.max(Math.min(e.lineWidth, 40), e.lineWidth - s), a = n || e.flowLevel > -1 && r >= e.flowLevel;
    function c(u) {
      return X2(e, u);
    }
    switch (Z2(
      t,
      a,
      e.indent,
      o,
      c,
      e.quotingType,
      e.forceQuotes && !n,
      i
    )) {
      case M$:
        return t;
      case bu:
        return "'" + t.replace(/'/g, "''") + "'";
      case x$:
        return "|" + Jm(t, e.indent) + Qm(Km(t, s));
      case V$:
        return ">" + Jm(t, e.indent) + Qm(Km(tM(t, o), s));
      case li:
        return '"' + rM(t) + '"';
      default:
        throw new co("impossible error: invalid scalar style");
    }
  }();
}
function Jm(e, t) {
  var r = U$(e) ? String(t) : "", n = e[e.length - 1] === `
`, i = n && (e[e.length - 2] === `
` || e === `
`), s = i ? "+" : n ? "" : "-";
  return r + s + `
`;
}
function Qm(e) {
  return e[e.length - 1] === `
` ? e.slice(0, -1) : e;
}
function tM(e, t) {
  for (var r = /(\n+)([^\n]*)/g, n = function() {
    var u = e.indexOf(`
`);
    return u = u !== -1 ? u : e.length, r.lastIndex = u, Zm(e.slice(0, u), t);
  }(), i = e[0] === `
` || e[0] === " ", s, o; o = r.exec(e); ) {
    var a = o[1], c = o[2];
    s = c[0] === " ", n += a + (!i && !s && c !== "" ? `
` : "") + Zm(c, t), i = s;
  }
  return n;
}
function Zm(e, t) {
  if (e === "" || e[0] === " ") return e;
  for (var r = / [^ ]/g, n, i = 0, s, o = 0, a = 0, c = ""; n = r.exec(e); )
    a = n.index, a - i > t && (s = o > i ? o : a, c += `
` + e.slice(i, s), i = s + 1), o = a;
  return c += `
`, e.length - i > t && o > i ? c += e.slice(i, o) + `
` + e.slice(o + 1) : c += e.slice(i), c.slice(1);
}
function rM(e) {
  for (var t = "", r = 0, n, i = 0; i < e.length; r >= 65536 ? i += 2 : i++)
    r = gs(e, i), n = dt[r], !n && Vs(r) ? (t += e[i], r >= 65536 && (t += e[i + 1])) : t += n || W2(r);
  return t;
}
function nM(e, t, r) {
  var n = "", i = e.tag, s, o, a;
  for (s = 0, o = r.length; s < o; s += 1)
    a = r[s], e.replacer && (a = e.replacer.call(r, String(s), a)), (Lr(e, t, a, !1, !1) || typeof a > "u" && Lr(e, t, null, !1, !1)) && (n !== "" && (n += "," + (e.condenseFlow ? "" : " ")), n += e.dump);
  e.tag = i, e.dump = "[" + n + "]";
}
function eg(e, t, r, n) {
  var i = "", s = e.tag, o, a, c;
  for (o = 0, a = r.length; o < a; o += 1)
    c = r[o], e.replacer && (c = e.replacer.call(r, String(o), c)), (Lr(e, t + 1, c, !0, !0, !1, !0) || typeof c > "u" && Lr(e, t + 1, null, !0, !0, !1, !0)) && ((!n || i !== "") && (i += Eu(e, t)), e.dump && Ms === e.dump.charCodeAt(0) ? i += "-" : i += "- ", i += e.dump);
  e.tag = s, e.dump = i || "[]";
}
function iM(e, t, r) {
  var n = "", i = e.tag, s = Object.keys(r), o, a, c, u, l;
  for (o = 0, a = s.length; o < a; o += 1)
    l = "", n !== "" && (l += ", "), e.condenseFlow && (l += '"'), c = s[o], u = r[c], e.replacer && (u = e.replacer.call(r, c, u)), Lr(e, t, c, !1, !1) && (e.dump.length > 1024 && (l += "? "), l += e.dump + (e.condenseFlow ? '"' : "") + ":" + (e.condenseFlow ? "" : " "), Lr(e, t, u, !1, !1) && (l += e.dump, n += l));
  e.tag = i, e.dump = "{" + n + "}";
}
function sM(e, t, r, n) {
  var i = "", s = e.tag, o = Object.keys(r), a, c, u, l, f, p;
  if (e.sortKeys === !0)
    o.sort();
  else if (typeof e.sortKeys == "function")
    o.sort(e.sortKeys);
  else if (e.sortKeys)
    throw new co("sortKeys must be a boolean or a function");
  for (a = 0, c = o.length; a < c; a += 1)
    p = "", (!n || i !== "") && (p += Eu(e, t)), u = o[a], l = r[u], e.replacer && (l = e.replacer.call(r, u, l)), Lr(e, t + 1, u, !0, !0, !0) && (f = e.tag !== null && e.tag !== "?" || e.dump && e.dump.length > 1024, f && (e.dump && Ms === e.dump.charCodeAt(0) ? p += "?" : p += "? "), p += e.dump, f && (p += Eu(e, t)), Lr(e, t + 1, l, !0, f) && (e.dump && Ms === e.dump.charCodeAt(0) ? p += ":" : p += ": ", p += e.dump, i += p));
  e.tag = s, e.dump = i || "{}";
}
function tg(e, t, r) {
  var n, i, s, o, a, c;
  for (i = r ? e.explicitTypes : e.implicitTypes, s = 0, o = i.length; s < o; s += 1)
    if (a = i[s], (a.instanceOf || a.predicate) && (!a.instanceOf || typeof t == "object" && t instanceof a.instanceOf) && (!a.predicate || a.predicate(t))) {
      if (r ? a.multi && a.representName ? e.tag = a.representName(t) : e.tag = a.tag : e.tag = "?", a.represent) {
        if (c = e.styleMap[a.tag] || a.defaultStyle, I$.call(a.represent) === "[object Function]")
          n = a.represent(t, c);
        else if (C$.call(a.represent, c))
          n = a.represent[c](t, c);
        else
          throw new co("!<" + a.tag + '> tag resolver accepts not "' + c + '" style');
        e.dump = n;
      }
      return !0;
    }
  return !1;
}
function Lr(e, t, r, n, i, s, o) {
  e.tag = null, e.dump = r, tg(e, r, !1) || tg(e, r, !0);
  var a = I$.call(e.dump), c = n, u;
  n && (n = e.flowLevel < 0 || e.flowLevel > t);
  var l = a === "[object Object]" || a === "[object Array]", f, p;
  if (l && (f = e.duplicates.indexOf(r), p = f !== -1), (e.tag !== null && e.tag !== "?" || p || e.indent !== 2 && t > 0) && (i = !1), p && e.usedDuplicates[f])
    e.dump = "*ref_" + f;
  else {
    if (l && p && !e.usedDuplicates[f] && (e.usedDuplicates[f] = !0), a === "[object Object]")
      n && Object.keys(e.dump).length !== 0 ? (sM(e, t, e.dump, i), p && (e.dump = "&ref_" + f + e.dump)) : (iM(e, t, e.dump), p && (e.dump = "&ref_" + f + " " + e.dump));
    else if (a === "[object Array]")
      n && e.dump.length !== 0 ? (e.noArrayIndent && !o && t > 0 ? eg(e, t - 1, e.dump, i) : eg(e, t, e.dump, i), p && (e.dump = "&ref_" + f + e.dump)) : (nM(e, t, e.dump), p && (e.dump = "&ref_" + f + " " + e.dump));
    else if (a === "[object String]")
      e.tag !== "?" && eM(e, e.dump, t, s, c);
    else {
      if (a === "[object Undefined]")
        return !1;
      if (e.skipInvalid) return !1;
      throw new co("unacceptable kind of an object to dump " + a);
    }
    e.tag !== null && e.tag !== "?" && (u = encodeURI(
      e.tag[0] === "!" ? e.tag.slice(1) : e.tag
    ).replace(/!/g, "%21"), e.tag[0] === "!" ? u = "!" + u : u.slice(0, 18) === "tag:yaml.org,2002:" ? u = "!!" + u.slice(18) : u = "!<" + u + ">", e.dump = u + " " + e.dump);
  }
  return !0;
}
function oM(e, t) {
  var r = [], n = [], i, s;
  for (Su(e, r, n), i = 0, s = n.length; i < s; i += 1)
    t.duplicates.push(r[n[i]]);
  t.usedDuplicates = new Array(s);
}
function Su(e, t, r) {
  var n, i, s;
  if (e !== null && typeof e == "object")
    if (i = t.indexOf(e), i !== -1)
      r.indexOf(i) === -1 && r.push(i);
    else if (t.push(e), Array.isArray(e))
      for (i = 0, s = e.length; i < s; i += 1)
        Su(e[i], t, r);
    else
      for (n = Object.keys(e), i = 0, s = n.length; i < s; i += 1)
        Su(e[n[i]], t, r);
}
function aM(e, t) {
  t = t || {};
  var r = new Y2(t);
  r.noRefs || oM(e, r);
  var n = e;
  return r.replacer && (n = r.replacer.call({ "": n }, "", n)), Lr(r, 0, n, !0, !0) ? r.dump + `
` : "";
}
A$.dump = aM;
var q$ = Gd, cM = A$;
function Xd(e, t) {
  return function() {
    throw new Error("Function yaml." + e + " is removed in js-yaml 4. Use yaml." + t + " instead, which is now safe by default.");
  };
}
nt.Type = St;
nt.Schema = e$;
nt.FAILSAFE_SCHEMA = i$;
nt.JSON_SCHEMA = u$;
nt.CORE_SCHEMA = f$;
nt.DEFAULT_SCHEMA = zd;
nt.load = q$.load;
nt.loadAll = q$.loadAll;
nt.dump = cM.dump;
nt.YAMLException = ao;
nt.types = {
  binary: g$,
  float: l$,
  map: n$,
  null: s$,
  pairs: v$,
  set: $$,
  timestamp: p$,
  bool: o$,
  int: a$,
  merge: m$,
  omap: y$,
  seq: r$,
  str: t$
};
nt.safeLoad = Xd("safeLoad", "load");
nt.safeLoadAll = Xd("safeLoadAll", "loadAll");
nt.safeDump = Xd("safeDump", "dump");
var wc = {};
Object.defineProperty(wc, "__esModule", { value: !0 });
wc.Lazy = void 0;
class lM {
  constructor(t) {
    this._value = null, this.creator = t;
  }
  get hasValue() {
    return this.creator == null;
  }
  get value() {
    if (this.creator == null)
      return this._value;
    const t = this.creator();
    return this.value = t, t;
  }
  set value(t) {
    this._value = t, this.creator = null;
  }
}
wc.Lazy = lM;
var Pu = { exports: {} };
const uM = "2.0.0", B$ = 256, fM = Number.MAX_SAFE_INTEGER || /* istanbul ignore next */
9007199254740991, dM = 16, hM = B$ - 6, pM = [
  "major",
  "premajor",
  "minor",
  "preminor",
  "patch",
  "prepatch",
  "prerelease"
];
var Ec = {
  MAX_LENGTH: B$,
  MAX_SAFE_COMPONENT_LENGTH: dM,
  MAX_SAFE_BUILD_LENGTH: hM,
  MAX_SAFE_INTEGER: fM,
  RELEASE_TYPES: pM,
  SEMVER_SPEC_VERSION: uM,
  FLAG_INCLUDE_PRERELEASE: 1,
  FLAG_LOOSE: 2
};
const mM = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...e) => console.error("SEMVER", ...e) : () => {
};
var bc = mM;
(function(e, t) {
  const {
    MAX_SAFE_COMPONENT_LENGTH: r,
    MAX_SAFE_BUILD_LENGTH: n,
    MAX_LENGTH: i
  } = Ec, s = bc;
  t = e.exports = {};
  const o = t.re = [], a = t.safeRe = [], c = t.src = [], u = t.safeSrc = [], l = t.t = {};
  let f = 0;
  const p = "[a-zA-Z0-9-]", d = [
    ["\\s", 1],
    ["\\d", i],
    [p, n]
  ], $ = (w) => {
    for (const [g, E] of d)
      w = w.split(`${g}*`).join(`${g}{0,${E}}`).split(`${g}+`).join(`${g}{1,${E}}`);
    return w;
  }, m = (w, g, E) => {
    const T = $(g), k = f++;
    s(w, k, g), l[w] = k, c[k] = g, u[k] = T, o[k] = new RegExp(g, E ? "g" : void 0), a[k] = new RegExp(T, E ? "g" : void 0);
  };
  m("NUMERICIDENTIFIER", "0|[1-9]\\d*"), m("NUMERICIDENTIFIERLOOSE", "\\d+"), m("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${p}*`), m("MAINVERSION", `(${c[l.NUMERICIDENTIFIER]})\\.(${c[l.NUMERICIDENTIFIER]})\\.(${c[l.NUMERICIDENTIFIER]})`), m("MAINVERSIONLOOSE", `(${c[l.NUMERICIDENTIFIERLOOSE]})\\.(${c[l.NUMERICIDENTIFIERLOOSE]})\\.(${c[l.NUMERICIDENTIFIERLOOSE]})`), m("PRERELEASEIDENTIFIER", `(?:${c[l.NONNUMERICIDENTIFIER]}|${c[l.NUMERICIDENTIFIER]})`), m("PRERELEASEIDENTIFIERLOOSE", `(?:${c[l.NONNUMERICIDENTIFIER]}|${c[l.NUMERICIDENTIFIERLOOSE]})`), m("PRERELEASE", `(?:-(${c[l.PRERELEASEIDENTIFIER]}(?:\\.${c[l.PRERELEASEIDENTIFIER]})*))`), m("PRERELEASELOOSE", `(?:-?(${c[l.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${c[l.PRERELEASEIDENTIFIERLOOSE]})*))`), m("BUILDIDENTIFIER", `${p}+`), m("BUILD", `(?:\\+(${c[l.BUILDIDENTIFIER]}(?:\\.${c[l.BUILDIDENTIFIER]})*))`), m("FULLPLAIN", `v?${c[l.MAINVERSION]}${c[l.PRERELEASE]}?${c[l.BUILD]}?`), m("FULL", `^${c[l.FULLPLAIN]}$`), m("LOOSEPLAIN", `[v=\\s]*${c[l.MAINVERSIONLOOSE]}${c[l.PRERELEASELOOSE]}?${c[l.BUILD]}?`), m("LOOSE", `^${c[l.LOOSEPLAIN]}$`), m("GTLT", "((?:<|>)?=?)"), m("XRANGEIDENTIFIERLOOSE", `${c[l.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`), m("XRANGEIDENTIFIER", `${c[l.NUMERICIDENTIFIER]}|x|X|\\*`), m("XRANGEPLAIN", `[v=\\s]*(${c[l.XRANGEIDENTIFIER]})(?:\\.(${c[l.XRANGEIDENTIFIER]})(?:\\.(${c[l.XRANGEIDENTIFIER]})(?:${c[l.PRERELEASE]})?${c[l.BUILD]}?)?)?`), m("XRANGEPLAINLOOSE", `[v=\\s]*(${c[l.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[l.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[l.XRANGEIDENTIFIERLOOSE]})(?:${c[l.PRERELEASELOOSE]})?${c[l.BUILD]}?)?)?`), m("XRANGE", `^${c[l.GTLT]}\\s*${c[l.XRANGEPLAIN]}$`), m("XRANGELOOSE", `^${c[l.GTLT]}\\s*${c[l.XRANGEPLAINLOOSE]}$`), m("COERCEPLAIN", `(^|[^\\d])(\\d{1,${r}})(?:\\.(\\d{1,${r}}))?(?:\\.(\\d{1,${r}}))?`), m("COERCE", `${c[l.COERCEPLAIN]}(?:$|[^\\d])`), m("COERCEFULL", c[l.COERCEPLAIN] + `(?:${c[l.PRERELEASE]})?(?:${c[l.BUILD]})?(?:$|[^\\d])`), m("COERCERTL", c[l.COERCE], !0), m("COERCERTLFULL", c[l.COERCEFULL], !0), m("LONETILDE", "(?:~>?)"), m("TILDETRIM", `(\\s*)${c[l.LONETILDE]}\\s+`, !0), t.tildeTrimReplace = "$1~", m("TILDE", `^${c[l.LONETILDE]}${c[l.XRANGEPLAIN]}$`), m("TILDELOOSE", `^${c[l.LONETILDE]}${c[l.XRANGEPLAINLOOSE]}$`), m("LONECARET", "(?:\\^)"), m("CARETTRIM", `(\\s*)${c[l.LONECARET]}\\s+`, !0), t.caretTrimReplace = "$1^", m("CARET", `^${c[l.LONECARET]}${c[l.XRANGEPLAIN]}$`), m("CARETLOOSE", `^${c[l.LONECARET]}${c[l.XRANGEPLAINLOOSE]}$`), m("COMPARATORLOOSE", `^${c[l.GTLT]}\\s*(${c[l.LOOSEPLAIN]})$|^$`), m("COMPARATOR", `^${c[l.GTLT]}\\s*(${c[l.FULLPLAIN]})$|^$`), m("COMPARATORTRIM", `(\\s*)${c[l.GTLT]}\\s*(${c[l.LOOSEPLAIN]}|${c[l.XRANGEPLAIN]})`, !0), t.comparatorTrimReplace = "$1$2$3", m("HYPHENRANGE", `^\\s*(${c[l.XRANGEPLAIN]})\\s+-\\s+(${c[l.XRANGEPLAIN]})\\s*$`), m("HYPHENRANGELOOSE", `^\\s*(${c[l.XRANGEPLAINLOOSE]})\\s+-\\s+(${c[l.XRANGEPLAINLOOSE]})\\s*$`), m("STAR", "(<|>)?=?\\s*\\*"), m("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$"), m("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
})(Pu, Pu.exports);
var lo = Pu.exports;
const gM = Object.freeze({ loose: !0 }), yM = Object.freeze({}), vM = (e) => e ? typeof e != "object" ? gM : e : yM;
var Jd = vM;
const rg = /^[0-9]+$/, G$ = (e, t) => {
  if (typeof e == "number" && typeof t == "number")
    return e === t ? 0 : e < t ? -1 : 1;
  const r = rg.test(e), n = rg.test(t);
  return r && n && (e = +e, t = +t), e === t ? 0 : r && !n ? -1 : n && !r ? 1 : e < t ? -1 : 1;
}, $M = (e, t) => G$(t, e);
var H$ = {
  compareIdentifiers: G$,
  rcompareIdentifiers: $M
};
const Ko = bc, { MAX_LENGTH: ng, MAX_SAFE_INTEGER: Yo } = Ec, { safeRe: Xo, t: Jo } = lo, _M = Jd, { compareIdentifiers: Sl } = H$;
let wM = class fr {
  constructor(t, r) {
    if (r = _M(r), t instanceof fr) {
      if (t.loose === !!r.loose && t.includePrerelease === !!r.includePrerelease)
        return t;
      t = t.version;
    } else if (typeof t != "string")
      throw new TypeError(`Invalid version. Must be a string. Got type "${typeof t}".`);
    if (t.length > ng)
      throw new TypeError(
        `version is longer than ${ng} characters`
      );
    Ko("SemVer", t, r), this.options = r, this.loose = !!r.loose, this.includePrerelease = !!r.includePrerelease;
    const n = t.trim().match(r.loose ? Xo[Jo.LOOSE] : Xo[Jo.FULL]);
    if (!n)
      throw new TypeError(`Invalid Version: ${t}`);
    if (this.raw = t, this.major = +n[1], this.minor = +n[2], this.patch = +n[3], this.major > Yo || this.major < 0)
      throw new TypeError("Invalid major version");
    if (this.minor > Yo || this.minor < 0)
      throw new TypeError("Invalid minor version");
    if (this.patch > Yo || this.patch < 0)
      throw new TypeError("Invalid patch version");
    n[4] ? this.prerelease = n[4].split(".").map((i) => {
      if (/^[0-9]+$/.test(i)) {
        const s = +i;
        if (s >= 0 && s < Yo)
          return s;
      }
      return i;
    }) : this.prerelease = [], this.build = n[5] ? n[5].split(".") : [], this.format();
  }
  format() {
    return this.version = `${this.major}.${this.minor}.${this.patch}`, this.prerelease.length && (this.version += `-${this.prerelease.join(".")}`), this.version;
  }
  toString() {
    return this.version;
  }
  compare(t) {
    if (Ko("SemVer.compare", this.version, this.options, t), !(t instanceof fr)) {
      if (typeof t == "string" && t === this.version)
        return 0;
      t = new fr(t, this.options);
    }
    return t.version === this.version ? 0 : this.compareMain(t) || this.comparePre(t);
  }
  compareMain(t) {
    return t instanceof fr || (t = new fr(t, this.options)), this.major < t.major ? -1 : this.major > t.major ? 1 : this.minor < t.minor ? -1 : this.minor > t.minor ? 1 : this.patch < t.patch ? -1 : this.patch > t.patch ? 1 : 0;
  }
  comparePre(t) {
    if (t instanceof fr || (t = new fr(t, this.options)), this.prerelease.length && !t.prerelease.length)
      return -1;
    if (!this.prerelease.length && t.prerelease.length)
      return 1;
    if (!this.prerelease.length && !t.prerelease.length)
      return 0;
    let r = 0;
    do {
      const n = this.prerelease[r], i = t.prerelease[r];
      if (Ko("prerelease compare", r, n, i), n === void 0 && i === void 0)
        return 0;
      if (i === void 0)
        return 1;
      if (n === void 0)
        return -1;
      if (n === i)
        continue;
      return Sl(n, i);
    } while (++r);
  }
  compareBuild(t) {
    t instanceof fr || (t = new fr(t, this.options));
    let r = 0;
    do {
      const n = this.build[r], i = t.build[r];
      if (Ko("build compare", r, n, i), n === void 0 && i === void 0)
        return 0;
      if (i === void 0)
        return 1;
      if (n === void 0)
        return -1;
      if (n === i)
        continue;
      return Sl(n, i);
    } while (++r);
  }
  // preminor will bump the version up to the next minor release, and immediately
  // down to pre-release. premajor and prepatch work the same way.
  inc(t, r, n) {
    if (t.startsWith("pre")) {
      if (!r && n === !1)
        throw new Error("invalid increment argument: identifier is empty");
      if (r) {
        const i = `-${r}`.match(this.options.loose ? Xo[Jo.PRERELEASELOOSE] : Xo[Jo.PRERELEASE]);
        if (!i || i[1] !== r)
          throw new Error(`invalid identifier: ${r}`);
      }
    }
    switch (t) {
      case "premajor":
        this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", r, n);
        break;
      case "preminor":
        this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", r, n);
        break;
      case "prepatch":
        this.prerelease.length = 0, this.inc("patch", r, n), this.inc("pre", r, n);
        break;
      case "prerelease":
        this.prerelease.length === 0 && this.inc("patch", r, n), this.inc("pre", r, n);
        break;
      case "release":
        if (this.prerelease.length === 0)
          throw new Error(`version ${this.raw} is not a prerelease`);
        this.prerelease.length = 0;
        break;
      case "major":
        (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) && this.major++, this.minor = 0, this.patch = 0, this.prerelease = [];
        break;
      case "minor":
        (this.patch !== 0 || this.prerelease.length === 0) && this.minor++, this.patch = 0, this.prerelease = [];
        break;
      case "patch":
        this.prerelease.length === 0 && this.patch++, this.prerelease = [];
        break;
      case "pre": {
        const i = Number(n) ? 1 : 0;
        if (this.prerelease.length === 0)
          this.prerelease = [i];
        else {
          let s = this.prerelease.length;
          for (; --s >= 0; )
            typeof this.prerelease[s] == "number" && (this.prerelease[s]++, s = -2);
          if (s === -1) {
            if (r === this.prerelease.join(".") && n === !1)
              throw new Error("invalid increment argument: identifier already exists");
            this.prerelease.push(i);
          }
        }
        if (r) {
          let s = [r, i];
          n === !1 && (s = [r]), Sl(this.prerelease[0], r) === 0 ? isNaN(this.prerelease[1]) && (this.prerelease = s) : this.prerelease = s;
        }
        break;
      }
      default:
        throw new Error(`invalid increment argument: ${t}`);
    }
    return this.raw = this.format(), this.build.length && (this.raw += `+${this.build.join(".")}`), this;
  }
};
var Pt = wM;
const ig = Pt, EM = (e, t, r = !1) => {
  if (e instanceof ig)
    return e;
  try {
    return new ig(e, t);
  } catch (n) {
    if (!r)
      return null;
    throw n;
  }
};
var Gi = EM;
const bM = Gi, SM = (e, t) => {
  const r = bM(e, t);
  return r ? r.version : null;
};
var PM = SM;
const TM = Gi, RM = (e, t) => {
  const r = TM(e.trim().replace(/^[=v]+/, ""), t);
  return r ? r.version : null;
};
var NM = RM;
const sg = Pt, OM = (e, t, r, n, i) => {
  typeof r == "string" && (i = n, n = r, r = void 0);
  try {
    return new sg(
      e instanceof sg ? e.version : e,
      r
    ).inc(t, n, i).version;
  } catch {
    return null;
  }
};
var AM = OM;
const og = Gi, IM = (e, t) => {
  const r = og(e, null, !0), n = og(t, null, !0), i = r.compare(n);
  if (i === 0)
    return null;
  const s = i > 0, o = s ? r : n, a = s ? n : r, c = !!o.prerelease.length;
  if (!!a.prerelease.length && !c) {
    if (!a.patch && !a.minor)
      return "major";
    if (a.compareMain(o) === 0)
      return a.minor && !a.patch ? "minor" : "patch";
  }
  const l = c ? "pre" : "";
  return r.major !== n.major ? l + "major" : r.minor !== n.minor ? l + "minor" : r.patch !== n.patch ? l + "patch" : "prerelease";
};
var CM = IM;
const DM = Pt, kM = (e, t) => new DM(e, t).major;
var LM = kM;
const FM = Pt, jM = (e, t) => new FM(e, t).minor;
var UM = jM;
const MM = Pt, xM = (e, t) => new MM(e, t).patch;
var VM = xM;
const qM = Gi, BM = (e, t) => {
  const r = qM(e, t);
  return r && r.prerelease.length ? r.prerelease : null;
};
var GM = BM;
const ag = Pt, HM = (e, t, r) => new ag(e, r).compare(new ag(t, r));
var or = HM;
const zM = or, WM = (e, t, r) => zM(t, e, r);
var KM = WM;
const YM = or, XM = (e, t) => YM(e, t, !0);
var JM = XM;
const cg = Pt, QM = (e, t, r) => {
  const n = new cg(e, r), i = new cg(t, r);
  return n.compare(i) || n.compareBuild(i);
};
var Qd = QM;
const ZM = Qd, ex = (e, t) => e.sort((r, n) => ZM(r, n, t));
var tx = ex;
const rx = Qd, nx = (e, t) => e.sort((r, n) => rx(n, r, t));
var ix = nx;
const sx = or, ox = (e, t, r) => sx(e, t, r) > 0;
var Sc = ox;
const ax = or, cx = (e, t, r) => ax(e, t, r) < 0;
var Zd = cx;
const lx = or, ux = (e, t, r) => lx(e, t, r) === 0;
var z$ = ux;
const fx = or, dx = (e, t, r) => fx(e, t, r) !== 0;
var W$ = dx;
const hx = or, px = (e, t, r) => hx(e, t, r) >= 0;
var eh = px;
const mx = or, gx = (e, t, r) => mx(e, t, r) <= 0;
var th = gx;
const yx = z$, vx = W$, $x = Sc, _x = eh, wx = Zd, Ex = th, bx = (e, t, r, n) => {
  switch (t) {
    case "===":
      return typeof e == "object" && (e = e.version), typeof r == "object" && (r = r.version), e === r;
    case "!==":
      return typeof e == "object" && (e = e.version), typeof r == "object" && (r = r.version), e !== r;
    case "":
    case "=":
    case "==":
      return yx(e, r, n);
    case "!=":
      return vx(e, r, n);
    case ">":
      return $x(e, r, n);
    case ">=":
      return _x(e, r, n);
    case "<":
      return wx(e, r, n);
    case "<=":
      return Ex(e, r, n);
    default:
      throw new TypeError(`Invalid operator: ${t}`);
  }
};
var K$ = bx;
const Sx = Pt, Px = Gi, { safeRe: Qo, t: Zo } = lo, Tx = (e, t) => {
  if (e instanceof Sx)
    return e;
  if (typeof e == "number" && (e = String(e)), typeof e != "string")
    return null;
  t = t || {};
  let r = null;
  if (!t.rtl)
    r = e.match(t.includePrerelease ? Qo[Zo.COERCEFULL] : Qo[Zo.COERCE]);
  else {
    const c = t.includePrerelease ? Qo[Zo.COERCERTLFULL] : Qo[Zo.COERCERTL];
    let u;
    for (; (u = c.exec(e)) && (!r || r.index + r[0].length !== e.length); )
      (!r || u.index + u[0].length !== r.index + r[0].length) && (r = u), c.lastIndex = u.index + u[1].length + u[2].length;
    c.lastIndex = -1;
  }
  if (r === null)
    return null;
  const n = r[2], i = r[3] || "0", s = r[4] || "0", o = t.includePrerelease && r[5] ? `-${r[5]}` : "", a = t.includePrerelease && r[6] ? `+${r[6]}` : "";
  return Px(`${n}.${i}.${s}${o}${a}`, t);
};
var Rx = Tx;
class Nx {
  constructor() {
    this.max = 1e3, this.map = /* @__PURE__ */ new Map();
  }
  get(t) {
    const r = this.map.get(t);
    if (r !== void 0)
      return this.map.delete(t), this.map.set(t, r), r;
  }
  delete(t) {
    return this.map.delete(t);
  }
  set(t, r) {
    if (!this.delete(t) && r !== void 0) {
      if (this.map.size >= this.max) {
        const i = this.map.keys().next().value;
        this.delete(i);
      }
      this.map.set(t, r);
    }
    return this;
  }
}
var Ox = Nx, Pl, lg;
function ar() {
  if (lg) return Pl;
  lg = 1;
  const e = /\s+/g;
  class t {
    constructor(L, V) {
      if (V = i(V), L instanceof t)
        return L.loose === !!V.loose && L.includePrerelease === !!V.includePrerelease ? L : new t(L.raw, V);
      if (L instanceof s)
        return this.raw = L.value, this.set = [[L]], this.formatted = void 0, this;
      if (this.options = V, this.loose = !!V.loose, this.includePrerelease = !!V.includePrerelease, this.raw = L.trim().replace(e, " "), this.set = this.raw.split("||").map((U) => this.parseRange(U.trim())).filter((U) => U.length), !this.set.length)
        throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
      if (this.set.length > 1) {
        const U = this.set[0];
        if (this.set = this.set.filter((q) => !m(q[0])), this.set.length === 0)
          this.set = [U];
        else if (this.set.length > 1) {
          for (const q of this.set)
            if (q.length === 1 && w(q[0])) {
              this.set = [q];
              break;
            }
        }
      }
      this.formatted = void 0;
    }
    get range() {
      if (this.formatted === void 0) {
        this.formatted = "";
        for (let L = 0; L < this.set.length; L++) {
          L > 0 && (this.formatted += "||");
          const V = this.set[L];
          for (let U = 0; U < V.length; U++)
            U > 0 && (this.formatted += " "), this.formatted += V[U].toString().trim();
        }
      }
      return this.formatted;
    }
    format() {
      return this.range;
    }
    toString() {
      return this.range;
    }
    parseRange(L) {
      const U = ((this.options.includePrerelease && d) | (this.options.loose && $)) + ":" + L, q = n.get(U);
      if (q)
        return q;
      const x = this.options.loose, O = x ? c[u.HYPHENRANGELOOSE] : c[u.HYPHENRANGE];
      L = L.replace(O, K(this.options.includePrerelease)), o("hyphen replace", L), L = L.replace(c[u.COMPARATORTRIM], l), o("comparator trim", L), L = L.replace(c[u.TILDETRIM], f), o("tilde trim", L), L = L.replace(c[u.CARETTRIM], p), o("caret trim", L);
      let b = L.split(" ").map((_) => E(_, this.options)).join(" ").split(/\s+/).map((_) => z(_, this.options));
      x && (b = b.filter((_) => (o("loose invalid filter", _, this.options), !!_.match(c[u.COMPARATORLOOSE])))), o("range list", b);
      const P = /* @__PURE__ */ new Map(), S = b.map((_) => new s(_, this.options));
      for (const _ of S) {
        if (m(_))
          return [_];
        P.set(_.value, _);
      }
      P.size > 1 && P.has("") && P.delete("");
      const h = [...P.values()];
      return n.set(U, h), h;
    }
    intersects(L, V) {
      if (!(L instanceof t))
        throw new TypeError("a Range is required");
      return this.set.some((U) => g(U, V) && L.set.some((q) => g(q, V) && U.every((x) => q.every((O) => x.intersects(O, V)))));
    }
    // if ANY of the sets match ALL of its comparators, then pass
    test(L) {
      if (!L)
        return !1;
      if (typeof L == "string")
        try {
          L = new a(L, this.options);
        } catch {
          return !1;
        }
      for (let V = 0; V < this.set.length; V++)
        if (ee(this.set[V], L, this.options))
          return !0;
      return !1;
    }
  }
  Pl = t;
  const r = Ox, n = new r(), i = Jd, s = Pc(), o = bc, a = Pt, {
    safeRe: c,
    t: u,
    comparatorTrimReplace: l,
    tildeTrimReplace: f,
    caretTrimReplace: p
  } = lo, { FLAG_INCLUDE_PRERELEASE: d, FLAG_LOOSE: $ } = Ec, m = (D) => D.value === "<0.0.0-0", w = (D) => D.value === "", g = (D, L) => {
    let V = !0;
    const U = D.slice();
    let q = U.pop();
    for (; V && U.length; )
      V = U.every((x) => q.intersects(x, L)), q = U.pop();
    return V;
  }, E = (D, L) => (D = D.replace(c[u.BUILD], ""), o("comp", D, L), D = W(D, L), o("caret", D), D = k(D, L), o("tildes", D), D = oe(D, L), o("xrange", D), D = C(D, L), o("stars", D), D), T = (D) => !D || D.toLowerCase() === "x" || D === "*", k = (D, L) => D.trim().split(/\s+/).map((V) => M(V, L)).join(" "), M = (D, L) => {
    const V = L.loose ? c[u.TILDELOOSE] : c[u.TILDE];
    return D.replace(V, (U, q, x, O, b) => {
      o("tilde", D, U, q, x, O, b);
      let P;
      return T(q) ? P = "" : T(x) ? P = `>=${q}.0.0 <${+q + 1}.0.0-0` : T(O) ? P = `>=${q}.${x}.0 <${q}.${+x + 1}.0-0` : b ? (o("replaceTilde pr", b), P = `>=${q}.${x}.${O}-${b} <${q}.${+x + 1}.0-0`) : P = `>=${q}.${x}.${O} <${q}.${+x + 1}.0-0`, o("tilde return", P), P;
    });
  }, W = (D, L) => D.trim().split(/\s+/).map((V) => X(V, L)).join(" "), X = (D, L) => {
    o("caret", D, L);
    const V = L.loose ? c[u.CARETLOOSE] : c[u.CARET], U = L.includePrerelease ? "-0" : "";
    return D.replace(V, (q, x, O, b, P) => {
      o("caret", D, q, x, O, b, P);
      let S;
      return T(x) ? S = "" : T(O) ? S = `>=${x}.0.0${U} <${+x + 1}.0.0-0` : T(b) ? x === "0" ? S = `>=${x}.${O}.0${U} <${x}.${+O + 1}.0-0` : S = `>=${x}.${O}.0${U} <${+x + 1}.0.0-0` : P ? (o("replaceCaret pr", P), x === "0" ? O === "0" ? S = `>=${x}.${O}.${b}-${P} <${x}.${O}.${+b + 1}-0` : S = `>=${x}.${O}.${b}-${P} <${x}.${+O + 1}.0-0` : S = `>=${x}.${O}.${b}-${P} <${+x + 1}.0.0-0`) : (o("no pr"), x === "0" ? O === "0" ? S = `>=${x}.${O}.${b}${U} <${x}.${O}.${+b + 1}-0` : S = `>=${x}.${O}.${b}${U} <${x}.${+O + 1}.0-0` : S = `>=${x}.${O}.${b} <${+x + 1}.0.0-0`), o("caret return", S), S;
    });
  }, oe = (D, L) => (o("replaceXRanges", D, L), D.split(/\s+/).map((V) => Y(V, L)).join(" ")), Y = (D, L) => {
    D = D.trim();
    const V = L.loose ? c[u.XRANGELOOSE] : c[u.XRANGE];
    return D.replace(V, (U, q, x, O, b, P) => {
      o("xRange", D, U, q, x, O, b, P);
      const S = T(x), h = S || T(O), _ = h || T(b), N = _;
      return q === "=" && N && (q = ""), P = L.includePrerelease ? "-0" : "", S ? q === ">" || q === "<" ? U = "<0.0.0-0" : U = "*" : q && N ? (h && (O = 0), b = 0, q === ">" ? (q = ">=", h ? (x = +x + 1, O = 0, b = 0) : (O = +O + 1, b = 0)) : q === "<=" && (q = "<", h ? x = +x + 1 : O = +O + 1), q === "<" && (P = "-0"), U = `${q + x}.${O}.${b}${P}`) : h ? U = `>=${x}.0.0${P} <${+x + 1}.0.0-0` : _ && (U = `>=${x}.${O}.0${P} <${x}.${+O + 1}.0-0`), o("xRange return", U), U;
    });
  }, C = (D, L) => (o("replaceStars", D, L), D.trim().replace(c[u.STAR], "")), z = (D, L) => (o("replaceGTE0", D, L), D.trim().replace(c[L.includePrerelease ? u.GTE0PRE : u.GTE0], "")), K = (D) => (L, V, U, q, x, O, b, P, S, h, _, N) => (T(U) ? V = "" : T(q) ? V = `>=${U}.0.0${D ? "-0" : ""}` : T(x) ? V = `>=${U}.${q}.0${D ? "-0" : ""}` : O ? V = `>=${V}` : V = `>=${V}${D ? "-0" : ""}`, T(S) ? P = "" : T(h) ? P = `<${+S + 1}.0.0-0` : T(_) ? P = `<${S}.${+h + 1}.0-0` : N ? P = `<=${S}.${h}.${_}-${N}` : D ? P = `<${S}.${h}.${+_ + 1}-0` : P = `<=${P}`, `${V} ${P}`.trim()), ee = (D, L, V) => {
    for (let U = 0; U < D.length; U++)
      if (!D[U].test(L))
        return !1;
    if (L.prerelease.length && !V.includePrerelease) {
      for (let U = 0; U < D.length; U++)
        if (o(D[U].semver), D[U].semver !== s.ANY && D[U].semver.prerelease.length > 0) {
          const q = D[U].semver;
          if (q.major === L.major && q.minor === L.minor && q.patch === L.patch)
            return !0;
        }
      return !1;
    }
    return !0;
  };
  return Pl;
}
var Tl, ug;
function Pc() {
  if (ug) return Tl;
  ug = 1;
  const e = Symbol("SemVer ANY");
  class t {
    static get ANY() {
      return e;
    }
    constructor(l, f) {
      if (f = r(f), l instanceof t) {
        if (l.loose === !!f.loose)
          return l;
        l = l.value;
      }
      l = l.trim().split(/\s+/).join(" "), o("comparator", l, f), this.options = f, this.loose = !!f.loose, this.parse(l), this.semver === e ? this.value = "" : this.value = this.operator + this.semver.version, o("comp", this);
    }
    parse(l) {
      const f = this.options.loose ? n[i.COMPARATORLOOSE] : n[i.COMPARATOR], p = l.match(f);
      if (!p)
        throw new TypeError(`Invalid comparator: ${l}`);
      this.operator = p[1] !== void 0 ? p[1] : "", this.operator === "=" && (this.operator = ""), p[2] ? this.semver = new a(p[2], this.options.loose) : this.semver = e;
    }
    toString() {
      return this.value;
    }
    test(l) {
      if (o("Comparator.test", l, this.options.loose), this.semver === e || l === e)
        return !0;
      if (typeof l == "string")
        try {
          l = new a(l, this.options);
        } catch {
          return !1;
        }
      return s(l, this.operator, this.semver, this.options);
    }
    intersects(l, f) {
      if (!(l instanceof t))
        throw new TypeError("a Comparator is required");
      return this.operator === "" ? this.value === "" ? !0 : new c(l.value, f).test(this.value) : l.operator === "" ? l.value === "" ? !0 : new c(this.value, f).test(l.semver) : (f = r(f), f.includePrerelease && (this.value === "<0.0.0-0" || l.value === "<0.0.0-0") || !f.includePrerelease && (this.value.startsWith("<0.0.0") || l.value.startsWith("<0.0.0")) ? !1 : !!(this.operator.startsWith(">") && l.operator.startsWith(">") || this.operator.startsWith("<") && l.operator.startsWith("<") || this.semver.version === l.semver.version && this.operator.includes("=") && l.operator.includes("=") || s(this.semver, "<", l.semver, f) && this.operator.startsWith(">") && l.operator.startsWith("<") || s(this.semver, ">", l.semver, f) && this.operator.startsWith("<") && l.operator.startsWith(">")));
    }
  }
  Tl = t;
  const r = Jd, { safeRe: n, t: i } = lo, s = K$, o = bc, a = Pt, c = ar();
  return Tl;
}
const Ax = ar(), Ix = (e, t, r) => {
  try {
    t = new Ax(t, r);
  } catch {
    return !1;
  }
  return t.test(e);
};
var Tc = Ix;
const Cx = ar(), Dx = (e, t) => new Cx(e, t).set.map((r) => r.map((n) => n.value).join(" ").trim().split(" "));
var kx = Dx;
const Lx = Pt, Fx = ar(), jx = (e, t, r) => {
  let n = null, i = null, s = null;
  try {
    s = new Fx(t, r);
  } catch {
    return null;
  }
  return e.forEach((o) => {
    s.test(o) && (!n || i.compare(o) === -1) && (n = o, i = new Lx(n, r));
  }), n;
};
var Ux = jx;
const Mx = Pt, xx = ar(), Vx = (e, t, r) => {
  let n = null, i = null, s = null;
  try {
    s = new xx(t, r);
  } catch {
    return null;
  }
  return e.forEach((o) => {
    s.test(o) && (!n || i.compare(o) === 1) && (n = o, i = new Mx(n, r));
  }), n;
};
var qx = Vx;
const Rl = Pt, Bx = ar(), fg = Sc, Gx = (e, t) => {
  e = new Bx(e, t);
  let r = new Rl("0.0.0");
  if (e.test(r) || (r = new Rl("0.0.0-0"), e.test(r)))
    return r;
  r = null;
  for (let n = 0; n < e.set.length; ++n) {
    const i = e.set[n];
    let s = null;
    i.forEach((o) => {
      const a = new Rl(o.semver.version);
      switch (o.operator) {
        case ">":
          a.prerelease.length === 0 ? a.patch++ : a.prerelease.push(0), a.raw = a.format();
        case "":
        case ">=":
          (!s || fg(a, s)) && (s = a);
          break;
        case "<":
        case "<=":
          break;
        default:
          throw new Error(`Unexpected operation: ${o.operator}`);
      }
    }), s && (!r || fg(r, s)) && (r = s);
  }
  return r && e.test(r) ? r : null;
};
var Hx = Gx;
const zx = ar(), Wx = (e, t) => {
  try {
    return new zx(e, t).range || "*";
  } catch {
    return null;
  }
};
var Kx = Wx;
const Yx = Pt, Y$ = Pc(), { ANY: Xx } = Y$, Jx = ar(), Qx = Tc, dg = Sc, hg = Zd, Zx = th, e3 = eh, t3 = (e, t, r, n) => {
  e = new Yx(e, n), t = new Jx(t, n);
  let i, s, o, a, c;
  switch (r) {
    case ">":
      i = dg, s = Zx, o = hg, a = ">", c = ">=";
      break;
    case "<":
      i = hg, s = e3, o = dg, a = "<", c = "<=";
      break;
    default:
      throw new TypeError('Must provide a hilo val of "<" or ">"');
  }
  if (Qx(e, t, n))
    return !1;
  for (let u = 0; u < t.set.length; ++u) {
    const l = t.set[u];
    let f = null, p = null;
    if (l.forEach((d) => {
      d.semver === Xx && (d = new Y$(">=0.0.0")), f = f || d, p = p || d, i(d.semver, f.semver, n) ? f = d : o(d.semver, p.semver, n) && (p = d);
    }), f.operator === a || f.operator === c || (!p.operator || p.operator === a) && s(e, p.semver))
      return !1;
    if (p.operator === c && o(e, p.semver))
      return !1;
  }
  return !0;
};
var rh = t3;
const r3 = rh, n3 = (e, t, r) => r3(e, t, ">", r);
var i3 = n3;
const s3 = rh, o3 = (e, t, r) => s3(e, t, "<", r);
var a3 = o3;
const pg = ar(), c3 = (e, t, r) => (e = new pg(e, r), t = new pg(t, r), e.intersects(t, r));
var l3 = c3;
const u3 = Tc, f3 = or;
var d3 = (e, t, r) => {
  const n = [];
  let i = null, s = null;
  const o = e.sort((l, f) => f3(l, f, r));
  for (const l of o)
    u3(l, t, r) ? (s = l, i || (i = l)) : (s && n.push([i, s]), s = null, i = null);
  i && n.push([i, null]);
  const a = [];
  for (const [l, f] of n)
    l === f ? a.push(l) : !f && l === o[0] ? a.push("*") : f ? l === o[0] ? a.push(`<=${f}`) : a.push(`${l} - ${f}`) : a.push(`>=${l}`);
  const c = a.join(" || "), u = typeof t.raw == "string" ? t.raw : String(t);
  return c.length < u.length ? c : t;
};
const mg = ar(), nh = Pc(), { ANY: Nl } = nh, ls = Tc, ih = or, h3 = (e, t, r = {}) => {
  if (e === t)
    return !0;
  e = new mg(e, r), t = new mg(t, r);
  let n = !1;
  e: for (const i of e.set) {
    for (const s of t.set) {
      const o = m3(i, s, r);
      if (n = n || o !== null, o)
        continue e;
    }
    if (n)
      return !1;
  }
  return !0;
}, p3 = [new nh(">=0.0.0-0")], gg = [new nh(">=0.0.0")], m3 = (e, t, r) => {
  if (e === t)
    return !0;
  if (e.length === 1 && e[0].semver === Nl) {
    if (t.length === 1 && t[0].semver === Nl)
      return !0;
    r.includePrerelease ? e = p3 : e = gg;
  }
  if (t.length === 1 && t[0].semver === Nl) {
    if (r.includePrerelease)
      return !0;
    t = gg;
  }
  const n = /* @__PURE__ */ new Set();
  let i, s;
  for (const d of e)
    d.operator === ">" || d.operator === ">=" ? i = yg(i, d, r) : d.operator === "<" || d.operator === "<=" ? s = vg(s, d, r) : n.add(d.semver);
  if (n.size > 1)
    return null;
  let o;
  if (i && s) {
    if (o = ih(i.semver, s.semver, r), o > 0)
      return null;
    if (o === 0 && (i.operator !== ">=" || s.operator !== "<="))
      return null;
  }
  for (const d of n) {
    if (i && !ls(d, String(i), r) || s && !ls(d, String(s), r))
      return null;
    for (const $ of t)
      if (!ls(d, String($), r))
        return !1;
    return !0;
  }
  let a, c, u, l, f = s && !r.includePrerelease && s.semver.prerelease.length ? s.semver : !1, p = i && !r.includePrerelease && i.semver.prerelease.length ? i.semver : !1;
  f && f.prerelease.length === 1 && s.operator === "<" && f.prerelease[0] === 0 && (f = !1);
  for (const d of t) {
    if (l = l || d.operator === ">" || d.operator === ">=", u = u || d.operator === "<" || d.operator === "<=", i) {
      if (p && d.semver.prerelease && d.semver.prerelease.length && d.semver.major === p.major && d.semver.minor === p.minor && d.semver.patch === p.patch && (p = !1), d.operator === ">" || d.operator === ">=") {
        if (a = yg(i, d, r), a === d && a !== i)
          return !1;
      } else if (i.operator === ">=" && !ls(i.semver, String(d), r))
        return !1;
    }
    if (s) {
      if (f && d.semver.prerelease && d.semver.prerelease.length && d.semver.major === f.major && d.semver.minor === f.minor && d.semver.patch === f.patch && (f = !1), d.operator === "<" || d.operator === "<=") {
        if (c = vg(s, d, r), c === d && c !== s)
          return !1;
      } else if (s.operator === "<=" && !ls(s.semver, String(d), r))
        return !1;
    }
    if (!d.operator && (s || i) && o !== 0)
      return !1;
  }
  return !(i && u && !s && o !== 0 || s && l && !i && o !== 0 || p || f);
}, yg = (e, t, r) => {
  if (!e)
    return t;
  const n = ih(e.semver, t.semver, r);
  return n > 0 ? e : n < 0 || t.operator === ">" && e.operator === ">=" ? t : e;
}, vg = (e, t, r) => {
  if (!e)
    return t;
  const n = ih(e.semver, t.semver, r);
  return n < 0 ? e : n > 0 || t.operator === "<" && e.operator === "<=" ? t : e;
};
var g3 = h3;
const Ol = lo, $g = Ec, y3 = Pt, _g = H$, v3 = Gi, $3 = PM, _3 = NM, w3 = AM, E3 = CM, b3 = LM, S3 = UM, P3 = VM, T3 = GM, R3 = or, N3 = KM, O3 = JM, A3 = Qd, I3 = tx, C3 = ix, D3 = Sc, k3 = Zd, L3 = z$, F3 = W$, j3 = eh, U3 = th, M3 = K$, x3 = Rx, V3 = Pc(), q3 = ar(), B3 = Tc, G3 = kx, H3 = Ux, z3 = qx, W3 = Hx, K3 = Kx, Y3 = rh, X3 = i3, J3 = a3, Q3 = l3, Z3 = d3, eV = g3;
var X$ = {
  parse: v3,
  valid: $3,
  clean: _3,
  inc: w3,
  diff: E3,
  major: b3,
  minor: S3,
  patch: P3,
  prerelease: T3,
  compare: R3,
  rcompare: N3,
  compareLoose: O3,
  compareBuild: A3,
  sort: I3,
  rsort: C3,
  gt: D3,
  lt: k3,
  eq: L3,
  neq: F3,
  gte: j3,
  lte: U3,
  cmp: M3,
  coerce: x3,
  Comparator: V3,
  Range: q3,
  satisfies: B3,
  toComparators: G3,
  maxSatisfying: H3,
  minSatisfying: z3,
  minVersion: W3,
  validRange: K3,
  outside: Y3,
  gtr: X3,
  ltr: J3,
  intersects: Q3,
  simplifyRange: Z3,
  subset: eV,
  SemVer: y3,
  re: Ol.re,
  src: Ol.src,
  tokens: Ol.t,
  SEMVER_SPEC_VERSION: $g.SEMVER_SPEC_VERSION,
  RELEASE_TYPES: $g.RELEASE_TYPES,
  compareIdentifiers: _g.compareIdentifiers,
  rcompareIdentifiers: _g.rcompareIdentifiers
}, uo = {}, Ga = { exports: {} };
Ga.exports;
(function(e, t) {
  var r = 200, n = "__lodash_hash_undefined__", i = 1, s = 2, o = 9007199254740991, a = "[object Arguments]", c = "[object Array]", u = "[object AsyncFunction]", l = "[object Boolean]", f = "[object Date]", p = "[object Error]", d = "[object Function]", $ = "[object GeneratorFunction]", m = "[object Map]", w = "[object Number]", g = "[object Null]", E = "[object Object]", T = "[object Promise]", k = "[object Proxy]", M = "[object RegExp]", W = "[object Set]", X = "[object String]", oe = "[object Symbol]", Y = "[object Undefined]", C = "[object WeakMap]", z = "[object ArrayBuffer]", K = "[object DataView]", ee = "[object Float32Array]", D = "[object Float64Array]", L = "[object Int8Array]", V = "[object Int16Array]", U = "[object Int32Array]", q = "[object Uint8Array]", x = "[object Uint8ClampedArray]", O = "[object Uint16Array]", b = "[object Uint32Array]", P = /[\\^$.*+?()[\]{}|]/g, S = /^\[object .+?Constructor\]$/, h = /^(?:0|[1-9]\d*)$/, _ = {};
  _[ee] = _[D] = _[L] = _[V] = _[U] = _[q] = _[x] = _[O] = _[b] = !0, _[a] = _[c] = _[z] = _[l] = _[K] = _[f] = _[p] = _[d] = _[m] = _[w] = _[E] = _[M] = _[W] = _[X] = _[C] = !1;
  var N = typeof vt == "object" && vt && vt.Object === Object && vt, B = typeof self == "object" && self && self.Object === Object && self, G = N || B || Function("return this")(), re = t && !t.nodeType && t, Z = re && !0 && e && !e.nodeType && e, F = Z && Z.exports === re, v = F && N.process, y = function() {
    try {
      return v && v.binding && v.binding("util");
    } catch {
    }
  }(), I = y && y.isTypedArray;
  function A(R, j) {
    for (var H = -1, ne = R == null ? 0 : R.length, Ae = 0, ue = []; ++H < ne; ) {
      var xe = R[H];
      j(xe, H, R) && (ue[Ae++] = xe);
    }
    return ue;
  }
  function J(R, j) {
    for (var H = -1, ne = j.length, Ae = R.length; ++H < ne; )
      R[Ae + H] = j[H];
    return R;
  }
  function ce(R, j) {
    for (var H = -1, ne = R == null ? 0 : R.length; ++H < ne; )
      if (j(R[H], H, R))
        return !0;
    return !1;
  }
  function ve(R, j) {
    for (var H = -1, ne = Array(R); ++H < R; )
      ne[H] = j(H);
    return ne;
  }
  function $e(R) {
    return function(j) {
      return R(j);
    };
  }
  function _e(R, j) {
    return R.has(j);
  }
  function we(R, j) {
    return R == null ? void 0 : R[j];
  }
  function Se(R) {
    var j = -1, H = Array(R.size);
    return R.forEach(function(ne, Ae) {
      H[++j] = [Ae, ne];
    }), H;
  }
  function Te(R, j) {
    return function(H) {
      return R(j(H));
    };
  }
  function qt(R) {
    var j = -1, H = Array(R.size);
    return R.forEach(function(ne) {
      H[++j] = ne;
    }), H;
  }
  var Ft = Array.prototype, Xe = Function.prototype, ht = Object.prototype, _r = G["__core-js_shared__"], Fr = Xe.toString, Tt = ht.hasOwnProperty, fh = function() {
    var R = /[^.]+$/.exec(_r && _r.keys && _r.keys.IE_PROTO || "");
    return R ? "Symbol(src)_1." + R : "";
  }(), dh = ht.toString, d_ = RegExp(
    "^" + Fr.call(Tt).replace(P, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), hh = F ? G.Buffer : void 0, mo = G.Symbol, ph = G.Uint8Array, mh = ht.propertyIsEnumerable, h_ = Ft.splice, mn = mo ? mo.toStringTag : void 0, gh = Object.getOwnPropertySymbols, p_ = hh ? hh.isBuffer : void 0, m_ = Te(Object.keys, Object), jc = Wn(G, "DataView"), Wi = Wn(G, "Map"), Uc = Wn(G, "Promise"), Mc = Wn(G, "Set"), xc = Wn(G, "WeakMap"), Ki = Wn(Object, "create"), g_ = vn(jc), y_ = vn(Wi), v_ = vn(Uc), $_ = vn(Mc), __ = vn(xc), yh = mo ? mo.prototype : void 0, Vc = yh ? yh.valueOf : void 0;
  function gn(R) {
    var j = -1, H = R == null ? 0 : R.length;
    for (this.clear(); ++j < H; ) {
      var ne = R[j];
      this.set(ne[0], ne[1]);
    }
  }
  function w_() {
    this.__data__ = Ki ? Ki(null) : {}, this.size = 0;
  }
  function E_(R) {
    var j = this.has(R) && delete this.__data__[R];
    return this.size -= j ? 1 : 0, j;
  }
  function b_(R) {
    var j = this.__data__;
    if (Ki) {
      var H = j[R];
      return H === n ? void 0 : H;
    }
    return Tt.call(j, R) ? j[R] : void 0;
  }
  function S_(R) {
    var j = this.__data__;
    return Ki ? j[R] !== void 0 : Tt.call(j, R);
  }
  function P_(R, j) {
    var H = this.__data__;
    return this.size += this.has(R) ? 0 : 1, H[R] = Ki && j === void 0 ? n : j, this;
  }
  gn.prototype.clear = w_, gn.prototype.delete = E_, gn.prototype.get = b_, gn.prototype.has = S_, gn.prototype.set = P_;
  function wr(R) {
    var j = -1, H = R == null ? 0 : R.length;
    for (this.clear(); ++j < H; ) {
      var ne = R[j];
      this.set(ne[0], ne[1]);
    }
  }
  function T_() {
    this.__data__ = [], this.size = 0;
  }
  function R_(R) {
    var j = this.__data__, H = yo(j, R);
    if (H < 0)
      return !1;
    var ne = j.length - 1;
    return H == ne ? j.pop() : h_.call(j, H, 1), --this.size, !0;
  }
  function N_(R) {
    var j = this.__data__, H = yo(j, R);
    return H < 0 ? void 0 : j[H][1];
  }
  function O_(R) {
    return yo(this.__data__, R) > -1;
  }
  function A_(R, j) {
    var H = this.__data__, ne = yo(H, R);
    return ne < 0 ? (++this.size, H.push([R, j])) : H[ne][1] = j, this;
  }
  wr.prototype.clear = T_, wr.prototype.delete = R_, wr.prototype.get = N_, wr.prototype.has = O_, wr.prototype.set = A_;
  function yn(R) {
    var j = -1, H = R == null ? 0 : R.length;
    for (this.clear(); ++j < H; ) {
      var ne = R[j];
      this.set(ne[0], ne[1]);
    }
  }
  function I_() {
    this.size = 0, this.__data__ = {
      hash: new gn(),
      map: new (Wi || wr)(),
      string: new gn()
    };
  }
  function C_(R) {
    var j = vo(this, R).delete(R);
    return this.size -= j ? 1 : 0, j;
  }
  function D_(R) {
    return vo(this, R).get(R);
  }
  function k_(R) {
    return vo(this, R).has(R);
  }
  function L_(R, j) {
    var H = vo(this, R), ne = H.size;
    return H.set(R, j), this.size += H.size == ne ? 0 : 1, this;
  }
  yn.prototype.clear = I_, yn.prototype.delete = C_, yn.prototype.get = D_, yn.prototype.has = k_, yn.prototype.set = L_;
  function go(R) {
    var j = -1, H = R == null ? 0 : R.length;
    for (this.__data__ = new yn(); ++j < H; )
      this.add(R[j]);
  }
  function F_(R) {
    return this.__data__.set(R, n), this;
  }
  function j_(R) {
    return this.__data__.has(R);
  }
  go.prototype.add = go.prototype.push = F_, go.prototype.has = j_;
  function jr(R) {
    var j = this.__data__ = new wr(R);
    this.size = j.size;
  }
  function U_() {
    this.__data__ = new wr(), this.size = 0;
  }
  function M_(R) {
    var j = this.__data__, H = j.delete(R);
    return this.size = j.size, H;
  }
  function x_(R) {
    return this.__data__.get(R);
  }
  function V_(R) {
    return this.__data__.has(R);
  }
  function q_(R, j) {
    var H = this.__data__;
    if (H instanceof wr) {
      var ne = H.__data__;
      if (!Wi || ne.length < r - 1)
        return ne.push([R, j]), this.size = ++H.size, this;
      H = this.__data__ = new yn(ne);
    }
    return H.set(R, j), this.size = H.size, this;
  }
  jr.prototype.clear = U_, jr.prototype.delete = M_, jr.prototype.get = x_, jr.prototype.has = V_, jr.prototype.set = q_;
  function B_(R, j) {
    var H = $o(R), ne = !H && iw(R), Ae = !H && !ne && qc(R), ue = !H && !ne && !Ae && Th(R), xe = H || ne || Ae || ue, Ke = xe ? ve(R.length, String) : [], Je = Ke.length;
    for (var Le in R)
      Tt.call(R, Le) && !(xe && // Safari 9 has enumerable `arguments.length` in strict mode.
      (Le == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      Ae && (Le == "offset" || Le == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      ue && (Le == "buffer" || Le == "byteLength" || Le == "byteOffset") || // Skip index properties.
      Z_(Le, Je))) && Ke.push(Le);
    return Ke;
  }
  function yo(R, j) {
    for (var H = R.length; H--; )
      if (Eh(R[H][0], j))
        return H;
    return -1;
  }
  function G_(R, j, H) {
    var ne = j(R);
    return $o(R) ? ne : J(ne, H(R));
  }
  function Yi(R) {
    return R == null ? R === void 0 ? Y : g : mn && mn in Object(R) ? J_(R) : nw(R);
  }
  function vh(R) {
    return Xi(R) && Yi(R) == a;
  }
  function $h(R, j, H, ne, Ae) {
    return R === j ? !0 : R == null || j == null || !Xi(R) && !Xi(j) ? R !== R && j !== j : H_(R, j, H, ne, $h, Ae);
  }
  function H_(R, j, H, ne, Ae, ue) {
    var xe = $o(R), Ke = $o(j), Je = xe ? c : Ur(R), Le = Ke ? c : Ur(j);
    Je = Je == a ? E : Je, Le = Le == a ? E : Le;
    var Ct = Je == E, Bt = Le == E, it = Je == Le;
    if (it && qc(R)) {
      if (!qc(j))
        return !1;
      xe = !0, Ct = !1;
    }
    if (it && !Ct)
      return ue || (ue = new jr()), xe || Th(R) ? _h(R, j, H, ne, Ae, ue) : Y_(R, j, Je, H, ne, Ae, ue);
    if (!(H & i)) {
      var jt = Ct && Tt.call(R, "__wrapped__"), Ut = Bt && Tt.call(j, "__wrapped__");
      if (jt || Ut) {
        var Mr = jt ? R.value() : R, Er = Ut ? j.value() : j;
        return ue || (ue = new jr()), Ae(Mr, Er, H, ne, ue);
      }
    }
    return it ? (ue || (ue = new jr()), X_(R, j, H, ne, Ae, ue)) : !1;
  }
  function z_(R) {
    if (!Ph(R) || tw(R))
      return !1;
    var j = bh(R) ? d_ : S;
    return j.test(vn(R));
  }
  function W_(R) {
    return Xi(R) && Sh(R.length) && !!_[Yi(R)];
  }
  function K_(R) {
    if (!rw(R))
      return m_(R);
    var j = [];
    for (var H in Object(R))
      Tt.call(R, H) && H != "constructor" && j.push(H);
    return j;
  }
  function _h(R, j, H, ne, Ae, ue) {
    var xe = H & i, Ke = R.length, Je = j.length;
    if (Ke != Je && !(xe && Je > Ke))
      return !1;
    var Le = ue.get(R);
    if (Le && ue.get(j))
      return Le == j;
    var Ct = -1, Bt = !0, it = H & s ? new go() : void 0;
    for (ue.set(R, j), ue.set(j, R); ++Ct < Ke; ) {
      var jt = R[Ct], Ut = j[Ct];
      if (ne)
        var Mr = xe ? ne(Ut, jt, Ct, j, R, ue) : ne(jt, Ut, Ct, R, j, ue);
      if (Mr !== void 0) {
        if (Mr)
          continue;
        Bt = !1;
        break;
      }
      if (it) {
        if (!ce(j, function(Er, $n) {
          if (!_e(it, $n) && (jt === Er || Ae(jt, Er, H, ne, ue)))
            return it.push($n);
        })) {
          Bt = !1;
          break;
        }
      } else if (!(jt === Ut || Ae(jt, Ut, H, ne, ue))) {
        Bt = !1;
        break;
      }
    }
    return ue.delete(R), ue.delete(j), Bt;
  }
  function Y_(R, j, H, ne, Ae, ue, xe) {
    switch (H) {
      case K:
        if (R.byteLength != j.byteLength || R.byteOffset != j.byteOffset)
          return !1;
        R = R.buffer, j = j.buffer;
      case z:
        return !(R.byteLength != j.byteLength || !ue(new ph(R), new ph(j)));
      case l:
      case f:
      case w:
        return Eh(+R, +j);
      case p:
        return R.name == j.name && R.message == j.message;
      case M:
      case X:
        return R == j + "";
      case m:
        var Ke = Se;
      case W:
        var Je = ne & i;
        if (Ke || (Ke = qt), R.size != j.size && !Je)
          return !1;
        var Le = xe.get(R);
        if (Le)
          return Le == j;
        ne |= s, xe.set(R, j);
        var Ct = _h(Ke(R), Ke(j), ne, Ae, ue, xe);
        return xe.delete(R), Ct;
      case oe:
        if (Vc)
          return Vc.call(R) == Vc.call(j);
    }
    return !1;
  }
  function X_(R, j, H, ne, Ae, ue) {
    var xe = H & i, Ke = wh(R), Je = Ke.length, Le = wh(j), Ct = Le.length;
    if (Je != Ct && !xe)
      return !1;
    for (var Bt = Je; Bt--; ) {
      var it = Ke[Bt];
      if (!(xe ? it in j : Tt.call(j, it)))
        return !1;
    }
    var jt = ue.get(R);
    if (jt && ue.get(j))
      return jt == j;
    var Ut = !0;
    ue.set(R, j), ue.set(j, R);
    for (var Mr = xe; ++Bt < Je; ) {
      it = Ke[Bt];
      var Er = R[it], $n = j[it];
      if (ne)
        var Rh = xe ? ne($n, Er, it, j, R, ue) : ne(Er, $n, it, R, j, ue);
      if (!(Rh === void 0 ? Er === $n || Ae(Er, $n, H, ne, ue) : Rh)) {
        Ut = !1;
        break;
      }
      Mr || (Mr = it == "constructor");
    }
    if (Ut && !Mr) {
      var _o = R.constructor, wo = j.constructor;
      _o != wo && "constructor" in R && "constructor" in j && !(typeof _o == "function" && _o instanceof _o && typeof wo == "function" && wo instanceof wo) && (Ut = !1);
    }
    return ue.delete(R), ue.delete(j), Ut;
  }
  function wh(R) {
    return G_(R, aw, Q_);
  }
  function vo(R, j) {
    var H = R.__data__;
    return ew(j) ? H[typeof j == "string" ? "string" : "hash"] : H.map;
  }
  function Wn(R, j) {
    var H = we(R, j);
    return z_(H) ? H : void 0;
  }
  function J_(R) {
    var j = Tt.call(R, mn), H = R[mn];
    try {
      R[mn] = void 0;
      var ne = !0;
    } catch {
    }
    var Ae = dh.call(R);
    return ne && (j ? R[mn] = H : delete R[mn]), Ae;
  }
  var Q_ = gh ? function(R) {
    return R == null ? [] : (R = Object(R), A(gh(R), function(j) {
      return mh.call(R, j);
    }));
  } : cw, Ur = Yi;
  (jc && Ur(new jc(new ArrayBuffer(1))) != K || Wi && Ur(new Wi()) != m || Uc && Ur(Uc.resolve()) != T || Mc && Ur(new Mc()) != W || xc && Ur(new xc()) != C) && (Ur = function(R) {
    var j = Yi(R), H = j == E ? R.constructor : void 0, ne = H ? vn(H) : "";
    if (ne)
      switch (ne) {
        case g_:
          return K;
        case y_:
          return m;
        case v_:
          return T;
        case $_:
          return W;
        case __:
          return C;
      }
    return j;
  });
  function Z_(R, j) {
    return j = j ?? o, !!j && (typeof R == "number" || h.test(R)) && R > -1 && R % 1 == 0 && R < j;
  }
  function ew(R) {
    var j = typeof R;
    return j == "string" || j == "number" || j == "symbol" || j == "boolean" ? R !== "__proto__" : R === null;
  }
  function tw(R) {
    return !!fh && fh in R;
  }
  function rw(R) {
    var j = R && R.constructor, H = typeof j == "function" && j.prototype || ht;
    return R === H;
  }
  function nw(R) {
    return dh.call(R);
  }
  function vn(R) {
    if (R != null) {
      try {
        return Fr.call(R);
      } catch {
      }
      try {
        return R + "";
      } catch {
      }
    }
    return "";
  }
  function Eh(R, j) {
    return R === j || R !== R && j !== j;
  }
  var iw = vh(/* @__PURE__ */ function() {
    return arguments;
  }()) ? vh : function(R) {
    return Xi(R) && Tt.call(R, "callee") && !mh.call(R, "callee");
  }, $o = Array.isArray;
  function sw(R) {
    return R != null && Sh(R.length) && !bh(R);
  }
  var qc = p_ || lw;
  function ow(R, j) {
    return $h(R, j);
  }
  function bh(R) {
    if (!Ph(R))
      return !1;
    var j = Yi(R);
    return j == d || j == $ || j == u || j == k;
  }
  function Sh(R) {
    return typeof R == "number" && R > -1 && R % 1 == 0 && R <= o;
  }
  function Ph(R) {
    var j = typeof R;
    return R != null && (j == "object" || j == "function");
  }
  function Xi(R) {
    return R != null && typeof R == "object";
  }
  var Th = I ? $e(I) : W_;
  function aw(R) {
    return sw(R) ? B_(R) : K_(R);
  }
  function cw() {
    return [];
  }
  function lw() {
    return !1;
  }
  e.exports = ow;
})(Ga, Ga.exports);
var tV = Ga.exports;
Object.defineProperty(uo, "__esModule", { value: !0 });
uo.DownloadedUpdateHelper = void 0;
uo.createTempUpdateFile = oV;
const rV = Ys, nV = fn, wg = tV, Sn = hn, Os = Me;
class iV {
  constructor(t) {
    this.cacheDir = t, this._file = null, this._packageFile = null, this.versionInfo = null, this.fileInfo = null, this._downloadedFileInfo = null;
  }
  get downloadedFileInfo() {
    return this._downloadedFileInfo;
  }
  get file() {
    return this._file;
  }
  get packageFile() {
    return this._packageFile;
  }
  get cacheDirForPendingUpdate() {
    return Os.join(this.cacheDir, "pending");
  }
  async validateDownloadedPath(t, r, n, i) {
    if (this.versionInfo != null && this.file === t && this.fileInfo != null)
      return wg(this.versionInfo, r) && wg(this.fileInfo.info, n.info) && await (0, Sn.pathExists)(t) ? t : null;
    const s = await this.getValidCachedUpdateFile(n, i);
    return s === null ? null : (i.info(`Update has already been downloaded to ${t}).`), this._file = s, s);
  }
  async setDownloadedFile(t, r, n, i, s, o) {
    this._file = t, this._packageFile = r, this.versionInfo = n, this.fileInfo = i, this._downloadedFileInfo = {
      fileName: s,
      sha512: i.info.sha512,
      isAdminRightsRequired: i.info.isAdminRightsRequired === !0
    }, o && await (0, Sn.outputJson)(this.getUpdateInfoFile(), this._downloadedFileInfo);
  }
  async clear() {
    this._file = null, this._packageFile = null, this.versionInfo = null, this.fileInfo = null, await this.cleanCacheDirForPendingUpdate();
  }
  async cleanCacheDirForPendingUpdate() {
    try {
      await (0, Sn.emptyDir)(this.cacheDirForPendingUpdate);
    } catch {
    }
  }
  /**
   * Returns "update-info.json" which is created in the update cache directory's "pending" subfolder after the first update is downloaded.  If the update file does not exist then the cache is cleared and recreated.  If the update file exists then its properties are validated.
   * @param fileInfo
   * @param logger
   */
  async getValidCachedUpdateFile(t, r) {
    const n = this.getUpdateInfoFile();
    if (!await (0, Sn.pathExists)(n))
      return null;
    let s;
    try {
      s = await (0, Sn.readJson)(n);
    } catch (u) {
      let l = "No cached update info available";
      return u.code !== "ENOENT" && (await this.cleanCacheDirForPendingUpdate(), l += ` (error on read: ${u.message})`), r.info(l), null;
    }
    if (!((s == null ? void 0 : s.fileName) !== null))
      return r.warn("Cached update info is corrupted: no fileName, directory for cached update will be cleaned"), await this.cleanCacheDirForPendingUpdate(), null;
    if (t.info.sha512 !== s.sha512)
      return r.info(`Cached update sha512 checksum doesn't match the latest available update. New update must be downloaded. Cached: ${s.sha512}, expected: ${t.info.sha512}. Directory for cached update will be cleaned`), await this.cleanCacheDirForPendingUpdate(), null;
    const a = Os.join(this.cacheDirForPendingUpdate, s.fileName);
    if (!await (0, Sn.pathExists)(a))
      return r.info("Cached update file doesn't exist"), null;
    const c = await sV(a);
    return t.info.sha512 !== c ? (r.warn(`Sha512 checksum doesn't match the latest available update. New update must be downloaded. Cached: ${c}, expected: ${t.info.sha512}`), await this.cleanCacheDirForPendingUpdate(), null) : (this._downloadedFileInfo = s, a);
  }
  getUpdateInfoFile() {
    return Os.join(this.cacheDirForPendingUpdate, "update-info.json");
  }
}
uo.DownloadedUpdateHelper = iV;
function sV(e, t = "sha512", r = "base64", n) {
  return new Promise((i, s) => {
    const o = (0, rV.createHash)(t);
    o.on("error", s).setEncoding(r), (0, nV.createReadStream)(e, {
      ...n,
      highWaterMark: 1024 * 1024
      /* better to use more memory but hash faster */
    }).on("error", s).on("end", () => {
      o.end(), i(o.read());
    }).pipe(o, { end: !1 });
  });
}
async function oV(e, t, r) {
  let n = 0, i = Os.join(t, e);
  for (let s = 0; s < 3; s++)
    try {
      return await (0, Sn.unlink)(i), i;
    } catch (o) {
      if (o.code === "ENOENT")
        return i;
      r.warn(`Error on remove temp update file: ${o}`), i = Os.join(t, `${n++}-${e}`);
    }
  return i;
}
var Rc = {}, sh = {};
Object.defineProperty(sh, "__esModule", { value: !0 });
sh.getAppCacheDir = cV;
const Al = Me, aV = Wa;
function cV() {
  const e = (0, aV.homedir)();
  let t;
  return process.platform === "win32" ? t = process.env.LOCALAPPDATA || Al.join(e, "AppData", "Local") : process.platform === "darwin" ? t = Al.join(e, "Library", "Caches") : t = process.env.XDG_CACHE_HOME || Al.join(e, ".cache"), t;
}
Object.defineProperty(Rc, "__esModule", { value: !0 });
Rc.ElectronAppAdapter = void 0;
const Eg = Me, lV = sh;
class uV {
  constructor(t = Cr.app) {
    this.app = t;
  }
  whenReady() {
    return this.app.whenReady();
  }
  get version() {
    return this.app.getVersion();
  }
  get name() {
    return this.app.getName();
  }
  get isPackaged() {
    return this.app.isPackaged === !0;
  }
  get appUpdateConfigPath() {
    return this.isPackaged ? Eg.join(process.resourcesPath, "app-update.yml") : Eg.join(this.app.getAppPath(), "dev-app-update.yml");
  }
  get userDataPath() {
    return this.app.getPath("userData");
  }
  get baseCachePath() {
    return (0, lV.getAppCacheDir)();
  }
  quit() {
    this.app.quit();
  }
  relaunch() {
    this.app.relaunch();
  }
  onQuit(t) {
    this.app.once("quit", (r, n) => t(n));
  }
}
Rc.ElectronAppAdapter = uV;
var J$ = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.ElectronHttpExecutor = e.NET_SESSION_NAME = void 0, e.getNetSession = r;
  const t = We;
  e.NET_SESSION_NAME = "electron-updater";
  function r() {
    return Cr.session.fromPartition(e.NET_SESSION_NAME, {
      cache: !1
    });
  }
  class n extends t.HttpExecutor {
    constructor(s) {
      super(), this.proxyLoginCallback = s, this.cachedSession = null;
    }
    async download(s, o, a) {
      return await a.cancellationToken.createPromise((c, u, l) => {
        const f = {
          headers: a.headers || void 0,
          redirect: "manual"
        };
        (0, t.configureRequestUrl)(s, f), (0, t.configureRequestOptions)(f), this.doDownload(f, {
          destination: o,
          options: a,
          onCancel: l,
          callback: (p) => {
            p == null ? c(o) : u(p);
          },
          responseHandler: null
        }, 0);
      });
    }
    createRequest(s, o) {
      s.headers && s.headers.Host && (s.host = s.headers.Host, delete s.headers.Host), this.cachedSession == null && (this.cachedSession = r());
      const a = Cr.net.request({
        ...s,
        session: this.cachedSession
      });
      return a.on("response", o), this.proxyLoginCallback != null && a.on("login", this.proxyLoginCallback), a;
    }
    addRedirectHandlers(s, o, a, c, u) {
      s.on("redirect", (l, f, p) => {
        s.abort(), c > this.maxRedirects ? a(this.createMaxRedirectError()) : u(t.HttpExecutor.prepareRedirectUrlOptions(p, o));
      });
    }
  }
  e.ElectronHttpExecutor = n;
})(J$);
var fo = {}, cr = {};
Object.defineProperty(cr, "__esModule", { value: !0 });
cr.newBaseUrl = fV;
cr.newUrlFromBase = dV;
cr.getChannelFilename = hV;
const Q$ = dn;
function fV(e) {
  const t = new Q$.URL(e);
  return t.pathname.endsWith("/") || (t.pathname += "/"), t;
}
function dV(e, t, r = !1) {
  const n = new Q$.URL(e, t), i = t.search;
  return i != null && i.length !== 0 ? n.search = i : r && (n.search = `noCache=${Date.now().toString(32)}`), n;
}
function hV(e) {
  return `${e}.yml`;
}
var Ge = {}, pV = "[object Symbol]", Z$ = /[\\^$.*+?()[\]{}|]/g, mV = RegExp(Z$.source), gV = typeof vt == "object" && vt && vt.Object === Object && vt, yV = typeof self == "object" && self && self.Object === Object && self, vV = gV || yV || Function("return this")(), $V = Object.prototype, _V = $V.toString, bg = vV.Symbol, Sg = bg ? bg.prototype : void 0, Pg = Sg ? Sg.toString : void 0;
function wV(e) {
  if (typeof e == "string")
    return e;
  if (bV(e))
    return Pg ? Pg.call(e) : "";
  var t = e + "";
  return t == "0" && 1 / e == -1 / 0 ? "-0" : t;
}
function EV(e) {
  return !!e && typeof e == "object";
}
function bV(e) {
  return typeof e == "symbol" || EV(e) && _V.call(e) == pV;
}
function SV(e) {
  return e == null ? "" : wV(e);
}
function PV(e) {
  return e = SV(e), e && mV.test(e) ? e.replace(Z$, "\\$&") : e;
}
var e_ = PV;
Object.defineProperty(Ge, "__esModule", { value: !0 });
Ge.Provider = void 0;
Ge.findFile = AV;
Ge.parseUpdateInfo = IV;
Ge.getFileList = t_;
Ge.resolveFiles = CV;
const ln = We, TV = nt, RV = dn, Ha = cr, NV = e_;
class OV {
  constructor(t) {
    this.runtimeOptions = t, this.requestHeaders = null, this.executor = t.executor;
  }
  // By default, the blockmap file is in the same directory as the main file
  // But some providers may have a different blockmap file, so we need to override this method
  getBlockMapFiles(t, r, n, i = null) {
    const s = (0, Ha.newUrlFromBase)(`${t.pathname}.blockmap`, t);
    return [(0, Ha.newUrlFromBase)(`${t.pathname.replace(new RegExp(NV(n), "g"), r)}.blockmap`, i ? new RV.URL(i) : t), s];
  }
  get isUseMultipleRangeRequest() {
    return this.runtimeOptions.isUseMultipleRangeRequest !== !1;
  }
  getChannelFilePrefix() {
    if (this.runtimeOptions.platform === "linux") {
      const t = process.env.TEST_UPDATER_ARCH || process.arch;
      return "-linux" + (t === "x64" ? "" : `-${t}`);
    } else
      return this.runtimeOptions.platform === "darwin" ? "-mac" : "";
  }
  // due to historical reasons for windows we use channel name without platform specifier
  getDefaultChannelName() {
    return this.getCustomChannelName("latest");
  }
  getCustomChannelName(t) {
    return `${t}${this.getChannelFilePrefix()}`;
  }
  get fileExtraDownloadHeaders() {
    return null;
  }
  setRequestHeaders(t) {
    this.requestHeaders = t;
  }
  /**
   * Method to perform API request only to resolve update info, but not to download update.
   */
  httpRequest(t, r, n) {
    return this.executor.request(this.createRequestOptions(t, r), n);
  }
  createRequestOptions(t, r) {
    const n = {};
    return this.requestHeaders == null ? r != null && (n.headers = r) : n.headers = r == null ? this.requestHeaders : { ...this.requestHeaders, ...r }, (0, ln.configureRequestUrl)(t, n), n;
  }
}
Ge.Provider = OV;
function AV(e, t, r) {
  var n;
  if (e.length === 0)
    throw (0, ln.newError)("No files provided", "ERR_UPDATER_NO_FILES_PROVIDED");
  const i = e.filter((o) => o.url.pathname.toLowerCase().endsWith(`.${t.toLowerCase()}`)), s = (n = i.find((o) => [o.url.pathname, o.info.url].some((a) => a.includes(process.arch)))) !== null && n !== void 0 ? n : i.shift();
  return s || (r == null ? e[0] : e.find((o) => !r.some((a) => o.url.pathname.toLowerCase().endsWith(`.${a.toLowerCase()}`))));
}
function IV(e, t, r) {
  if (e == null)
    throw (0, ln.newError)(`Cannot parse update info from ${t} in the latest release artifacts (${r}): rawData: null`, "ERR_UPDATER_INVALID_UPDATE_INFO");
  let n;
  try {
    n = (0, TV.load)(e);
  } catch (i) {
    throw (0, ln.newError)(`Cannot parse update info from ${t} in the latest release artifacts (${r}): ${i.stack || i.message}, rawData: ${e}`, "ERR_UPDATER_INVALID_UPDATE_INFO");
  }
  return n;
}
function t_(e) {
  const t = e.files;
  if (t != null && t.length > 0)
    return t;
  if (e.path != null)
    return [
      {
        url: e.path,
        sha2: e.sha2,
        sha512: e.sha512
      }
    ];
  throw (0, ln.newError)(`No files provided: ${(0, ln.safeStringifyJson)(e)}`, "ERR_UPDATER_NO_FILES_PROVIDED");
}
function CV(e, t, r = (n) => n) {
  const i = t_(e).map((a) => {
    if (a.sha2 == null && a.sha512 == null)
      throw (0, ln.newError)(`Update info doesn't contain nor sha256 neither sha512 checksum: ${(0, ln.safeStringifyJson)(a)}`, "ERR_UPDATER_NO_CHECKSUM");
    return {
      url: (0, Ha.newUrlFromBase)(r(a.url), t),
      info: a
    };
  }), s = e.packages, o = s == null ? null : s[process.arch] || s.ia32;
  return o != null && (i[0].packageInfo = {
    ...o,
    path: (0, Ha.newUrlFromBase)(r(o.path), t).href
  }), i;
}
Object.defineProperty(fo, "__esModule", { value: !0 });
fo.GenericProvider = void 0;
const Tg = We, Il = cr, Cl = Ge;
class DV extends Cl.Provider {
  constructor(t, r, n) {
    super(n), this.configuration = t, this.updater = r, this.baseUrl = (0, Il.newBaseUrl)(this.configuration.url);
  }
  get channel() {
    const t = this.updater.channel || this.configuration.channel;
    return t == null ? this.getDefaultChannelName() : this.getCustomChannelName(t);
  }
  async getLatestVersion() {
    const t = (0, Il.getChannelFilename)(this.channel), r = (0, Il.newUrlFromBase)(t, this.baseUrl, this.updater.isAddNoCacheQuery);
    for (let n = 0; ; n++)
      try {
        return (0, Cl.parseUpdateInfo)(await this.httpRequest(r), t, r);
      } catch (i) {
        if (i instanceof Tg.HttpError && i.statusCode === 404)
          throw (0, Tg.newError)(`Cannot find channel "${t}" update info: ${i.stack || i.message}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND");
        if (i.code === "ECONNREFUSED" && n < 3) {
          await new Promise((s, o) => {
            try {
              setTimeout(s, 1e3 * n);
            } catch (a) {
              o(a);
            }
          });
          continue;
        }
        throw i;
      }
  }
  resolveFiles(t) {
    return (0, Cl.resolveFiles)(t, this.baseUrl);
  }
}
fo.GenericProvider = DV;
var Nc = {}, Oc = {};
Object.defineProperty(Oc, "__esModule", { value: !0 });
Oc.BitbucketProvider = void 0;
const Rg = We, Dl = cr, kl = Ge;
class kV extends kl.Provider {
  constructor(t, r, n) {
    super({
      ...n,
      isUseMultipleRangeRequest: !1
    }), this.configuration = t, this.updater = r;
    const { owner: i, slug: s } = t;
    this.baseUrl = (0, Dl.newBaseUrl)(`https://api.bitbucket.org/2.0/repositories/${i}/${s}/downloads`);
  }
  get channel() {
    return this.updater.channel || this.configuration.channel || "latest";
  }
  async getLatestVersion() {
    const t = new Rg.CancellationToken(), r = (0, Dl.getChannelFilename)(this.getCustomChannelName(this.channel)), n = (0, Dl.newUrlFromBase)(r, this.baseUrl, this.updater.isAddNoCacheQuery);
    try {
      const i = await this.httpRequest(n, void 0, t);
      return (0, kl.parseUpdateInfo)(i, r, n);
    } catch (i) {
      throw (0, Rg.newError)(`Unable to find latest version on ${this.toString()}, please ensure release exists: ${i.stack || i.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
    }
  }
  resolveFiles(t) {
    return (0, kl.resolveFiles)(t, this.baseUrl);
  }
  toString() {
    const { owner: t, slug: r } = this.configuration;
    return `Bitbucket (owner: ${t}, slug: ${r}, channel: ${this.channel})`;
  }
}
Oc.BitbucketProvider = kV;
var un = {};
Object.defineProperty(un, "__esModule", { value: !0 });
un.GitHubProvider = un.BaseGitHubProvider = void 0;
un.computeReleaseNotes = n_;
const Rr = We, Dn = X$, LV = dn, yi = cr, Tu = Ge, Ll = /\/tag\/([^/]+)$/;
class r_ extends Tu.Provider {
  constructor(t, r, n) {
    super({
      ...n,
      /* because GitHib uses S3 */
      isUseMultipleRangeRequest: !1
    }), this.options = t, this.baseUrl = (0, yi.newBaseUrl)((0, Rr.githubUrl)(t, r));
    const i = r === "github.com" ? "api.github.com" : r;
    this.baseApiUrl = (0, yi.newBaseUrl)((0, Rr.githubUrl)(t, i));
  }
  computeGithubBasePath(t) {
    const r = this.options.host;
    return r && !["github.com", "api.github.com"].includes(r) ? `/api/v3${t}` : t;
  }
}
un.BaseGitHubProvider = r_;
class FV extends r_ {
  constructor(t, r, n) {
    super(t, "github.com", n), this.options = t, this.updater = r;
  }
  get channel() {
    const t = this.updater.channel || this.options.channel;
    return t == null ? this.getDefaultChannelName() : this.getCustomChannelName(t);
  }
  async getLatestVersion() {
    var t, r, n, i, s;
    const o = new Rr.CancellationToken(), a = await this.httpRequest((0, yi.newUrlFromBase)(`${this.basePath}.atom`, this.baseUrl), {
      accept: "application/xml, application/atom+xml, text/xml, */*"
    }, o), c = (0, Rr.parseXml)(a);
    let u = c.element("entry", !1, "No published versions on GitHub"), l = null;
    try {
      if (this.updater.allowPrerelease) {
        const w = ((t = this.updater) === null || t === void 0 ? void 0 : t.channel) || ((r = Dn.prerelease(this.updater.currentVersion)) === null || r === void 0 ? void 0 : r[0]) || null;
        if (w === null)
          l = Ll.exec(u.element("link").attribute("href"))[1];
        else
          for (const g of c.getElements("entry")) {
            const E = Ll.exec(g.element("link").attribute("href"));
            if (E === null)
              continue;
            const T = E[1], k = ((n = Dn.prerelease(T)) === null || n === void 0 ? void 0 : n[0]) || null, M = !w || ["alpha", "beta"].includes(w), W = k !== null && !["alpha", "beta"].includes(String(k));
            if (M && !W && !(w === "beta" && k === "alpha")) {
              l = T;
              break;
            }
            if (k && k === w) {
              l = T;
              break;
            }
          }
      } else {
        l = await this.getLatestTagName(o);
        for (const w of c.getElements("entry"))
          if (Ll.exec(w.element("link").attribute("href"))[1] === l) {
            u = w;
            break;
          }
      }
    } catch (w) {
      throw (0, Rr.newError)(`Cannot parse releases feed: ${w.stack || w.message},
XML:
${a}`, "ERR_UPDATER_INVALID_RELEASE_FEED");
    }
    if (l == null)
      throw (0, Rr.newError)("No published versions on GitHub", "ERR_UPDATER_NO_PUBLISHED_VERSIONS");
    let f, p = "", d = "";
    const $ = async (w) => {
      p = (0, yi.getChannelFilename)(w), d = (0, yi.newUrlFromBase)(this.getBaseDownloadPath(String(l), p), this.baseUrl);
      const g = this.createRequestOptions(d);
      try {
        return await this.executor.request(g, o);
      } catch (E) {
        throw E instanceof Rr.HttpError && E.statusCode === 404 ? (0, Rr.newError)(`Cannot find ${p} in the latest release artifacts (${d}): ${E.stack || E.message}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND") : E;
      }
    };
    try {
      let w = this.channel;
      this.updater.allowPrerelease && (!((i = Dn.prerelease(l)) === null || i === void 0) && i[0]) && (w = this.getCustomChannelName(String((s = Dn.prerelease(l)) === null || s === void 0 ? void 0 : s[0]))), f = await $(w);
    } catch (w) {
      if (this.updater.allowPrerelease)
        f = await $(this.getDefaultChannelName());
      else
        throw w;
    }
    const m = (0, Tu.parseUpdateInfo)(f, p, d);
    return m.releaseName == null && (m.releaseName = u.elementValueOrEmpty("title")), m.releaseNotes == null && (m.releaseNotes = n_(this.updater.currentVersion, this.updater.fullChangelog, c, u)), {
      tag: l,
      ...m
    };
  }
  async getLatestTagName(t) {
    const r = this.options, n = r.host == null || r.host === "github.com" ? (0, yi.newUrlFromBase)(`${this.basePath}/latest`, this.baseUrl) : new LV.URL(`${this.computeGithubBasePath(`/repos/${r.owner}/${r.repo}/releases`)}/latest`, this.baseApiUrl);
    try {
      const i = await this.httpRequest(n, { Accept: "application/json" }, t);
      return i == null ? null : JSON.parse(i).tag_name;
    } catch (i) {
      throw (0, Rr.newError)(`Unable to find latest version on GitHub (${n}), please ensure a production release exists: ${i.stack || i.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
    }
  }
  get basePath() {
    return `/${this.options.owner}/${this.options.repo}/releases`;
  }
  resolveFiles(t) {
    return (0, Tu.resolveFiles)(t, this.baseUrl, (r) => this.getBaseDownloadPath(t.tag, r.replace(/ /g, "-")));
  }
  getBaseDownloadPath(t, r) {
    return `${this.basePath}/download/${t}/${r}`;
  }
}
un.GitHubProvider = FV;
function Ng(e) {
  const t = e.elementValueOrEmpty("content");
  return t === "No content." ? "" : t;
}
function n_(e, t, r, n) {
  if (!t)
    return Ng(n);
  const i = [];
  for (const s of r.getElements("entry")) {
    const o = /\/tag\/v?([^/]+)$/.exec(s.element("link").attribute("href"))[1];
    Dn.valid(o) && Dn.lt(e, o) && i.push({
      version: o,
      note: Ng(s)
    });
  }
  return i.sort((s, o) => Dn.rcompare(s.version, o.version));
}
var Ac = {};
Object.defineProperty(Ac, "__esModule", { value: !0 });
Ac.GitLabProvider = void 0;
const pt = We, Fl = dn, jV = e_, ea = cr, jl = Ge;
class UV extends jl.Provider {
  /**
   * Normalizes filenames by replacing spaces and underscores with dashes.
   *
   * This is a workaround to handle filename formatting differences between tools:
   * - electron-builder formats filenames like "test file.txt" as "test-file.txt"
   * - GitLab may provide asset URLs using underscores, such as "test_file.txt"
   *
   * Because of this mismatch, we can't reliably extract the correct filename from
   * the asset path without normalization. This function ensures consistent matching
   * across different filename formats by converting all spaces and underscores to dashes.
   *
   * @param filename The filename to normalize
   * @returns The normalized filename with spaces and underscores replaced by dashes
   */
  normalizeFilename(t) {
    return t.replace(/ |_/g, "-");
  }
  constructor(t, r, n) {
    super({
      ...n,
      // GitLab might not support multiple range requests efficiently
      isUseMultipleRangeRequest: !1
    }), this.options = t, this.updater = r, this.cachedLatestVersion = null;
    const s = t.host || "gitlab.com";
    this.baseApiUrl = (0, ea.newBaseUrl)(`https://${s}/api/v4`);
  }
  get channel() {
    const t = this.updater.channel || this.options.channel;
    return t == null ? this.getDefaultChannelName() : this.getCustomChannelName(t);
  }
  async getLatestVersion() {
    const t = new pt.CancellationToken(), r = (0, ea.newUrlFromBase)(`projects/${this.options.projectId}/releases/permalink/latest`, this.baseApiUrl);
    let n;
    try {
      const p = { "Content-Type": "application/json", ...this.setAuthHeaderForToken(this.options.token || null) }, d = await this.httpRequest(r, p, t);
      if (!d)
        throw (0, pt.newError)("No latest release found", "ERR_UPDATER_NO_PUBLISHED_VERSIONS");
      n = JSON.parse(d);
    } catch (p) {
      throw (0, pt.newError)(`Unable to find latest release on GitLab (${r}): ${p.stack || p.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
    }
    const i = n.tag_name;
    let s = null, o = "", a = null;
    const c = async (p) => {
      o = (0, ea.getChannelFilename)(p);
      const d = n.assets.links.find((m) => m.name === o);
      if (!d)
        throw (0, pt.newError)(`Cannot find ${o} in the latest release assets`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND");
      a = new Fl.URL(d.direct_asset_url);
      const $ = this.options.token ? { "PRIVATE-TOKEN": this.options.token } : void 0;
      try {
        const m = await this.httpRequest(a, $, t);
        if (!m)
          throw (0, pt.newError)(`Empty response from ${a}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND");
        return m;
      } catch (m) {
        throw m instanceof pt.HttpError && m.statusCode === 404 ? (0, pt.newError)(`Cannot find ${o} in the latest release artifacts (${a}): ${m.stack || m.message}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND") : m;
      }
    };
    try {
      s = await c(this.channel);
    } catch (p) {
      if (this.channel !== this.getDefaultChannelName())
        s = await c(this.getDefaultChannelName());
      else
        throw p;
    }
    if (!s)
      throw (0, pt.newError)(`Unable to parse channel data from ${o}`, "ERR_UPDATER_INVALID_UPDATE_INFO");
    const u = (0, jl.parseUpdateInfo)(s, o, a);
    u.releaseName == null && (u.releaseName = n.name), u.releaseNotes == null && (u.releaseNotes = n.description || null);
    const l = /* @__PURE__ */ new Map();
    for (const p of n.assets.links)
      l.set(this.normalizeFilename(p.name), p.direct_asset_url);
    const f = {
      tag: i,
      assets: l,
      ...u
    };
    return this.cachedLatestVersion = f, f;
  }
  /**
   * Utility function to convert GitlabReleaseAsset to Map<string, string>
   * Maps asset names to their download URLs
   */
  convertAssetsToMap(t) {
    const r = /* @__PURE__ */ new Map();
    for (const n of t.links)
      r.set(this.normalizeFilename(n.name), n.direct_asset_url);
    return r;
  }
  /**
   * Find blockmap file URL in assets map for a specific filename
   */
  findBlockMapInAssets(t, r) {
    const n = [`${r}.blockmap`, `${this.normalizeFilename(r)}.blockmap`];
    for (const i of n) {
      const s = t.get(i);
      if (s)
        return new Fl.URL(s);
    }
    return null;
  }
  async fetchReleaseInfoByVersion(t) {
    const r = new pt.CancellationToken(), n = [`v${t}`, t];
    for (const i of n) {
      const s = (0, ea.newUrlFromBase)(`projects/${this.options.projectId}/releases/${encodeURIComponent(i)}`, this.baseApiUrl);
      try {
        const o = { "Content-Type": "application/json", ...this.setAuthHeaderForToken(this.options.token || null) }, a = await this.httpRequest(s, o, r);
        if (a)
          return JSON.parse(a);
      } catch (o) {
        if (o instanceof pt.HttpError && o.statusCode === 404)
          continue;
        throw (0, pt.newError)(`Unable to find release ${i} on GitLab (${s}): ${o.stack || o.message}`, "ERR_UPDATER_RELEASE_NOT_FOUND");
      }
    }
    throw (0, pt.newError)(`Unable to find release with version ${t} (tried: ${n.join(", ")}) on GitLab`, "ERR_UPDATER_RELEASE_NOT_FOUND");
  }
  setAuthHeaderForToken(t) {
    const r = {};
    return t != null && (t.startsWith("Bearer") ? r.authorization = t : r["PRIVATE-TOKEN"] = t), r;
  }
  /**
   * Get version info for blockmap files, using cache when possible
   */
  async getVersionInfoForBlockMap(t) {
    if (this.cachedLatestVersion && this.cachedLatestVersion.version === t)
      return this.cachedLatestVersion.assets;
    const r = await this.fetchReleaseInfoByVersion(t);
    return r && r.assets ? this.convertAssetsToMap(r.assets) : null;
  }
  /**
   * Find blockmap URLs from version assets
   */
  async findBlockMapUrlsFromAssets(t, r, n) {
    let i = null, s = null;
    const o = await this.getVersionInfoForBlockMap(r);
    o && (i = this.findBlockMapInAssets(o, n));
    const a = await this.getVersionInfoForBlockMap(t);
    if (a) {
      const c = n.replace(new RegExp(jV(r), "g"), t);
      s = this.findBlockMapInAssets(a, c);
    }
    return [s, i];
  }
  async getBlockMapFiles(t, r, n, i = null) {
    if (this.options.uploadTarget === "project_upload") {
      const s = t.pathname.split("/").pop() || "", [o, a] = await this.findBlockMapUrlsFromAssets(r, n, s);
      if (!a)
        throw (0, pt.newError)(`Cannot find blockmap file for ${n} in GitLab assets`, "ERR_UPDATER_BLOCKMAP_FILE_NOT_FOUND");
      if (!o)
        throw (0, pt.newError)(`Cannot find blockmap file for ${r} in GitLab assets`, "ERR_UPDATER_BLOCKMAP_FILE_NOT_FOUND");
      return [o, a];
    } else
      return super.getBlockMapFiles(t, r, n, i);
  }
  resolveFiles(t) {
    return (0, jl.getFileList)(t).map((r) => {
      const i = [
        r.url,
        // Original filename
        this.normalizeFilename(r.url)
        // Normalized filename (spaces/underscores → dashes)
      ].find((o) => t.assets.has(o)), s = i ? t.assets.get(i) : void 0;
      if (!s)
        throw (0, pt.newError)(`Cannot find asset "${r.url}" in GitLab release assets. Available assets: ${Array.from(t.assets.keys()).join(", ")}`, "ERR_UPDATER_ASSET_NOT_FOUND");
      return {
        url: new Fl.URL(s),
        info: r
      };
    });
  }
  toString() {
    return `GitLab (projectId: ${this.options.projectId}, channel: ${this.channel})`;
  }
}
Ac.GitLabProvider = UV;
var Ic = {};
Object.defineProperty(Ic, "__esModule", { value: !0 });
Ic.KeygenProvider = void 0;
const Og = We, Ul = cr, Ml = Ge;
class MV extends Ml.Provider {
  constructor(t, r, n) {
    super({
      ...n,
      isUseMultipleRangeRequest: !1
    }), this.configuration = t, this.updater = r, this.defaultHostname = "api.keygen.sh";
    const i = this.configuration.host || this.defaultHostname;
    this.baseUrl = (0, Ul.newBaseUrl)(`https://${i}/v1/accounts/${this.configuration.account}/artifacts?product=${this.configuration.product}`);
  }
  get channel() {
    return this.updater.channel || this.configuration.channel || "stable";
  }
  async getLatestVersion() {
    const t = new Og.CancellationToken(), r = (0, Ul.getChannelFilename)(this.getCustomChannelName(this.channel)), n = (0, Ul.newUrlFromBase)(r, this.baseUrl, this.updater.isAddNoCacheQuery);
    try {
      const i = await this.httpRequest(n, {
        Accept: "application/vnd.api+json",
        "Keygen-Version": "1.1"
      }, t);
      return (0, Ml.parseUpdateInfo)(i, r, n);
    } catch (i) {
      throw (0, Og.newError)(`Unable to find latest version on ${this.toString()}, please ensure release exists: ${i.stack || i.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
    }
  }
  resolveFiles(t) {
    return (0, Ml.resolveFiles)(t, this.baseUrl);
  }
  toString() {
    const { account: t, product: r, platform: n } = this.configuration;
    return `Keygen (account: ${t}, product: ${r}, platform: ${n}, channel: ${this.channel})`;
  }
}
Ic.KeygenProvider = MV;
var Cc = {};
Object.defineProperty(Cc, "__esModule", { value: !0 });
Cc.PrivateGitHubProvider = void 0;
const ri = We, xV = nt, VV = Me, Ag = dn, Ig = cr, qV = un, BV = Ge;
class GV extends qV.BaseGitHubProvider {
  constructor(t, r, n, i) {
    super(t, "api.github.com", i), this.updater = r, this.token = n;
  }
  createRequestOptions(t, r) {
    const n = super.createRequestOptions(t, r);
    return n.redirect = "manual", n;
  }
  async getLatestVersion() {
    const t = new ri.CancellationToken(), r = (0, Ig.getChannelFilename)(this.getDefaultChannelName()), n = await this.getLatestVersionInfo(t), i = n.assets.find((a) => a.name === r);
    if (i == null)
      throw (0, ri.newError)(`Cannot find ${r} in the release ${n.html_url || n.name}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND");
    const s = new Ag.URL(i.url);
    let o;
    try {
      o = (0, xV.load)(await this.httpRequest(s, this.configureHeaders("application/octet-stream"), t));
    } catch (a) {
      throw a instanceof ri.HttpError && a.statusCode === 404 ? (0, ri.newError)(`Cannot find ${r} in the latest release artifacts (${s}): ${a.stack || a.message}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND") : a;
    }
    return o.assets = n.assets, o;
  }
  get fileExtraDownloadHeaders() {
    return this.configureHeaders("application/octet-stream");
  }
  configureHeaders(t) {
    return {
      accept: t,
      authorization: `token ${this.token}`
    };
  }
  async getLatestVersionInfo(t) {
    const r = this.updater.allowPrerelease;
    let n = this.basePath;
    r || (n = `${n}/latest`);
    const i = (0, Ig.newUrlFromBase)(n, this.baseUrl);
    try {
      const s = JSON.parse(await this.httpRequest(i, this.configureHeaders("application/vnd.github.v3+json"), t));
      return r ? s.find((o) => o.prerelease) || s[0] : s;
    } catch (s) {
      throw (0, ri.newError)(`Unable to find latest version on GitHub (${i}), please ensure a production release exists: ${s.stack || s.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
    }
  }
  get basePath() {
    return this.computeGithubBasePath(`/repos/${this.options.owner}/${this.options.repo}/releases`);
  }
  resolveFiles(t) {
    return (0, BV.getFileList)(t).map((r) => {
      const n = VV.posix.basename(r.url).replace(/ /g, "-"), i = t.assets.find((s) => s != null && s.name === n);
      if (i == null)
        throw (0, ri.newError)(`Cannot find asset "${n}" in: ${JSON.stringify(t.assets, null, 2)}`, "ERR_UPDATER_ASSET_NOT_FOUND");
      return {
        url: new Ag.URL(i.url),
        info: r
      };
    });
  }
}
Cc.PrivateGitHubProvider = GV;
Object.defineProperty(Nc, "__esModule", { value: !0 });
Nc.isUrlProbablySupportMultiRangeRequests = i_;
Nc.createClient = XV;
const ta = We, HV = Oc, Cg = fo, zV = un, WV = Ac, KV = Ic, YV = Cc;
function i_(e) {
  return !e.includes("s3.amazonaws.com");
}
function XV(e, t, r) {
  if (typeof e == "string")
    throw (0, ta.newError)("Please pass PublishConfiguration object", "ERR_UPDATER_INVALID_PROVIDER_CONFIGURATION");
  const n = e.provider;
  switch (n) {
    case "github": {
      const i = e, s = (i.private ? process.env.GH_TOKEN || process.env.GITHUB_TOKEN : null) || i.token;
      return s == null ? new zV.GitHubProvider(i, t, r) : new YV.PrivateGitHubProvider(i, t, s, r);
    }
    case "bitbucket":
      return new HV.BitbucketProvider(e, t, r);
    case "gitlab":
      return new WV.GitLabProvider(e, t, r);
    case "keygen":
      return new KV.KeygenProvider(e, t, r);
    case "s3":
    case "spaces":
      return new Cg.GenericProvider({
        provider: "generic",
        url: (0, ta.getS3LikeProviderBaseUrl)(e),
        channel: e.channel || null
      }, t, {
        ...r,
        // https://github.com/minio/minio/issues/5285#issuecomment-350428955
        isUseMultipleRangeRequest: !1
      });
    case "generic": {
      const i = e;
      return new Cg.GenericProvider(i, t, {
        ...r,
        isUseMultipleRangeRequest: i.useMultipleRangeRequest !== !1 && i_(i.url)
      });
    }
    case "custom": {
      const i = e, s = i.updateProvider;
      if (!s)
        throw (0, ta.newError)("Custom provider not specified", "ERR_UPDATER_INVALID_PROVIDER_CONFIGURATION");
      return new s(i, t, r);
    }
    default:
      throw (0, ta.newError)(`Unsupported provider: ${n}`, "ERR_UPDATER_UNSUPPORTED_PROVIDER");
  }
}
var Dc = {}, ho = {}, Hi = {}, zn = {};
Object.defineProperty(zn, "__esModule", { value: !0 });
zn.OperationKind = void 0;
zn.computeOperations = JV;
var kn;
(function(e) {
  e[e.COPY = 0] = "COPY", e[e.DOWNLOAD = 1] = "DOWNLOAD";
})(kn || (zn.OperationKind = kn = {}));
function JV(e, t, r) {
  const n = kg(e.files), i = kg(t.files);
  let s = null;
  const o = t.files[0], a = [], c = o.name, u = n.get(c);
  if (u == null)
    throw new Error(`no file ${c} in old blockmap`);
  const l = i.get(c);
  let f = 0;
  const { checksumToOffset: p, checksumToOldSize: d } = ZV(n.get(c), u.offset, r);
  let $ = o.offset;
  for (let m = 0; m < l.checksums.length; $ += l.sizes[m], m++) {
    const w = l.sizes[m], g = l.checksums[m];
    let E = p.get(g);
    E != null && d.get(g) !== w && (r.warn(`Checksum ("${g}") matches, but size differs (old: ${d.get(g)}, new: ${w})`), E = void 0), E === void 0 ? (f++, s != null && s.kind === kn.DOWNLOAD && s.end === $ ? s.end += w : (s = {
      kind: kn.DOWNLOAD,
      start: $,
      end: $ + w
      // oldBlocks: null,
    }, Dg(s, a, g, m))) : s != null && s.kind === kn.COPY && s.end === E ? s.end += w : (s = {
      kind: kn.COPY,
      start: E,
      end: E + w
      // oldBlocks: [checksum]
    }, Dg(s, a, g, m));
  }
  return f > 0 && r.info(`File${o.name === "file" ? "" : " " + o.name} has ${f} changed blocks`), a;
}
const QV = process.env.DIFFERENTIAL_DOWNLOAD_PLAN_BUILDER_VALIDATE_RANGES === "true";
function Dg(e, t, r, n) {
  if (QV && t.length !== 0) {
    const i = t[t.length - 1];
    if (i.kind === e.kind && e.start < i.end && e.start > i.start) {
      const s = [i.start, i.end, e.start, e.end].reduce((o, a) => o < a ? o : a);
      throw new Error(`operation (block index: ${n}, checksum: ${r}, kind: ${kn[e.kind]}) overlaps previous operation (checksum: ${r}):
abs: ${i.start} until ${i.end} and ${e.start} until ${e.end}
rel: ${i.start - s} until ${i.end - s} and ${e.start - s} until ${e.end - s}`);
    }
  }
  t.push(e);
}
function ZV(e, t, r) {
  const n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  let s = t;
  for (let o = 0; o < e.checksums.length; o++) {
    const a = e.checksums[o], c = e.sizes[o], u = i.get(a);
    if (u === void 0)
      n.set(a, s), i.set(a, c);
    else if (r.debug != null) {
      const l = u === c ? "(same size)" : `(size: ${u}, this size: ${c})`;
      r.debug(`${a} duplicated in blockmap ${l}, it doesn't lead to broken differential downloader, just corresponding block will be skipped)`);
    }
    s += c;
  }
  return { checksumToOffset: n, checksumToOldSize: i };
}
function kg(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.set(r.name, r);
  return t;
}
Object.defineProperty(Hi, "__esModule", { value: !0 });
Hi.DataSplitter = void 0;
Hi.copyData = s_;
const ra = We, e9 = fn, t9 = Ks, r9 = zn, Lg = Buffer.from(`\r
\r
`);
var Yr;
(function(e) {
  e[e.INIT = 0] = "INIT", e[e.HEADER = 1] = "HEADER", e[e.BODY = 2] = "BODY";
})(Yr || (Yr = {}));
function s_(e, t, r, n, i) {
  const s = (0, e9.createReadStream)("", {
    fd: r,
    autoClose: !1,
    start: e.start,
    // end is inclusive
    end: e.end - 1
  });
  s.on("error", n), s.once("end", i), s.pipe(t, {
    end: !1
  });
}
class n9 extends t9.Writable {
  constructor(t, r, n, i, s, o, a, c) {
    super(), this.out = t, this.options = r, this.partIndexToTaskIndex = n, this.partIndexToLength = s, this.finishHandler = o, this.grandTotalBytes = a, this.onProgress = c, this.start = Date.now(), this.nextUpdate = this.start + 1e3, this.transferred = 0, this.delta = 0, this.partIndex = -1, this.headerListBuffer = null, this.readState = Yr.INIT, this.ignoreByteCount = 0, this.remainingPartDataCount = 0, this.actualPartLength = 0, this.boundaryLength = i.length + 4, this.ignoreByteCount = this.boundaryLength - 2;
  }
  get isFinished() {
    return this.partIndex === this.partIndexToLength.length;
  }
  // noinspection JSUnusedGlobalSymbols
  _write(t, r, n) {
    if (this.isFinished) {
      console.error(`Trailing ignored data: ${t.length} bytes`);
      return;
    }
    this.handleData(t).then(() => {
      if (this.onProgress) {
        const i = Date.now();
        (i >= this.nextUpdate || this.transferred === this.grandTotalBytes) && this.grandTotalBytes && (i - this.start) / 1e3 && (this.nextUpdate = i + 1e3, this.onProgress({
          total: this.grandTotalBytes,
          delta: this.delta,
          transferred: this.transferred,
          percent: this.transferred / this.grandTotalBytes * 100,
          bytesPerSecond: Math.round(this.transferred / ((i - this.start) / 1e3))
        }), this.delta = 0);
      }
      n();
    }).catch(n);
  }
  async handleData(t) {
    let r = 0;
    if (this.ignoreByteCount !== 0 && this.remainingPartDataCount !== 0)
      throw (0, ra.newError)("Internal error", "ERR_DATA_SPLITTER_BYTE_COUNT_MISMATCH");
    if (this.ignoreByteCount > 0) {
      const n = Math.min(this.ignoreByteCount, t.length);
      this.ignoreByteCount -= n, r = n;
    } else if (this.remainingPartDataCount > 0) {
      const n = Math.min(this.remainingPartDataCount, t.length);
      this.remainingPartDataCount -= n, await this.processPartData(t, 0, n), r = n;
    }
    if (r !== t.length) {
      if (this.readState === Yr.HEADER) {
        const n = this.searchHeaderListEnd(t, r);
        if (n === -1)
          return;
        r = n, this.readState = Yr.BODY, this.headerListBuffer = null;
      }
      for (; ; ) {
        if (this.readState === Yr.BODY)
          this.readState = Yr.INIT;
        else {
          this.partIndex++;
          let o = this.partIndexToTaskIndex.get(this.partIndex);
          if (o == null)
            if (this.isFinished)
              o = this.options.end;
            else
              throw (0, ra.newError)("taskIndex is null", "ERR_DATA_SPLITTER_TASK_INDEX_IS_NULL");
          const a = this.partIndex === 0 ? this.options.start : this.partIndexToTaskIndex.get(this.partIndex - 1) + 1;
          if (a < o)
            await this.copyExistingData(a, o);
          else if (a > o)
            throw (0, ra.newError)("prevTaskIndex must be < taskIndex", "ERR_DATA_SPLITTER_TASK_INDEX_ASSERT_FAILED");
          if (this.isFinished) {
            this.onPartEnd(), this.finishHandler();
            return;
          }
          if (r = this.searchHeaderListEnd(t, r), r === -1) {
            this.readState = Yr.HEADER;
            return;
          }
        }
        const n = this.partIndexToLength[this.partIndex], i = r + n, s = Math.min(i, t.length);
        if (await this.processPartStarted(t, r, s), this.remainingPartDataCount = n - (s - r), this.remainingPartDataCount > 0)
          return;
        if (r = i + this.boundaryLength, r >= t.length) {
          this.ignoreByteCount = this.boundaryLength - (t.length - i);
          return;
        }
      }
    }
  }
  copyExistingData(t, r) {
    return new Promise((n, i) => {
      const s = () => {
        if (t === r) {
          n();
          return;
        }
        const o = this.options.tasks[t];
        if (o.kind !== r9.OperationKind.COPY) {
          i(new Error("Task kind must be COPY"));
          return;
        }
        s_(o, this.out, this.options.oldFileFd, i, () => {
          t++, s();
        });
      };
      s();
    });
  }
  searchHeaderListEnd(t, r) {
    const n = t.indexOf(Lg, r);
    if (n !== -1)
      return n + Lg.length;
    const i = r === 0 ? t : t.slice(r);
    return this.headerListBuffer == null ? this.headerListBuffer = i : this.headerListBuffer = Buffer.concat([this.headerListBuffer, i]), -1;
  }
  onPartEnd() {
    const t = this.partIndexToLength[this.partIndex - 1];
    if (this.actualPartLength !== t)
      throw (0, ra.newError)(`Expected length: ${t} differs from actual: ${this.actualPartLength}`, "ERR_DATA_SPLITTER_LENGTH_MISMATCH");
    this.actualPartLength = 0;
  }
  processPartStarted(t, r, n) {
    return this.partIndex !== 0 && this.onPartEnd(), this.processPartData(t, r, n);
  }
  processPartData(t, r, n) {
    this.actualPartLength += n - r, this.transferred += n - r, this.delta += n - r;
    const i = this.out;
    return i.write(r === 0 && t.length === n ? t : t.slice(r, n)) ? Promise.resolve() : new Promise((s, o) => {
      i.on("error", o), i.once("drain", () => {
        i.removeListener("error", o), s();
      });
    });
  }
}
Hi.DataSplitter = n9;
var kc = {};
Object.defineProperty(kc, "__esModule", { value: !0 });
kc.executeTasksUsingMultipleRangeRequests = i9;
kc.checkIsRangesSupported = Nu;
const Ru = We, Fg = Hi, jg = zn;
function i9(e, t, r, n, i) {
  const s = (o) => {
    if (o >= t.length) {
      e.fileMetadataBuffer != null && r.write(e.fileMetadataBuffer), r.end();
      return;
    }
    const a = o + 1e3;
    s9(e, {
      tasks: t,
      start: o,
      end: Math.min(t.length, a),
      oldFileFd: n
    }, r, () => s(a), i);
  };
  return s;
}
function s9(e, t, r, n, i) {
  let s = "bytes=", o = 0, a = 0;
  const c = /* @__PURE__ */ new Map(), u = [];
  for (let p = t.start; p < t.end; p++) {
    const d = t.tasks[p];
    d.kind === jg.OperationKind.DOWNLOAD && (s += `${d.start}-${d.end - 1}, `, c.set(o, p), o++, u.push(d.end - d.start), a += d.end - d.start);
  }
  if (o <= 1) {
    const p = (d) => {
      if (d >= t.end) {
        n();
        return;
      }
      const $ = t.tasks[d++];
      if ($.kind === jg.OperationKind.COPY)
        (0, Fg.copyData)($, r, t.oldFileFd, i, () => p(d));
      else {
        const m = e.createRequestOptions();
        m.headers.Range = `bytes=${$.start}-${$.end - 1}`;
        const w = e.httpExecutor.createRequest(m, (g) => {
          g.on("error", i), Nu(g, i) && (g.pipe(r, {
            end: !1
          }), g.once("end", () => p(d)));
        });
        e.httpExecutor.addErrorAndTimeoutHandlers(w, i), w.end();
      }
    };
    p(t.start);
    return;
  }
  const l = e.createRequestOptions();
  l.headers.Range = s.substring(0, s.length - 2);
  const f = e.httpExecutor.createRequest(l, (p) => {
    if (!Nu(p, i))
      return;
    const d = (0, Ru.safeGetHeader)(p, "content-type"), $ = /^multipart\/.+?\s*;\s*boundary=(?:"([^"]+)"|([^\s";]+))\s*$/i.exec(d);
    if ($ == null) {
      i(new Error(`Content-Type "multipart/byteranges" is expected, but got "${d}"`));
      return;
    }
    const m = new Fg.DataSplitter(r, t, c, $[1] || $[2], u, n, a, e.options.onProgress);
    m.on("error", i), p.pipe(m), p.on("end", () => {
      setTimeout(() => {
        f.abort(), i(new Error("Response ends without calling any handlers"));
      }, 1e4);
    });
  });
  e.httpExecutor.addErrorAndTimeoutHandlers(f, i), f.end();
}
function Nu(e, t) {
  if (e.statusCode >= 400)
    return t((0, Ru.createHttpError)(e)), !1;
  if (e.statusCode !== 206) {
    const r = (0, Ru.safeGetHeader)(e, "accept-ranges");
    if (r == null || r === "none")
      return t(new Error(`Server doesn't support Accept-Ranges (response code ${e.statusCode})`)), !1;
  }
  return !0;
}
var Lc = {};
Object.defineProperty(Lc, "__esModule", { value: !0 });
Lc.ProgressDifferentialDownloadCallbackTransform = void 0;
const o9 = Ks;
var vi;
(function(e) {
  e[e.COPY = 0] = "COPY", e[e.DOWNLOAD = 1] = "DOWNLOAD";
})(vi || (vi = {}));
class a9 extends o9.Transform {
  constructor(t, r, n) {
    super(), this.progressDifferentialDownloadInfo = t, this.cancellationToken = r, this.onProgress = n, this.start = Date.now(), this.transferred = 0, this.delta = 0, this.expectedBytes = 0, this.index = 0, this.operationType = vi.COPY, this.nextUpdate = this.start + 1e3;
  }
  _transform(t, r, n) {
    if (this.cancellationToken.cancelled) {
      n(new Error("cancelled"), null);
      return;
    }
    if (this.operationType == vi.COPY) {
      n(null, t);
      return;
    }
    this.transferred += t.length, this.delta += t.length;
    const i = Date.now();
    i >= this.nextUpdate && this.transferred !== this.expectedBytes && this.transferred !== this.progressDifferentialDownloadInfo.grandTotal && (this.nextUpdate = i + 1e3, this.onProgress({
      total: this.progressDifferentialDownloadInfo.grandTotal,
      delta: this.delta,
      transferred: this.transferred,
      percent: this.transferred / this.progressDifferentialDownloadInfo.grandTotal * 100,
      bytesPerSecond: Math.round(this.transferred / ((i - this.start) / 1e3))
    }), this.delta = 0), n(null, t);
  }
  beginFileCopy() {
    this.operationType = vi.COPY;
  }
  beginRangeDownload() {
    this.operationType = vi.DOWNLOAD, this.expectedBytes += this.progressDifferentialDownloadInfo.expectedByteCounts[this.index++];
  }
  endRangeDownload() {
    this.transferred !== this.progressDifferentialDownloadInfo.grandTotal && this.onProgress({
      total: this.progressDifferentialDownloadInfo.grandTotal,
      delta: this.delta,
      transferred: this.transferred,
      percent: this.transferred / this.progressDifferentialDownloadInfo.grandTotal * 100,
      bytesPerSecond: Math.round(this.transferred / ((Date.now() - this.start) / 1e3))
    });
  }
  // Called when we are 100% done with the connection/download
  _flush(t) {
    if (this.cancellationToken.cancelled) {
      t(new Error("cancelled"));
      return;
    }
    this.onProgress({
      total: this.progressDifferentialDownloadInfo.grandTotal,
      delta: this.delta,
      transferred: this.transferred,
      percent: 100,
      bytesPerSecond: Math.round(this.transferred / ((Date.now() - this.start) / 1e3))
    }), this.delta = 0, this.transferred = 0, t(null);
  }
}
Lc.ProgressDifferentialDownloadCallbackTransform = a9;
Object.defineProperty(ho, "__esModule", { value: !0 });
ho.DifferentialDownloader = void 0;
const us = We, xl = hn, c9 = fn, l9 = Hi, u9 = dn, na = zn, Ug = kc, f9 = Lc;
class d9 {
  // noinspection TypeScriptAbstractClassConstructorCanBeMadeProtected
  constructor(t, r, n) {
    this.blockAwareFileInfo = t, this.httpExecutor = r, this.options = n, this.fileMetadataBuffer = null, this.logger = n.logger;
  }
  createRequestOptions() {
    const t = {
      headers: {
        ...this.options.requestHeaders,
        accept: "*/*"
      }
    };
    return (0, us.configureRequestUrl)(this.options.newUrl, t), (0, us.configureRequestOptions)(t), t;
  }
  doDownload(t, r) {
    if (t.version !== r.version)
      throw new Error(`version is different (${t.version} - ${r.version}), full download is required`);
    const n = this.logger, i = (0, na.computeOperations)(t, r, n);
    n.debug != null && n.debug(JSON.stringify(i, null, 2));
    let s = 0, o = 0;
    for (const c of i) {
      const u = c.end - c.start;
      c.kind === na.OperationKind.DOWNLOAD ? s += u : o += u;
    }
    const a = this.blockAwareFileInfo.size;
    if (s + o + (this.fileMetadataBuffer == null ? 0 : this.fileMetadataBuffer.length) !== a)
      throw new Error(`Internal error, size mismatch: downloadSize: ${s}, copySize: ${o}, newSize: ${a}`);
    return n.info(`Full: ${Mg(a)}, To download: ${Mg(s)} (${Math.round(s / (a / 100))}%)`), this.downloadFile(i);
  }
  downloadFile(t) {
    const r = [], n = () => Promise.all(r.map((i) => (0, xl.close)(i.descriptor).catch((s) => {
      this.logger.error(`cannot close file "${i.path}": ${s}`);
    })));
    return this.doDownloadFile(t, r).then(n).catch((i) => n().catch((s) => {
      try {
        this.logger.error(`cannot close files: ${s}`);
      } catch (o) {
        try {
          console.error(o);
        } catch {
        }
      }
      throw i;
    }).then(() => {
      throw i;
    }));
  }
  async doDownloadFile(t, r) {
    const n = await (0, xl.open)(this.options.oldFile, "r");
    r.push({ descriptor: n, path: this.options.oldFile });
    const i = await (0, xl.open)(this.options.newFile, "w");
    r.push({ descriptor: i, path: this.options.newFile });
    const s = (0, c9.createWriteStream)(this.options.newFile, { fd: i });
    await new Promise((o, a) => {
      const c = [];
      let u;
      if (!this.options.isUseMultipleRangeRequest && this.options.onProgress) {
        const g = [];
        let E = 0;
        for (const k of t)
          k.kind === na.OperationKind.DOWNLOAD && (g.push(k.end - k.start), E += k.end - k.start);
        const T = {
          expectedByteCounts: g,
          grandTotal: E
        };
        u = new f9.ProgressDifferentialDownloadCallbackTransform(T, this.options.cancellationToken, this.options.onProgress), c.push(u);
      }
      const l = new us.DigestTransform(this.blockAwareFileInfo.sha512);
      l.isValidateOnEnd = !1, c.push(l), s.on("finish", () => {
        s.close(() => {
          r.splice(1, 1);
          try {
            l.validate();
          } catch (g) {
            a(g);
            return;
          }
          o(void 0);
        });
      }), c.push(s);
      let f = null;
      for (const g of c)
        g.on("error", a), f == null ? f = g : f = f.pipe(g);
      const p = c[0];
      let d;
      if (this.options.isUseMultipleRangeRequest) {
        d = (0, Ug.executeTasksUsingMultipleRangeRequests)(this, t, p, n, a), d(0);
        return;
      }
      let $ = 0, m = null;
      this.logger.info(`Differential download: ${this.options.newUrl}`);
      const w = this.createRequestOptions();
      w.redirect = "manual", d = (g) => {
        var E, T;
        if (g >= t.length) {
          this.fileMetadataBuffer != null && p.write(this.fileMetadataBuffer), p.end();
          return;
        }
        const k = t[g++];
        if (k.kind === na.OperationKind.COPY) {
          u && u.beginFileCopy(), (0, l9.copyData)(k, p, n, a, () => d(g));
          return;
        }
        const M = `bytes=${k.start}-${k.end - 1}`;
        w.headers.range = M, (T = (E = this.logger) === null || E === void 0 ? void 0 : E.debug) === null || T === void 0 || T.call(E, `download range: ${M}`), u && u.beginRangeDownload();
        const W = this.httpExecutor.createRequest(w, (X) => {
          X.on("error", a), X.on("aborted", () => {
            a(new Error("response has been aborted by the server"));
          }), X.statusCode >= 400 && a((0, us.createHttpError)(X)), X.pipe(p, {
            end: !1
          }), X.once("end", () => {
            u && u.endRangeDownload(), ++$ === 100 ? ($ = 0, setTimeout(() => d(g), 1e3)) : d(g);
          });
        });
        W.on("redirect", (X, oe, Y) => {
          this.logger.info(`Redirect to ${h9(Y)}`), m = Y, (0, us.configureRequestUrl)(new u9.URL(m), w), W.followRedirect();
        }), this.httpExecutor.addErrorAndTimeoutHandlers(W, a), W.end();
      }, d(0);
    });
  }
  async readRemoteBytes(t, r) {
    const n = Buffer.allocUnsafe(r + 1 - t), i = this.createRequestOptions();
    i.headers.range = `bytes=${t}-${r}`;
    let s = 0;
    if (await this.request(i, (o) => {
      o.copy(n, s), s += o.length;
    }), s !== n.length)
      throw new Error(`Received data length ${s} is not equal to expected ${n.length}`);
    return n;
  }
  request(t, r) {
    return new Promise((n, i) => {
      const s = this.httpExecutor.createRequest(t, (o) => {
        (0, Ug.checkIsRangesSupported)(o, i) && (o.on("error", i), o.on("aborted", () => {
          i(new Error("response has been aborted by the server"));
        }), o.on("data", r), o.on("end", () => n()));
      });
      this.httpExecutor.addErrorAndTimeoutHandlers(s, i), s.end();
    });
  }
}
ho.DifferentialDownloader = d9;
function Mg(e, t = " KB") {
  return new Intl.NumberFormat("en").format((e / 1024).toFixed(2)) + t;
}
function h9(e) {
  const t = e.indexOf("?");
  return t < 0 ? e : e.substring(0, t);
}
Object.defineProperty(Dc, "__esModule", { value: !0 });
Dc.GenericDifferentialDownloader = void 0;
const p9 = ho;
class m9 extends p9.DifferentialDownloader {
  download(t, r) {
    return this.doDownload(t, r);
  }
}
Dc.GenericDifferentialDownloader = m9;
var pn = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.UpdaterSignal = e.UPDATE_DOWNLOADED = e.DOWNLOAD_PROGRESS = e.CancellationToken = void 0, e.addHandler = n;
  const t = We;
  Object.defineProperty(e, "CancellationToken", { enumerable: !0, get: function() {
    return t.CancellationToken;
  } }), e.DOWNLOAD_PROGRESS = "download-progress", e.UPDATE_DOWNLOADED = "update-downloaded";
  class r {
    constructor(s) {
      this.emitter = s;
    }
    /**
     * Emitted when an authenticating proxy is [asking for user credentials](https://github.com/electron/electron/blob/master/docs/api/client-request.md#event-login).
     */
    login(s) {
      n(this.emitter, "login", s);
    }
    progress(s) {
      n(this.emitter, e.DOWNLOAD_PROGRESS, s);
    }
    updateDownloaded(s) {
      n(this.emitter, e.UPDATE_DOWNLOADED, s);
    }
    updateCancelled(s) {
      n(this.emitter, "update-cancelled", s);
    }
  }
  e.UpdaterSignal = r;
  function n(i, s, o) {
    i.on(s, o);
  }
})(pn);
Object.defineProperty(on, "__esModule", { value: !0 });
on.NoOpLogger = on.AppUpdater = void 0;
const mt = We, g9 = Ys, y9 = Wa, v9 = ay, Wt = hn, $9 = nt, Vl = wc, Kt = Me, Pn = X$, xg = uo, _9 = Rc, Vg = J$, w9 = fo, ql = Nc, Bl = ly, E9 = Dc, ni = pn;
class oh extends v9.EventEmitter {
  /**
   * Get the update channel. Doesn't return `channel` from the update configuration, only if was previously set.
   */
  get channel() {
    return this._channel;
  }
  /**
   * Set the update channel. Overrides `channel` in the update configuration.
   *
   * `allowDowngrade` will be automatically set to `true`. If this behavior is not suitable for you, simple set `allowDowngrade` explicitly after.
   */
  set channel(t) {
    if (this._channel != null) {
      if (typeof t != "string")
        throw (0, mt.newError)(`Channel must be a string, but got: ${t}`, "ERR_UPDATER_INVALID_CHANNEL");
      if (t.length === 0)
        throw (0, mt.newError)("Channel must be not an empty string", "ERR_UPDATER_INVALID_CHANNEL");
    }
    this._channel = t, this.allowDowngrade = !0;
  }
  /**
   *  Shortcut for explicitly adding auth tokens to request headers
   */
  addAuthHeader(t) {
    this.requestHeaders = Object.assign({}, this.requestHeaders, {
      authorization: t
    });
  }
  // noinspection JSMethodCanBeStatic,JSUnusedGlobalSymbols
  get netSession() {
    return (0, Vg.getNetSession)();
  }
  /**
   * The logger. You can pass [electron-log](https://github.com/megahertz/electron-log), [winston](https://github.com/winstonjs/winston) or another logger with the following interface: `{ info(), warn(), error() }`.
   * Set it to `null` if you would like to disable a logging feature.
   */
  get logger() {
    return this._logger;
  }
  set logger(t) {
    this._logger = t ?? new o_();
  }
  // noinspection JSUnusedGlobalSymbols
  /**
   * test only
   * @private
   */
  set updateConfigPath(t) {
    this.clientPromise = null, this._appUpdateConfigPath = t, this.configOnDisk = new Vl.Lazy(() => this.loadUpdateConfig());
  }
  /**
   * Allows developer to override default logic for determining if an update is supported.
   * The default logic compares the `UpdateInfo` minimum system version against the `os.release()` with `semver` package
   */
  get isUpdateSupported() {
    return this._isUpdateSupported;
  }
  set isUpdateSupported(t) {
    t && (this._isUpdateSupported = t);
  }
  /**
   * Allows developer to override default logic for determining if the user is below the rollout threshold.
   * The default logic compares the staging percentage with numerical representation of user ID.
   * An override can define custom logic, or bypass it if needed.
   */
  get isUserWithinRollout() {
    return this._isUserWithinRollout;
  }
  set isUserWithinRollout(t) {
    t && (this._isUserWithinRollout = t);
  }
  constructor(t, r) {
    super(), this.autoDownload = !0, this.autoInstallOnAppQuit = !0, this.autoRunAppAfterInstall = !0, this.allowPrerelease = !1, this.fullChangelog = !1, this.allowDowngrade = !1, this.disableWebInstaller = !1, this.disableDifferentialDownload = !1, this.forceDevUpdateConfig = !1, this.previousBlockmapBaseUrlOverride = null, this._channel = null, this.downloadedUpdateHelper = null, this.requestHeaders = null, this._logger = console, this.signals = new ni.UpdaterSignal(this), this._appUpdateConfigPath = null, this._isUpdateSupported = (s) => this.checkIfUpdateSupported(s), this._isUserWithinRollout = (s) => this.isStagingMatch(s), this.clientPromise = null, this.stagingUserIdPromise = new Vl.Lazy(() => this.getOrCreateStagingUserId()), this.configOnDisk = new Vl.Lazy(() => this.loadUpdateConfig()), this.checkForUpdatesPromise = null, this.downloadPromise = null, this.updateInfoAndProvider = null, this._testOnlyOptions = null, this.on("error", (s) => {
      this._logger.error(`Error: ${s.stack || s.message}`);
    }), r == null ? (this.app = new _9.ElectronAppAdapter(), this.httpExecutor = new Vg.ElectronHttpExecutor((s, o) => this.emit("login", s, o))) : (this.app = r, this.httpExecutor = null);
    const n = this.app.version, i = (0, Pn.parse)(n);
    if (i == null)
      throw (0, mt.newError)(`App version is not a valid semver version: "${n}"`, "ERR_UPDATER_INVALID_VERSION");
    this.currentVersion = i, this.allowPrerelease = b9(i), t != null && (this.setFeedURL(t), typeof t != "string" && t.requestHeaders && (this.requestHeaders = t.requestHeaders));
  }
  //noinspection JSMethodCanBeStatic,JSUnusedGlobalSymbols
  getFeedURL() {
    return "Deprecated. Do not use it.";
  }
  /**
   * Configure update provider. If value is `string`, [GenericServerOptions](./publish.md#genericserveroptions) will be set with value as `url`.
   * @param options If you want to override configuration in the `app-update.yml`.
   */
  setFeedURL(t) {
    const r = this.createProviderRuntimeOptions();
    let n;
    typeof t == "string" ? n = new w9.GenericProvider({ provider: "generic", url: t }, this, {
      ...r,
      isUseMultipleRangeRequest: (0, ql.isUrlProbablySupportMultiRangeRequests)(t)
    }) : n = (0, ql.createClient)(t, this, r), this.clientPromise = Promise.resolve(n);
  }
  /**
   * Asks the server whether there is an update.
   * @returns null if the updater is disabled, otherwise info about the latest version
   */
  checkForUpdates() {
    if (!this.isUpdaterActive())
      return Promise.resolve(null);
    let t = this.checkForUpdatesPromise;
    if (t != null)
      return this._logger.info("Checking for update (already in progress)"), t;
    const r = () => this.checkForUpdatesPromise = null;
    return this._logger.info("Checking for update"), t = this.doCheckForUpdates().then((n) => (r(), n)).catch((n) => {
      throw r(), this.emit("error", n, `Cannot check for updates: ${(n.stack || n).toString()}`), n;
    }), this.checkForUpdatesPromise = t, t;
  }
  isUpdaterActive() {
    return this.app.isPackaged || this.forceDevUpdateConfig ? !0 : (this._logger.info("Skip checkForUpdates because application is not packed and dev update config is not forced"), !1);
  }
  // noinspection JSUnusedGlobalSymbols
  checkForUpdatesAndNotify(t) {
    return this.checkForUpdates().then((r) => r != null && r.downloadPromise ? (r.downloadPromise.then(() => {
      const n = oh.formatDownloadNotification(r.updateInfo.version, this.app.name, t);
      new Cr.Notification(n).show();
    }), r) : (this._logger.debug != null && this._logger.debug("checkForUpdatesAndNotify called, downloadPromise is null"), r));
  }
  static formatDownloadNotification(t, r, n) {
    return n == null && (n = {
      title: "A new update is ready to install",
      body: "{appName} version {version} has been downloaded and will be automatically installed on exit"
    }), n = {
      title: n.title.replace("{appName}", r).replace("{version}", t),
      body: n.body.replace("{appName}", r).replace("{version}", t)
    }, n;
  }
  async isStagingMatch(t) {
    const r = t.stagingPercentage;
    let n = r;
    if (n == null)
      return !0;
    if (n = parseInt(n, 10), isNaN(n))
      return this._logger.warn(`Staging percentage is NaN: ${r}`), !0;
    n = n / 100;
    const i = await this.stagingUserIdPromise.value, o = mt.UUID.parse(i).readUInt32BE(12) / 4294967295;
    return this._logger.info(`Staging percentage: ${n}, percentage: ${o}, user id: ${i}`), o < n;
  }
  computeFinalHeaders(t) {
    return this.requestHeaders != null && Object.assign(t, this.requestHeaders), t;
  }
  async isUpdateAvailable(t) {
    const r = (0, Pn.parse)(t.version);
    if (r == null)
      throw (0, mt.newError)(`This file could not be downloaded, or the latest version (from update server) does not have a valid semver version: "${t.version}"`, "ERR_UPDATER_INVALID_VERSION");
    const n = this.currentVersion;
    if ((0, Pn.eq)(r, n) || !await Promise.resolve(this.isUpdateSupported(t)) || !await Promise.resolve(this.isUserWithinRollout(t)))
      return !1;
    const s = (0, Pn.gt)(r, n), o = (0, Pn.lt)(r, n);
    return s ? !0 : this.allowDowngrade && o;
  }
  checkIfUpdateSupported(t) {
    const r = t == null ? void 0 : t.minimumSystemVersion, n = (0, y9.release)();
    if (r)
      try {
        if ((0, Pn.lt)(n, r))
          return this._logger.info(`Current OS version ${n} is less than the minimum OS version required ${r} for version ${n}`), !1;
      } catch (i) {
        this._logger.warn(`Failed to compare current OS version(${n}) with minimum OS version(${r}): ${(i.message || i).toString()}`);
      }
    return !0;
  }
  async getUpdateInfoAndProvider() {
    await this.app.whenReady(), this.clientPromise == null && (this.clientPromise = this.configOnDisk.value.then((n) => (0, ql.createClient)(n, this, this.createProviderRuntimeOptions())));
    const t = await this.clientPromise, r = await this.stagingUserIdPromise.value;
    return t.setRequestHeaders(this.computeFinalHeaders({ "x-user-staging-id": r })), {
      info: await t.getLatestVersion(),
      provider: t
    };
  }
  createProviderRuntimeOptions() {
    return {
      isUseMultipleRangeRequest: !0,
      platform: this._testOnlyOptions == null ? process.platform : this._testOnlyOptions.platform,
      executor: this.httpExecutor
    };
  }
  async doCheckForUpdates() {
    this.emit("checking-for-update");
    const t = await this.getUpdateInfoAndProvider(), r = t.info;
    if (!await this.isUpdateAvailable(r))
      return this._logger.info(`Update for version ${this.currentVersion.format()} is not available (latest version: ${r.version}, downgrade is ${this.allowDowngrade ? "allowed" : "disallowed"}).`), this.emit("update-not-available", r), {
        isUpdateAvailable: !1,
        versionInfo: r,
        updateInfo: r
      };
    this.updateInfoAndProvider = t, this.onUpdateAvailable(r);
    const n = new mt.CancellationToken();
    return {
      isUpdateAvailable: !0,
      versionInfo: r,
      updateInfo: r,
      cancellationToken: n,
      downloadPromise: this.autoDownload ? this.downloadUpdate(n) : null
    };
  }
  onUpdateAvailable(t) {
    this._logger.info(`Found version ${t.version} (url: ${(0, mt.asArray)(t.files).map((r) => r.url).join(", ")})`), this.emit("update-available", t);
  }
  /**
   * Start downloading update manually. You can use this method if `autoDownload` option is set to `false`.
   * @returns {Promise<Array<string>>} Paths to downloaded files.
   */
  downloadUpdate(t = new mt.CancellationToken()) {
    const r = this.updateInfoAndProvider;
    if (r == null) {
      const i = new Error("Please check update first");
      return this.dispatchError(i), Promise.reject(i);
    }
    if (this.downloadPromise != null)
      return this._logger.info("Downloading update (already in progress)"), this.downloadPromise;
    this._logger.info(`Downloading update from ${(0, mt.asArray)(r.info.files).map((i) => i.url).join(", ")}`);
    const n = (i) => {
      if (!(i instanceof mt.CancellationError))
        try {
          this.dispatchError(i);
        } catch (s) {
          this._logger.warn(`Cannot dispatch error event: ${s.stack || s}`);
        }
      return i;
    };
    return this.downloadPromise = this.doDownloadUpdate({
      updateInfoAndProvider: r,
      requestHeaders: this.computeRequestHeaders(r.provider),
      cancellationToken: t,
      disableWebInstaller: this.disableWebInstaller,
      disableDifferentialDownload: this.disableDifferentialDownload
    }).catch((i) => {
      throw n(i);
    }).finally(() => {
      this.downloadPromise = null;
    }), this.downloadPromise;
  }
  dispatchError(t) {
    this.emit("error", t, (t.stack || t).toString());
  }
  dispatchUpdateDownloaded(t) {
    this.emit(ni.UPDATE_DOWNLOADED, t);
  }
  async loadUpdateConfig() {
    return this._appUpdateConfigPath == null && (this._appUpdateConfigPath = this.app.appUpdateConfigPath), (0, $9.load)(await (0, Wt.readFile)(this._appUpdateConfigPath, "utf-8"));
  }
  computeRequestHeaders(t) {
    const r = t.fileExtraDownloadHeaders;
    if (r != null) {
      const n = this.requestHeaders;
      return n == null ? r : {
        ...r,
        ...n
      };
    }
    return this.computeFinalHeaders({ accept: "*/*" });
  }
  async getOrCreateStagingUserId() {
    const t = Kt.join(this.app.userDataPath, ".updaterId");
    try {
      const n = await (0, Wt.readFile)(t, "utf-8");
      if (mt.UUID.check(n))
        return n;
      this._logger.warn(`Staging user id file exists, but content was invalid: ${n}`);
    } catch (n) {
      n.code !== "ENOENT" && this._logger.warn(`Couldn't read staging user ID, creating a blank one: ${n}`);
    }
    const r = mt.UUID.v5((0, g9.randomBytes)(4096), mt.UUID.OID);
    this._logger.info(`Generated new staging user ID: ${r}`);
    try {
      await (0, Wt.outputFile)(t, r);
    } catch (n) {
      this._logger.warn(`Couldn't write out staging user ID: ${n}`);
    }
    return r;
  }
  /** @internal */
  get isAddNoCacheQuery() {
    const t = this.requestHeaders;
    if (t == null)
      return !0;
    for (const r of Object.keys(t)) {
      const n = r.toLowerCase();
      if (n === "authorization" || n === "private-token")
        return !1;
    }
    return !0;
  }
  async getOrCreateDownloadHelper() {
    let t = this.downloadedUpdateHelper;
    if (t == null) {
      const r = (await this.configOnDisk.value).updaterCacheDirName, n = this._logger;
      r == null && n.error("updaterCacheDirName is not specified in app-update.yml Was app build using at least electron-builder 20.34.0?");
      const i = Kt.join(this.app.baseCachePath, r || this.app.name);
      n.debug != null && n.debug(`updater cache dir: ${i}`), t = new xg.DownloadedUpdateHelper(i), this.downloadedUpdateHelper = t;
    }
    return t;
  }
  async executeDownload(t) {
    const r = t.fileInfo, n = {
      headers: t.downloadUpdateOptions.requestHeaders,
      cancellationToken: t.downloadUpdateOptions.cancellationToken,
      sha2: r.info.sha2,
      sha512: r.info.sha512
    };
    this.listenerCount(ni.DOWNLOAD_PROGRESS) > 0 && (n.onProgress = (E) => this.emit(ni.DOWNLOAD_PROGRESS, E));
    const i = t.downloadUpdateOptions.updateInfoAndProvider.info, s = i.version, o = r.packageInfo;
    function a() {
      const E = decodeURIComponent(t.fileInfo.url.pathname);
      return E.toLowerCase().endsWith(`.${t.fileExtension.toLowerCase()}`) ? Kt.basename(E) : t.fileInfo.info.url;
    }
    const c = await this.getOrCreateDownloadHelper(), u = c.cacheDirForPendingUpdate;
    await (0, Wt.mkdir)(u, { recursive: !0 });
    const l = a();
    let f = Kt.join(u, l);
    const p = o == null ? null : Kt.join(u, `package-${s}${Kt.extname(o.path) || ".7z"}`), d = async (E) => {
      await c.setDownloadedFile(f, p, i, r, l, E), await t.done({
        ...i,
        downloadedFile: f
      });
      const T = Kt.join(u, "current.blockmap");
      return await (0, Wt.pathExists)(T) && await (0, Wt.copyFile)(T, Kt.join(c.cacheDir, "current.blockmap")), p == null ? [f] : [f, p];
    }, $ = this._logger, m = await c.validateDownloadedPath(f, i, r, $);
    if (m != null)
      return f = m, await d(!1);
    const w = async () => (await c.clear().catch(() => {
    }), await (0, Wt.unlink)(f).catch(() => {
    })), g = await (0, xg.createTempUpdateFile)(`temp-${l}`, u, $);
    try {
      await t.task(g, n, p, w), await (0, mt.retry)(() => (0, Wt.rename)(g, f), {
        retries: 60,
        interval: 500,
        shouldRetry: (E) => E instanceof Error && /^EBUSY:/.test(E.message) ? !0 : ($.warn(`Cannot rename temp file to final file: ${E.message || E.stack}`), !1)
      });
    } catch (E) {
      throw await w(), E instanceof mt.CancellationError && ($.info("cancelled"), this.emit("update-cancelled", i)), E;
    }
    return $.info(`New version ${s} has been downloaded to ${f}`), await d(!0);
  }
  async differentialDownloadInstaller(t, r, n, i, s) {
    try {
      if (this._testOnlyOptions != null && !this._testOnlyOptions.isUseDifferentialDownload)
        return !0;
      const o = r.updateInfoAndProvider.provider, a = await o.getBlockMapFiles(t.url, this.app.version, r.updateInfoAndProvider.info.version, this.previousBlockmapBaseUrlOverride);
      this._logger.info(`Download block maps (old: "${a[0]}", new: ${a[1]})`);
      const c = async ($) => {
        const m = await this.httpExecutor.downloadToBuffer($, {
          headers: r.requestHeaders,
          cancellationToken: r.cancellationToken
        });
        if (m == null || m.length === 0)
          throw new Error(`Blockmap "${$.href}" is empty`);
        try {
          return JSON.parse((0, Bl.gunzipSync)(m).toString());
        } catch (w) {
          throw new Error(`Cannot parse blockmap "${$.href}", error: ${w}`);
        }
      }, u = {
        newUrl: t.url,
        oldFile: Kt.join(this.downloadedUpdateHelper.cacheDir, s),
        logger: this._logger,
        newFile: n,
        isUseMultipleRangeRequest: o.isUseMultipleRangeRequest,
        requestHeaders: r.requestHeaders,
        cancellationToken: r.cancellationToken
      };
      this.listenerCount(ni.DOWNLOAD_PROGRESS) > 0 && (u.onProgress = ($) => this.emit(ni.DOWNLOAD_PROGRESS, $));
      const l = async ($, m) => {
        const w = Kt.join(m, "current.blockmap");
        await (0, Wt.outputFile)(w, (0, Bl.gzipSync)(JSON.stringify($)));
      }, f = async ($) => {
        const m = Kt.join($, "current.blockmap");
        try {
          if (await (0, Wt.pathExists)(m))
            return JSON.parse((0, Bl.gunzipSync)(await (0, Wt.readFile)(m)).toString());
        } catch (w) {
          this._logger.warn(`Cannot parse blockmap "${m}", error: ${w}`);
        }
        return null;
      }, p = await c(a[1]);
      await l(p, this.downloadedUpdateHelper.cacheDirForPendingUpdate);
      let d = await f(this.downloadedUpdateHelper.cacheDir);
      return d == null && (d = await c(a[0])), await new E9.GenericDifferentialDownloader(t.info, this.httpExecutor, u).download(d, p), !1;
    } catch (o) {
      if (this._logger.error(`Cannot download differentially, fallback to full download: ${o.stack || o}`), this._testOnlyOptions != null)
        throw o;
      return !0;
    }
  }
}
on.AppUpdater = oh;
function b9(e) {
  const t = (0, Pn.prerelease)(e);
  return t != null && t.length > 0;
}
class o_ {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  info(t) {
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  warn(t) {
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  error(t) {
  }
}
on.NoOpLogger = o_;
Object.defineProperty(Hn, "__esModule", { value: !0 });
Hn.BaseUpdater = void 0;
const qg = za, S9 = on;
class P9 extends S9.AppUpdater {
  constructor(t, r) {
    super(t, r), this.quitAndInstallCalled = !1, this.quitHandlerAdded = !1;
  }
  quitAndInstall(t = !1, r = !1) {
    this._logger.info("Install on explicit quitAndInstall"), this.install(t, t ? r : this.autoRunAppAfterInstall) ? setImmediate(() => {
      Cr.autoUpdater.emit("before-quit-for-update"), this.app.quit();
    }) : this.quitAndInstallCalled = !1;
  }
  executeDownload(t) {
    return super.executeDownload({
      ...t,
      done: (r) => (this.dispatchUpdateDownloaded(r), this.addQuitHandler(), Promise.resolve())
    });
  }
  get installerPath() {
    return this.downloadedUpdateHelper == null ? null : this.downloadedUpdateHelper.file;
  }
  // must be sync (because quit even handler is not async)
  install(t = !1, r = !1) {
    if (this.quitAndInstallCalled)
      return this._logger.warn("install call ignored: quitAndInstallCalled is set to true"), !1;
    const n = this.downloadedUpdateHelper, i = this.installerPath, s = n == null ? null : n.downloadedFileInfo;
    if (i == null || s == null)
      return this.dispatchError(new Error("No update filepath provided, can't quit and install")), !1;
    this.quitAndInstallCalled = !0;
    try {
      return this._logger.info(`Install: isSilent: ${t}, isForceRunAfter: ${r}`), this.doInstall({
        isSilent: t,
        isForceRunAfter: r,
        isAdminRightsRequired: s.isAdminRightsRequired
      });
    } catch (o) {
      return this.dispatchError(o), !1;
    }
  }
  addQuitHandler() {
    this.quitHandlerAdded || !this.autoInstallOnAppQuit || (this.quitHandlerAdded = !0, this.app.onQuit((t) => {
      if (this.quitAndInstallCalled) {
        this._logger.info("Update installer has already been triggered. Quitting application.");
        return;
      }
      if (!this.autoInstallOnAppQuit) {
        this._logger.info("Update will not be installed on quit because autoInstallOnAppQuit is set to false.");
        return;
      }
      if (t !== 0) {
        this._logger.info(`Update will be not installed on quit because application is quitting with exit code ${t}`);
        return;
      }
      this._logger.info("Auto install update on quit"), this.install(!0, !1);
    }));
  }
  spawnSyncLog(t, r = [], n = {}) {
    this._logger.info(`Executing: ${t} with args: ${r}`);
    const i = (0, qg.spawnSync)(t, r, {
      env: { ...process.env, ...n },
      encoding: "utf-8",
      shell: !0
    }), { error: s, status: o, stdout: a, stderr: c } = i;
    if (s != null)
      throw this._logger.error(c), s;
    if (o != null && o !== 0)
      throw this._logger.error(c), new Error(`Command ${t} exited with code ${o}`);
    return a.trim();
  }
  /**
   * This handles both node 8 and node 10 way of emitting error when spawning a process
   *   - node 8: Throws the error
   *   - node 10: Emit the error(Need to listen with on)
   */
  // https://github.com/electron-userland/electron-builder/issues/1129
  // Node 8 sends errors: https://nodejs.org/dist/latest-v8.x/docs/api/errors.html#errors_common_system_errors
  async spawnLog(t, r = [], n = void 0, i = "ignore") {
    return this._logger.info(`Executing: ${t} with args: ${r}`), new Promise((s, o) => {
      try {
        const a = { stdio: i, env: n, detached: !0 }, c = (0, qg.spawn)(t, r, a);
        c.on("error", (u) => {
          o(u);
        }), c.unref(), c.pid !== void 0 && s(!0);
      } catch (a) {
        o(a);
      }
    });
  }
}
Hn.BaseUpdater = P9;
var qs = {}, po = {};
Object.defineProperty(po, "__esModule", { value: !0 });
po.FileWithEmbeddedBlockMapDifferentialDownloader = void 0;
const ii = hn, T9 = ho, R9 = ly;
class N9 extends T9.DifferentialDownloader {
  async download() {
    const t = this.blockAwareFileInfo, r = t.size, n = r - (t.blockMapSize + 4);
    this.fileMetadataBuffer = await this.readRemoteBytes(n, r - 1);
    const i = a_(this.fileMetadataBuffer.slice(0, this.fileMetadataBuffer.length - 4));
    await this.doDownload(await O9(this.options.oldFile), i);
  }
}
po.FileWithEmbeddedBlockMapDifferentialDownloader = N9;
function a_(e) {
  return JSON.parse((0, R9.inflateRawSync)(e).toString());
}
async function O9(e) {
  const t = await (0, ii.open)(e, "r");
  try {
    const r = (await (0, ii.fstat)(t)).size, n = Buffer.allocUnsafe(4);
    await (0, ii.read)(t, n, 0, n.length, r - n.length);
    const i = Buffer.allocUnsafe(n.readUInt32BE(0));
    return await (0, ii.read)(t, i, 0, i.length, r - n.length - i.length), await (0, ii.close)(t), a_(i);
  } catch (r) {
    throw await (0, ii.close)(t), r;
  }
}
Object.defineProperty(qs, "__esModule", { value: !0 });
qs.AppImageUpdater = void 0;
const Bg = We, Gg = za, A9 = hn, I9 = fn, fs = Me, C9 = Hn, D9 = po, k9 = Ge, Hg = pn;
class L9 extends C9.BaseUpdater {
  constructor(t, r) {
    super(t, r);
  }
  isUpdaterActive() {
    return process.env.APPIMAGE == null && !this.forceDevUpdateConfig ? (process.env.SNAP == null ? this._logger.warn("APPIMAGE env is not defined, current application is not an AppImage") : this._logger.info("SNAP env is defined, updater is disabled"), !1) : super.isUpdaterActive();
  }
  /*** @private */
  doDownloadUpdate(t) {
    const r = t.updateInfoAndProvider.provider, n = (0, k9.findFile)(r.resolveFiles(t.updateInfoAndProvider.info), "AppImage", ["rpm", "deb", "pacman"]);
    return this.executeDownload({
      fileExtension: "AppImage",
      fileInfo: n,
      downloadUpdateOptions: t,
      task: async (i, s) => {
        const o = process.env.APPIMAGE;
        if (o == null)
          throw (0, Bg.newError)("APPIMAGE env is not defined", "ERR_UPDATER_OLD_FILE_NOT_FOUND");
        (t.disableDifferentialDownload || await this.downloadDifferential(n, o, i, r, t)) && await this.httpExecutor.download(n.url, i, s), await (0, A9.chmod)(i, 493);
      }
    });
  }
  async downloadDifferential(t, r, n, i, s) {
    try {
      const o = {
        newUrl: t.url,
        oldFile: r,
        logger: this._logger,
        newFile: n,
        isUseMultipleRangeRequest: i.isUseMultipleRangeRequest,
        requestHeaders: s.requestHeaders,
        cancellationToken: s.cancellationToken
      };
      return this.listenerCount(Hg.DOWNLOAD_PROGRESS) > 0 && (o.onProgress = (a) => this.emit(Hg.DOWNLOAD_PROGRESS, a)), await new D9.FileWithEmbeddedBlockMapDifferentialDownloader(t.info, this.httpExecutor, o).download(), !1;
    } catch (o) {
      return this._logger.error(`Cannot download differentially, fallback to full download: ${o.stack || o}`), process.platform === "linux";
    }
  }
  doInstall(t) {
    const r = process.env.APPIMAGE;
    if (r == null)
      throw (0, Bg.newError)("APPIMAGE env is not defined", "ERR_UPDATER_OLD_FILE_NOT_FOUND");
    (0, I9.unlinkSync)(r);
    let n;
    const i = fs.basename(r), s = this.installerPath;
    if (s == null)
      return this.dispatchError(new Error("No update filepath provided, can't quit and install")), !1;
    fs.basename(s) === i || !/\d+\.\d+\.\d+/.test(i) ? n = r : n = fs.join(fs.dirname(r), fs.basename(s)), (0, Gg.execFileSync)("mv", ["-f", s, n]), n !== r && this.emit("appimage-filename-updated", n);
    const o = {
      ...process.env,
      APPIMAGE_SILENT_INSTALL: "true"
    };
    return t.isForceRunAfter ? this.spawnLog(n, [], o) : (o.APPIMAGE_EXIT_AFTER_INSTALL = "true", (0, Gg.execFileSync)(n, [], { env: o })), !0;
  }
}
qs.AppImageUpdater = L9;
var Bs = {}, zi = {};
Object.defineProperty(zi, "__esModule", { value: !0 });
zi.LinuxUpdater = void 0;
const F9 = Hn;
class j9 extends F9.BaseUpdater {
  constructor(t, r) {
    super(t, r);
  }
  /**
   * Returns true if the current process is running as root.
   */
  isRunningAsRoot() {
    var t;
    return ((t = process.getuid) === null || t === void 0 ? void 0 : t.call(process)) === 0;
  }
  /**
   * Sanitizies the installer path for using with command line tools.
   */
  get installerPath() {
    var t, r;
    return (r = (t = super.installerPath) === null || t === void 0 ? void 0 : t.replace(/\\/g, "\\\\").replace(/ /g, "\\ ")) !== null && r !== void 0 ? r : null;
  }
  runCommandWithSudoIfNeeded(t) {
    if (this.isRunningAsRoot())
      return this._logger.info("Running as root, no need to use sudo"), this.spawnSyncLog(t[0], t.slice(1));
    const { name: r } = this.app, n = `"${r} would like to update"`, i = this.sudoWithArgs(n);
    this._logger.info(`Running as non-root user, using sudo to install: ${i}`);
    let s = '"';
    return (/pkexec/i.test(i[0]) || i[0] === "sudo") && (s = ""), this.spawnSyncLog(i[0], [...i.length > 1 ? i.slice(1) : [], `${s}/bin/bash`, "-c", `'${t.join(" ")}'${s}`]);
  }
  sudoWithArgs(t) {
    const r = this.determineSudoCommand(), n = [r];
    return /kdesudo/i.test(r) ? (n.push("--comment", t), n.push("-c")) : /gksudo/i.test(r) ? n.push("--message", t) : /pkexec/i.test(r) && n.push("--disable-internal-agent"), n;
  }
  hasCommand(t) {
    try {
      return this.spawnSyncLog("command", ["-v", t]), !0;
    } catch {
      return !1;
    }
  }
  determineSudoCommand() {
    const t = ["gksudo", "kdesudo", "pkexec", "beesu"];
    for (const r of t)
      if (this.hasCommand(r))
        return r;
    return "sudo";
  }
  /**
   * Detects the package manager to use based on the available commands.
   * Allows overriding the default behavior by setting the ELECTRON_BUILDER_LINUX_PACKAGE_MANAGER environment variable.
   * If the environment variable is set, it will be used directly. (This is useful for testing each package manager logic path.)
   * Otherwise, it checks for the presence of the specified package manager commands in the order provided.
   * @param pms - An array of package manager commands to check for, in priority order.
   * @returns The detected package manager command or "unknown" if none are found.
   */
  detectPackageManager(t) {
    var r;
    const n = (r = process.env.ELECTRON_BUILDER_LINUX_PACKAGE_MANAGER) === null || r === void 0 ? void 0 : r.trim();
    if (n)
      return n;
    for (const i of t)
      if (this.hasCommand(i))
        return i;
    return this._logger.warn(`No package manager found in the list: ${t.join(", ")}. Defaulting to the first one: ${t[0]}`), t[0];
  }
}
zi.LinuxUpdater = j9;
Object.defineProperty(Bs, "__esModule", { value: !0 });
Bs.DebUpdater = void 0;
const U9 = Ge, zg = pn, M9 = zi;
class ah extends M9.LinuxUpdater {
  constructor(t, r) {
    super(t, r);
  }
  /*** @private */
  doDownloadUpdate(t) {
    const r = t.updateInfoAndProvider.provider, n = (0, U9.findFile)(r.resolveFiles(t.updateInfoAndProvider.info), "deb", ["AppImage", "rpm", "pacman"]);
    return this.executeDownload({
      fileExtension: "deb",
      fileInfo: n,
      downloadUpdateOptions: t,
      task: async (i, s) => {
        this.listenerCount(zg.DOWNLOAD_PROGRESS) > 0 && (s.onProgress = (o) => this.emit(zg.DOWNLOAD_PROGRESS, o)), await this.httpExecutor.download(n.url, i, s);
      }
    });
  }
  doInstall(t) {
    const r = this.installerPath;
    if (r == null)
      return this.dispatchError(new Error("No update filepath provided, can't quit and install")), !1;
    if (!this.hasCommand("dpkg") && !this.hasCommand("apt"))
      return this.dispatchError(new Error("Neither dpkg nor apt command found. Cannot install .deb package.")), !1;
    const n = ["dpkg", "apt"], i = this.detectPackageManager(n);
    try {
      ah.installWithCommandRunner(i, r, this.runCommandWithSudoIfNeeded.bind(this), this._logger);
    } catch (s) {
      return this.dispatchError(s), !1;
    }
    return t.isForceRunAfter && this.app.relaunch(), !0;
  }
  static installWithCommandRunner(t, r, n, i) {
    var s;
    if (t === "dpkg")
      try {
        n(["dpkg", "-i", r]);
      } catch (o) {
        i.warn((s = o.message) !== null && s !== void 0 ? s : o), i.warn("dpkg installation failed, trying to fix broken dependencies with apt-get"), n(["apt-get", "install", "-f", "-y"]);
      }
    else if (t === "apt")
      i.warn("Using apt to install a local .deb. This may fail for unsigned packages unless properly configured."), n([
        "apt",
        "install",
        "-y",
        "--allow-unauthenticated",
        // needed for unsigned .debs
        "--allow-downgrades",
        // allow lower version installs
        "--allow-change-held-packages",
        r
      ]);
    else
      throw new Error(`Package manager ${t} not supported`);
  }
}
Bs.DebUpdater = ah;
var Gs = {};
Object.defineProperty(Gs, "__esModule", { value: !0 });
Gs.PacmanUpdater = void 0;
const Wg = pn, x9 = Ge, V9 = zi;
class ch extends V9.LinuxUpdater {
  constructor(t, r) {
    super(t, r);
  }
  /*** @private */
  doDownloadUpdate(t) {
    const r = t.updateInfoAndProvider.provider, n = (0, x9.findFile)(r.resolveFiles(t.updateInfoAndProvider.info), "pacman", ["AppImage", "deb", "rpm"]);
    return this.executeDownload({
      fileExtension: "pacman",
      fileInfo: n,
      downloadUpdateOptions: t,
      task: async (i, s) => {
        this.listenerCount(Wg.DOWNLOAD_PROGRESS) > 0 && (s.onProgress = (o) => this.emit(Wg.DOWNLOAD_PROGRESS, o)), await this.httpExecutor.download(n.url, i, s);
      }
    });
  }
  doInstall(t) {
    const r = this.installerPath;
    if (r == null)
      return this.dispatchError(new Error("No update filepath provided, can't quit and install")), !1;
    try {
      ch.installWithCommandRunner(r, this.runCommandWithSudoIfNeeded.bind(this), this._logger);
    } catch (n) {
      return this.dispatchError(n), !1;
    }
    return t.isForceRunAfter && this.app.relaunch(), !0;
  }
  static installWithCommandRunner(t, r, n) {
    var i;
    try {
      r(["pacman", "-U", "--noconfirm", t]);
    } catch (s) {
      n.warn((i = s.message) !== null && i !== void 0 ? i : s), n.warn("pacman installation failed, attempting to update package database and retry");
      try {
        r(["pacman", "-Sy", "--noconfirm"]), r(["pacman", "-U", "--noconfirm", t]);
      } catch (o) {
        throw n.error("Retry after pacman -Sy failed"), o;
      }
    }
  }
}
Gs.PacmanUpdater = ch;
var Hs = {};
Object.defineProperty(Hs, "__esModule", { value: !0 });
Hs.RpmUpdater = void 0;
const Kg = pn, q9 = Ge, B9 = zi;
class lh extends B9.LinuxUpdater {
  constructor(t, r) {
    super(t, r);
  }
  /*** @private */
  doDownloadUpdate(t) {
    const r = t.updateInfoAndProvider.provider, n = (0, q9.findFile)(r.resolveFiles(t.updateInfoAndProvider.info), "rpm", ["AppImage", "deb", "pacman"]);
    return this.executeDownload({
      fileExtension: "rpm",
      fileInfo: n,
      downloadUpdateOptions: t,
      task: async (i, s) => {
        this.listenerCount(Kg.DOWNLOAD_PROGRESS) > 0 && (s.onProgress = (o) => this.emit(Kg.DOWNLOAD_PROGRESS, o)), await this.httpExecutor.download(n.url, i, s);
      }
    });
  }
  doInstall(t) {
    const r = this.installerPath;
    if (r == null)
      return this.dispatchError(new Error("No update filepath provided, can't quit and install")), !1;
    const n = ["zypper", "dnf", "yum", "rpm"], i = this.detectPackageManager(n);
    try {
      lh.installWithCommandRunner(i, r, this.runCommandWithSudoIfNeeded.bind(this), this._logger);
    } catch (s) {
      return this.dispatchError(s), !1;
    }
    return t.isForceRunAfter && this.app.relaunch(), !0;
  }
  static installWithCommandRunner(t, r, n, i) {
    if (t === "zypper")
      return n(["zypper", "--non-interactive", "--no-refresh", "install", "--allow-unsigned-rpm", "-f", r]);
    if (t === "dnf")
      return n(["dnf", "install", "--nogpgcheck", "-y", r]);
    if (t === "yum")
      return n(["yum", "install", "--nogpgcheck", "-y", r]);
    if (t === "rpm")
      return i.warn("Installing with rpm only (no dependency resolution)."), n(["rpm", "-Uvh", "--replacepkgs", "--replacefiles", "--nodeps", r]);
    throw new Error(`Package manager ${t} not supported`);
  }
}
Hs.RpmUpdater = lh;
var zs = {};
Object.defineProperty(zs, "__esModule", { value: !0 });
zs.MacUpdater = void 0;
const Yg = We, Gl = hn, G9 = fn, Xg = Me, H9 = yw, z9 = on, W9 = Ge, Jg = za, Qg = Ys;
class K9 extends z9.AppUpdater {
  constructor(t, r) {
    super(t, r), this.nativeUpdater = Cr.autoUpdater, this.squirrelDownloadedUpdate = !1, this.nativeUpdater.on("error", (n) => {
      this._logger.warn(n), this.emit("error", n);
    }), this.nativeUpdater.on("update-downloaded", () => {
      this.squirrelDownloadedUpdate = !0, this.debug("nativeUpdater.update-downloaded");
    });
  }
  debug(t) {
    this._logger.debug != null && this._logger.debug(t);
  }
  closeServerIfExists() {
    this.server && (this.debug("Closing proxy server"), this.server.close((t) => {
      t && this.debug("proxy server wasn't already open, probably attempted closing again as a safety check before quit");
    }));
  }
  async doDownloadUpdate(t) {
    let r = t.updateInfoAndProvider.provider.resolveFiles(t.updateInfoAndProvider.info);
    const n = this._logger, i = "sysctl.proc_translated";
    let s = !1;
    try {
      this.debug("Checking for macOS Rosetta environment"), s = (0, Jg.execFileSync)("sysctl", [i], { encoding: "utf8" }).includes(`${i}: 1`), n.info(`Checked for macOS Rosetta environment (isRosetta=${s})`);
    } catch (f) {
      n.warn(`sysctl shell command to check for macOS Rosetta environment failed: ${f}`);
    }
    let o = !1;
    try {
      this.debug("Checking for arm64 in uname");
      const p = (0, Jg.execFileSync)("uname", ["-a"], { encoding: "utf8" }).includes("ARM");
      n.info(`Checked 'uname -a': arm64=${p}`), o = o || p;
    } catch (f) {
      n.warn(`uname shell command to check for arm64 failed: ${f}`);
    }
    o = o || process.arch === "arm64" || s;
    const a = (f) => {
      var p;
      return f.url.pathname.includes("arm64") || ((p = f.info.url) === null || p === void 0 ? void 0 : p.includes("arm64"));
    };
    o && r.some(a) ? r = r.filter((f) => o === a(f)) : r = r.filter((f) => !a(f));
    const c = (0, W9.findFile)(r, "zip", ["pkg", "dmg"]);
    if (c == null)
      throw (0, Yg.newError)(`ZIP file not provided: ${(0, Yg.safeStringifyJson)(r)}`, "ERR_UPDATER_ZIP_FILE_NOT_FOUND");
    const u = t.updateInfoAndProvider.provider, l = "update.zip";
    return this.executeDownload({
      fileExtension: "zip",
      fileInfo: c,
      downloadUpdateOptions: t,
      task: async (f, p) => {
        const d = Xg.join(this.downloadedUpdateHelper.cacheDir, l), $ = () => (0, Gl.pathExistsSync)(d) ? !t.disableDifferentialDownload : (n.info("Unable to locate previous update.zip for differential download (is this first install?), falling back to full download"), !1);
        let m = !0;
        $() && (m = await this.differentialDownloadInstaller(c, t, f, u, l)), m && await this.httpExecutor.download(c.url, f, p);
      },
      done: async (f) => {
        if (!t.disableDifferentialDownload)
          try {
            const p = Xg.join(this.downloadedUpdateHelper.cacheDir, l);
            await (0, Gl.copyFile)(f.downloadedFile, p);
          } catch (p) {
            this._logger.warn(`Unable to copy file for caching for future differential downloads: ${p.message}`);
          }
        return this.updateDownloaded(c, f);
      }
    });
  }
  async updateDownloaded(t, r) {
    var n;
    const i = r.downloadedFile, s = (n = t.info.size) !== null && n !== void 0 ? n : (await (0, Gl.stat)(i)).size, o = this._logger, a = `fileToProxy=${t.url.href}`;
    this.closeServerIfExists(), this.debug(`Creating proxy server for native Squirrel.Mac (${a})`), this.server = (0, H9.createServer)(), this.debug(`Proxy server for native Squirrel.Mac is created (${a})`), this.server.on("close", () => {
      o.info(`Proxy server for native Squirrel.Mac is closed (${a})`);
    });
    const c = (u) => {
      const l = u.address();
      return typeof l == "string" ? l : `http://127.0.0.1:${l == null ? void 0 : l.port}`;
    };
    return await new Promise((u, l) => {
      const f = (0, Qg.randomBytes)(64).toString("base64").replace(/\//g, "_").replace(/\+/g, "-"), p = Buffer.from(`autoupdater:${f}`, "ascii"), d = `/${(0, Qg.randomBytes)(64).toString("hex")}.zip`;
      this.server.on("request", ($, m) => {
        const w = $.url;
        if (o.info(`${w} requested`), w === "/") {
          if (!$.headers.authorization || $.headers.authorization.indexOf("Basic ") === -1) {
            m.statusCode = 401, m.statusMessage = "Invalid Authentication Credentials", m.end(), o.warn("No authenthication info");
            return;
          }
          const T = $.headers.authorization.split(" ")[1], k = Buffer.from(T, "base64").toString("ascii"), [M, W] = k.split(":");
          if (M !== "autoupdater" || W !== f) {
            m.statusCode = 401, m.statusMessage = "Invalid Authentication Credentials", m.end(), o.warn("Invalid authenthication credentials");
            return;
          }
          const X = Buffer.from(`{ "url": "${c(this.server)}${d}" }`);
          m.writeHead(200, { "Content-Type": "application/json", "Content-Length": X.length }), m.end(X);
          return;
        }
        if (!w.startsWith(d)) {
          o.warn(`${w} requested, but not supported`), m.writeHead(404), m.end();
          return;
        }
        o.info(`${d} requested by Squirrel.Mac, pipe ${i}`);
        let g = !1;
        m.on("finish", () => {
          g || (this.nativeUpdater.removeListener("error", l), u([]));
        });
        const E = (0, G9.createReadStream)(i);
        E.on("error", (T) => {
          try {
            m.end();
          } catch (k) {
            o.warn(`cannot end response: ${k}`);
          }
          g = !0, this.nativeUpdater.removeListener("error", l), l(new Error(`Cannot pipe "${i}": ${T}`));
        }), m.writeHead(200, {
          "Content-Type": "application/zip",
          "Content-Length": s
        }), E.pipe(m);
      }), this.debug(`Proxy server for native Squirrel.Mac is starting to listen (${a})`), this.server.listen(0, "127.0.0.1", () => {
        this.debug(`Proxy server for native Squirrel.Mac is listening (address=${c(this.server)}, ${a})`), this.nativeUpdater.setFeedURL({
          url: c(this.server),
          headers: {
            "Cache-Control": "no-cache",
            Authorization: `Basic ${p.toString("base64")}`
          }
        }), this.dispatchUpdateDownloaded(r), this.autoInstallOnAppQuit ? (this.nativeUpdater.once("error", l), this.nativeUpdater.checkForUpdates()) : u([]);
      });
    });
  }
  handleUpdateDownloaded() {
    this.autoRunAppAfterInstall ? this.nativeUpdater.quitAndInstall() : this.app.quit(), this.closeServerIfExists();
  }
  quitAndInstall() {
    this.squirrelDownloadedUpdate ? this.handleUpdateDownloaded() : (this.nativeUpdater.on("update-downloaded", () => this.handleUpdateDownloaded()), this.autoInstallOnAppQuit || this.nativeUpdater.checkForUpdates());
  }
}
zs.MacUpdater = K9;
var Ws = {}, uh = {};
Object.defineProperty(uh, "__esModule", { value: !0 });
uh.verifySignature = X9;
const Zg = We, c_ = za, Y9 = Wa, ey = Me;
function l_(e, t) {
  return ['set "PSModulePath=" & chcp 65001 >NUL & powershell.exe', ["-NoProfile", "-NonInteractive", "-InputFormat", "None", "-Command", e], {
    shell: !0,
    timeout: t
  }];
}
function X9(e, t, r) {
  return new Promise((n, i) => {
    const s = t.replace(/'/g, "''");
    r.info(`Verifying signature ${s}`), (0, c_.execFile)(...l_(`"Get-AuthenticodeSignature -LiteralPath '${s}' | ConvertTo-Json -Compress"`, 20 * 1e3), (o, a, c) => {
      var u;
      try {
        if (o != null || c) {
          Hl(r, o, c, i), n(null);
          return;
        }
        const l = J9(a);
        if (l.Status === 0) {
          try {
            const $ = ey.normalize(l.Path), m = ey.normalize(t);
            if (r.info(`LiteralPath: ${$}. Update Path: ${m}`), $ !== m) {
              Hl(r, new Error(`LiteralPath of ${$} is different than ${m}`), c, i), n(null);
              return;
            }
          } catch ($) {
            r.warn(`Unable to verify LiteralPath of update asset due to missing data.Path. Skipping this step of validation. Message: ${(u = $.message) !== null && u !== void 0 ? u : $.stack}`);
          }
          const p = (0, Zg.parseDn)(l.SignerCertificate.Subject);
          let d = !1;
          for (const $ of e) {
            const m = (0, Zg.parseDn)($);
            if (m.size ? d = Array.from(m.keys()).every((g) => m.get(g) === p.get(g)) : $ === p.get("CN") && (r.warn(`Signature validated using only CN ${$}. Please add your full Distinguished Name (DN) to publisherNames configuration`), d = !0), d) {
              n(null);
              return;
            }
          }
        }
        const f = `publisherNames: ${e.join(" | ")}, raw info: ` + JSON.stringify(l, (p, d) => p === "RawData" ? void 0 : d, 2);
        r.warn(`Sign verification failed, installer signed with incorrect certificate: ${f}`), n(f);
      } catch (l) {
        Hl(r, l, null, i), n(null);
        return;
      }
    });
  });
}
function J9(e) {
  const t = JSON.parse(e);
  delete t.PrivateKey, delete t.IsOSBinary, delete t.SignatureType;
  const r = t.SignerCertificate;
  return r != null && (delete r.Archived, delete r.Extensions, delete r.Handle, delete r.HasPrivateKey, delete r.SubjectName), t;
}
function Hl(e, t, r, n) {
  if (Q9()) {
    e.warn(`Cannot execute Get-AuthenticodeSignature: ${t || r}. Ignoring signature validation due to unsupported powershell version. Please upgrade to powershell 3 or higher.`);
    return;
  }
  try {
    (0, c_.execFileSync)(...l_("ConvertTo-Json test", 10 * 1e3));
  } catch (i) {
    e.warn(`Cannot execute ConvertTo-Json: ${i.message}. Ignoring signature validation due to unsupported powershell version. Please upgrade to powershell 3 or higher.`);
    return;
  }
  t != null && n(t), r && n(new Error(`Cannot execute Get-AuthenticodeSignature, stderr: ${r}. Failing signature validation due to unknown stderr.`));
}
function Q9() {
  const e = Y9.release();
  return e.startsWith("6.") && !e.startsWith("6.3");
}
Object.defineProperty(Ws, "__esModule", { value: !0 });
Ws.NsisUpdater = void 0;
const ia = We, ty = Me, Z9 = Hn, eq = po, ry = pn, tq = Ge, rq = hn, nq = uh, ny = dn;
class iq extends Z9.BaseUpdater {
  constructor(t, r) {
    super(t, r), this._verifyUpdateCodeSignature = (n, i) => (0, nq.verifySignature)(n, i, this._logger);
  }
  /**
   * The verifyUpdateCodeSignature. You can pass [win-verify-signature](https://github.com/beyondkmp/win-verify-trust) or another custom verify function: ` (publisherName: string[], path: string) => Promise<string | null>`.
   * The default verify function uses [windowsExecutableCodeSignatureVerifier](https://github.com/electron-userland/electron-builder/blob/master/packages/electron-updater/src/windowsExecutableCodeSignatureVerifier.ts)
   */
  get verifyUpdateCodeSignature() {
    return this._verifyUpdateCodeSignature;
  }
  set verifyUpdateCodeSignature(t) {
    t && (this._verifyUpdateCodeSignature = t);
  }
  /*** @private */
  doDownloadUpdate(t) {
    const r = t.updateInfoAndProvider.provider, n = (0, tq.findFile)(r.resolveFiles(t.updateInfoAndProvider.info), "exe");
    return this.executeDownload({
      fileExtension: "exe",
      downloadUpdateOptions: t,
      fileInfo: n,
      task: async (i, s, o, a) => {
        const c = n.packageInfo, u = c != null && o != null;
        if (u && t.disableWebInstaller)
          throw (0, ia.newError)(`Unable to download new version ${t.updateInfoAndProvider.info.version}. Web Installers are disabled`, "ERR_UPDATER_WEB_INSTALLER_DISABLED");
        !u && !t.disableWebInstaller && this._logger.warn("disableWebInstaller is set to false, you should set it to true if you do not plan on using a web installer. This will default to true in a future version."), (u || t.disableDifferentialDownload || await this.differentialDownloadInstaller(n, t, i, r, ia.CURRENT_APP_INSTALLER_FILE_NAME)) && await this.httpExecutor.download(n.url, i, s);
        const l = await this.verifySignature(i);
        if (l != null)
          throw await a(), (0, ia.newError)(`New version ${t.updateInfoAndProvider.info.version} is not signed by the application owner: ${l}`, "ERR_UPDATER_INVALID_SIGNATURE");
        if (u && await this.differentialDownloadWebPackage(t, c, o, r))
          try {
            await this.httpExecutor.download(new ny.URL(c.path), o, {
              headers: t.requestHeaders,
              cancellationToken: t.cancellationToken,
              sha512: c.sha512
            });
          } catch (f) {
            try {
              await (0, rq.unlink)(o);
            } catch {
            }
            throw f;
          }
      }
    });
  }
  // $certificateInfo = (Get-AuthenticodeSignature 'xxx\yyy.exe'
  // | where {$_.Status.Equals([System.Management.Automation.SignatureStatus]::Valid) -and $_.SignerCertificate.Subject.Contains("CN=siemens.com")})
  // | Out-String ; if ($certificateInfo) { exit 0 } else { exit 1 }
  async verifySignature(t) {
    let r;
    try {
      if (r = (await this.configOnDisk.value).publisherName, r == null)
        return null;
    } catch (n) {
      if (n.code === "ENOENT")
        return null;
      throw n;
    }
    return await this._verifyUpdateCodeSignature(Array.isArray(r) ? r : [r], t);
  }
  doInstall(t) {
    const r = this.installerPath;
    if (r == null)
      return this.dispatchError(new Error("No update filepath provided, can't quit and install")), !1;
    const n = ["--updated"];
    t.isSilent && n.push("/S"), t.isForceRunAfter && n.push("--force-run"), this.installDirectory && n.push(`/D=${this.installDirectory}`);
    const i = this.downloadedUpdateHelper == null ? null : this.downloadedUpdateHelper.packageFile;
    i != null && n.push(`--package-file=${i}`);
    const s = () => {
      this.spawnLog(ty.join(process.resourcesPath, "elevate.exe"), [r].concat(n)).catch((o) => this.dispatchError(o));
    };
    return t.isAdminRightsRequired ? (this._logger.info("isAdminRightsRequired is set to true, run installer using elevate.exe"), s(), !0) : (this.spawnLog(r, n).catch((o) => {
      const a = o.code;
      this._logger.info(`Cannot run installer: error code: ${a}, error message: "${o.message}", will be executed again using elevate if EACCES, and will try to use electron.shell.openItem if ENOENT`), a === "UNKNOWN" || a === "EACCES" ? s() : a === "ENOENT" ? Cr.shell.openPath(r).catch((c) => this.dispatchError(c)) : this.dispatchError(o);
    }), !0);
  }
  async differentialDownloadWebPackage(t, r, n, i) {
    if (r.blockMapSize == null)
      return !0;
    try {
      const s = {
        newUrl: new ny.URL(r.path),
        oldFile: ty.join(this.downloadedUpdateHelper.cacheDir, ia.CURRENT_APP_PACKAGE_FILE_NAME),
        logger: this._logger,
        newFile: n,
        requestHeaders: this.requestHeaders,
        isUseMultipleRangeRequest: i.isUseMultipleRangeRequest,
        cancellationToken: t.cancellationToken
      };
      this.listenerCount(ry.DOWNLOAD_PROGRESS) > 0 && (s.onProgress = (o) => this.emit(ry.DOWNLOAD_PROGRESS, o)), await new eq.FileWithEmbeddedBlockMapDifferentialDownloader(r, this.httpExecutor, s).download();
    } catch (s) {
      return this._logger.error(`Cannot download differentially, fallback to full download: ${s.stack || s}`), process.platform === "win32";
    }
    return !1;
  }
}
Ws.NsisUpdater = iq;
(function(e) {
  var t = vt && vt.__createBinding || (Object.create ? function(w, g, E, T) {
    T === void 0 && (T = E);
    var k = Object.getOwnPropertyDescriptor(g, E);
    (!k || ("get" in k ? !g.__esModule : k.writable || k.configurable)) && (k = { enumerable: !0, get: function() {
      return g[E];
    } }), Object.defineProperty(w, T, k);
  } : function(w, g, E, T) {
    T === void 0 && (T = E), w[T] = g[E];
  }), r = vt && vt.__exportStar || function(w, g) {
    for (var E in w) E !== "default" && !Object.prototype.hasOwnProperty.call(g, E) && t(g, w, E);
  };
  Object.defineProperty(e, "__esModule", { value: !0 }), e.NsisUpdater = e.MacUpdater = e.RpmUpdater = e.PacmanUpdater = e.DebUpdater = e.AppImageUpdater = e.Provider = e.NoOpLogger = e.AppUpdater = e.BaseUpdater = void 0;
  const n = hn, i = Me;
  var s = Hn;
  Object.defineProperty(e, "BaseUpdater", { enumerable: !0, get: function() {
    return s.BaseUpdater;
  } });
  var o = on;
  Object.defineProperty(e, "AppUpdater", { enumerable: !0, get: function() {
    return o.AppUpdater;
  } }), Object.defineProperty(e, "NoOpLogger", { enumerable: !0, get: function() {
    return o.NoOpLogger;
  } });
  var a = Ge;
  Object.defineProperty(e, "Provider", { enumerable: !0, get: function() {
    return a.Provider;
  } });
  var c = qs;
  Object.defineProperty(e, "AppImageUpdater", { enumerable: !0, get: function() {
    return c.AppImageUpdater;
  } });
  var u = Bs;
  Object.defineProperty(e, "DebUpdater", { enumerable: !0, get: function() {
    return u.DebUpdater;
  } });
  var l = Gs;
  Object.defineProperty(e, "PacmanUpdater", { enumerable: !0, get: function() {
    return l.PacmanUpdater;
  } });
  var f = Hs;
  Object.defineProperty(e, "RpmUpdater", { enumerable: !0, get: function() {
    return f.RpmUpdater;
  } });
  var p = zs;
  Object.defineProperty(e, "MacUpdater", { enumerable: !0, get: function() {
    return p.MacUpdater;
  } });
  var d = Ws;
  Object.defineProperty(e, "NsisUpdater", { enumerable: !0, get: function() {
    return d.NsisUpdater;
  } }), r(pn, e);
  let $;
  function m() {
    if (process.platform === "win32")
      $ = new Ws.NsisUpdater();
    else if (process.platform === "darwin")
      $ = new zs.MacUpdater();
    else {
      $ = new qs.AppImageUpdater();
      try {
        const w = i.join(process.resourcesPath, "package-type");
        if (!(0, n.existsSync)(w))
          return $;
        switch ((0, n.readFileSync)(w).toString().trim()) {
          case "deb":
            $ = new Bs.DebUpdater();
            break;
          case "rpm":
            $ = new Hs.RpmUpdater();
            break;
          case "pacman":
            $ = new Gs.PacmanUpdater();
            break;
          default:
            break;
        }
      } catch (w) {
        console.warn("Unable to detect 'package-type' for autoUpdater (rpm/deb/pacman support). If you'd like to expand support, please consider contributing to electron-builder", w.message);
      }
    }
    return $;
  }
  Object.defineProperty(e, "autoUpdater", {
    enumerable: !0,
    get: () => $ || m()
  });
})(kt);
let Ea = null;
function si(e, ...t) {
  const r = Ea == null ? void 0 : Ea();
  r && !r.isDestroyed() && r.webContents.send(e, ...t);
}
function sq(e) {
  Ea = e, kt.autoUpdater.autoDownload = !1, kt.autoUpdater.autoInstallOnAppQuit = !0, kt.autoUpdater.on("checking-for-update", () => {
    console.log("[updater] Checking for update…"), si("updater:checking");
  }), kt.autoUpdater.on("update-available", (t) => {
    console.log("[updater] Update available:", t.version), si("updater:available", {
      version: t.version,
      releaseNotes: t.releaseNotes,
      releaseDate: t.releaseDate
    });
  }), kt.autoUpdater.on("update-not-available", () => {
    console.log("[updater] Up to date"), si("updater:not-available");
  }), kt.autoUpdater.on("download-progress", (t) => {
    si("updater:download-progress", {
      percent: t.percent,
      bytesPerSecond: t.bytesPerSecond,
      transferred: t.transferred,
      total: t.total
    });
  }), kt.autoUpdater.on("update-downloaded", (t) => {
    console.log("[updater] Update downloaded:", t.version), si("updater:downloaded", { version: t.version });
  }), kt.autoUpdater.on("error", (t) => {
    console.error("[updater] Error:", t.message), si("updater:error", t.message);
  }), hr.handle("updater:check", async () => {
    try {
      const t = await kt.autoUpdater.checkForUpdates();
      return (t == null ? void 0 : t.updateInfo) ?? null;
    } catch (t) {
      return console.error("[updater] Check failed:", t), null;
    }
  }), hr.handle("updater:download", async () => {
    try {
      return await kt.autoUpdater.downloadUpdate(), !0;
    } catch (t) {
      return console.error("[updater] Download failed:", t), !1;
    }
  }), hr.handle("updater:install", () => {
    kt.autoUpdater.quitAndInstall(!1, !0);
  }), setTimeout(() => {
    kt.autoUpdater.checkForUpdates().catch(() => {
    });
  }, 1e4);
}
const zl = Number(process.env.AUTH_CALLBACK_PORT) || 38473, oq = pe.dirname(sy(import.meta.url));
process.env.APP_ROOT = pe.join(oq, "../..");
const aq = pe.join(process.env.APP_ROOT, "dist-electron/main"), ba = pe.join(process.env.APP_ROOT, "dist"), $i = process.env.VITE_DEV_SERVER_URL, Sa = pe.join(aq, "preload.cjs"), cq = pe.join(ba, "index.html");
Ou.release().startsWith("6.1") && ft.disableHardwareAcceleration();
process.platform === "win32" && ft.setAppUserModelId(ft.getName());
ft.setAsDefaultProtocolClient("vidro");
ft.requestSingleInstanceLock() || (ft.quit(), process.exit(0));
let ke = null;
async function u_() {
  ke = new tr({
    width: 380,
    height: 520,
    minWidth: 340,
    minHeight: 520,
    title: Vn,
    icon: hc(),
    webPreferences: {
      preload: Sa,
      contextIsolation: !0,
      nodeIntegration: !1,
      sandbox: !1,
      /** While recording, the window is often in the background; throttled RAF freezes canvas + webcam PiP. */
      backgroundThrottling: !1
    }
  }), $i ? (ke.loadURL($i), ke.webContents.openDevTools()) : ke.loadFile(cq), ke.webContents.setWindowOpenHandler(({ url: e }) => ((e.startsWith("https:") || e.startsWith("http:")) && iy.openExternal(e), { action: "deny" })), ke.on("closed", () => {
    Q0(), ke = null;
  });
}
function lq() {
  dw.handle("vidro", (e) => (Fc(e.url), new Response("")));
}
function Fc(e) {
  if (e.startsWith("vidro://auth"))
    try {
      const r = new URL(e).searchParams.get("token");
      r && f_(r);
    } catch {
    }
}
function f_(e) {
  console.log("[auth] applyTokenToApp called, token length:", e == null ? void 0 : e.length), dr.set("authToken", e);
  const t = ke && !ke.isDestroyed();
  if (console.log("[auth] mainWindow exists:", !!ke, "will notify renderer:", t), t && ke) {
    const r = ke;
    r.webContents.send("auth:token-received", e);
    const n = JSON.stringify(e);
    r.webContents.executeJavaScript(
      `(function(){var t=${n};if(window.__vidroSetToken)window.__vidroSetToken(t);})();`
    ).catch(() => {
    }), r.focus(), console.log("[auth] Sent IPC + executeJavaScript to renderer");
  }
}
const uq = JSON.stringify({ ok: !0, app: "vidro" });
function Wl() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
}
function fq() {
  const e = hw.createServer((t, r) => {
    const n = new URL(t.url ?? "/", "http://localhost");
    if (n.pathname !== "/token" && n.pathname !== "/vidro-desktop-ping" && console.log("[auth-server] Request:", t.method, n.pathname, "hasToken:", n.searchParams.has("token"), "pid:", process.pid), n.pathname === "/vidro-desktop-ping") {
      if (t.method === "OPTIONS") {
        r.writeHead(204, Wl()), r.end();
        return;
      }
      if (t.method === "GET" || t.method === "HEAD") {
        r.writeHead(200, {
          "Content-Type": "application/json; charset=utf-8",
          ...Wl()
        }), t.method === "GET" ? r.end(uq) : r.end();
        return;
      }
      r.writeHead(405, Wl()), r.end();
      return;
    }
    if (n.pathname === "/auth" && n.searchParams.has("token")) {
      const i = n.searchParams.get("token") ?? "";
      console.log("[auth-server] Received token, length:", i.length), i && f_(i), r.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }), r.end(
        `<!DOCTYPE html><html><head><title>Signed in</title></head><body style="font-family:system-ui;padding:2rem;text-align:center"><h1>Signed in successfully</h1><p>You can close this window and return to the ${Vn} app.</p></body></html>`
      );
    } else if (n.pathname === "/token" && t.method === "GET") {
      const i = dr.get("authToken", null);
      r.writeHead(200, {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      }), r.end(JSON.stringify({ token: i }));
    } else n.pathname === "/sign-out" && t.method === "POST" ? (dr.set("authToken", null), r.writeHead(200, {
      "Access-Control-Allow-Origin": "*"
    }), r.end()) : (r.writeHead(404), r.end());
  });
  e.listen(zl, "127.0.0.1", () => {
    console.log("[auth-server] Listening on port", zl, "pid:", process.pid);
  }), e.on("error", (t) => {
    t.code === "EADDRINUSE" ? console.warn(`[auth-server] Port ${zl} in use - close other ${Vn} instances and restart`) : console.error("[auth-server]", t);
  });
}
ft.whenReady().then(async () => {
  lq(), fq(), $k(Ah.defaultSession), vk(Ah.defaultSession, () => ke), yk(hr, () => ke), Ok(hr, {
    getMainWindow: () => ke,
    preloadPath: Sa,
    rendererDist: ba,
    devServerUrl: $i
  }), Rk(hr, {
    getMainWindow: () => ke,
    preloadPath: Sa,
    rendererDist: ba,
    devServerUrl: $i
  }), Ik(hr), Dk(hr, () => ke), Fk(hr, {
    getMainWindow: () => ke,
    preloadPath: Sa,
    rendererDist: ba,
    devServerUrl: $i
  }), await u_(), $i || sq(() => ke);
  const t = process.argv.find((r) => r.startsWith("vidro://"));
  t && Fc(t);
});
ft.on("open-url", (e, t) => {
  e.preventDefault(), Fc(t);
});
ft.on("window-all-closed", () => {
  process.platform !== "darwin" && ft.quit();
});
ft.on("second-instance", (e, t) => {
  const r = t.find((n) => n.startsWith("vidro://"));
  r && Fc(r), ke && (ke.isMinimized() && ke.restore(), ke.focus());
});
ft.on("activate", () => {
  const e = tr.getAllWindows();
  e.length ? e[0].focus() : u_();
});
function Bq() {
  return ke;
}
export {
  Bq as getMainWindow
};
