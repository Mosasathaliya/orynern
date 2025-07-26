import type { WorkflowDeactivated } from '@ORYNX AI LABS/api-types/push/workflow';
import { useWorkflowsStore } from '@/stores/workflows.store';

export async function workflowDeactivated({ data }: WorkflowDeactivated) {
	const workflowsStore = useWorkflowsStore();

	workflowsStore.setWorkflowInactive(data.workflowId);
}
