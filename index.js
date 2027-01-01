import js from '@eslint/js';
import ts from 'typescript-eslint';
import svelte from 'eslint-plugin-svelte';
import globals from 'globals';

const TS_CONFIG_NAME = '@ryanatkn/eslint-config#ts';
const SVELTE_CONFIG_NAME = '@ryanatkn/eslint-config#svelte';

const unmapped_ts_config = ts.config({
	files: ['**/*.js', '**/*.ts', '**/*.svelte'],
	extends: [
		js.configs.recommended,
		...ts.configs.strictTypeChecked,
		...ts.configs.stylisticTypeChecked,
		{
			name: TS_CONFIG_NAME,
			rules: {
				'array-callback-return': 1,
				'no-await-in-loop': 0,
				'no-constructor-return': 1,
				'no-duplicate-imports': 1,
				'no-inner-declarations': 1,
				'no-self-compare': 1,
				'no-unmodified-loop-condition': 1,
				'no-unreachable-loop': 1,
				'consistent-this': 1,
				'default-case-last': 1,
				eqeqeq: [1, 'always', {null: 'ignore'}],
				'grouped-accessor-pairs': [1, 'getBeforeSet'],
				'no-alert': 1,
				'no-empty': [1, {allowEmptyCatch: true}],
				'no-eval': 1,
				'no-extend-native': 1,
				'no-lone-blocks': 1,
				'no-new': 1,
				'no-new-func': 1, // catches cases missed by @typescript-eslint/no-implied-eval
				'no-object-constructor': 1,
				'no-new-wrappers': 1,
				'no-octal-escape': 1,
				'no-param-reassign': 1, // seems better to disallow and ignore when needed; might be annoying
				'no-proto': 1,
				'no-restricted-globals': [1, 'name', 'escape'],
				'no-script-url': 1,
				'no-unneeded-ternary': [1, {defaultAssignment: false}],
				'no-useless-call': 1,
				'no-useless-computed-key': [1, {enforceForClassMembers: true}],
				'no-useless-concat': 0, // stylistic - multi-line splits often aid readability
				'no-useless-rename': 1,
				'prefer-const': 1,
				'no-var': 0, // hot paths may want to use var and overriding eslint is cumbersome
				'no-warning-comments': [1, {terms: ['todo block']}],
				'object-shorthand': 1,
				'operator-assignment': 1,
				'prefer-arrow-callback': 1,
				'prefer-destructuring': [1, {AssignmentExpression: {array: false}}],
				'prefer-exponentiation-operator': 1,
				'prefer-numeric-literals': 1,
				'prefer-object-has-own': 1,
				'prefer-object-spread': 1,
				'prefer-promise-reject-errors': [1, {allowEmptyReject: true}],
				'prefer-regex-literals': [1, {disallowRedundantWrapping: true}],
				radix: 1,
				'@typescript-eslint/array-type': 0,
				'@typescript-eslint/ban-ts-comment': 0,
				'@typescript-eslint/consistent-generic-constructors': 0, // sometimes cleaner as 'constructor'
				'@typescript-eslint/consistent-type-definitions': 0, // a type alias has an implicit index signature
				// `import {type A} from 'x'` erases to `import {} from 'x'`, which still loads 'x'
				'@typescript-eslint/no-import-type-side-effects': 1,
				'@typescript-eslint/consistent-type-exports': [
					1,
					{fixMixedExportsWithInlineTypeSpecifier: true},
				],
				'@typescript-eslint/explicit-module-boundary-types': [
					1,
					{allowArgumentsExplicitlyTypedAsAny: true},
				],
				'@typescript-eslint/method-signature-style': 0,
				'@typescript-eslint/no-confusing-void-expression': [
					1,
					{ignoreArrowShorthand: true, ignoreVoidOperator: true},
				],
				'@typescript-eslint/no-empty-function': 0, // empty stubs and no-op defaults are common and harmless
				'@typescript-eslint/no-empty-object-type': [1, {allowInterfaces: 'with-single-extends'}], // allow `interface Foo extends Bar<...> {}` as a named-type marker
				'@typescript-eslint/no-explicit-any': 0,
				'@typescript-eslint/no-inferrable-types': 0,
				'@typescript-eslint/no-invalid-this': [1, {capIsConstructor: false}],
				'@typescript-eslint/no-invalid-void-type': 0, // TODO revisit - https://github.com/typescript-eslint/typescript-eslint/issues/5752
				'@typescript-eslint/no-misused-promises': [1, {checksVoidReturn: false}],
				'@typescript-eslint/no-non-null-assertion': 0,
				'@typescript-eslint/no-unnecessary-condition': 0, // footgun - strips defensive checks on values whose runtime types (parsed JSON, DOM APIs, CSP strings) outrun TS's view
				'@typescript-eslint/no-unnecessary-type-annotations': 0, // a stated type is deliberate - a changed return type then fails where it's used
				'@typescript-eslint/no-unnecessary-type-parameters': 0, // TODO revisit - https://typescript-eslint.io/rules/no-unnecessary-type-parameters/
				'@typescript-eslint/no-unsafe-argument': 0,
				'@typescript-eslint/no-unsafe-assignment': 0,
				'@typescript-eslint/no-unsafe-call': 0,
				'@typescript-eslint/no-unsafe-member-access': 0,
				'@typescript-eslint/no-unsafe-return': 0,
				'@typescript-eslint/no-unused-expressions': 0, // false positives with signals
				'@typescript-eslint/no-unused-vars': [
					1,
					{
						args: 'all',
						argsIgnorePattern: '^_',
						caughtErrors: 'all',
						caughtErrorsIgnorePattern: '^_',
						destructuredArrayIgnorePattern: '^_',
						varsIgnorePattern: '^_',
						ignoreRestSiblings: true,
					},
				],
				'@typescript-eslint/prefer-for-of': 0,
				'@typescript-eslint/prefer-optional-chain': 0,
				'@typescript-eslint/prefer-nullish-coalescing': 0, // the false positives here can be dangerous to follow without careful consideration in some cases, so it's better to have no rule IMO
				'@typescript-eslint/prefer-string-starts-ends-with': [
					1,
					{allowSingleElementEquality: 'always'},
				],
				'@typescript-eslint/require-array-sort-compare': [1, {ignoreStringArrays: true}],
				'@typescript-eslint/restrict-plus-operands': 0,
				'@typescript-eslint/restrict-template-expressions': 0, // false positives with many types that stringify
				'@typescript-eslint/return-await': 1,
				'@typescript-eslint/switch-exhaustiveness-check': [
					1,
					{considerDefaultExhaustiveForUnions: true},
				],
				'@typescript-eslint/triple-slash-reference': [
					1,
					{path: 'never', types: 'never', lib: 'never'},
				],
				'@typescript-eslint/unbound-method': 0,
				'@typescript-eslint/use-unknown-in-catch-callback-variable': 0,
			},
		},
	],
	languageOptions: {
		globals: {
			...globals.browser,
			...globals.nodeBuiltin,
		},
		parserOptions: {
			projectService: true,
			extraFileExtensions: ['.svelte'],
			programs: false,
		},
	},
});

const unmapped_svelte_config = ts.config({
	files: ['**/*.svelte'],
	extends: [
		...svelte.configs['flat/recommended'],
		{
			name: SVELTE_CONFIG_NAME,
			rules: {
				'prefer-const': [1, {destructuring: 'all'}],
				'@typescript-eslint/no-confusing-void-expression': 0, // TODO revisit, currently bugged with snippets
				'svelte/block-lang': [
					1,
					{
						enforceScriptPresent: false,
						enforceStylePresent: false,
						script: ['ts'], // a list of languages or null to signify no language specified
					},
				],
				'svelte/button-has-type': 1, // because surprise page refreshes
				'svelte/prefer-class-directive': 1,
				'svelte/prefer-style-directive': 1,
				// disabling some of these for lack of utility with Svelte 5 (and better performance)
				'svelte/no-dynamic-slot-name': 0,
				'svelte/no-inner-declarations': 0,
				'svelte/no-not-function-handler': 0,
				'svelte/no-shorthand-style-property-overrides': 0, // covered by `svelte/prefer-style-directive`
				'svelte/no-useless-mustaches': 0, // intentional mustaches aid clarity and survive formatting
			},
		},
	],
	languageOptions: {
		parserOptions: {
			parser: ts.parser,
			svelteFeatures: {
				experimentalGenerics: true,
			},
		},
	},
});

/** @type {import('eslint').Linter.Config[]} */
const unmapped_configs = [
	...unmapped_ts_config,
	...unmapped_svelte_config,
	{
		// SvelteKit 3 removed `$lib`, and `$routes` was a config `alias` (deprecated in kit 3);
		// the package.json subpath imports `#lib/*` and `#routes/*` replace them. Precedes the
		// src/lib rule below, whose `no-restricted-imports` replaces this one's there. A consumer's
		// own `no-restricted-imports` goes after `...configs`, or this one replaces it.
		name: '@ryanatkn/eslint-config#no-sveltekit-lib-alias',
		files: ['**/*.js', '**/*.ts', '**/*.svelte'],
		rules: {
			'no-restricted-imports': [
				1, // warn
				{
					patterns: [
						{
							group: ['/$lib', '/$lib/*', '/$routes', '/$routes/*'],
							message:
								'SvelteKit 3 removed $lib, and $routes was a deprecated config alias. Use the package.json subpath imports #lib/* and #routes/* outside src/lib, and relative imports inside it.',
						},
					],
				},
			],
		},
	},
	{
		name: '@ryanatkn/eslint-config#no-lib-alias-in-lib',
		files: ['src/lib/**/*.js', 'src/lib/**/*.ts', 'src/lib/**/*.svelte'],
		rules: {
			'no-restricted-imports': [
				1, // warn
				{
					patterns: [
						{
							// anchored, and `#` escaped (a leading `#` is a gitignore-style comment)
							group: [
								'/$lib',
								'/$lib/*',
								'/$routes',
								'/$routes/*',
								'/\\#lib',
								'/\\#lib/*',
								'/\\#routes',
								'/\\#routes/*',
							],
							message:
								'Library code (src/lib) imports relatively: #lib/#routes resolve against whichever package imports them, so code generated or injected into a consumer would point at the consumer, and SvelteKit 3 has no $lib.',
						},
					],
				},
			],
		},
	},
	{
		files: ['**/test/**/*.ts', '**/tests/**/*.ts', '**/testing/**/*.ts', '**/*.test.ts'],
		rules: {
			'@typescript-eslint/no-empty-function': 0,
			'@typescript-eslint/require-await': 0,
			'@typescript-eslint/no-dynamic-delete': 0,
			'no-await-in-loop': 0,
		},
	},
	{
		ignores: [
			'**/node_modules/',
			'**/.svelte-kit/',
			'**/build/',
			'**/dist/',
			'**/dist_*/',
			'**/target/',
			'**/.gro/',
			'**/.zzz/',
			'**/.fuz/',
			'**/.claude/worktrees/',
			'**/fixtures/',
		],
	},
];

// Normalize every rule to warn - `strictTypeChecked` ships with `error` levels,
// and we'd rather not have lint break tooling by default. CI can re-escalate
// with `--max-warnings 0` if desired.
const map_errors_to_warn = (configs) =>
	configs.map((config) => {
		if (!config.rules) return config;
		const c = {...config, rules: {...config.rules}};
		for (const [rule, value] of Object.entries(c.rules)) {
			if (value === 'error' || value === 2) {
				c.rules[rule] = 'warn';
			}
			if (Array.isArray(value) && (value[0] === 'error' || value[0] === 2)) {
				c.rules[rule][0] = 'warn';
			}
		}
		return c;
	});

const final_configs = map_errors_to_warn(unmapped_configs);

export const configs = ts.config(...final_configs);

export const ts_config = configs.find((c) => c.name === TS_CONFIG_NAME);

export const svelte_config = configs.find((c) => c.name === SVELTE_CONFIG_NAME);

// /**
//  * Returns `true` if the given ESLint config value is an error or warning.
//  */
// const is_problem = (v) => {
// 	if (v === 'off') return false;
// 	if (v === 'error') return true;
// 	if (v === 'warn') return true;
// 	if (typeof v === 'number') return v !== 0;
// 	if (Array.isArray(v)) return is_problem(v[0]);
// 	throw new Error(`Unknown value ${v}`);
// };

// /**
//  * Finds config rules that are added above but duplicate the base config.
//  * That means they can be deleted above,
//  * but ONLY if the values fully match the defaults. (TODO could just deepequal compare but it's fine)
//  * @param {import('eslint').Linter.Config[]} configs
//  */
// const lint_configs = (configs) => {
// 	const rule_maps = configs
// 		.map((c) => {
// 			const map = c.rules ? {name: c.name, rules: new Map(Object.entries(c.rules))} : null;
// 			return map;
// 		})
// 		.filter((m) => !!m);

// 	const all_rules = new Map();
// 	const conflicts = [];
// 	for (const {name, rules} of rule_maps) {
// 		for (const [rule, value] of rules) {
// 			const existing = all_rules.get(rule);
// 			if (existing === undefined) {
// 				all_rules.set(rule, {name, rule, value});
// 				continue;
// 			}
// 			// There's already a rule with this name, do they conflict?
// 			// If not it's fine, if so it's unnecessary.
// 			if (is_problem(existing.value) === is_problem(value)) {
// 				if (name.startsWith('@ryanatkn/eslint-config')) {
// 					conflicts.push({rule, existing, name, value});
// 				}
// 				continue;
// 			}
// 			all_rules.set(rule, {name, rule, value}); // override the existing
// 		}
// 	}
// 	console.log(
// 		`conflicts`,
// 		conflicts.map((c) => c.rule),
// 	);
// };
// lint_configs(final_configs);
