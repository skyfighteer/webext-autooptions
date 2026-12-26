"use strict";
(() => {
  // ../dist/index.mjs
  var o = class extends Error {
    constructor(n, t) {
      super(n), this.name = "AutoOptions Error", t && console.log(t);
    }
  };
  var d = chrome.runtime.getManifest();
  var Ee = typeof process < "u" && false;
  function f(e, ...n) {
    Ee && console.log(`webext-autooptions: ${e}`, ...n);
  }
  var O;
  var Oe = { lang: void 0, message: void 0, abortEarly: void 0, abortPipeEarly: void 0 };
  function N(e) {
    return !e && !O ? Oe : { lang: e?.lang ?? O?.lang, message: e?.message, abortEarly: e?.abortEarly ?? O?.abortEarly, abortPipeEarly: e?.abortPipeEarly ?? O?.abortPipeEarly };
  }
  var Ie;
  function Se(e) {
    return Ie?.get(e);
  }
  var De;
  function Ce(e) {
    return De?.get(e);
  }
  var Pe;
  function Te(e, n) {
    return Pe?.get(e)?.get(n);
  }
  function ne(e) {
    let n = typeof e;
    return n === "string" ? `"${e}"` : n === "number" || n === "bigint" || n === "boolean" ? `${e}` : n === "object" || n === "function" ? (e && Object.getPrototypeOf(e)?.constructor?.name) ?? "null" : n;
  }
  function v(e, n, t, r, i) {
    let u = i && "input" in i ? i.input : t.value, s = i?.expected ?? e.expects ?? null, l = i?.received ?? ne(u), c = { kind: e.kind, type: e.type, input: u, expected: s, received: l, message: `Invalid ${n}: ${s ? `Expected ${s} but r` : "R"}eceived ${l}`, requirement: e.requirement, path: i?.path, issues: i?.issues, lang: r.lang, abortEarly: r.abortEarly, abortPipeEarly: r.abortPipeEarly }, a = e.kind === "schema", y = i?.message ?? e.message ?? Te(e.reference, c.lang) ?? (a ? Ce(c.lang) : null) ?? r.message ?? Se(c.lang);
    y !== void 0 && (c.message = typeof y == "function" ? y(c) : y), a && (t.typed = false), t.issues ? t.issues.push(c) : t.issues = [c];
  }
  function je(e, n) {
    let t = [...new Set(e)];
    return t.length > 1 ? `(${t.join(` ${n} `)})` : t[0] ?? "never";
  }
  function g(e) {
    return e["~standard"] = { version: 1, vendor: "valibot", validate: (n) => e["~run"]({ value: n }, N()) }, e;
  }
  var Ne = class extends Error {
    constructor(e) {
      super(e[0].message), this.name = "ValiError", this.issues = e;
    }
  };
  function te(e, n, t) {
    return typeof e.fallback == "function" ? e.fallback(n, t) : e.fallback;
  }
  function E(e, n, t) {
    return typeof e.default == "function" ? e.default(n, t) : e.default;
  }
  function A(e) {
    return g({ kind: "schema", type: "boolean", reference: A, expects: "boolean", async: false, message: e, "~run"(n, t) {
      return typeof n.value == "boolean" ? n.typed = true : v(this, "type", n, t), n;
    } });
  }
  function F(e) {
    return g({ kind: "schema", type: "function", reference: F, expects: "Function", async: false, message: e, "~run"(n, t) {
      return typeof n.value == "function" ? n.typed = true : v(this, "type", n, t), n;
    } });
  }
  function V(e, n) {
    return g({ kind: "schema", type: "nullable", reference: V, expects: `(${e.expects} | null)`, async: false, wrapped: e, default: n, "~run"(t, r) {
      return t.value === null && (this.default !== void 0 && (t.value = E(this, t, r)), t.value === null) ? (t.typed = true, t) : this.wrapped["~run"](t, r);
    } });
  }
  function M(e, n) {
    return g({ kind: "schema", type: "nullish", reference: M, expects: `(${e.expects} | null | undefined)`, async: false, wrapped: e, default: n, "~run"(t, r) {
      return (t.value === null || t.value === void 0) && (this.default !== void 0 && (t.value = E(this, t, r)), t.value === null || t.value === void 0) ? (t.typed = true, t) : this.wrapped["~run"](t, r);
    } });
  }
  function R(e, n) {
    return g({ kind: "schema", type: "object", reference: R, expects: "Object", async: false, entries: e, message: n, "~run"(t, r) {
      let i = t.value;
      if (i && typeof i == "object") {
        t.typed = true, t.value = {};
        for (let u in this.entries) {
          let s = this.entries[u], l = u in i;
          if (l || (s.type === "exact_optional" || s.type === "optional" || s.type === "nullish") && s.default !== void 0) {
            let c = l ? i[u] : E(s), a = s["~run"]({ value: c }, r);
            if (a.issues) {
              let y = { type: "object", origin: "value", input: i, key: u, value: c };
              for (let m of a.issues) m.path ? m.path.unshift(y) : m.path = [y], t.issues?.push(m);
              if (t.issues || (t.issues = a.issues), r.abortEarly) {
                t.typed = false;
                break;
              }
            }
            a.typed || (t.typed = false), t.value[u] = a.value;
          } else if (s.fallback !== void 0) t.value[u] = te(s);
          else if (s.type !== "exact_optional" && s.type !== "optional" && s.type !== "nullish" && (v(this, "key", t, r, { input: void 0, expected: `"${u}"`, path: [{ type: "object", origin: "key", input: i, key: u, value: i[u] }] }), r.abortEarly)) break;
        }
      } else v(this, "type", t, r);
      return t;
    } });
  }
  function w(e, n) {
    return g({ kind: "schema", type: "optional", reference: w, expects: `(${e.expects} | undefined)`, async: false, wrapped: e, default: n, "~run"(t, r) {
      return t.value === void 0 && (this.default !== void 0 && (t.value = E(this, t, r)), t.value === void 0) ? (t.typed = true, t) : this.wrapped["~run"](t, r);
    } });
  }
  function q(e, n) {
    return g({ kind: "schema", type: "picklist", reference: q, expects: je(e.map(ne), "|"), async: false, options: e, message: n, "~run"(t, r) {
      return this.options.includes(t.value) ? t.typed = true : v(this, "type", t, r), t;
    } });
  }
  function z(e, n) {
    return g({ kind: "schema", type: "strict_object", reference: z, expects: "Object", async: false, entries: e, message: n, "~run"(t, r) {
      let i = t.value;
      if (i && typeof i == "object") {
        t.typed = true, t.value = {};
        for (let u in this.entries) {
          let s = this.entries[u], l = u in i;
          if (l || (s.type === "exact_optional" || s.type === "optional" || s.type === "nullish") && s.default !== void 0) {
            let c = l ? i[u] : E(s), a = s["~run"]({ value: c }, r);
            if (a.issues) {
              let y = { type: "object", origin: "value", input: i, key: u, value: c };
              for (let m of a.issues) m.path ? m.path.unshift(y) : m.path = [y], t.issues?.push(m);
              if (t.issues || (t.issues = a.issues), r.abortEarly) {
                t.typed = false;
                break;
              }
            }
            a.typed || (t.typed = false), t.value[u] = a.value;
          } else if (s.fallback !== void 0) t.value[u] = te(s);
          else if (s.type !== "exact_optional" && s.type !== "optional" && s.type !== "nullish" && (v(this, "key", t, r, { input: void 0, expected: `"${u}"`, path: [{ type: "object", origin: "key", input: i, key: u, value: i[u] }] }), r.abortEarly)) break;
        }
        if (!t.issues || !r.abortEarly) {
          for (let u in i) if (!Object.prototype.hasOwnProperty.call(this.entries, u)) {
            v(this, "key", t, r, { input: u, expected: "never", path: [{ type: "object", origin: "key", input: i, key: u, value: i[u] }] });
            break;
          }
        }
      } else v(this, "type", t, r);
      return t;
    } });
  }
  function k(e) {
    return g({ kind: "schema", type: "string", reference: k, expects: "string", async: false, message: e, "~run"(n, t) {
      return typeof n.value == "string" ? n.typed = true : v(this, "type", n, t), n;
    } });
  }
  function b(e, n, t) {
    let r = e["~run"]({ value: n }, N(t));
    if (r.issues) throw new Ne(r.issues);
    return r.value;
  }
  var Fe = z({ storageName: k(), autoSaveOnChange: w(A(), true), installAction: M(F(), null) });
  var Ve = ["checkbox", "color", "date", "datetime-local", "email", "month", "number", "radio", "range", "tel", "text", "time", "url", "week", "select-one", "select-multiple", "textarea"];
  var $ = ["button", "file", "hidden", "submit", "image", "reset", "password", "search"];
  var vn = [...Ve, ...$];
  async function I(e, n) {
    await chrome.storage.sync.set({ [e]: n });
  }
  function ke() {
    return d.version;
  }
  async function B() {
    f("Extension version stored"), await I("extensionVersion", ke());
  }
  var Ge = ["fullPage", "embedded", "popup"];
  function Ue() {
    return "serviceWorker" in self;
  }
  function Xe() {
    return chrome.storage !== void 0;
  }
  function He() {
    return !("update_url" in d);
  }
  function be(e, n) {
    chrome.tabs.create({ url: e, active: n });
  }
  function xe(e) {
    let t = { fullPage: d.options_page, embedded: d.options_ui?.page, popup: d.action?.default_popup }[e];
    if (!t) throw new o("The given options page does not exist. Check your manifest.json file.");
    return t;
  }
  async function Be(e, n) {
    if (!Ue()) throw new o("The 'createDefaultConfig' function must be initiated from the background script.");
    if (!Xe()) throw new o("Unable to access chrome storage. Try declaring the 'storage' permission in the extension's manifest.");
    b(q(Ge), e), b(A(), n), chrome.runtime.onInstalled.addListener(async ({ reason: t }) => {
      if (t === "install") {
        await B();
        let r = xe(e);
        e === "embedded" && d.options_ui?.open_in_tab === false && n ? chrome.runtime.openOptionsPage() : be(r, n);
      }
      if (t === "update") {
        if (He()) {
          f("Skipping migrating configuration on pressing 'update'...");
          return;
        }
        let r = xe(e);
        be(r, false);
      }
    });
  }
  var Je = R({ category: w(V(k())), name: k() });

  // src/background.ts
  Be("embedded", true);
})();
