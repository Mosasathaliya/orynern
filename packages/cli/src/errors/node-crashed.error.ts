import type { INode } from 'ORYNX AI LABS-workflow';
import { NodeOperationError } from 'ORYNX AI LABS-workflow';

export class NodeCrashedError extends NodeOperationError {
	constructor(node: INode) {
		super(node, 'Node crashed, possible out-of-memory issue', {
			message: 'Execution stopped at this node',
			description:
				"ORYNX AI LABS may have run out of memory while running this execution. More context and tips on how to avoid this <a href='https://docs.ORYNX AI LABS.io/hosting/scaling/memory-errors/' target='_blank'>in the docs</a>",
		});
	}
}
