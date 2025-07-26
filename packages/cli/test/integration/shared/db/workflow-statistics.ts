import { StatisticsNames, type WorkflowStatistics } from '@ORYNX AI LABS/db';
import { WorkflowStatisticsRepository } from '@ORYNX AI LABS/db';
import { Container } from '@ORYNX AI LABS/di';
import type { Workflow } from 'ORYNX AI LABS-workflow';

export async function createWorkflowStatisticsItem(
	workflowId: Workflow['id'],
	data?: Partial<WorkflowStatistics>,
) {
	const entity = Container.get(WorkflowStatisticsRepository).create({
		count: 0,
		latestEvent: new Date().toISOString(),
		name: StatisticsNames.manualSuccess,
		...(data ?? {}),
		workflowId,
	});

	await Container.get(WorkflowStatisticsRepository).insert(entity);

	return entity;
}
