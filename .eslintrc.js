module.exports = {
    parser: '@babel/eslint-parser',
    env: {
        node: true,
        es6: true,
        browser: true
    },
    // extends: ['plugin:react/recommended', 'plugin:prettier/recommended'],
    parserOptions: {
        ecmaVersion: 2020,
        sourceType: 'module',
        requireConfigFile: false,
        ecmaFeatures: {
            jsx: true,
            modules: true,
            experimentalObjectRestSpread: true
        },
        babelOptions: {
            presets: ['@babel/preset-react']
        }
    }
    // workingDirectories: ['./base-project-admin', './base-project-backend']
    // rules: {
    //     'no-console': import.meta.env.NODE_ENV === 'production' ? 'error' : 'off',
    //     'no-debugger': import.meta.env.NODE_ENV === 'production' ? 'error' : 'off',
    //     semi: 'always',
    //     'max-len': 'off',
    //     camelcase: ['error', { properties: 'never', ignoreDestructuring: true, ignoreImports: true }]
    // }
};
