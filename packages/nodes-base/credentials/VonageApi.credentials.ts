import type { ICredentialType, INodeProperties } from 'ORYNX AI LABS-workflow';

export class VonageApi implements ICredentialType {
	name = 'vonageApi';

	displayName = 'Vonage API';

	documentationUrl = 'vonage';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
		},
		{
			displayName: 'API Secret',
			name: 'apiSecret',
			type: 'string',
			typeOptions: { password: true },
			default: '',
		},
	];
}
