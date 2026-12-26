import { describe, test, expect } from "vitest";
import { getMigratedConfig } from "../src/config/migrate";
import { Configuration } from "../src/config/config-handler";

describe("NO CHANGE", () => {
  test("no changes, different values should be ignored", () => {
    const storedConfig = [
      {
        category: null,
        name: "setting1",
        value: "value1"
      },
      {
        category: "category1",
        name: "setting1",
        value: "value1"
      }
    ]

    const defaultConfig = [
      {
        category: null,
        name: "setting1",
        value: "defaultValue1"
      },
      {
        category: "category1",
        name: "setting1",
        value: "defaultValue1"
      }
    ]

    const result = getMigratedConfig(storedConfig, defaultConfig);
    expect(result).toStrictEqual(storedConfig);
  });

  test("no changes, different index should not matter", () => {
    const storedConfig = [
      {
        category: "category1",
        name: "setting1",
        value: ""
      },
      {
        category: null,
        name: "setting2",
        value: ""
      }
    ]

    const defaultConfig = [
      {
        category: null,
        name: "setting2",
        value: ""
      },
      {
        category: "category1",
        name: "setting1",
        value: ""
      }
    ]

    const result = getMigratedConfig(storedConfig, defaultConfig);
    expect(result).toStrictEqual(storedConfig);
  });
})

describe("UPDATE", () => {
  test("1 setting removed, 1 setting added", () => {
    const storedConfig = [
      {
        category: "category1",
        name: "setting1",
        value: ""
      },
      {
        category: "category2",
        name: "setting2",
        value: ""
      }, {
        category: "category3",
        name: "setting3",
        value: ""
      }, {
        category: "category4",
        name: "setting4",
        value: ""
      }
    ]

    const defaultConfig = [
      {
        category: "category1",
        name: "setting1",
        value: ""
      },
      {
        category: "category2",
        name: "settingChanged",
        value: ""
      }, {
        category: "category3",
        name: "setting3",
        value: ""
      }, {
        category: "category4",
        name: "setting4",
        value: ""
      }
    ]

    const result = getMigratedConfig(storedConfig, defaultConfig);
    expectToEqual(result, defaultConfig);
  }) 
})

describe("ADD", () => {
  test("1 added", () => {
    const storedConfig = [
      {
        category: null,
        name: "setting1",
        value: "value1"
      }
    ]

    const defaultConfig = [
      {
        category: null,
        name: "setting1",
        value: "value1"
      }, {
        category: null,
        name: "setting2",
        value: "value2"
      }
    ]

    const result = getMigratedConfig(storedConfig, defaultConfig);
    expect(result).toStrictEqual(defaultConfig);
  })


});

describe("REMOVE", ()=> {
    test("removing a setting", () => {
    const storedConfig = [
      {
        category: null,
        name: "setting1",
        value: "value1"
      }, {
        category: null,
        name: "setting2",
        value: "value2"
      }
    ]

    const defaultConfig = [
      {
        category: null,
        name: "setting1",
        value: "defaultValue1"
      }
    ]

    const expectedConfig = [
      {
        category: null,
        name: "setting1",
        value: "value1"
      }
    ]

    const result = getMigratedConfig(storedConfig, defaultConfig);
    expect(result).toStrictEqual(expectedConfig);
})
})

describe("MIXED CHANGES", () => {
  test("preserves values, adds defaults, and removes deleted settings", () => {
    const storedConfig = [
      { category: "old", name: "kept", value: "custom" },
      { category: null, name: "deleted", value: "old" }
    ];
    const defaultConfig = [
      { category: "old", name: "kept", value: "default" },
      { category: null, name: "added", value: ["a", "b"] }
    ];

    expect(getMigratedConfig(storedConfig, defaultConfig)).toStrictEqual([
      { category: "old", name: "kept", value: "custom" },
      { category: null, name: "added", value: ["a", "b"] }
    ]);
  });
});

describe("RADIO CHANGES", () => {
  test("resets a radio group when its stored choice was removed", () => {
    const storedConfig = [
      { category: "appearance", name: "theme", value: "system" }
    ];
    const defaultConfig = [
      { category: "appearance", name: "theme", value: "light" }
    ];
    const radioGroups = [
      { category: "appearance", name: "theme", values: ["light", "dark"] }
    ];

    expect(getMigratedConfig(storedConfig, defaultConfig, radioGroups)).toStrictEqual(defaultConfig);
  });

  test("preserves a stored radio choice that still exists", () => {
    const storedConfig = [
      { category: "appearance", name: "theme", value: "dark" }
    ];
    const defaultConfig = [
      { category: "appearance", name: "theme", value: "light" }
    ];
    const radioGroups = [
      { category: "appearance", name: "theme", values: ["light", "dark"] }
    ];

    expect(getMigratedConfig(storedConfig, defaultConfig, radioGroups)).toStrictEqual(storedConfig);
  });
});

/**
 * Expect the arrays to equal, ignoring the order of elements
 * @param arr1 Configuration
 * @param arr2 Configuration
 */
function expectToEqual(arr1: Configuration, arr2: Configuration) {
  expect(arr1.map(setting => setting.name).sort()).toEqual(arr2.map(setting => setting.name).sort());
}
