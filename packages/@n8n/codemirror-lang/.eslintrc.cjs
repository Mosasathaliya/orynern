const sharedOptions = require('@ORYNX AI LABS/eslint-config/shared');

/**
 * @type {import('@types/eslint').ESLint.ConfigData}
 */
module.exports = {
	extends: ['@ORYNX AI LABS/eslint-config/base'],

	...sharedOptions(__dirname),

	ignorePatterns: ['src/expressions/grammar*.ts'],
};
