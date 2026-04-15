/**
 * 项目的 ESLint 配置。
 * ESLint configuration for the project.
 *
 * 这里复用了 Next.js 和 TypeScript 的官方规则，并补充项目自己的忽略项。
 * It applies the official Next.js and TypeScript rule sets, then adjusts ignore patterns.
 */
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
