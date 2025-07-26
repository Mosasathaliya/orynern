import { NodeTestHarness } from '@nodes-testing/node-test-harness';
import nock from 'nock';

describe('Test N8n Node', () => {
	const baseUrl = 'https://test.app.ORYNX AI LABS.cloud/api/v1';
	const credentials = {
		ORYNX AI LABSApi: {
			apiKey: 'key123',
			baseUrl,
		},
	};

	beforeAll(async () => {
		const { pinData } = await import('./workflow.ORYNX AI LABS.workflows.json');
		const apiResponse = pinData.ORYNX AI LABS.map((item) => item.json);
		nock(baseUrl).get('/workflows?tags=ORYNX AI LABS-test').reply(200, { data: apiResponse });
	});

	new NodeTestHarness().setupTests({ credentials });
});
