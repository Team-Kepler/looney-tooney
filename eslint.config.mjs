// ESLint config for the pull request checks (#23, ADR-0008).
// CI runs ESLint with `npx`, so this file must not import packages.
// The rules below are the "recommended" rules of ESLint, listed by hand.

// The game scripts are classic browser scripts. They share globals (ADR-0004).
// CanvasGame.html loads them in a fixed order (docs/architecture.md).
var browserGlobals = {
    window: 'readonly',
    document: 'readonly',
    Image: 'readonly',
    console: 'readonly',
    requestAnimationFrame: 'readonly'
};

// Names that one script defines and other scripts use.
// Add a name here when a new script shares it.
var projectGlobals = {
    // scripts/framework.js
    Vector2: 'readonly',
    Rectangle: 'readonly',
    Animation: 'readonly',
    Input: 'readonly',
    attachListeners: 'readonly',
    // entity scripts
    Background: 'readonly',
    RoadRunner: 'readonly',
    Coyote: 'readonly',
    Bullet: 'readonly',
    Spike: 'readonly',
    Player: 'readonly',
    Yosemity: 'readonly',
    FallingBonus: 'readonly',
    FallingPresent: 'readonly',
    // scripts/main.js
    canvas: 'readonly',
    ctx: 'readonly',
    input: 'readonly',
    ground: 'readonly',
    player: 'readonly',
    // main.js assigns new spikes to these two.
    spike1: 'writable',
    spike2: 'writable',
    enableMute: 'readonly',
    disableMute: 'readonly'
};

var rules = {
    'constructor-super': 'error',
    'for-direction': 'error',
    'getter-return': 'error',
    'no-async-promise-executor': 'error',
    'no-case-declarations': 'error',
    'no-class-assign': 'error',
    'no-compare-neg-zero': 'error',
    'no-cond-assign': 'error',
    'no-const-assign': 'error',
    'no-constant-binary-expression': 'error',
    'no-constant-condition': 'error',
    'no-control-regex': 'error',
    'no-debugger': 'error',
    'no-delete-var': 'error',
    'no-dupe-args': 'error',
    'no-dupe-class-members': 'error',
    'no-dupe-else-if': 'error',
    'no-dupe-keys': 'error',
    'no-duplicate-case': 'error',
    'no-empty': 'error',
    'no-empty-character-class': 'error',
    'no-empty-pattern': 'error',
    'no-ex-assign': 'error',
    'no-fallthrough': 'error',
    'no-func-assign': 'error',
    'no-global-assign': 'error',
    'no-import-assign': 'error',
    'no-invalid-regexp': 'error',
    'no-irregular-whitespace': 'error',
    'no-loss-of-precision': 'error',
    'no-misleading-character-class': 'error',
    'no-new-native-nonconstructor': 'error',
    'no-nonoctal-decimal-escape': 'error',
    'no-obj-calls': 'error',
    'no-octal': 'error',
    'no-prototype-builtins': 'error',
    'no-regex-spaces': 'error',
    'no-self-assign': 'error',
    'no-setter-return': 'error',
    'no-shadow-restricted-names': 'error',
    'no-sparse-arrays': 'error',
    'no-this-before-super': 'error',
    'no-undef': 'error',
    'no-unexpected-multiline': 'error',
    'no-unreachable': 'error',
    'no-unsafe-finally': 'error',
    'no-unsafe-negation': 'error',
    'no-unsafe-optional-chaining': 'error',
    'no-unused-labels': 'error',
    'no-unused-private-class-members': 'error',
    'no-useless-backreference': 'error',
    'no-useless-catch': 'error',
    'no-useless-escape': 'error',
    'no-with': 'error',
    'require-yield': 'error',
    'use-isnan': 'error',
    'valid-typeof': 'error',
    // A script may declare a name that is also in projectGlobals.
    'no-redeclare': ['error', { builtinGlobals: false }],
    // Top-level names are used by other scripts or by onclick in the HTML.
    'no-unused-vars': ['error', { vars: 'local', args: 'none' }]
};

export default [
    {
        files: ['scripts/**/*.js'],
        languageOptions: {
            // #23 answer 1: accept the latest syntax. The style rules for
            // modern code (no-var, prefer-const, ...) come with #29.
            ecmaVersion: 'latest',
            sourceType: 'script',
            globals: Object.assign({}, browserGlobals, projectGlobals)
        },
        rules: rules
    }
];
