"use strict";
(() => {
  // ../dist/index.mjs
  var o = class extends Error {
    constructor(n, t) {
      super(n), this.name = "AutoOptions Error", t && console.log(t);
    }
  };
  var d = chrome.runtime.getManifest();
  function W(e3) {
    return e3.trim().length > 0;
  }
  function K(e3) {
    return /\s/.test(e3);
  }
  var Ee = typeof process < "u" && false;
  function f(e3, ...n) {
    Ee && console.log(`webext-autooptions: ${e3}`, ...n);
  }
  var Ae = /^[v^~<>=]*?(\d+)(?:\.([x*]|\d+)(?:\.([x*]|\d+)(?:\.([x*]|\d+))?(?:-([\da-z\-]+(?:\.[\da-z\-]+)*))?(?:\+[\da-z\-]+(?:\.[\da-z\-]+)*)?)?)?$/i;
  var P = (e3) => {
    if (typeof e3 != "string") throw new TypeError("Invalid argument expected string");
    let n = e3.match(Ae);
    if (!n) throw new Error(`Invalid argument not valid semver ('${e3}' received)`);
    return n.shift(), n;
  };
  var Y = (e3) => e3 === "*" || e3 === "x" || e3 === "X";
  var Q = (e3) => {
    let n = parseInt(e3, 10);
    return isNaN(n) ? e3 : n;
  };
  var we = (e3, n) => typeof e3 != typeof n ? [String(e3), String(n)] : [e3, n];
  var _e = (e3, n) => {
    if (Y(e3) || Y(n)) return 0;
    let [t, r] = we(Q(e3), Q(n));
    return t > r ? 1 : t < r ? -1 : 0;
  };
  var T = (e3, n) => {
    for (let t = 0; t < Math.max(e3.length, n.length); t++) {
      let r = _e(e3[t] || "0", n[t] || "0");
      if (r !== 0) return r;
    }
    return 0;
  };
  var j = (e3, n) => {
    let t = P(e3), r = P(n), i = t.pop(), u = r.pop(), s = T(t, r);
    return s !== 0 ? s : i && u ? T(i.split("."), u.split(".")) : i || u ? i ? -1 : 1 : 0;
  };
  function ee(e3, n, t = []) {
    f("Extension has been updated, checking if migration is needed...");
    let r = [];
    for (let i of e3) if (n.some((s) => s.category === i.category && s.name === i.name)) {
      let s = t.find((l) => l.category === i.category && l.name === i.name);
      if (s && (typeof i.value != "string" || !s.values.includes(i.value))) {
        let l = n.find((c) => c.category === i.category && c.name === i.name);
        l && r.push({ ...l });
        continue;
      }
      r.push({ ...i });
    }
    for (let i of n) r.some((s) => s.category === i.category && s.name === i.name) || r.push({ ...i });
    return r;
  }
  var O;
  var Oe = { lang: void 0, message: void 0, abortEarly: void 0, abortPipeEarly: void 0 };
  function N(e3) {
    return !e3 && !O ? Oe : { lang: e3?.lang ?? O?.lang, message: e3?.message, abortEarly: e3?.abortEarly ?? O?.abortEarly, abortPipeEarly: e3?.abortPipeEarly ?? O?.abortPipeEarly };
  }
  var Ie;
  function Se(e3) {
    return Ie?.get(e3);
  }
  var De;
  function Ce(e3) {
    return De?.get(e3);
  }
  var Pe;
  function Te(e3, n) {
    return Pe?.get(e3)?.get(n);
  }
  function ne(e3) {
    let n = typeof e3;
    return n === "string" ? `"${e3}"` : n === "number" || n === "bigint" || n === "boolean" ? `${e3}` : n === "object" || n === "function" ? (e3 && Object.getPrototypeOf(e3)?.constructor?.name) ?? "null" : n;
  }
  function v(e3, n, t, r, i) {
    let u = i && "input" in i ? i.input : t.value, s = i?.expected ?? e3.expects ?? null, l = i?.received ?? ne(u), c = { kind: e3.kind, type: e3.type, input: u, expected: s, received: l, message: `Invalid ${n}: ${s ? `Expected ${s} but r` : "R"}eceived ${l}`, requirement: e3.requirement, path: i?.path, issues: i?.issues, lang: r.lang, abortEarly: r.abortEarly, abortPipeEarly: r.abortPipeEarly }, a = e3.kind === "schema", y = i?.message ?? e3.message ?? Te(e3.reference, c.lang) ?? (a ? Ce(c.lang) : null) ?? r.message ?? Se(c.lang);
    y !== void 0 && (c.message = typeof y == "function" ? y(c) : y), a && (t.typed = false), t.issues ? t.issues.push(c) : t.issues = [c];
  }
  function g(e3) {
    return e3["~standard"] = { version: 1, vendor: "valibot", validate: (n) => e3["~run"]({ value: n }, N()) }, e3;
  }
  var Ne = class extends Error {
    constructor(e3) {
      super(e3[0].message), this.name = "ValiError", this.issues = e3;
    }
  };
  function te(e3, n, t) {
    return typeof e3.fallback == "function" ? e3.fallback(n, t) : e3.fallback;
  }
  function E(e3, n, t) {
    return typeof e3.default == "function" ? e3.default(n, t) : e3.default;
  }
  function A(e3) {
    return g({ kind: "schema", type: "boolean", reference: A, expects: "boolean", async: false, message: e3, "~run"(n, t) {
      return typeof n.value == "boolean" ? n.typed = true : v(this, "type", n, t), n;
    } });
  }
  function F(e3) {
    return g({ kind: "schema", type: "function", reference: F, expects: "Function", async: false, message: e3, "~run"(n, t) {
      return typeof n.value == "function" ? n.typed = true : v(this, "type", n, t), n;
    } });
  }
  function V(e3, n) {
    return g({ kind: "schema", type: "nullable", reference: V, expects: `(${e3.expects} | null)`, async: false, wrapped: e3, default: n, "~run"(t, r) {
      return t.value === null && (this.default !== void 0 && (t.value = E(this, t, r)), t.value === null) ? (t.typed = true, t) : this.wrapped["~run"](t, r);
    } });
  }
  function M(e3, n) {
    return g({ kind: "schema", type: "nullish", reference: M, expects: `(${e3.expects} | null | undefined)`, async: false, wrapped: e3, default: n, "~run"(t, r) {
      return (t.value === null || t.value === void 0) && (this.default !== void 0 && (t.value = E(this, t, r)), t.value === null || t.value === void 0) ? (t.typed = true, t) : this.wrapped["~run"](t, r);
    } });
  }
  function R(e3, n) {
    return g({ kind: "schema", type: "object", reference: R, expects: "Object", async: false, entries: e3, message: n, "~run"(t, r) {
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
  function w(e3, n) {
    return g({ kind: "schema", type: "optional", reference: w, expects: `(${e3.expects} | undefined)`, async: false, wrapped: e3, default: n, "~run"(t, r) {
      return t.value === void 0 && (this.default !== void 0 && (t.value = E(this, t, r)), t.value === void 0) ? (t.typed = true, t) : this.wrapped["~run"](t, r);
    } });
  }
  function z(e3, n) {
    return g({ kind: "schema", type: "strict_object", reference: z, expects: "Object", async: false, entries: e3, message: n, "~run"(t, r) {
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
  function k(e3) {
    return g({ kind: "schema", type: "string", reference: k, expects: "string", async: false, message: e3, "~run"(n, t) {
      return typeof n.value == "string" ? n.typed = true : v(this, "type", n, t), n;
    } });
  }
  function b(e3, n, t) {
    let r = e3["~run"]({ value: n }, N(t));
    if (r.issues) throw new Ne(r.issues);
    return r.value;
  }
  function re(e3, n, t) {
    let r = e3["~run"]({ value: n }, N(t));
    return { typed: r.typed, success: !r.issues, output: r.value, issues: r.issues };
  }
  var Fe = z({ storageName: k(), autoSaveOnChange: w(A(), true), installAction: M(F(), null) });
  var h;
  function ie(e3) {
    let n = re(Fe, e3);
    if (n.success) h = Object.freeze(n.output);
    else throw n.issues.forEach((t) => {
      let r = t.message, i = t?.path;
      if (!i) {
        console.error(r);
        return;
      }
      let u = i[0].key;
      t.expected !== "never" ? console.error(`Invalid value for '${u}': ${r}.`) : console.error(`'${u}' is an invalid key.`);
    }), new o("Invalid init parameters.");
  }
  var p = class e {
    input;
    category;
    name;
    defaultOptionValue;
    static options = [];
    constructor(n) {
      this.input = n, this.category = this.getCategory, this.name = this.getName, this.defaultOptionValue = this.getDefaultOptionValue, this.addValueChangeEL(), e.options.push(this);
    }
    get getCategory() {
      return this.input.getAOProperty("category");
    }
    get getName() {
      let n = this.input.el.name;
      if (!n) throw new o("All inputs must have a 'name' set!", this.input.el);
      if (this.input.isRadio) {
        if (e.options.some((r) => !r.input.isRadio && r.category === this.category && r.name === n)) throw new o(`There is already an input with the same 'name' '${n}' in the same category.`, this.input.el);
        return n;
      } else {
        if (e.options.some((r) => r.category === this.category && r.name === n)) throw new o(`There is already an input with the same 'name' '${n}' in the same category.`, this.input.el);
        return n;
      }
    }
    get getDefaultOptionValue() {
      return this.input.isRadio ? this.input.hasAOProperty("default") ? this.getOptionValue : null : this.input.defaultValue;
    }
    async setUI() {
      this.input.setDisplayedValue = this.getStoredOptionValue();
    }
    addValueChangeEL() {
      h.autoSaveOnChange && this.input.el.addEventListener("change", async () => {
        f("Storing", this.input.el), await this.storeOptionValue();
      });
    }
    async storeOptionValue() {
      f("details: ", { category: this.category, name: this.name, value: this.getOptionValue }), await ue({ category: this.category, name: this.name, value: this.getOptionValue });
    }
    getStoredOptionValue() {
      return oe({ category: this.category, name: this.name });
    }
    get getOptionValue() {
      return this.input.isRadio ? this.input.getRadioValue() : this.input.getSerializedValue;
    }
    get isOnStoredOptionValue() {
      if (this.input.isRadio && !this.input.el.checked) return true;
      let n = this.getOptionValue, t = this.getStoredOptionValue();
      if (Array.isArray(n) && Array.isArray(t)) {
        let r = [...n].sort(), i = [...t].sort();
        return r.length === i.length && r.every((u, s) => u === i[s]);
      }
      return !Array.isArray(n) && !Array.isArray(t) && n === t;
    }
  };
  async function se() {
    for (let e3 of p.options) await e3.setUI();
  }
  function le(e3) {
    if (e3 instanceof HTMLInputElement) switch (e3.type) {
      case "checkbox":
      case "radio":
        return e3.checked;
      case "range":
        return e3.value === "" ? 0 : Number(e3.value);
      default:
        return e3.value;
    }
    else {
      if (e3 instanceof HTMLTextAreaElement) return e3.value;
      if (e3 instanceof HTMLSelectElement) switch (e3.type) {
        case "select-one":
          return e3.value;
        case "select-multiple":
          return Array.from(e3.options).filter((n) => n.selected).map((n) => n.value);
      }
    }
    throw new Error("Unreachable");
  }
  var ce = ["input", "select", "textarea"];
  var Ve = ["checkbox", "color", "date", "datetime-local", "email", "month", "number", "radio", "range", "tel", "text", "time", "url", "week", "select-one", "select-multiple", "textarea"];
  var $ = ["button", "file", "hidden", "submit", "image", "reset", "password", "search"];
  var vn = [...Ve, ...$];
  var G = "data-ao";
  function ae(e3) {
    let n = Number(e3.min), t = Number(e3.max), r = e3.min !== "" && Number.isFinite(n) ? n : 0, i = e3.max !== "" && Number.isFinite(t) ? t : 100;
    if (i < r) return r.toString();
    let u = r + (i - r) / 2;
    if (e3.step === "any") return u.toString();
    let s = Number(e3.step), l = e3.step !== "any" && s > 0 && Number.isFinite(s) ? s : 1, c = r + Math.round((u - r) / l) * l;
    return Math.min(c, i).toString();
  }
  function fe(e3) {
    return e3 instanceof HTMLSelectElement ? e3.type === "select-multiple" ? Array.from(e3.options).filter((r) => r.selected).map((r) => r.value) : e3.value : e3 instanceof HTMLTextAreaElement ? e3.value : e3.type === "range" ? ae(e3) : { checkbox: false, radio: false, color: "#000000", date: "", "datetime-local": "", email: "", month: "", number: "", range: ae(e3), tel: "", text: "", time: "", url: "", week: "", textarea: "", "select-one": "", "select-multiple": "" }[e3.type];
  }
  function pe() {
    let e3 = document.querySelectorAll(ce.join(", "));
    Array.from(e3).forEach((t) => new U(t));
  }
  var U = class {
    el;
    type;
    isCheckbox;
    isRadio;
    isBoolean;
    defaultValue;
    constructor(n) {
      this.el = n, this.type = n.type, this.isCheckbox = this.type === "checkbox", this.isRadio = this.type === "radio", this.isBoolean = this.isCheckbox || this.isRadio, this.defaultValue = this.getDefaultValue, !this.isIgnored && this.isValid && new p(this);
    }
    get isValid() {
      let n = this.el.type, t = this.el.getAttribute("type");
      if (n === "text" && t !== "text") throw new o(`'${t}' is not a valid 'type' attribute!`, this.el);
      if (this.isBoolean && this.el.hasAttribute("checked")) throw new o("Inputs must not have a 'checked' attribute! Use 'ao-checked' instead!", this.el);
      if (!this.isBoolean && this.el.hasAttribute("value")) throw new o("Inputs must not have a 'value' attribute! Use 'ao-value' instead!", this.el);
      if (!this.isBoolean && this.hasAOProperty("default")) throw new o("Only boolean inputs can have the 'default' ao-property!", this.el);
      if (this.isCheckbox && this.getAOProperty("value") !== null) throw new o("Checkboxes must not have the 'value' ao-property!", this.el);
      return this.isRadio && this.getRadioValue(), true;
    }
    get isIgnored() {
      let n = $.some((r) => r === this.type), t = this.hasAOProperty("ignore");
      return n || t;
    }
    hasAOProperty(n) {
      return this.el.hasAttribute(`${G}-${n}`);
    }
    getAOProperty(n) {
      let t = this.el.getAttribute(`${G}-${n}`);
      if (t === null || !W(t)) return null;
      if (n === "category" && K(t)) throw new o("The category of an input must not contain any whitespace.", this.el);
      return t;
    }
    set setDisplayedValue(n) {
      if (this.isCheckbox) this.el.checked = n;
      else if (this.isRadio) {
        let t = this.getRadioValue();
        this.el.checked = t === n;
      } else if (this.el instanceof HTMLInputElement || this.el instanceof HTMLTextAreaElement) this.el.value = String(n);
      else if (this.el instanceof HTMLSelectElement) if (this.el.multiple && Array.isArray(n)) {
        let t = new Set(n);
        Array.from(this.el.options).forEach((r) => {
          r.selected = t.has(r.value);
        });
      } else this.el.value = String(n);
    }
    get getSerializedValue() {
      return le(this.el);
    }
    getRadioValue() {
      if (!this.isRadio) throw new o("This input is not a radio.", this.el);
      let n = this.getAOProperty("value");
      if (n === null) throw new o("Radio inputs must have a non-empty 'ao-value' property!", this.el);
      return n;
    }
    get getDefaultValue() {
      let n = fe(this.el);
      if (this.isBoolean) return this.hasAOProperty("default") ? true : n;
      let r = this.getAOProperty("value") ?? n;
      if (this.el instanceof HTMLSelectElement && this.el.multiple) {
        if (typeof r == "string") try {
          let i = JSON.parse(r);
          if (Array.isArray(i)) return i;
        } catch {
          return r === "" ? [] : r.split(",").map((i) => i.trim());
        }
        return Array.isArray(r) ? r : [String(r)];
      }
      return this.type === "range" ? typeof r == "number" ? r : Number(r) : r;
    }
  };
  function X(e3) {
    return e3.filter((t) => t.input.isRadio).reduce((t, r) => {
      let i = r.name, u = t.get(i);
      return u ? u.push(r) : t.set(i, [r]), t;
    }, /* @__PURE__ */ new Map());
  }
  function Me(e3) {
    return e3.length === 0;
  }
  function Re(e3) {
    let n = X(e3);
    return Array.from(n.values()).some((t) => t.filter((i) => i.input.hasAOProperty("default")).length !== 1);
  }
  function qe(e3) {
    let n = X(e3);
    return Array.from(n.values()).some((t) => {
      let r = t.map((i) => i.category);
      return new Set(r).size > 1;
    });
  }
  function ze(e3) {
    let n = X(e3);
    return Array.from(n.values()).some((t) => {
      let r = t.map((i) => i.input.getRadioValue());
      return new Set(r).size !== r.length;
    });
  }
  function ye(e3) {
    if (Me(e3)) throw new o("No supported inputs were found in the document.");
    if (Re(e3)) throw new o("Every radio input group must have a single input with the property 'ao-default'!");
    if (qe(e3)) throw new o("Every radio input inside the same group must have the same 'ao-category'!");
    if (ze(e3)) throw new o("Every radio input inside the same group must have a unique 'ao-value'!");
  }
  async function I(e3, n) {
    await chrome.storage.sync.set({ [e3]: n });
  }
  async function x(e3) {
    let t = (await chrome.storage.sync.get(e3))[e3];
    return t !== void 0 ? t : null;
  }
  var _ = [];
  async function S(e3) {
    _ = e3, await he(), await se();
  }
  async function he() {
    await I(h.storageName, _);
  }
  async function D() {
    return await x(h.storageName);
  }
  async function ue(e3) {
    let { category: n, name: t, value: r } = e3, i = _.findIndex((u) => u.category === n && u.name === t);
    if (i !== -1) _[i].value = r;
    else throw f("Setting is not stored in configuration!"), new Error();
    await he();
  }
  function oe(e3) {
    let { category: n, name: t } = e3, r = _.find((i) => i.category === n && i.name === t);
    if (r) return r.value;
    throw f(`Setting "${t}" from category "${n}" was not found in storage!`), new Error();
  }
  function H() {
    let e3 = [];
    return p.options.forEach((n) => {
      let t = n.category, r = n.name, i = n.defaultOptionValue;
      i !== null && e3.push({ category: t, name: r, value: i });
    }), e3;
  }
  async function C() {
    let e3 = H();
    await S(e3);
  }
  async function me() {
    if (h.autoSaveOnChange) {
      console.warn("Calling 'saveAll()' on AutoOptions is redundant when 'autoSaveOnChange' is enabled.");
      return;
    }
    for (let e3 of p.options) e3.isOnStoredOptionValue || (f("Manually saving", e3), await e3.storeOptionValue());
  }
  async function ve() {
    p.options = [], pe(), ye(p.options), await ge();
  }
  function ke() {
    return d.version;
  }
  async function Le() {
    return await x("extensionVersion");
  }
  async function B() {
    f("Extension version stored"), await I("extensionVersion", ke());
  }
  function de() {
    chrome.tabs.getCurrent((e3) => {
      let n = e3?.id;
      chrome.tabs.remove(n);
    });
  }
  async function ge() {
    if (await D() === null) {
      await C(), h.installAction === null ? de() : (f("There is an install action, keeping the tab open."), await h.installAction());
      return;
    }
    if (await $e()) {
      await B();
      let t = await D(), r = H(), i = p.options.reduce((s, l) => {
        if (!l.input.isRadio) return s;
        let c = s.find((a) => a.category === l.category && a.name === l.name);
        return c || (c = { category: l.category, name: l.name, values: [] }, s.push(c)), c.values.push(l.input.getRadioValue()), s;
      }, []), u = ee(t, r, i);
      await S(u), de();
      return;
    }
    let n = await D();
    await S(n);
  }
  async function $e() {
    let e3 = ke(), n = await Le();
    if (n === null) return false;
    let t = j(e3, n) === 1;
    return t && f(`Extension version updated: ${n} \u2192 ${e3}`), t;
  }
  var Z = class {
    constructor(n) {
      ie(n);
    }
    async loadConfig() {
      await ve();
    }
    async resetToDefault() {
      await C();
    }
    async saveAll() {
      await me();
    }
  };
  async function Ze(e3) {
    let n = await x(e3);
    if (n !== null) return n;
    throw new o(`No stored configuration was found with the name of "${e3}".`);
  }
  var Je = R({ category: w(V(k())), name: k() });
  var J = class e2 {
    #n;
    #e;
    constructor(n, t) {
      this.#n = n, this.#e = t;
    }
    static async get(n) {
      b(k(), n);
      let t = await Ze(n);
      return new e2(n, t);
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

  // src/options.ts
  (async () => {
    const ao = new Z({
      storageName: "myStoredConfig",
      autoSaveOnChange: false,
      installAction: function() {
        console.log("AutoOptions install action ran.");
      }
    });
    await ao.loadConfig();
    document.querySelector("#reset")?.addEventListener("click", () => void ao.resetToDefault());
    document.querySelector("#save")?.addEventListener("click", () => void ao.saveAll());
    document.querySelector("#refresh")?.addEventListener("click", refreshOutput);
    const storedOptions = await J.get("myStoredConfig");
    storedOptions.onValueChange((setting) => {
      const output = document.querySelector("#change-output");
      if (output) output.textContent = JSON.stringify(setting, null, 2);
      void refreshOutput();
    });
    async function refreshOutput() {
      const fresh = await J.get("myStoredConfig");
      const storedOutput = document.querySelector("#stored-output");
      if (!storedOutput) return;
      const raw = await chrome.storage.sync.get("myStoredConfig");
      const configuration = raw.myStoredConfig;
      const apiValues = {
        name: fresh.getValue({ category: "profile", name: "name" }),
        enabled: fresh.getValue({ category: "features", name: "enabled" }),
        theme: fresh.getValue({ category: "appearance", name: "theme" }),
        platforms: fresh.getValue({ category: "profile", name: "platforms" })
      };
      storedOutput.textContent = JSON.stringify({
        configuration,
        apiValues
      }, null, 2);
    }
    await refreshOutput();
  })();
})();
