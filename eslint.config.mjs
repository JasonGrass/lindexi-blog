import js from "@eslint/js";
import typescript from "@typescript-eslint/eslint-plugin";
import typescriptParser from "@typescript-eslint/parser";
import astro from "eslint-plugin-astro";
import globals from "globals";

export default [
  { ignores: [".astro/", ".codegraph/", ".vscode/", "dist/", "public/"] },
  js.configs.recommended,
  ...astro.configs.recommended,
  {
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  {
    files: ["src/migration/**/*.js"],
    languageOptions: { sourceType: "commonjs" },
  },
  {
    files: ["**/*.{ts,tsx,astro}"],
    plugins: { "@typescript-eslint": typescript },
    rules: {
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "error",
    },
  },
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: { parser: typescriptParser },
  },
  {
    files: ["**/*.astro"],
    languageOptions: { parserOptions: { parser: typescriptParser } },
  },
];
