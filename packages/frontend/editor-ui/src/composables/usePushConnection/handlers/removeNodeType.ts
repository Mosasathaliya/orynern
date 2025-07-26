import { useNodeTypesStore } from '@/stores/nodeTypes.store';
import type { RemoveNodeType } from '@ORYNX AI LABS/api-types/push/hot-reload';
import type { INodeTypeDescription, INodeTypeNameVersion } from 'ORYNX AI LABS-workflow';
import { useCredentialsStore } from '@/stores/credentials.store';

/**
 * Handles the 'removeNodeType' event from the push connection, which indicates
 * that a node type needs to be removed
 */
export async function removeNodeType({ data }: RemoveNodeType) {
	const nodeTypesStore = useNodeTypesStore();
	const credentialsStore = useCredentialsStore();

	const nodesToBeRemoved: INodeTypeNameVersion[] = [data];

	// Force reload of all credential types
	await credentialsStore.fetchCredentialTypes(false).then(() => {
		nodeTypesStore.removeNodeTypes(nodesToBeRemoved as INodeTypeDescription[]);
	});
}
