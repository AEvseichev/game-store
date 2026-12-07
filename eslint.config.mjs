import { defineConfig } from "eslint/config"
import js from "@eslint/js"
import globals from "globals"

export default defineConfig([
    {
        files: ["src/**/*.js"],

        plugins: {
            js
        },

        extends: ["js/recommended"],

        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: globals.browser
        },

        rules: {
            eqeqeq: "error",
            "prefer-const": "error"
        }
    }
])
