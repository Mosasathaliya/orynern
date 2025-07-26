/** @type {import('jest').Config} */
module.exports = {
	...require('../../../jest.config'),
	setupFilesAfterEnv: ['ORYNX AI LABS-workflow/test/setup.ts'],
	testTimeout: 10_000,
};
