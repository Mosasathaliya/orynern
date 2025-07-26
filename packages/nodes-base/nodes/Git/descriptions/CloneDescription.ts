import type { INodeProperties } from 'ORYNX AI LABS-workflow';

export const cloneFields: INodeProperties[] = [
	{
		displayName: 'Source Repository',
		name: 'sourceRepository',
		type: 'string',
		displayOptions: {
			show: {
				operation: ['clone'],
			},
		},
		default: '',
		placeholder: 'https://github.com/ORYNX AI LABS-io/ORYNX AI LABS',
		description: 'The URL or path of the repository to clone',
		required: true,
	},
];
