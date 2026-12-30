import eslint from "@eslint/js";
import { defineConfig } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["public/site.js"],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ["tests/*.mjs"],
    languageOptions: { globals: globals.node },
  },
]);
