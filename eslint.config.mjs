import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default [
  {
    ignores: ["design/**", ".next/**", "node_modules/**"],
  },
  ...nextVitals,
  ...nextTypescript,
];
