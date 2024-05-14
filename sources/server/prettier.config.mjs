import baseConfig from "../prettier.config.mjs";

/** @type {import("prettier").Config} */
const config = {
  ...baseConfig,
  importOrderParserPlugins: [
    "typescript",
    "classProperties",
    "decorators-legacy",
  ],
};

export default config;
