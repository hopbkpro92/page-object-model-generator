module.exports = {
    root: true,
    parser: '@typescript-eslint/parser',
    parserOptions: {
        ecmaVersion: 2021,
        sourceType: 'module',
        ecmaFeatures: { jsx: true }
    },
    env: {
        browser: true,
        es2021: true,
        node: true
    },
    plugins: ['@typescript-eslint', 'react', 'react-hooks', 'jsx-a11y'],
    extends: [
        'eslint:recommended',
        'plugin:@typescript-eslint/recommended',
        'plugin:react/recommended',
        'plugin:react-hooks/recommended',
        'plugin:jsx-a11y/recommended'
    ],
    settings: {
        react: { version: 'detect' }
    },
    rules: {
        // indentation: 4 spaces
        'indent': ['error', 4, { 'SwitchCase': 1 }],
        // prefer single quotes but allow avoiding escape
        'quotes': ['error', 'single', { 'avoidEscape': true }],
        'semi': ['error', 'always'],
        // use typescript version of no-unused-vars
        'no-unused-vars': 'off',
        '@typescript-eslint/no-unused-vars': ['warn', { 'argsIgnorePattern': '^_' }],
        // React/JSX
        'react/prop-types': 'off',
        // accessibility rule (project-level adjustment)
        'jsx-a11y/anchor-is-valid': 'off',
        // ensure newline at end of file
        'eol-last': ['error', 'always']
    },
    overrides: [
        {
            files: ['*.ts', '*.tsx'],
            rules: {
                // TypeScript projects don't usually need no-undef
                'no-undef': 'off'
            }
        }
    ]
};
