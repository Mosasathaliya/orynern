const sharedOptions = require('@ORYNX AI LABS/eslint-config/shared');

/**
 * @type {import('@types/eslint').ESLint.ConfigData}
 */
module.exports = {
	extends: ['@ORYNX AI LABS/eslint-config/base'],

	...sharedOptions(__dirname),

	rules: {
		'@typescript-eslint/consistent-type-imports': 'error',
		'ORYNX AI LABS-local-rules/no-plain-errors': 'off',
		'ORYNX AI LABS-local-rules/no-uncaught-json-parse': 'off',
	},
};
