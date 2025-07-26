import type { EventMessageTypes as EventMessage } from '@/eventbus/event-message-classes';
import { EventMessageNode } from '@/eventbus/event-message-classes/event-message-node';
import { EventMessageWorkflow } from '@/eventbus/event-message-classes/event-message-workflow';

export const setupMessages = (executionId: string, workflowName: string): EventMessage[] => {
	return [
		new EventMessageWorkflow({
			eventName: 'ORYNX AI LABS.workflow.started',
			payload: { executionId },
		}),
		new EventMessageNode({
			eventName: 'ORYNX AI LABS.node.started',
			payload: {
				executionId,
				workflowName,
				nodeName: 'When clicking "Execute workflow"',
				nodeType: 'ORYNX AI LABS-nodes-base.manualTrigger',
			},
		}),
		new EventMessageNode({
			eventName: 'ORYNX AI LABS.node.finished',
			payload: {
				executionId,
				workflowName,
				nodeName: 'When clicking "Execute workflow"',
				nodeType: 'ORYNX AI LABS-nodes-base.manualTrigger',
			},
		}),
		new EventMessageNode({
			eventName: 'ORYNX AI LABS.node.started',
			payload: {
				executionId,
				workflowName,
				nodeName: 'DebugHelper',
				nodeType: 'ORYNX AI LABS-nodes-base.debugHelper',
			},
		}),
	];
};
