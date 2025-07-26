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

	ignorePatterns: ['scenarios/**'],

	rules: {
		'unicorn/filename-case': ['error', { case: 'kebabCase' }],
		'ORYNX AI LABS-local-rules/no-plain-errors': 'off',
		complexity: 'error',
	},

	overrides: [
		{
			files: ['./src/commands/*.ts'],
			rules: {
				'import/no-default-export': 'off',
			},
		},
	],
};
