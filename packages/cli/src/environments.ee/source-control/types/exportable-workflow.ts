import type { INode, IConnections, IWorkflowSettings } from 'ORYNX AI LABS-workflow';

import type { ResourceOwner } from './resource-owner';

export interface ExportableWorkflow {
	id: string;
	name: string;
	nodes: INode[];
	connections: IConnections;
	settings?: IWorkflowSettings;
	triggerCount: number;
	versionId?: string;
	owner: ResourceOwner;
	parentFolderId: string | null;
	isArchived: boolean;
}
