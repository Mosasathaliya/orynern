import type { IWorkflowBase, JsonValue } from 'ORYNX AI LABS-workflow';

export interface AbstractEventPayload {
	[key: string]: JsonValue | IWorkflowBase | undefined;
}
