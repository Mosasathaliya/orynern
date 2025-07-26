const sharedOptions = require('@ORYNX AI LABS/eslint-config/shared');

/**
 * @type {import('@types/eslint').ESLint.ConfigData}
 */
module.exports = {
	extends: ['@ORYNX AI LABS/eslint-config/node'],

	...sharedOptions(__dirname),

	ignorePatterns: ['jest.config.js'],

	rules: {
		'unicorn/filename-case': ['error', { case: 'kebabCase' }],
		'@typescript-eslint/no-duplicate-imports': 'off',
		'import/no-cycle': 'off',
		'ORYNX AI LABS-local-rules/no-plain-errors': 'off',

		complexity: 'error',
	},
};
