"use strict";
(() => {
  // ../dist/index.mjs
  var o = class extends Error {
    constructor(n, t) {
      super(n), this.name = "AutoOptions Error", t && console.log(t);
    }
  };
  var d = chrome.runtime.getManifest();
  var xe = typeof process < "u" && false;
  function c(e, ...n) {
    xe && console.log(`webext-autooptions: ${e}`, ...n);
  }
  var I;
  var _e = { lang: void 0, message: void 0, abortEarly: void 0, abortPipeEarly: void 0 };
  function N(e) {
    return !e && !I ? _e : { lang: e?.lang ?? I?.lang, message: e?.message, abortEarly: e?.abortEarly ?? I?.abortEarly, abortPipeEarly: e?.abortPipeEarly ?? I?.abortPipeEarly };
  }
  var Ie;
  function Oe(e) {
    return Ie?.get(e);
  }
  var Se;
  function De(e) {
    return Se?.get(e);
  }
  var Ce;
  function Pe(e, n) {
    return Ce?.get(e)?.get(n);
  }
  function ee(e) {
    let n = typeof e;
    return n === "string" ? `"${e}"` : n === "number" || n === "bigint" || n === "boolean" ? `${e}` : n === "object" || n === "function" ? (e && Object.getPrototypeOf(e)?.constructor?.name) ?? "null" : n;
  }
  function v(e, n, t, r, i) {
    let s = i && "input" in i ? i.input : t.value, u = i?.expected ?? e.expects ?? null, f = i?.received ?? ee(s), l = { kind: e.kind, type: e.type, input: s, expected: u, received: f, message: `Invalid ${n}: ${u ? `Expected ${u} but r` : "R"}eceived ${f}`, requirement: e.requirement, path: i?.path, issues: i?.issues, lang: r.lang, abortEarly: r.abortEarly, abortPipeEarly: r.abortPipeEarly }, a = e.kind === "schema", p = i?.message ?? e.message ?? Pe(e.reference, l.lang) ?? (a ? De(l.lang) : null) ?? r.message ?? Oe(l.lang);
    p !== void 0 && (l.message = typeof p == "function" ? p(l) : p), a && (t.typed = false), t.issues ? t.issues.push(l) : t.issues = [l];
  }
  function Te(e, n) {
    let t = [...new Set(e)];
    return t.length > 1 ? `(${t.join(` ${n} `)})` : t[0] ?? "never";
  }
  function g(e) {
    return e["~standard"] = { version: 1, vendor: "valibot", validate: (n) => e["~run"]({ value: n }, N()) }, e;
  }
  var je = class extends Error {
    constructor(e) {
      super(e[0].message), this.name = "ValiError", this.issues = e;
    }
  };
  function ne(e, n, t) {
    return typeof e.fallback == "function" ? e.fallback(n, t) : e.fallback;
  }
  function E(e, n, t) {
    return typeof e.default == "function" ? e.default(n, t) : e.default;
  }
  function w(e) {
    return g({ kind: "schema", type: "boolean", reference: w, expects: "boolean", async: false, message: e, "~run"(n, t) {
      return typeof n.value == "boolean" ? n.typed = true : v(this, "type", n, t), n;
    } });
  }
  function F(e) {
    return g({ kind: "schema", type: "function", reference: F, expects: "Function", async: false, message: e, "~run"(n, t) {
      return typeof n.value == "function" ? n.typed = true : v(this, "type", n, t), n;
    } });
  }
  function M(e, n) {
    return g({ kind: "schema", type: "nullable", reference: M, expects: `(${e.expects} | null)`, async: false, wrapped: e, default: n, "~run"(t, r) {
      return t.value === null && (this.default !== void 0 && (t.value = E(this, t, r)), t.value === null) ? (t.typed = true, t) : this.wrapped["~run"](t, r);
    } });
  }
  function V(e, n) {
    return g({ kind: "schema", type: "nullish", reference: V, expects: `(${e.expects} | null | undefined)`, async: false, wrapped: e, default: n, "~run"(t, r) {
      return (t.value === null || t.value === void 0) && (this.default !== void 0 && (t.value = E(this, t, r)), t.value === null || t.value === void 0) ? (t.typed = true, t) : this.wrapped["~run"](t, r);
    } });
  }
  function R(e, n) {
    return g({ kind: "schema", type: "object", reference: R, expects: "Object", async: false, entries: e, message: n, "~run"(t, r) {
      let i = t.value;
      if (i && typeof i == "object") {
        t.typed = true, t.value = {};
        for (let s in this.entries) {
          let u = this.entries[s], f = s in i;
          if (f || (u.type === "exact_optional" || u.type === "optional" || u.type === "nullish") && u.default !== void 0) {
            let l = f ? i[s] : E(u), a = u["~run"]({ value: l }, r);
            if (a.issues) {
              let p = { type: "object", origin: "value", input: i, key: s, value: l };
              for (let m of a.issues) m.path ? m.path.unshift(p) : m.path = [p], t.issues?.push(m);
              if (t.issues || (t.issues = a.issues), r.abortEarly) {
                t.typed = false;
                break;
              }
            }
            a.typed || (t.typed = false), t.value[s] = a.value;
          } else if (u.fallback !== void 0) t.value[s] = ne(u);
          else if (u.type !== "exact_optional" && u.type !== "optional" && u.type !== "nullish" && (v(this, "key", t, r, { input: void 0, expected: `"${s}"`, path: [{ type: "object", origin: "key", input: i, key: s, value: i[s] }] }), r.abortEarly)) break;
        }
      } else v(this, "type", t, r);
      return t;
    } });
  }
  function A(e, n) {
    return g({ kind: "schema", type: "optional", reference: A, expects: `(${e.expects} | undefined)`, async: false, wrapped: e, default: n, "~run"(t, r) {
      return t.value === void 0 && (this.default !== void 0 && (t.value = E(this, t, r)), t.value === void 0) ? (t.typed = true, t) : this.wrapped["~run"](t, r);
    } });
  }
  function q(e, n) {
    return g({ kind: "schema", type: "picklist", reference: q, expects: Te(e.map(ee), "|"), async: false, options: e, message: n, "~run"(t, r) {
      return this.options.includes(t.value) ? t.typed = true : v(this, "type", t, r), t;
    } });
  }
  function z(e, n) {
    return g({ kind: "schema", type: "strict_object", reference: z, expects: "Object", async: false, entries: e, message: n, "~run"(t, r) {
      let i = t.value;
      if (i && typeof i == "object") {
        t.typed = true, t.value = {};
        for (let s in this.entries) {
          let u = this.entries[s], f = s in i;
          if (f || (u.type === "exact_optional" || u.type === "optional" || u.type === "nullish") && u.default !== void 0) {
            let l = f ? i[s] : E(u), a = u["~run"]({ value: l }, r);
            if (a.issues) {
              let p = { type: "object", origin: "value", input: i, key: s, value: l };
              for (let m of a.issues) m.path ? m.path.unshift(p) : m.path = [p], t.issues?.push(m);
              if (t.issues || (t.issues = a.issues), r.abortEarly) {
                t.typed = false;
                break;
              }
            }
            a.typed || (t.typed = false), t.value[s] = a.value;
          } else if (u.fallback !== void 0) t.value[s] = ne(u);
          else if (u.type !== "exact_optional" && u.type !== "optional" && u.type !== "nullish" && (v(this, "key", t, r, { input: void 0, expected: `"${s}"`, path: [{ type: "object", origin: "key", input: i, key: s, value: i[s] }] }), r.abortEarly)) break;
        }
        if (!t.issues || !r.abortEarly) {
          for (let s in i) if (!Object.prototype.hasOwnProperty.call(this.entries, s)) {
            v(this, "key", t, r, { input: s, expected: "never", path: [{ type: "object", origin: "key", input: i, key: s, value: i[s] }] });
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
    if (r.issues) throw new je(r.issues);
    return r.value;
  }
  var Ne = z({ storageName: k(), autoSaveOnChange: A(w(), true), installAction: V(F(), null) });
  var Fe = ["checkbox", "color", "date", "datetime-local", "email", "month", "number", "radio", "range", "tel", "text", "time", "url", "week", "select-one", "select-multiple", "textarea"];
  var $ = ["button", "file", "hidden", "submit", "image", "reset", "password", "search"];
  var mn = [...Fe, ...$];
  async function O(e, n) {
    await chrome.storage.sync.set({ [e]: n });
  }
  function de() {
    return d.version;
  }
  async function H() {
    c("Extension version stored"), await O("extensionVersion", de());
  }
  var $e = ["fullPage", "embedded", "popup"];
  function Ue() {
    return "serviceWorker" in self;
  }
  function Ge() {
    return chrome.storage !== void 0;
  }
  function Xe() {
    return !("update_url" in d);
  }
  function ke(e, n) {
    chrome.tabs.create({ url: e, active: n });
  }
  function be(e) {
    let t = { fullPage: d.options_page, embedded: d.options_ui?.page, popup: d.action?.default_popup }[e];
    if (!t) throw new o("The given options page does not exist. Check your manifest.json file.");
    return t;
  }
  async function He(e, n) {
    if (!Ue()) throw new o("The 'createDefaultConfig' function must be initiated from the background script.");
    if (!Ge()) throw new o("Unable to access chrome storage. Try declaring the 'storage' permission in the extension's manifest.");
    b(q($e), e), b(w(), n), chrome.runtime.onInstalled.addListener(async ({ reason: t }) => {
      if (t === "install") {
        await H();
        let r = be(e);
        e === "embedded" && d.options_ui?.open_in_tab === false && n ? chrome.runtime.openOptionsPage() : ke(r, n);
      }
      if (t === "update") {
        if (Xe()) {
          c("Skipping migrating configuration on pressing 'update'...");
          return;
        }
        let r = be(e);
        ke(r, false);
      }
    });
  }
  var Ze = R({ category: A(M(k())), name: k() });

  // src/background.ts
  He("embedded", true);
})();
