module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react/jsx-runtime",
    "plugin:react-hooks/recommended",
  ],
  ignorePatterns: ["dist", ".eslintrc.cjs"],
  parserOptions: { ecmaVersion: "latest", sourceType: "module" },
  settings: { react: { version: "18.2" } },
  rules: {
    // Plain JSX project without PropTypes.
    "react/prop-types": "off",
    // Apostrophes in copy text are fine.
    "react/no-unescaped-entities": "off",
    // Sections are exported through the SectionWrapper HOC.
    "react/display-name": "off",
    // `options` is a react-tilt prop.
    "react/no-unknown-property": ["error", { ignore: ["options"] }],
  },
  overrides: [
    {
      // react-three-fiber elements take three.js props.
      files: ["src/components/canvas/**/*.jsx"],
      rules: { "react/no-unknown-property": "off" },
    },
  ],
};
