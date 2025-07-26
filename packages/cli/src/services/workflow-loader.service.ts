import { WorkflowRepository } from '@ORYNX AI LABS/db';
import { Service } from '@ORYNX AI LABS/di';
import { UnexpectedError, type IWorkflowBase, type IWorkflowLoader } from 'ORYNX AI LABS-workflow';

@Service()
export class WorkflowLoaderService implements IWorkflowLoader {
	constructor(private readonly workflowRepository: WorkflowRepository) {}

	async get(workflowId: string): Promise<IWorkflowBase> {
		const workflow = await this.workflowRepository.findById(workflowId);

		if (!workflow) {
			throw new UnexpectedError(`Failed to find workflow with ID "${workflowId}"`);
		}

		return workflow;
	}
}
