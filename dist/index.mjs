// src/utils/error.ts
var a = class extends Error {
  constructor(e, t) {
    super(e), this.name = "AutoOptions Error", t && console.log(t);
  }
};

// node_modules/valibot/dist/index.js
var V;
// @__NO_SIDE_EFFECTS__
function te(n) {
  return {
    lang: n?.lang ?? V?.lang,
    message: n?.message,
    abortEarly: n?.abortEarly ?? V?.abortEarly,
    abortPipeEarly: n?.abortPipeEarly ?? V?.abortPipeEarly
  };
}
var xe;
// @__NO_SIDE_EFFECTS__
function Ee(n) {
  return xe?.get(n);
}
var we;
// @__NO_SIDE_EFFECTS__
function Oe(n) {
  return we?.get(n);
}
var _e;
// @__NO_SIDE_EFFECTS__
function De(n, e) {
  return _e?.get(n)?.get(e);
}
// @__NO_SIDE_EFFECTS__
function Ae(n) {
  let e = typeof n;
  return e === "string" ? `"${n}"` : e === "number" || e === "bigint" || e === "boolean" ? `${n}` : e === "object" || e === "function" ? (n && Object.getPrototypeOf(n)?.constructor?.name) ?? "null" : e;
}
function v(n, e, t, r, i) {
  let s = i && "input" in i ? i.input : t.value, u = i?.expected ?? n.expects ?? null, o = i?.received ?? /* @__PURE__ */ Ae(s), l = {
    kind: n.kind,
    type: n.type,
    input: s,
    expected: u,
    received: o,
    message: `Invalid ${e}: ${u ? `Expected ${u} but r` : "R"}eceived ${o}`,
    requirement: n.requirement,
    path: i?.path,
    issues: i?.issues,
    lang: r.lang,
    abortEarly: r.abortEarly,
    abortPipeEarly: r.abortPipeEarly
  }, f = n.kind === "schema", c = i?.message ?? n.message ?? /* @__PURE__ */ De(n.reference, l.lang) ?? (f ? /* @__PURE__ */ Oe(l.lang) : null) ?? r.message ?? /* @__PURE__ */ Ee(l.lang);
  c !== void 0 && (l.message = typeof c == "function" ? (
    // @ts-expect-error
    c(l)
  ) : c), f && (t.typed = !1), t.issues ? t.issues.push(l) : t.issues = [l];
}
// @__NO_SIDE_EFFECTS__
function g(n) {
  return {
    version: 1,
    vendor: "valibot",
    validate(e) {
      return n["~run"]({ value: e }, /* @__PURE__ */ te());
    }
  };
}
// @__NO_SIDE_EFFECTS__
function re(n, e, t) {
  return typeof n.fallback == "function" ? (
    // @ts-expect-error
    n.fallback(e, t)
  ) : (
    // @ts-expect-error
    n.fallback
  );
}
// @__NO_SIDE_EFFECTS__
function A(n, e, t) {
  return typeof n.default == "function" ? (
    // @ts-expect-error
    n.default(e, t)
  ) : (
    // @ts-expect-error
    n.default
  );
}
// @__NO_SIDE_EFFECTS__
function I(n, e) {
  return !n["~run"]({ value: e }, { abortEarly: !0 }).issues;
}
// @__NO_SIDE_EFFECTS__
function E(n) {
  return {
    kind: "schema",
    type: "boolean",
    reference: E,
    expects: "boolean",
    async: !1,
    message: n,
    get "~standard"() {
      return /* @__PURE__ */ g(this);
    },
    "~run"(e, t) {
      return typeof e.value == "boolean" ? e.typed = !0 : v(this, "type", e, t), e;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function T(n) {
  return {
    kind: "schema",
    type: "function",
    reference: T,
    expects: "Function",
    async: !1,
    message: n,
    get "~standard"() {
      return /* @__PURE__ */ g(this);
    },
    "~run"(e, t) {
      return typeof e.value == "function" ? e.typed = !0 : v(this, "type", e, t), e;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function N(n, e) {
  return {
    kind: "schema",
    type: "nullish",
    reference: N,
    expects: `(${n.expects} | null | undefined)`,
    async: !1,
    wrapped: n,
    default: e,
    get "~standard"() {
      return /* @__PURE__ */ g(this);
    },
    "~run"(t, r) {
      return (t.value === null || t.value === void 0) && (this.default !== void 0 && (t.value = /* @__PURE__ */ A(this, t, r)), t.value === null || t.value === void 0) ? (t.typed = !0, t) : this.wrapped["~run"](t, r);
    }
  };
}
// @__NO_SIDE_EFFECTS__
function q(n, e) {
  return {
    kind: "schema",
    type: "object",
    reference: q,
    expects: "Object",
    async: !1,
    entries: n,
    message: e,
    get "~standard"() {
      return /* @__PURE__ */ g(this);
    },
    "~run"(t, r) {
      let i = t.value;
      if (i && typeof i == "object") {
        t.typed = !0, t.value = {};
        for (let s in this.entries) {
          let u = this.entries[s];
          if (s in i || (u.type === "exact_optional" || u.type === "optional" || u.type === "nullish") && // @ts-expect-error
          u.default !== void 0) {
            let o = s in i ? (
              // @ts-expect-error
              i[s]
            ) : /* @__PURE__ */ A(u), l = u["~run"]({ value: o }, r);
            if (l.issues) {
              let f = {
                type: "object",
                origin: "value",
                input: i,
                key: s,
                value: o
              };
              for (let c of l.issues)
                c.path ? c.path.unshift(f) : c.path = [f], t.issues?.push(c);
              if (t.issues || (t.issues = l.issues), r.abortEarly) {
                t.typed = !1;
                break;
              }
            }
            l.typed || (t.typed = !1), t.value[s] = l.value;
          } else if (u.fallback !== void 0)
            t.value[s] = /* @__PURE__ */ re(u);
          else if (u.type !== "exact_optional" && u.type !== "optional" && u.type !== "nullish" && (v(this, "key", t, r, {
            input: void 0,
            expected: `"${s}"`,
            path: [
              {
                type: "object",
                origin: "key",
                input: i,
                key: s,
                // @ts-expect-error
                value: i[s]
              }
            ]
          }), r.abortEarly))
            break;
        }
      } else
        v(this, "type", t, r);
      return t;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function R(n, e) {
  return {
    kind: "schema",
    type: "optional",
    reference: R,
    expects: `(${n.expects} | undefined)`,
    async: !1,
    wrapped: n,
    default: e,
    get "~standard"() {
      return /* @__PURE__ */ g(this);
    },
    "~run"(t, r) {
      return t.value === void 0 && (this.default !== void 0 && (t.value = /* @__PURE__ */ A(this, t, r)), t.value === void 0) ? (t.typed = !0, t) : this.wrapped["~run"](t, r);
    }
  };
}
// @__NO_SIDE_EFFECTS__
function M(n, e) {
  return {
    kind: "schema",
    type: "strict_object",
    reference: M,
    expects: "Object",
    async: !1,
    entries: n,
    message: e,
    get "~standard"() {
      return /* @__PURE__ */ g(this);
    },
    "~run"(t, r) {
      let i = t.value;
      if (i && typeof i == "object") {
        t.typed = !0, t.value = {};
        for (let s in this.entries) {
          let u = this.entries[s];
          if (s in i || (u.type === "exact_optional" || u.type === "optional" || u.type === "nullish") && // @ts-expect-error
          u.default !== void 0) {
            let o = s in i ? (
              // @ts-expect-error
              i[s]
            ) : /* @__PURE__ */ A(u), l = u["~run"]({ value: o }, r);
            if (l.issues) {
              let f = {
                type: "object",
                origin: "value",
                input: i,
                key: s,
                value: o
              };
              for (let c of l.issues)
                c.path ? c.path.unshift(f) : c.path = [f], t.issues?.push(c);
              if (t.issues || (t.issues = l.issues), r.abortEarly) {
                t.typed = !1;
                break;
              }
            }
            l.typed || (t.typed = !1), t.value[s] = l.value;
          } else if (u.fallback !== void 0)
            t.value[s] = /* @__PURE__ */ re(u);
          else if (u.type !== "exact_optional" && u.type !== "optional" && u.type !== "nullish" && (v(this, "key", t, r, {
            input: void 0,
            expected: `"${s}"`,
            path: [
              {
                type: "object",
                origin: "key",
                input: i,
                key: s,
                // @ts-expect-error
                value: i[s]
              }
            ]
          }), r.abortEarly))
            break;
        }
        if (!t.issues || !r.abortEarly) {
          for (let s in i)
            if (!(s in this.entries)) {
              v(this, "key", t, r, {
                input: s,
                expected: "never",
                path: [
                  {
                    type: "object",
                    origin: "key",
                    input: i,
                    key: s,
                    // @ts-expect-error
                    value: i[s]
                  }
                ]
              });
              break;
            }
        }
      } else
        v(this, "type", t, r);
      return t;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function z(n) {
  return {
    kind: "schema",
    type: "string",
    reference: z,
    expects: "string",
    async: !1,
    message: n,
    get "~standard"() {
      return /* @__PURE__ */ g(this);
    },
    "~run"(e, t) {
      return typeof e.value == "string" ? e.typed = !0 : v(this, "type", e, t), e;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function ie(n, e, t) {
  let r = n["~run"]({ value: e }, /* @__PURE__ */ te(t));
  return {
    typed: r.typed,
    success: !r.issues,
    output: r.value,
    issues: r.issues
  };
}

// src/config.ts
var Ie = M({
  storageName: z(),
  // mandatory, accepts: string
  saveOnChange: R(E(), !0),
  // optional, accepts: boolean | undefined (default: true)
  installAction: N(T(), null)
  // optional, accepts: function | undefined | null (default: null)
}), y;
function se(n) {
  let e = ie(Ie, n);
  if (e.success)
    y = Object.freeze(e.output);
  else
    throw e.issues.forEach((t) => {
      let r = t.message, i = t?.path;
      if (!i) {
        console.error(r);
        return;
      }
      let s = i[0].key;
      t.expected !== "never" ? console.error(`Invalid value for '${s}': ${r}.`) : console.error(`'${s}' is an invalid key.`);
    }), new a("Invalid init parameters.");
}
var ue = !0, h = chrome.runtime.getManifest(), oe = !("update_url" in h);

// src/background.ts
var $e = ["fullPage", "embedded", "popup"];
function Se() {
  return "serviceWorker" in self;
}
function je() {
  return chrome.storage !== void 0;
}
function le(n, e) {
  chrome.tabs.create({
    url: n,
    active: e
  });
}
function ae(n) {
  let t = {
    fullPage: h.options_page,
    // always full tab
    embedded: h.options_ui?.page,
    // might be embedded / full tab
    popup: h.action?.default_popup
    // popup on the extension bar
  }[n];
  if (!t)
    throw new a("The given options page does not exist. Check your manifest.json file.");
  return t;
}
async function Pe(n, e) {
  if (!Se())
    throw new a('The "createDefaultConfig" function must be initiated from the background script.');
  if (!je())
    throw new a(`Unable to access chrome storage. Try declaring the "storage" permission in the extension's manifest.`);
  if (!$e.includes(n))
    throw new a('"OptionsPageType" must be one of the following: "fullPage", "embedded", "popup".');
  if (!I(E(), e))
    throw new a('"hasInstallAction" must be a boolean.');
  chrome.runtime.onInstalled.addListener(({ reason: t }) => {
    if (t === "install") {
      let r = ae(n);
      n === "embedded" && h.options_ui?.open_in_tab === !1 && e ? chrome.runtime.openOptionsPage() : le(r, e);
    }
    if (!oe && t === "update") {
      let r = ae(n);
      le(r, !1);
    }
  });
}

// ../sky-helper/dist/index.mjs
function U(n) {
  return [...new Set(n)];
}
function L(n) {
  return n.trim().length !== 0;
}
function F(n) {
  return /\s/.test(n);
}

// src/utils/helper.ts
var Ce = chrome.runtime.getManifest().short_name;
function m(n, ...e) {
  ue && (console.log(`${Ce} Debug: ${n}`), e && (e.forEach((t) => console.log(t)), console.log(`
`)));
}

// src/handlers/option-handler.ts
var $ = class {
  input;
  category;
  name;
  defaultOptionValue;
  constructor(e) {
    this.input = e, this.category = this.getCategory, this.name = this.getName, this.defaultOptionValue = this.getDefaultOptionValue, this.init(), d.push(this);
  }
  // ----- INIT -------
  get getCategory() {
    return this.input.getAOProperty("category");
  }
  get getName() {
    return this.input.isRadio ? this.input.el.name : this.input.el.id;
  }
  get getDefaultOptionValue() {
    return this.input.isRadio ? this.input.hasAOProperty("default") ? this.getOptionValue : null : this.input.defaultValue;
  }
  async init() {
    this.addValueChangeEL();
  }
  async setUI() {
    this.input.setDisplayedValue = this.getStoredOptionValue();
  }
  addValueChangeEL() {
    y.saveOnChange && this.input.el.addEventListener("change", async () => {
      m("Storing", this.input.el), await this.storeOptionValue();
    });
  }
  // ------ CONFIG -------
  /**
   * Store the current value of the input in the Chrome Storage.
  */
  async storeOptionValue() {
    await b.setOptionValue({
      category: this.category,
      name: this.name,
      value: this.getOptionValue
    });
  }
  /**
   * Get the stored option-value of input.
   */
  getStoredOptionValue() {
    return b.getOptionValue({
      category: this.category,
      name: this.name
    });
  }
  /**
   * Returns the option-value of the input.
   */
  get getOptionValue() {
    return this.input.isCheckbox ? this.input.el.checked : this.input.isRadio ? this.input.el.id : this.input.el.value;
  }
  /**
   * Returns true if the current value matches the stored value in storage.
   */
  get isOnStoredOptionValue() {
    return this.input.isRadio && !this.input.el.checked ? !0 : this.getOptionValue === this.getStoredOptionValue();
  }
};
async function fe() {
  for (let n of d)
    await n.setUI();
}
function X() {
  let n = {}, e = d.filter((r) => r.category !== null).map((r) => r.category);
  return U(e).forEach((r) => n[r] = {}), d.forEach((r) => {
    let i = r.category, s = r.name, u = r.defaultOptionValue;
    u !== null && (i ? n[i][s] = u : n[s] = u);
  }), n;
}
var d = [];

// node_modules/deep-object-diff/mjs/utils.js
var w = (n) => n instanceof Date, O = (n) => Object.keys(n).length === 0, p = (n) => n != null && typeof n == "object", k = (n, ...e) => Object.prototype.hasOwnProperty.call(n, ...e), _ = (n) => p(n) && O(n), x = () => /* @__PURE__ */ Object.create(null);

// node_modules/deep-object-diff/mjs/added.js
var ce = (n, e) => n === e || !p(n) || !p(e) ? {} : Object.keys(e).reduce((t, r) => {
  if (k(n, r)) {
    let i = ce(n[r], e[r]);
    return p(i) && O(i) || (t[r] = i), t;
  }
  return t[r] = e[r], t;
}, x()), S = ce;

// node_modules/deep-object-diff/mjs/deleted.js
var pe = (n, e) => n === e || !p(n) || !p(e) ? {} : Object.keys(n).reduce((t, r) => {
  if (k(e, r)) {
    let i = pe(n[r], e[r]);
    return p(i) && O(i) || (t[r] = i), t;
  }
  return t[r] = void 0, t;
}, x()), j = pe;

// node_modules/deep-object-diff/mjs/updated.js
var ye = (n, e) => n === e ? {} : !p(n) || !p(e) ? e : w(n) || w(e) ? n.valueOf() == e.valueOf() ? {} : e : Object.keys(e).reduce((t, r) => {
  if (k(n, r)) {
    let i = ye(n[r], e[r]);
    return _(i) && !w(i) && (_(n[r]) || !_(e[r])) || (t[r] = i), t;
  }
  return t;
}, x()), P = ye;

// src/handlers/storage-handler.ts
async function C(n, e) {
  await chrome.storage.sync.set({ [n]: e });
}
async function D(n) {
  let t = (await chrome.storage.sync.get())[n];
  return t !== void 0 ? t : null;
}
async function Ve(n) {
  let e = await D(n);
  if (e !== null)
    return e;
  throw new a(`No stored configuration was found with the name of "${n}".`);
}
var W = class n {
  storageName;
  configuration;
  constructor(e, t) {
    this.storageName = e, this.configuration = t;
  }
  static async get(e) {
    let t = await Ve(e);
    return new n(e, t);
  }
  /**
   * Listens for changes in the storage and calls the callback function with the updated setting.
   * 
   * @param storageName - The name of the AutoOptions storage set in the options of your extension.
   * @param callback - A function that is called with the updated setting's category, name, and value.
   */
  onValueChange(e) {
    return chrome.storage.onChanged.addListener((t, r) => {
      let i = t[this.storageName];
      if (r !== "sync")
        return;
      let s = P(i.oldValue, i.newValue), o = typeof Object.values(s)[0] == "object" ? Object.keys(s)[0] : null, [l] = Object.keys(o ? s[o] : s), [f] = Object.values(o ? s[o] : s);
      this.#e({ category: o, name: l, value: f }), e({
        category: o,
        name: l,
        value: f
      });
    });
  }
  getValue(e) {
    let { category: t, name: r } = e, i;
    if (t ? i = this.configuration[t][r] : i = this.configuration[r], i !== void 0)
      return i;
    throw new a(`The option "${r}" is not saved in the "${this.storageName}" configuration.`);
  }
  // ** INTERNAL ** //
  #e(e) {
    let { category: t, name: r, value: i } = e;
    t !== null ? this.configuration[t][r] = i : this.configuration[r] = i;
  }
};

// src/inputs/input-types.ts
var Te = [
  "checkbox",
  "color",
  "date",
  "datetime-local",
  "email",
  "month",
  "number",
  "radio",
  "range",
  "tel",
  "text",
  "time",
  "url",
  "week"
], J = [
  "button",
  // not actually an input
  "file",
  // can't save into chrome storage
  "hidden",
  // should not be saved 
  "submit",
  // not actually an input
  "image",
  // not actually an input
  "reset",
  // not actually an input
  "password",
  // confidential
  "search"
  // should not be saved
], jn = [
  ...Te,
  ...J
];

// src/inputs/input-ao-properties.ts
var B = "data-ao";

// src/inputs/default-value.ts
function Ne(n) {
  let e = Number(n.min), t = Number(n.max), r;
  return t < e ? r = e : r = Math.round(e + (t - e) / 2), r.toString();
}
function he(n) {
  return {
    checkbox: !1,
    radio: !1,
    color: "#000000",
    date: "",
    "datetime-local": "",
    email: "",
    month: "",
    number: "",
    range: Ne(n),
    tel: "",
    text: "",
    time: "",
    url: "",
    week: ""
  }[n.type];
}

// src/inputs/input-base.ts
function me() {
  Array.from(document.querySelectorAll("input")).forEach((e) => new H(e)), qe(d);
}
function qe(n) {
  let e = () => {
    let i = n.map((s) => s.input.el.id);
    i.filter((s, u) => {
      if (i.indexOf(s) !== u)
        throw new a(`'${s}' is a duplicate ID.`);
    });
  }, t = () => {
    if (n.length === 0)
      throw new a("No supported inputs were found in the document.");
  }, r = () => {
    let s = n.filter((o) => o.input.isRadio).reduce((o, l) => {
      let f = l.name;
      return o[f] || (o[f] = []), o[f].push(l), o;
    }, {});
    if (Object.values(s).some((o) => o.filter(
      (f) => f.input.hasAOProperty("default")
    ).length !== 1))
      throw new a('Every radio input group must have exactly one input with the property "ao-default"!');
  };
  e(), t(), r();
}
var H = class {
  el;
  isCheckbox;
  isRadio;
  isBoolean;
  defaultValue;
  constructor(e) {
    this.el = e, this.isCheckbox = this.isType("checkbox"), this.isRadio = this.isType("radio"), this.isBoolean = this.isCheckbox || this.isRadio, this.defaultValue = this.getDefaultValue, this.isValid && new $(this);
  }
  isType(e) {
    return this.el.type === e;
  }
  get isValid() {
    if (this.isIgnored)
      return !1;
    if (!this.el.id)
      throw new a("This input must have an ID set.", this.el);
    if (this.isRadio && !this.el.name)
      throw new a("All radio inputs must have a name set.", this.el);
    if (!this.isBoolean && this.hasAOProperty("default"))
      throw new a('Only boolean inputs can have a "default" ao-property.', this.el);
    if (this.isBoolean && this.getAOProperty("value") !== null)
      throw new a('Only non-boolean inputs can have a "value" ao-property.', this.el);
    return !0;
  }
  get isIgnored() {
    let e = J.includes(this.el.type), t = this.hasAOProperty("ignore");
    return e || t;
  }
  // ********** AO-PROPERTY ***************** //
  hasAOProperty(e) {
    return this.el.hasAttribute(`${B}-${e}`);
  }
  getAOProperty(e) {
    let t = this.el.getAttribute(`${B}-${e}`);
    if (t === null || !L(t))
      return null;
    if (F(t))
      throw new a("An ao-property might not contain whitespace.", this.el);
    return t;
  }
  // ********** CURRENT-VALUE ***************** //
  set setDisplayedValue(e) {
    if (this.isCheckbox)
      this.el.checked = e;
    else if (this.isRadio) {
      let t = this.el.id === e;
      this.el.checked = t;
    } else
      this.el.value = e;
  }
  get getCurrentValue() {
    return this.isBoolean ? this.el.checked : this.el.value;
  }
  //**** DEFAULT VALUE OF INPUT ******/
  get getDefaultValue() {
    let e = he(this.el);
    return this.isBoolean ? this.hasAOProperty("default") ? !0 : e : this.getAOProperty("value") ?? e;
  }
  /**
   * Returns true if the current value matches the default value.
   */
  get isOnDefaultValue() {
    return this.getCurrentValue === this.defaultValue;
  }
  /**
   * Set the value of the input to the default one. TODO save after
   */
  async setDefaultValue() {
    if (this.isBoolean)
      this.el.checked = this.defaultValue;
    else if (this.el.value = this.defaultValue, !this.isOnDefaultValue)
      throw new a(`"${this.defaultValue}" is an invalid default value.`, this.el);
  }
};

// node_modules/compare-versions/lib/esm/utils.js
var Re = /^[v^~<>=]*?(\d+)(?:\.([x*]|\d+)(?:\.([x*]|\d+)(?:\.([x*]|\d+))?(?:-([\da-z\-]+(?:\.[\da-z\-]+)*))?(?:\+[\da-z\-]+(?:\.[\da-z\-]+)*)?)?)?$/i, Z = (n) => {
  if (typeof n != "string")
    throw new TypeError("Invalid argument expected string");
  let e = n.match(Re);
  if (!e)
    throw new Error(`Invalid argument not valid semver ('${n}' received)`);
  return e.shift(), e;
}, ve = (n) => n === "*" || n === "x" || n === "X", de = (n) => {
  let e = parseInt(n, 10);
  return isNaN(e) ? n : e;
}, Me = (n, e) => typeof n != typeof e ? [String(n), String(e)] : [n, e], ze = (n, e) => {
  if (ve(n) || ve(e))
    return 0;
  let [t, r] = Me(de(n), de(e));
  return t > r ? 1 : t < r ? -1 : 0;
}, K = (n, e) => {
  for (let t = 0; t < Math.max(n.length, e.length); t++) {
    let r = ze(n[t] || "0", e[t] || "0");
    if (r !== 0)
      return r;
  }
  return 0;
};

// node_modules/compare-versions/lib/esm/compareVersions.js
var Y = (n, e) => {
  let t = Z(n), r = Z(e), i = t.pop(), s = r.pop(), u = K(t, r);
  return u !== 0 ? u : i && s ? K(i.split("."), s.split(".")) : i || s ? i ? -1 : 1 : 0;
};

// src/handlers/lifecycle-handler.ts
async function ge() {
  await Q(), y.installAction === null ? Ge() : y.installAction();
}
async function be() {
  let n = h.version, e = await Ue(), t = Y(n, e) === 1;
  return t && m(`Extension version updated: ${e} \u2192 ${n}`), t;
}
function Ge() {
  chrome.tabs.getCurrent((n) => {
    let e = n?.id;
    chrome.tabs.remove(e);
  });
}
function ke(n, e) {
  let t = structuredClone(n), r = structuredClone(e), i = t, s = S(t, r), u = j(t, r);
  m("Extension has been updated, migrating settings..."), m("Removing ", u), m("Adding ", s);
  for (let o in u)
    if (I(q({}), u[o]))
      for (let f in u[o])
        delete i[o][f];
    else
      delete i[o];
  return Object.assign(i, s), i;
}
async function Ue() {
  return await D("extensionVersion");
}
async function Q() {
  await C("extensionVersion", h.version);
}

// src/handlers/config-handler.ts
var ee = class {
  storageName;
  configuration;
  isFirstTime = !1;
  /* ---- Loading / Saving Configuration ---- */
  async init() {
    this.storageName = y.storageName, me(), await this.loadConfig(), await this.handleExtensionLifecycle();
  }
  async loadConfig() {
    let e = await D(this.storageName);
    e !== null ? await this.setConfig(e) : (this.isFirstTime = !0, await this.resetToDefault());
  }
  async setConfig(e) {
    this.configuration = e, await this.storeConfig(), await fe();
  }
  async storeConfig() {
    await C(this.storageName, this.configuration);
  }
  async handleExtensionLifecycle() {
    if (this.isFirstTime) {
      await ge();
      return;
    }
    if (await be()) {
      await Q();
      let e = X(), t = ke(this.configuration, e);
      await this.setConfig(t);
    }
  }
  /* ------------- Set / Get Option ---------------- */
  async setOptionValue(e) {
    let { category: t, name: r, value: i } = e;
    t !== null ? this.configuration[t][r] = i : this.configuration[r] = i, await this.storeConfig();
  }
  getOptionValue(e) {
    let { category: t, name: r } = e;
    return t !== null ? this.configuration[t][r] : this.configuration[r];
  }
  /* ------- API Stuff ------ */
  async resetToDefault() {
    let e = X();
    await this.setConfig(e);
  }
  async saveAll() {
    if (y.saveOnChange === !0) {
      console.warn("Calling 'saveAll()' on AutoOptions is redundant when 'saveOnChange' is enabled.");
      return;
    }
    for (let e of d)
      e.isOnStoredOptionValue || (m("Manually saving", e), await e.storeOptionValue());
  }
}, b = /* @__PURE__ */ new ee();

// src/options.ts
var ne = class {
  constructor(e) {
    se(e);
  }
  // load the configuration (note: should only be ran after DOMContentLoaded)
  async loadConfig() {
    await b.init();
  }
  // Reset AutoOptions to default configuration.
  async resetToDefault() {
    await b.resetToDefault();
  }
  // Save all configurations to chrome storage.
  async saveAll() {
    await b.saveAll();
  }
};
export {
  ne as AutoOptions,
  W as StoredOptions,
  Pe as createDefaultConfig
};
