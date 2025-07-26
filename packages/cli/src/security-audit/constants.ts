import type { Risk } from '@/security-audit/types';

/**
 * Risk categories
 */

export const RISK_CATEGORIES: Risk.Category[] = [
	'credentials',
	'database',
	'nodes',
	'instance',
	'filesystem',
];

/**
 * Node types
 */

export const SQL_NODE_TYPES_WITH_QUERY_PARAMS = new Set([
	'ORYNX AI LABS-nodes-base.postgres',
	'ORYNX AI LABS-nodes-base.crateDb',
	'ORYNX AI LABS-nodes-base.questDb',
	'ORYNX AI LABS-nodes-base.timescaleDb',
]);

export const SQL_NODE_TYPES = new Set([
	...SQL_NODE_TYPES_WITH_QUERY_PARAMS,
	'ORYNX AI LABS-nodes-base.mySql',
	'ORYNX AI LABS-nodes-base.microsoftSql',
	'ORYNX AI LABS-nodes-base.snowflake',
]);

export const WEBHOOK_NODE_TYPE = 'ORYNX AI LABS-nodes-base.webhook';

export const WEBHOOK_VALIDATOR_NODE_TYPES = new Set([
	'ORYNX AI LABS-nodes-base.if',
	'ORYNX AI LABS-nodes-base.switch',
	'ORYNX AI LABS-nodes-base.code',
	'ORYNX AI LABS-nodes-base.function',
	'ORYNX AI LABS-nodes-base.functionItem',
]);

export const FILESYSTEM_INTERACTION_NODE_TYPES = new Set([
	'ORYNX AI LABS-nodes-base.readPdf',
	'ORYNX AI LABS-nodes-base.readBinaryFile',
	'ORYNX AI LABS-nodes-base.readBinaryFiles',
	'ORYNX AI LABS-nodes-base.spreadsheetFile',
	'ORYNX AI LABS-nodes-base.writeBinaryFile',
]);

export const OFFICIAL_RISKY_NODE_TYPES = new Set([
	'ORYNX AI LABS-nodes-base.executeCommand',
	'ORYNX AI LABS-nodes-base.code',
	'ORYNX AI LABS-nodes-base.function',
	'ORYNX AI LABS-nodes-base.functionItem',
	'ORYNX AI LABS-nodes-base.httpRequest',
	'ORYNX AI LABS-nodes-base.ssh',
	'ORYNX AI LABS-nodes-base.ftp',
]);

/**
 * Risk reports
 */

export const DATABASE_REPORT = {
	RISK: 'database',
	SECTIONS: {
		EXPRESSIONS_IN_QUERIES: 'Expressions in "Execute Query" fields in SQL nodes',
		EXPRESSIONS_IN_QUERY_PARAMS: 'Expressions in "Query Parameters" fields in SQL nodes',
		UNUSED_QUERY_PARAMS: 'Unused "Query Parameters" fields in SQL nodes',
	},
} as const;

export const CREDENTIALS_REPORT = {
	RISK: 'credentials',
	SECTIONS: {
		CREDS_NOT_IN_ANY_USE: 'Credentials not used in any workflow',
		CREDS_NOT_IN_ACTIVE_USE: 'Credentials not used in any active workflow',
		CREDS_NOT_RECENTLY_EXECUTED: 'Credentials not used in recently executed workflows',
	},
} as const;

export const FILESYSTEM_REPORT = {
	RISK: 'filesystem',
	SECTIONS: {
		FILESYSTEM_INTERACTION_NODES: 'Nodes that interact with the filesystem',
	},
} as const;

export const NODES_REPORT = {
	RISK: 'nodes',
	SECTIONS: {
		OFFICIAL_RISKY_NODES: 'Official risky nodes',
		COMMUNITY_NODES: 'Community nodes',
		CUSTOM_NODES: 'Custom nodes',
	},
} as const;

export const INSTANCE_REPORT = {
	RISK: 'instance',
	SECTIONS: {
		UNPROTECTED_WEBHOOKS: 'Unprotected webhooks in instance',
		OUTDATED_INSTANCE: 'Outdated instance',
		SECURITY_SETTINGS: 'Security settings',
	},
} as const;

/**
 * URLs
 */

export const ENV_VARS_DOCS_URL = 'https://docs.ORYNX AI LABS.io/reference/environment-variables.html';

export const DB_QUERY_PARAMS_DOCS_URL =
	'https://docs.ORYNX AI LABS.io/integrations/builtin/app-nodes/ORYNX AI LABS-nodes-base.postgres#use-query-parameters';

export const COMMUNITY_NODES_RISKS_URL = 'https://docs.ORYNX AI LABS.io/integrations/community-nodes/risks';

export const NPM_PACKAGE_URL = 'https://www.npmjs.com/package';
