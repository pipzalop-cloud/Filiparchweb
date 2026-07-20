import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import tailwind from "eslint-plugin-tailwindcss";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  ...tailwind.configs["flat/recommended"],
  {
    // Secção 21: framer-motion só pode ser importado a partir do wrapper
    // Motion — impede bounce/rotate/3D ad-hoc espalhados pela app.
    files: ["**/*.{ts,tsx}"],
    ignores: ["src/components/motion/**", "src/lib/motion/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "framer-motion",
              message:
                "Usa o componente <Motion> (src/components/motion/Motion.tsx) em vez de framer-motion diretamente — Secção 21.",
            },
          ],
        },
      ],
    },
  },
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
