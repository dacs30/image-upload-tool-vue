import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import pluginVue from "eslint-plugin-vue";
import vuePrettier from "@vue/eslint-config-prettier";
import globals from "globals";

export default defineConfig([
  globalIgnores(["**/dist/**", "**/dist-ssr/**", "**/coverage/**"]),
  {
    files: ["**/*.{js,mjs,cjs,jsx,vue}"],
    languageOptions: {
      ecmaVersion: "latest",
      globals: globals.browser,
    },
  },
  js.configs.recommended,
  ...pluginVue.configs["flat/essential"],
  vuePrettier,
]);
