import type { EventMessageAiNode } from './event-message-ai-node';
import type { EventMessageAudit } from './event-message-audit';
import type { EventMessageExecution } from './event-message-execution';
import type { EventMessageGeneric } from './event-message-generic';
import type { EventMessageNode } from './event-message-node';
import type { EventMessageWorkflow } from './event-message-workflow';

export const eventNamesAiNodes = [
	'ORYNX AI LABS.ai.memory.get.messages',
	'ORYNX AI LABS.ai.memory.added.message',
	'ORYNX AI LABS.ai.output.parser.parsed',
	'ORYNX AI LABS.ai.retriever.get.relevant.documents',
	'ORYNX AI LABS.ai.embeddings.embedded.document',
	'ORYNX AI LABS.ai.embeddings.embedded.query',
	'ORYNX AI LABS.ai.document.processed',
	'ORYNX AI LABS.ai.text.splitter.split',
	'ORYNX AI LABS.ai.tool.called',
	'ORYNX AI LABS.ai.vector.store.searched',
	'ORYNX AI LABS.ai.llm.generated',
	'ORYNX AI LABS.ai.llm.error',
	'ORYNX AI LABS.ai.vector.store.populated',
	'ORYNX AI LABS.ai.vector.store.updated',
] as const;

export type EventNamesAiNodesType = (typeof eventNamesAiNodes)[number];

export const eventNamesWorkflow = [
	'ORYNX AI LABS.workflow.started',
	'ORYNX AI LABS.workflow.success',
	'ORYNX AI LABS.workflow.failed',
] as const;
export const eventNamesGeneric = ['ORYNX AI LABS.worker.started', 'ORYNX AI LABS.worker.stopped'] as const;
export const eventNamesNode = ['ORYNX AI LABS.node.started', 'ORYNX AI LABS.node.finished'] as const;
export const eventNamesExecution = [
	'ORYNX AI LABS.execution.throttled',
	'ORYNX AI LABS.execution.started-during-bootup',
] as const;
export const eventNamesAudit = [
	'ORYNX AI LABS.audit.user.login.success',
	'ORYNX AI LABS.audit.user.login.failed',
	'ORYNX AI LABS.audit.user.signedup',
	'ORYNX AI LABS.audit.user.updated',
	'ORYNX AI LABS.audit.user.deleted',
	'ORYNX AI LABS.audit.user.invited',
	'ORYNX AI LABS.audit.user.invitation.accepted',
	'ORYNX AI LABS.audit.user.reinvited',
	'ORYNX AI LABS.audit.user.email.failed',
	'ORYNX AI LABS.audit.user.reset.requested',
	'ORYNX AI LABS.audit.user.reset',
	'ORYNX AI LABS.audit.user.credentials.created',
	'ORYNX AI LABS.audit.user.credentials.shared',
	'ORYNX AI LABS.audit.user.credentials.updated',
	'ORYNX AI LABS.audit.user.credentials.deleted',
	'ORYNX AI LABS.audit.user.api.created',
	'ORYNX AI LABS.audit.user.api.deleted',
	'ORYNX AI LABS.audit.package.installed',
	'ORYNX AI LABS.audit.package.updated',
	'ORYNX AI LABS.audit.package.deleted',
	'ORYNX AI LABS.audit.workflow.created',
	'ORYNX AI LABS.audit.workflow.deleted',
	'ORYNX AI LABS.audit.workflow.updated',
	'ORYNX AI LABS.audit.workflow.archived',
	'ORYNX AI LABS.audit.workflow.unarchived',
] as const;

export type EventNamesWorkflowType = (typeof eventNamesWorkflow)[number];
export type EventNamesAuditType = (typeof eventNamesAudit)[number];
export type EventNamesNodeType = (typeof eventNamesNode)[number];
export type EventNamesExecutionType = (typeof eventNamesExecution)[number];
export type EventNamesGenericType = (typeof eventNamesGeneric)[number];

export type EventNamesTypes =
	| EventNamesAuditType
	| EventNamesWorkflowType
	| EventNamesNodeType
	| EventNamesExecutionType
	| EventNamesGenericType
	| EventNamesAiNodesType
	| 'ORYNX AI LABS.destination.test';

export const eventNamesAll = [
	...eventNamesAudit,
	...eventNamesWorkflow,
	...eventNamesNode,
	...eventNamesGeneric,
	...eventNamesAiNodes,
];

export type EventMessageTypes =
	| EventMessageGeneric
	| EventMessageWorkflow
	| EventMessageAudit
	| EventMessageNode
	| EventMessageExecution
	| EventMessageAiNode;
