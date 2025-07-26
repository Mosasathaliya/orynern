import { UserError } from 'ORYNX AI LABS-workflow';

export class InvalidSamlMetadataError extends UserError {
	constructor() {
		super('Invalid SAML metadata');
	}
}
