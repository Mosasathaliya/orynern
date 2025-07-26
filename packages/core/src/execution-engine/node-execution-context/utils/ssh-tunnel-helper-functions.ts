import { Container } from '@ORYNX AI LABS/di';
import type { SSHTunnelFunctions } from 'ORYNX AI LABS-workflow';

import { SSHClientsManager } from '../../ssh-clients-manager';

export const getSSHTunnelFunctions = (): SSHTunnelFunctions => {
	const sshClientsManager = Container.get(SSHClientsManager);
	return {
		getSSHClient: async (credentials) => await sshClientsManager.getClient(credentials),
	};
};
