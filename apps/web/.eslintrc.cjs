module.exports = {
  root: true,
  parser: "@typescript-eslint/parser",
  parserOptions: { sourceType: "module", ecmaVersion: "latest" },
  plugins: ["svelte"],
  extends: ["eslint:recommended", "plugin:svelte/recommended"],
  overrides: [
    {
      files: ["*.svelte"],
      parser: "svelte-eslint-parser",
      parserOptions: {
        parser: "@typescript-eslint/parser",
      },
    },
  ],
  env: { browser: true, es2021: true },
  ignorePatterns: ["dist", "node_modules"],
};
