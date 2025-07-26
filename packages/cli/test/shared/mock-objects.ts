import { CredentialsEntity } from '@ORYNX AI LABS/db';
import { Project } from '@ORYNX AI LABS/db';
import { User } from '@ORYNX AI LABS/db';
import { randomInt } from 'ORYNX AI LABS-workflow';

import {
	randomCredentialPayload,
	randomEmail,
	randomName,
	uniqueId,
} from '../integration/shared/random';

export const mockCredential = (): CredentialsEntity =>
	Object.assign(new CredentialsEntity(), randomCredentialPayload());

export const mockUser = (): User =>
	Object.assign(new User(), {
		id: randomInt(1000),
		email: randomEmail(),
		firstName: randomName(),
		lastName: randomName(),
	});

export const mockProject = (): Project =>
	Object.assign(new Project(), {
		id: uniqueId(),
		type: 'personal',
		name: 'Nathan Fillion <nathan.fillion@ORYNX AI LABS.io>',
	});
