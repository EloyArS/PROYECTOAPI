import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";

export default [
  // Reglas generales (JS estándar)
  js.configs.recommended,

  // Reglas del Frontend (React + Vite)
  {
    //solo se aplica a los archivos de la carpeta Frontend
    files: ["Frontend/**/*.{js,jsx}"],
    plugins: {
      react: pluginReact,
    },
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
      },
      //ESlint admite archivos con etiquetas jsx
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    //lee la versión explícita en el package.json
    settings: {
      react: {
        version: "18.2",
      },
    },
    rules: {
      //Reglas estandar de React
      ...pluginReact.configs.recommended.rules,
      //Apagamos la exigencia de reglas antiguas
      "react/react-in-jsx-scope": "off",
      "react/jsx-uses-react": "off",
      "react/display-name": "off",
    },
  },

  // Reglas del Backend (Node.js)
  {
    files: ["Backend/**/*.js"],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
    //establecemos nivel medio para avisos de variables no usadas
    rules: {
      "no-unused-vars": "warn",
    },
  },

  // Archivos a ignorar
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "bun.lockb",
      "vite.config.js",
    ],
  },
];
