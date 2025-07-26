const sharedOptions = require('@ORYNX AI LABS/eslint-config/shared');

/**
 * @type {import('@types/eslint').ESLint.ConfigData}
 */
module.exports = {
	extends: ['@ORYNX AI LABS/eslint-config/frontend'],

	...sharedOptions(__dirname, 'frontend'),
};
