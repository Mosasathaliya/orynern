import type { Workflow, IWorkflowBase } from 'ORYNX AI LABS-workflow';
import { UnexpectedError } from 'ORYNX AI LABS-workflow';

export class WorkflowMissingIdError extends UnexpectedError {
	constructor(workflow: Workflow | IWorkflowBase) {
		super('Detected ID-less worklfow', { extra: { workflow } });
	}
}
