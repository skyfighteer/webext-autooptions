"use strict";
(() => {
  // ../dist/index.mjs
  var o = class extends Error {
    constructor(n, t) {
      super(n), this.name = "AutoOptions Error", t && console.log(t);
    }
  };
  var d = chrome.runtime.getManifest();
  var O;
  var Oe = { lang: void 0, message: void 0, abortEarly: void 0, abortPipeEarly: void 0 };
  function N(e2) {
    return !e2 && !O ? Oe : { lang: e2?.lang ?? O?.lang, message: e2?.message, abortEarly: e2?.abortEarly ?? O?.abortEarly, abortPipeEarly: e2?.abortPipeEarly ?? O?.abortPipeEarly };
  }
  var Ie;
  function Se(e2) {
    return Ie?.get(e2);
  }
  var De;
  function Ce(e2) {
    return De?.get(e2);
  }
  var Pe;
  function Te(e2, n) {
    return Pe?.get(e2)?.get(n);
  }
  function ne(e2) {
    let n = typeof e2;
    return n === "string" ? `"${e2}"` : n === "number" || n === "bigint" || n === "boolean" ? `${e2}` : n === "object" || n === "function" ? (e2 && Object.getPrototypeOf(e2)?.constructor?.name) ?? "null" : n;
  }
  function v(e2, n, t, r, i) {
    let u = i && "input" in i ? i.input : t.value, s = i?.expected ?? e2.expects ?? null, l = i?.received ?? ne(u), c = { kind: e2.kind, type: e2.type, input: u, expected: s, received: l, message: `Invalid ${n}: ${s ? `Expected ${s} but r` : "R"}eceived ${l}`, requirement: e2.requirement, path: i?.path, issues: i?.issues, lang: r.lang, abortEarly: r.abortEarly, abortPipeEarly: r.abortPipeEarly }, a = e2.kind === "schema", y = i?.message ?? e2.message ?? Te(e2.reference, c.lang) ?? (a ? Ce(c.lang) : null) ?? r.message ?? Se(c.lang);
    y !== void 0 && (c.message = typeof y == "function" ? y(c) : y), a && (t.typed = false), t.issues ? t.issues.push(c) : t.issues = [c];
  }
  function g(e2) {
    return e2["~standard"] = { version: 1, vendor: "valibot", validate: (n) => e2["~run"]({ value: n }, N()) }, e2;
  }
  var Ne = class extends Error {
    constructor(e2) {
      super(e2[0].message), this.name = "ValiError", this.issues = e2;
    }
  };
  function te(e2, n, t) {
    return typeof e2.fallback == "function" ? e2.fallback(n, t) : e2.fallback;
  }
  function E(e2, n, t) {
    return typeof e2.default == "function" ? e2.default(n, t) : e2.default;
  }
  function A(e2) {
    return g({ kind: "schema", type: "boolean", reference: A, expects: "boolean", async: false, message: e2, "~run"(n, t) {
      return typeof n.value == "boolean" ? n.typed = true : v(this, "type", n, t), n;
    } });
  }
  function F(e2) {
    return g({ kind: "schema", type: "function", reference: F, expects: "Function", async: false, message: e2, "~run"(n, t) {
      return typeof n.value == "function" ? n.typed = true : v(this, "type", n, t), n;
    } });
  }
  function V(e2, n) {
    return g({ kind: "schema", type: "nullable", reference: V, expects: `(${e2.expects} | null)`, async: false, wrapped: e2, default: n, "~run"(t, r) {
      return t.value === null && (this.default !== void 0 && (t.value = E(this, t, r)), t.value === null) ? (t.typed = true, t) : this.wrapped["~run"](t, r);
    } });
  }
  function M(e2, n) {
    return g({ kind: "schema", type: "nullish", reference: M, expects: `(${e2.expects} | null | undefined)`, async: false, wrapped: e2, default: n, "~run"(t, r) {
      return (t.value === null || t.value === void 0) && (this.default !== void 0 && (t.value = E(this, t, r)), t.value === null || t.value === void 0) ? (t.typed = true, t) : this.wrapped["~run"](t, r);
    } });
  }
  function R(e2, n) {
    return g({ kind: "schema", type: "object", reference: R, expects: "Object", async: false, entries: e2, message: n, "~run"(t, r) {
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
  function w(e2, n) {
    return g({ kind: "schema", type: "optional", reference: w, expects: `(${e2.expects} | undefined)`, async: false, wrapped: e2, default: n, "~run"(t, r) {
      return t.value === void 0 && (this.default !== void 0 && (t.value = E(this, t, r)), t.value === void 0) ? (t.typed = true, t) : this.wrapped["~run"](t, r);
    } });
  }
  function z(e2, n) {
    return g({ kind: "schema", type: "strict_object", reference: z, expects: "Object", async: false, entries: e2, message: n, "~run"(t, r) {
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
  function k(e2) {
    return g({ kind: "schema", type: "string", reference: k, expects: "string", async: false, message: e2, "~run"(n, t) {
      return typeof n.value == "string" ? n.typed = true : v(this, "type", n, t), n;
    } });
  }
  function b(e2, n, t) {
    let r = e2["~run"]({ value: n }, N(t));
    if (r.issues) throw new Ne(r.issues);
    return r.value;
  }
  var Fe = z({ storageName: k(), autoSaveOnChange: w(A(), true), installAction: M(F(), null) });
  var Ve = ["checkbox", "color", "date", "datetime-local", "email", "month", "number", "radio", "range", "tel", "text", "time", "url", "week", "select-one", "select-multiple", "textarea"];
  var $ = ["button", "file", "hidden", "submit", "image", "reset", "password", "search"];
  var vn = [...Ve, ...$];
  async function x(e2) {
    let t = (await chrome.storage.sync.get(e2))[e2];
    return t !== void 0 ? t : null;
  }
  async function Ze(e2) {
    let n = await x(e2);
    if (n !== null) return n;
    throw new o(`No stored configuration was found with the name of "${e2}".`);
  }
  var Je = R({ category: w(V(k())), name: k() });
  var J = class e {
    #n;
    #e;
    constructor(n, t) {
      this.#n = n, this.#e = t;
    }
    static async get(n) {
      b(k(), n);
      let t = await Ze(n);
      return new e(n, t);
    }
    onValueChange(n) {
      return chrome.storage.onChanged.addListener((t) => {
        let r = t[this.#n];
        if (!r) return;
        let i = Array.isArray(r.oldValue) ? r.oldValue : [], u = Array.isArray(r.newValue) ? r.newValue : [];
        for (let s of u) {
          let l = i.find((c) => c.category === s.category && c.name === s.name);
          (!l || JSON.stringify(l.value) !== JSON.stringify(s.value)) && (this.#t(s), n(s));
        }
      });
    }
    getValue(n) {
      b(Je, n);
      let { category: t = null, name: r } = n, i = this.#e.find((u) => u.category === t && u.name === r);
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
    const storedOptions = await J.get("myStoredConfig");
    storedOptions.onValueChange((setting) => {
      console.log("AutoOptions content-script change:", setting);
    });
  })();
})();
