# webext-autooptions

A declarative library for storing and retrieving options for Chrome Extensions. You will never have to use the chrome storage API again.

⚡ Fast. Tiny. Open-source. Tree-shakeable.\
🔌 Automatically created default settings. Automatic migration on extension update.\
🧠 Supports categories, defaults, exclusions. Validates your HTML, and prints helpful error messages.\
🛠️ Full TypeScript (and JavaScript) support, using ES6 modules.

## Installation

```bash
npm install webext-autooptions
```

## Usage

### Manifest
The library internally uses the chrome storage API, which requires permission in your manifest.json.

```json
{
 "permissions": ["storage"]
}
```

This library requires three components to function correctly:
1. A background script to load default configurations on install (and migrate settings on update).
2. An options page where the user can change the settings. You can have multiple option pages (e.g. an embedded and a popup).
3. A script, where you can retrieve the stored configuration, and react to any setting change in real-time.

### Background Script

A default config is automatically created when the extension is first installed, using the default `ao-` values from your inputs. Changes in your settings between extension versions are automatically migrated on update.

To set this up in the background script, specify:

- `optionsPageType` (Required, `fullPage` | `embedded` | `popup`): Type of options page you're using.
- `hasInstallAction` (Required, boolean): Set this option to `true` if your options page defines an `installAction` function, false otherwise.

```javascript
import { createDefaultConfig } from "webext-autooptions";

createDefaultConfig('embedded', false);
```

### Options HTML
The library automatically handles and validates HTML inputs.

- All supported, non-ignored inputs require the native HTML `name` attribute, which identifies the setting. Radio inputs are grouped by `name` only; do not use forms to group or separate radio settings. Use different names for distinct radio settings.
- Do NOT use the basic HTML attributes for inputs like `checked` or `value`. Instead, use `data-ao-` attributes for configuration:
  - `data-ao-default`: Marks an input as checked by default.
  - `data-ao-value=""`: Defines a non-radio input's default value or a radio's option value. Every radio requires a non-empty value unique within its group.
  - `data-ao-category=""`: Groups inputs under a category.
  - `data-ao-ignore`: Excludes an input from being saved.
  - Radio inputs use the native `name` attribute for grouping and as the setting name, and `data-ao-value` as the stored radio value. No `ao-name` attribute is used, so standard HTML radio grouping is preserved.

### Options Script
Load the configuration in the options.

```javascript
import { AutoOptions } from "webext-autooptions";

const AO = new AutoOptions({
  storageName: 'storageName'
})

document.addEventListener('DOMContentLoaded', async () => {
  await AO.loadConfig();
});
```

- `storageName` (Required, string): A unique namespace for storing settings. Each AutoOptions instance in your extension must use a different name.
- `autoSaveOnChange` (Optional, boolean): If set to `false`, changes are saved only when `AO.saveAll()` is called. Defaults to `true`.
- `installAction` (Optional, function): A function to run once during the initial installation.

If `autoSaveOnChange` is `false`, you can save manually by using:

```javascript
AO.saveAll();
```

Use this function to reset inputs to their default configuration:

```javascript
AO.resetToDefault();
```

### Content Script
Get the saved settings, and react to configuration changes dynamically in your scripts:

```javascript
import { StoredOptions } from "webext-autooptions";

const storedOptions = await StoredOptions.get(CONFIG_NAME);

// fires any time a value changes in the options
storedOptions.onValueChange(settingDetails => {
  const { category, name, value } = settingDetails;

  if (category === "ui" && name === "background-color") {
    changeBackgroundColor(value);
  }
})

// get value of any stored option
const storedBackgroundColor = storedOptions.getValue({
  category: "ui",
  name: "background-color"
})
```

## Thank you
- [@sindresorhus/is](https://www.npmjs.com/package/@sindresorhus/is)
- [compare-versions](https://www.npmjs.com/package/compare-versions)
- [deep-object-diff](https://www.npmjs.com/package/deep-object-diff)
- [valibot](https://www.npmjs.com/package/valibot)

## License
AutoOptions is released under the MIT License.