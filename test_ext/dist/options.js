"use strict";
(() => {
  // ../dist/index.mjs
  var o = class extends Error {
    constructor(n, t) {
      super(n), this.name = "AutoOptions Error", t && console.log(t);
    }
  };
  var d = chrome.runtime.getManifest();
  function J(e3) {
    return e3.trim().length > 0;
  }
  function K(e3) {
    return /\s/.test(e3);
  }
  var xe = typeof process < "u" && false;
  function c(e3, ...n) {
    xe && console.log(`webext-autooptions: ${e3}`, ...n);
  }
  var Ee = /^[v^~<>=]*?(\d+)(?:\.([x*]|\d+)(?:\.([x*]|\d+)(?:\.([x*]|\d+))?(?:-([\da-z\-]+(?:\.[\da-z\-]+)*))?(?:\+[\da-z\-]+(?:\.[\da-z\-]+)*)?)?)?$/i;
  var P = (e3) => {
    if (typeof e3 != "string") throw new TypeError("Invalid argument expected string");
    let n = e3.match(Ee);
    if (!n) throw new Error(`Invalid argument not valid semver ('${e3}' received)`);
    return n.shift(), n;
  };
  var W = (e3) => e3 === "*" || e3 === "x" || e3 === "X";
  var Y = (e3) => {
    let n = parseInt(e3, 10);
    return isNaN(n) ? e3 : n;
  };
  var we = (e3, n) => typeof e3 != typeof n ? [String(e3), String(n)] : [e3, n];
  var Ae = (e3, n) => {
    if (W(e3) || W(n)) return 0;
    let [t, r] = we(Y(e3), Y(n));
    return t > r ? 1 : t < r ? -1 : 0;
  };
  var T = (e3, n) => {
    for (let t = 0; t < Math.max(e3.length, n.length); t++) {
      let r = Ae(e3[t] || "0", n[t] || "0");
      if (r !== 0) return r;
    }
    return 0;
  };
  var j = (e3, n) => {
    let t = P(e3), r = P(n), i = t.pop(), s = r.pop(), u = T(t, r);
    return u !== 0 ? u : i && s ? T(i.split("."), s.split(".")) : i || s ? i ? -1 : 1 : 0;
  };
  function Q(e3, n) {
    c("Extension has been updated, checking if migration is needed...");
    let t = [];
    for (let r of e3) n.some((s) => s.category === r.category && s.name === r.name) && t.push({ ...r });
    for (let r of n) t.some((s) => s.category === r.category && s.name === r.name) || t.push({ ...r });
    return t;
  }
  var I;
  var _e = { lang: void 0, message: void 0, abortEarly: void 0, abortPipeEarly: void 0 };
  function N(e3) {
    return !e3 && !I ? _e : { lang: e3?.lang ?? I?.lang, message: e3?.message, abortEarly: e3?.abortEarly ?? I?.abortEarly, abortPipeEarly: e3?.abortPipeEarly ?? I?.abortPipeEarly };
  }
  var Ie;
  function Oe(e3) {
    return Ie?.get(e3);
  }
  var Se;
  function De(e3) {
    return Se?.get(e3);
  }
  var Ce;
  function Pe(e3, n) {
    return Ce?.get(e3)?.get(n);
  }
  function ee(e3) {
    let n = typeof e3;
    return n === "string" ? `"${e3}"` : n === "number" || n === "bigint" || n === "boolean" ? `${e3}` : n === "object" || n === "function" ? (e3 && Object.getPrototypeOf(e3)?.constructor?.name) ?? "null" : n;
  }
  function v(e3, n, t, r, i) {
    let s = i && "input" in i ? i.input : t.value, u = i?.expected ?? e3.expects ?? null, f = i?.received ?? ee(s), l = { kind: e3.kind, type: e3.type, input: s, expected: u, received: f, message: `Invalid ${n}: ${u ? `Expected ${u} but r` : "R"}eceived ${f}`, requirement: e3.requirement, path: i?.path, issues: i?.issues, lang: r.lang, abortEarly: r.abortEarly, abortPipeEarly: r.abortPipeEarly }, a = e3.kind === "schema", p = i?.message ?? e3.message ?? Pe(e3.reference, l.lang) ?? (a ? De(l.lang) : null) ?? r.message ?? Oe(l.lang);
    p !== void 0 && (l.message = typeof p == "function" ? p(l) : p), a && (t.typed = false), t.issues ? t.issues.push(l) : t.issues = [l];
  }
  function g(e3) {
    return e3["~standard"] = { version: 1, vendor: "valibot", validate: (n) => e3["~run"]({ value: n }, N()) }, e3;
  }
  var je = class extends Error {
    constructor(e3) {
      super(e3[0].message), this.name = "ValiError", this.issues = e3;
    }
  };
  function ne(e3, n, t) {
    return typeof e3.fallback == "function" ? e3.fallback(n, t) : e3.fallback;
  }
  function E(e3, n, t) {
    return typeof e3.default == "function" ? e3.default(n, t) : e3.default;
  }
  function w(e3) {
    return g({ kind: "schema", type: "boolean", reference: w, expects: "boolean", async: false, message: e3, "~run"(n, t) {
      return typeof n.value == "boolean" ? n.typed = true : v(this, "type", n, t), n;
    } });
  }
  function F(e3) {
    return g({ kind: "schema", type: "function", reference: F, expects: "Function", async: false, message: e3, "~run"(n, t) {
      return typeof n.value == "function" ? n.typed = true : v(this, "type", n, t), n;
    } });
  }
  function M(e3, n) {
    return g({ kind: "schema", type: "nullable", reference: M, expects: `(${e3.expects} | null)`, async: false, wrapped: e3, default: n, "~run"(t, r) {
      return t.value === null && (this.default !== void 0 && (t.value = E(this, t, r)), t.value === null) ? (t.typed = true, t) : this.wrapped["~run"](t, r);
    } });
  }
  function V(e3, n) {
    return g({ kind: "schema", type: "nullish", reference: V, expects: `(${e3.expects} | null | undefined)`, async: false, wrapped: e3, default: n, "~run"(t, r) {
      return (t.value === null || t.value === void 0) && (this.default !== void 0 && (t.value = E(this, t, r)), t.value === null || t.value === void 0) ? (t.typed = true, t) : this.wrapped["~run"](t, r);
    } });
  }
  function R(e3, n) {
    return g({ kind: "schema", type: "object", reference: R, expects: "Object", async: false, entries: e3, message: n, "~run"(t, r) {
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
  function A(e3, n) {
    return g({ kind: "schema", type: "optional", reference: A, expects: `(${e3.expects} | undefined)`, async: false, wrapped: e3, default: n, "~run"(t, r) {
      return t.value === void 0 && (this.default !== void 0 && (t.value = E(this, t, r)), t.value === void 0) ? (t.typed = true, t) : this.wrapped["~run"](t, r);
    } });
  }
  function z(e3, n) {
    return g({ kind: "schema", type: "strict_object", reference: z, expects: "Object", async: false, entries: e3, message: n, "~run"(t, r) {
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
  function k(e3) {
    return g({ kind: "schema", type: "string", reference: k, expects: "string", async: false, message: e3, "~run"(n, t) {
      return typeof n.value == "string" ? n.typed = true : v(this, "type", n, t), n;
    } });
  }
  function b(e3, n, t) {
    let r = e3["~run"]({ value: n }, N(t));
    if (r.issues) throw new je(r.issues);
    return r.value;
  }
  function te(e3, n, t) {
    let r = e3["~run"]({ value: n }, N(t));
    return { typed: r.typed, success: !r.issues, output: r.value, issues: r.issues };
  }
  var Ne = z({ storageName: k(), autoSaveOnChange: A(w(), true), installAction: V(F(), null) });
  var y;
  function re(e3) {
    let n = te(Ne, e3);
    if (n.success) y = Object.freeze(n.output);
    else throw n.issues.forEach((t) => {
      let r = t.message, i = t?.path;
      if (!i) {
        console.error(r);
        return;
      }
      let s = i[0].key;
      t.expected !== "never" ? console.error(`Invalid value for '${s}': ${r}.`) : console.error(`'${s}' is an invalid key.`);
    }), new o("Invalid init parameters.");
  }
  var h = class e {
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
      if (this.input.isRadio) return n;
      if (e.options.some((r) => !r.input.isRadio && r.category === this.category && r.name === n)) throw new o(`There is already an input with the same 'name' '${n}' in the same category.`, this.input.el);
      return n;
    }
    get getDefaultOptionValue() {
      return this.input.isRadio ? this.input.hasAOProperty("default") ? this.getOptionValue : null : this.input.defaultValue;
    }
    async setUI() {
      this.input.setDisplayedValue = this.getStoredOptionValue();
    }
    addValueChangeEL() {
      y.autoSaveOnChange && this.input.el.addEventListener("change", async () => {
        c("Storing", this.input.el), await this.storeOptionValue();
      });
    }
    async storeOptionValue() {
      c("details: ", { category: this.category, name: this.name, value: this.getOptionValue }), await se({ category: this.category, name: this.name, value: this.getOptionValue });
    }
    getStoredOptionValue() {
      return ue({ category: this.category, name: this.name });
    }
    get getOptionValue() {
      return this.input.isRadio ? this.input.getRadioValue() : this.input.getSerializedValue;
    }
    get isOnStoredOptionValue() {
      return this.input.isRadio && !this.input.el.checked ? true : this.getOptionValue === this.getStoredOptionValue();
    }
  };
  async function ie() {
    for (let e3 of h.options) await e3.setUI();
  }
  function oe(e3) {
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
  var le = ["input", "select", "textarea"];
  var Fe = ["checkbox", "color", "date", "datetime-local", "email", "month", "number", "radio", "range", "tel", "text", "time", "url", "week", "select-one", "select-multiple", "textarea"];
  var $ = ["button", "file", "hidden", "submit", "image", "reset", "password", "search"];
  var mn = [...Fe, ...$];
  var U = "data-ao";
  function Me(e3) {
    let n = Number(e3.min), t = Number(e3.max), r;
    return t < n ? r = n : r = Math.round(n + (t - n) / 2), r.toString();
  }
  function ce(e3) {
    if (e3 instanceof HTMLSelectElement) return e3.type === "select-multiple" ? Array.from(e3.options).filter((r) => r.selected).map((r) => r.value) : e3.value;
    if (e3 instanceof HTMLTextAreaElement) return e3.value;
    let t = { checkbox: false, radio: false, color: "#000000", date: "", "datetime-local": "", email: "", month: "", number: "", range: Me(e3), tel: "", text: "", time: "", url: "", week: "", textarea: "", "select-one": "", "select-multiple": "" }[e3.type];
    return e3.type === "range" ? Number(t) : t;
  }
  function ae() {
    let e3 = document.querySelectorAll(le.join(", "));
    Array.from(e3).forEach((t) => new G(t));
  }
  var G = class {
    el;
    type;
    isCheckbox;
    isRadio;
    isBoolean;
    defaultValue;
    constructor(n) {
      this.el = n, this.type = n.type, this.isCheckbox = this.type === "checkbox", this.isRadio = this.type === "radio", this.isBoolean = this.isCheckbox || this.isRadio, this.defaultValue = this.getDefaultValue, !this.isIgnored && this.isValid && new h(this);
    }
    get isValid() {
      let n = this.el.type, t = this.el.getAttribute("type");
      if (n === "text" && t !== "text") throw new o(`'${t}' is not a valid 'type' attribute!`, this.el);
      if (this.isBoolean && this.el.hasAttribute("checked")) throw new o("Inputs must not have a 'checked' attribute! Use 'ao-checked' instead!", this.el);
      if (!this.isBoolean && this.el.hasAttribute("value")) throw new o("Inputs must not have a 'value' attribute! Use 'ao-value' instead!", this.el);
      if (!this.isBoolean && this.hasAOProperty("default")) throw new o("Only boolean inputs can have the 'default' ao-property!", this.el);
      if (this.isCheckbox && this.getAOProperty("value") !== null) throw new o("Checkboxes must not have the 'value' ao-property!", this.el);
      return true;
    }
    get isIgnored() {
      let n = $.some((r) => r === this.type), t = this.hasAOProperty("ignore");
      return n || t;
    }
    hasAOProperty(n) {
      return this.el.hasAttribute(`${U}-${n}`);
    }
    getAOProperty(n) {
      let t = this.el.getAttribute(`${U}-${n}`);
      if (t === null || !J(t)) return null;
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
      return oe(this.el);
    }
    getRadioValue() {
      if (!this.isRadio) throw new o("This input is not a radio.", this.el);
      let n = this.getAOProperty("value");
      return n !== null ? n : this.el.value ? this.el.value : this.el.id;
    }
    get getDefaultValue() {
      let n = ce(this.el);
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
  function fe(e3) {
    return e3.filter((t) => t.input.isRadio).reduce((t, r) => {
      let i = r.name;
      return t[i] || (t[i] = []), t[i].push(r), t;
    }, {});
  }
  function Ve(e3) {
    return e3.length === 0;
  }
  function Re(e3) {
    let n = fe(e3);
    return Object.values(n).some((t) => t.filter((i) => i.input.hasAOProperty("default")).length !== 1);
  }
  function qe(e3) {
    let n = fe(e3);
    return Object.values(n).some((t) => {
      let r = t.map((i) => i.category);
      return new Set(r).size > 1;
    });
  }
  function pe(e3) {
    if (Ve(e3)) throw new o("No supported inputs were found in the document.");
    if (Re(e3)) throw new o("Every radio input group must have a single input with the property 'ao-default'!");
    if (qe(e3)) throw new o("Every radio input inside the same group must have the same 'ao-category'!");
  }
  async function O(e3, n) {
    await chrome.storage.sync.set({ [e3]: n });
  }
  async function x(e3) {
    let t = (await chrome.storage.sync.get(e3))[e3];
    return t !== void 0 ? t : null;
  }
  var _ = [];
  async function S(e3) {
    _ = e3, await ye(), await ie();
  }
  async function ye() {
    await O(y.storageName, _);
  }
  async function D() {
    return await x(y.storageName);
  }
  async function se(e3) {
    let { category: n, name: t, value: r } = e3, i = _.findIndex((s) => s.category === n && s.name === t);
    if (i !== -1) _[i].value = r;
    else throw c("Setting is not stored in configuration!"), new Error();
    await ye();
  }
  function ue(e3) {
    let { category: n, name: t } = e3, r = _.find((i) => i.category === n && i.name === t);
    if (r) return r.value;
    throw c(`Setting "${t}" from category "${n}" was not found in storage!`), new Error();
  }
  function X() {
    let e3 = [];
    return h.options.forEach((n) => {
      let t = n.category, r = n.name, i = n.defaultOptionValue;
      i !== null && e3.push({ category: t, name: r, value: i });
    }), e3;
  }
  async function C() {
    let e3 = X();
    await S(e3);
  }
  async function he() {
    if (y.autoSaveOnChange) {
      console.warn("Calling 'saveAll()' on AutoOptions is redundant when 'autoSaveOnChange' is enabled.");
      return;
    }
    for (let e3 of h.options) e3.isOnStoredOptionValue || (c("Manually saving", e3), await e3.storeOptionValue());
  }
  async function me() {
    h.options = [], ae(), pe(h.options), await ve();
  }
  function de() {
    return d.version;
  }
  async function ze() {
    return await x("extensionVersion");
  }
  async function H() {
    c("Extension version stored"), await O("extensionVersion", de());
  }
  function ge() {
    chrome.tabs.getCurrent((e3) => {
      let n = e3?.id;
      chrome.tabs.remove(n);
    });
  }
  async function ve() {
    if (await D() === null) {
      await C(), y.installAction === null ? ge() : (c("There is an install action, keeping the tab open."), await y.installAction());
      return;
    }
    if (await Le()) {
      await H();
      let t = await D(), r = X(), i = Q(t, r);
      await S(i), ge();
      return;
    }
    let n = await D();
    await S(n);
  }
  async function Le() {
    let e3 = de(), n = await ze();
    if (n === null) return false;
    let t = j(e3, n) === 1;
    return t && c(`Extension version updated: ${n} \u2192 ${e3}`), t;
  }
  var B = class {
    constructor(n) {
      re(n);
    }
    async loadConfig() {
      await me();
    }
    async resetToDefault() {
      await C();
    }
    async saveAll() {
      await he();
    }
  };
  async function Be(e3) {
    let n = await x(e3);
    if (n !== null) return n;
    throw new o(`No stored configuration was found with the name of "${e3}".`);
  }
  var Ze = R({ category: A(M(k())), name: k() });
  var Z = class e2 {
    #n;
    #e;
    constructor(n, t) {
      this.#n = n, this.#e = t;
    }
    static async get(n) {
      b(k(), n);
      let t = await Be(n);
      return new e2(n, t);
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

  // src/options.ts
  (async () => {
    const ao = new B({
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
    const storedOptions = await Z.get("myStoredConfig");
    storedOptions.onValueChange((setting) => {
      const output = document.querySelector("#change-output");
      if (output) output.textContent = JSON.stringify(setting, null, 2);
      void refreshOutput();
    });
    async function refreshOutput() {
      const fresh = await Z.get("myStoredConfig");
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
