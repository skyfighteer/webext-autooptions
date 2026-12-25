"use strict";
(() => {
  // ../dist/index.mjs
  var o = class extends Error {
    constructor(n, t) {
      super(n), this.name = "AutoOptions Error", t && console.log(t);
    }
  };
  var d = chrome.runtime.getManifest();
  var I;
  var _e = { lang: void 0, message: void 0, abortEarly: void 0, abortPipeEarly: void 0 };
  function N(e2) {
    return !e2 && !I ? _e : { lang: e2?.lang ?? I?.lang, message: e2?.message, abortEarly: e2?.abortEarly ?? I?.abortEarly, abortPipeEarly: e2?.abortPipeEarly ?? I?.abortPipeEarly };
  }
  var Ie;
  function Oe(e2) {
    return Ie?.get(e2);
  }
  var Se;
  function De(e2) {
    return Se?.get(e2);
  }
  var Ce;
  function Pe(e2, n) {
    return Ce?.get(e2)?.get(n);
  }
  function ee(e2) {
    let n = typeof e2;
    return n === "string" ? `"${e2}"` : n === "number" || n === "bigint" || n === "boolean" ? `${e2}` : n === "object" || n === "function" ? (e2 && Object.getPrototypeOf(e2)?.constructor?.name) ?? "null" : n;
  }
  function v(e2, n, t, r, i) {
    let s = i && "input" in i ? i.input : t.value, u = i?.expected ?? e2.expects ?? null, f = i?.received ?? ee(s), l = { kind: e2.kind, type: e2.type, input: s, expected: u, received: f, message: `Invalid ${n}: ${u ? `Expected ${u} but r` : "R"}eceived ${f}`, requirement: e2.requirement, path: i?.path, issues: i?.issues, lang: r.lang, abortEarly: r.abortEarly, abortPipeEarly: r.abortPipeEarly }, a = e2.kind === "schema", p = i?.message ?? e2.message ?? Pe(e2.reference, l.lang) ?? (a ? De(l.lang) : null) ?? r.message ?? Oe(l.lang);
    p !== void 0 && (l.message = typeof p == "function" ? p(l) : p), a && (t.typed = false), t.issues ? t.issues.push(l) : t.issues = [l];
  }
  function g(e2) {
    return e2["~standard"] = { version: 1, vendor: "valibot", validate: (n) => e2["~run"]({ value: n }, N()) }, e2;
  }
  var je = class extends Error {
    constructor(e2) {
      super(e2[0].message), this.name = "ValiError", this.issues = e2;
    }
  };
  function ne(e2, n, t) {
    return typeof e2.fallback == "function" ? e2.fallback(n, t) : e2.fallback;
  }
  function E(e2, n, t) {
    return typeof e2.default == "function" ? e2.default(n, t) : e2.default;
  }
  function w(e2) {
    return g({ kind: "schema", type: "boolean", reference: w, expects: "boolean", async: false, message: e2, "~run"(n, t) {
      return typeof n.value == "boolean" ? n.typed = true : v(this, "type", n, t), n;
    } });
  }
  function F(e2) {
    return g({ kind: "schema", type: "function", reference: F, expects: "Function", async: false, message: e2, "~run"(n, t) {
      return typeof n.value == "function" ? n.typed = true : v(this, "type", n, t), n;
    } });
  }
  function M(e2, n) {
    return g({ kind: "schema", type: "nullable", reference: M, expects: `(${e2.expects} | null)`, async: false, wrapped: e2, default: n, "~run"(t, r) {
      return t.value === null && (this.default !== void 0 && (t.value = E(this, t, r)), t.value === null) ? (t.typed = true, t) : this.wrapped["~run"](t, r);
    } });
  }
  function V(e2, n) {
    return g({ kind: "schema", type: "nullish", reference: V, expects: `(${e2.expects} | null | undefined)`, async: false, wrapped: e2, default: n, "~run"(t, r) {
      return (t.value === null || t.value === void 0) && (this.default !== void 0 && (t.value = E(this, t, r)), t.value === null || t.value === void 0) ? (t.typed = true, t) : this.wrapped["~run"](t, r);
    } });
  }
  function R(e2, n) {
    return g({ kind: "schema", type: "object", reference: R, expects: "Object", async: false, entries: e2, message: n, "~run"(t, r) {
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
  function A(e2, n) {
    return g({ kind: "schema", type: "optional", reference: A, expects: `(${e2.expects} | undefined)`, async: false, wrapped: e2, default: n, "~run"(t, r) {
      return t.value === void 0 && (this.default !== void 0 && (t.value = E(this, t, r)), t.value === void 0) ? (t.typed = true, t) : this.wrapped["~run"](t, r);
    } });
  }
  function z(e2, n) {
    return g({ kind: "schema", type: "strict_object", reference: z, expects: "Object", async: false, entries: e2, message: n, "~run"(t, r) {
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
  function k(e2) {
    return g({ kind: "schema", type: "string", reference: k, expects: "string", async: false, message: e2, "~run"(n, t) {
      return typeof n.value == "string" ? n.typed = true : v(this, "type", n, t), n;
    } });
  }
  function b(e2, n, t) {
    let r = e2["~run"]({ value: n }, N(t));
    if (r.issues) throw new je(r.issues);
    return r.value;
  }
  var Ne = z({ storageName: k(), autoSaveOnChange: A(w(), true), installAction: V(F(), null) });
  var Fe = ["checkbox", "color", "date", "datetime-local", "email", "month", "number", "radio", "range", "tel", "text", "time", "url", "week", "select-one", "select-multiple", "textarea"];
  var $ = ["button", "file", "hidden", "submit", "image", "reset", "password", "search"];
  var mn = [...Fe, ...$];
  async function x(e2) {
    let t = (await chrome.storage.sync.get(e2))[e2];
    return t !== void 0 ? t : null;
  }
  async function Be(e2) {
    let n = await x(e2);
    if (n !== null) return n;
    throw new o(`No stored configuration was found with the name of "${e2}".`);
  }
  var Ze = R({ category: A(M(k())), name: k() });
  var Z = class e {
    #n;
    #e;
    constructor(n, t) {
      this.#n = n, this.#e = t;
    }
    static async get(n) {
      b(k(), n);
      let t = await Be(n);
      return new e(n, t);
    }
    onValueChange(n) {
      return chrome.storage.onChanged.addListener((t) => {
        let r = t[this.#n];
        if (!r) return;
        let i = Array.isArray(r.oldValue) ? r.oldValue : [], s = Array.isArray(r.newValue) ? r.newValue : [];
        for (let u of s) {
          let f = i.find((l) => l.category === u.category && l.name === u.name);
          (!f || JSON.stringify(f.value) !== JSON.stringify(u.value)) && (this.#t(u), n(u));
        }
      });
    }
    getValue(n) {
      b(Ze, n);
      let { category: t = null, name: r } = n, i = this.#e.find((s) => s.category === t && s.name === r);
      if (i !== void 0) return i.value;
      throw new o(`The option '${r}' is not stored in the '${this.#n}' configuration.`);
    }
    #t(n) {
      let t = this.#e.findIndex((r) => r.category === n.category && r.name === n.name);
      t !== -1 ? this.#e[t].value = n.value : this.#e.push({ ...n });
    }
  };

  // src/script.ts
  (async () => {
    const storedOptions = await Z.get("myStoredConfig");
    storedOptions.onValueChange((setting) => {
      console.log("AutoOptions content-script change:", setting);
    });
  })();
})();
