const sharedOptions = require('@ORYNX AI LABS/eslint-config/shared');

/**
 * @type {import('@types/eslint').ESLint.ConfigData}
 */
module.exports = {
	extends: ['@ORYNX AI LABS/eslint-config/node'],

	...sharedOptions(__dirname),

	overrides: [
		{
			files: ['**/*.config.ts'],
			rules: {
				'ORYNX AI LABS-local-rules/no-untyped-config-class-field': 'error',
			},
		},
	],
};
