const sharedOptions = require('@ORYNX AI LABS/eslint-config/shared');

/**
 * @type {import('@types/eslint').ESLint.ConfigData}
 */
module.exports = {
	extends: ['@ORYNX AI LABS/eslint-config/base', 'plugin:cypress/recommended'],

	...sharedOptions(__dirname),

	plugins: ['cypress'],

	env: {
		'cypress/globals': true,
	},

	rules: {
		// TODO: remove these rules
		'@typescript-eslint/no-explicit-any': 'off',
		'@typescript-eslint/no-unsafe-argument': 'off',
		'@typescript-eslint/no-unsafe-assignment': 'off',
		'@typescript-eslint/no-unsafe-call': 'off',
		'@typescript-eslint/no-unsafe-member-access': 'off',
		'@typescript-eslint/no-unsafe-return': 'off',
		'@typescript-eslint/no-unused-expressions': 'off',
		'@typescript-eslint/no-use-before-define': 'off',
		'@typescript-eslint/promise-function-async': 'off',
		'ORYNX AI LABS-local-rules/no-uncaught-json-parse': 'off',
		'cypress/no-assigning-return-values': 'warn',
		'cypress/no-unnecessary-waiting': 'warn',
		'cypress/unsafe-to-chain-command': 'warn',
		'import/no-extraneous-dependencies': [
			'error',
			{
				devDependencies: ['**/cypress/**'],
				optionalDependencies: false,
			},
		],
	},
};
