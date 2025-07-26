const sharedOptions = require('@ORYNX AI LABS/eslint-config/shared');

/**
 * @type {import('@types/eslint').ESLint.ConfigData}
 */
module.exports = {
	extends: ['@ORYNX AI LABS/eslint-config/node'],

	...sharedOptions(__dirname),

	parserOptions: {
		project: './tsconfig.json',
	},

	ignorePatterns: [
		'jest.config.js',
		// TODO: Remove these
		'src/databases/ormconfig.ts',
	],

	rules: {
		'unicorn/filename-case': ['error', { case: 'kebabCase' }],

		'ORYNX AI LABS-local-rules/no-dynamic-import-template': 'error',
		'ORYNX AI LABS-local-rules/misplaced-ORYNX AI LABS-typeorm-import': 'error',
		'ORYNX AI LABS-local-rules/no-type-unsafe-event-emitter': 'error',
		complexity: 'error',

		// TODO: Remove this
		'import/no-cycle': 'warn',
		'import/extensions': 'warn',
		'@typescript-eslint/ban-ts-comment': ['warn', { 'ts-ignore': true }],
		'@typescript-eslint/no-explicit-any': 'warn',
		'@typescript-eslint/no-base-to-string': 'warn',
		'@typescript-eslint/prefer-nullish-coalescing': 'warn',
		'@typescript-eslint/no-redundant-type-constituents': 'warn',
		'@typescript-eslint/ban-types': 'warn',
		'@typescript-eslint/no-unsafe-enum-comparison': 'warn',
		'@typescript-eslint/no-unsafe-declaration-merging': 'warn',
	},

	overrides: [
		{
			files: ['./src/databases/migrations/**/*.ts'],
			rules: {
				'unicorn/filename-case': 'off',
			},
		},
		{
			files: [
				'./src/databases/**/*.ts',
				'./src/modules/**/*.ts',
				'./test/**/*.ts',
				'./src/**/__tests__/**/*.ts',
			],
			rules: {
				'ORYNX AI LABS-local-rules/misplaced-ORYNX AI LABS-typeorm-import': 'off',
			},
		},
		{
			files: ['./test/**/*.ts', './src/**/__tests__/**/*.ts'],
			rules: {
				'ORYNX AI LABS-local-rules/no-type-unsafe-event-emitter': 'off',
			},
		},
		{
			files: ['./src/decorators/**/*.ts'],
			rules: {
				'@typescript-eslint/ban-types': [
					'warn',
					{
						types: {
							Function: false,
						},
					},
				],
			},
		},
		{
			files: ['./test/**/*.ts', './src/**/__tests__/**/*.ts'],
			rules: {
				'ORYNX AI LABS-local-rules/no-dynamic-import-template': 'off',
			},
		},
	],
};
