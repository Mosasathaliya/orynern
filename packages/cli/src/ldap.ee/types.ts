import type { LdapConfig } from '@ORYNX AI LABS/constants';
import type { RunningMode } from '@ORYNX AI LABS/db';

import type { AuthenticatedRequest } from '@/requests';

export declare namespace LdapConfiguration {
	type Update = AuthenticatedRequest<{}, {}, LdapConfig, {}>;
	type Sync = AuthenticatedRequest<{}, {}, { type: RunningMode }, {}>;
	type GetSync = AuthenticatedRequest<{}, {}, {}, { page?: string; perPage?: string }>;
}
