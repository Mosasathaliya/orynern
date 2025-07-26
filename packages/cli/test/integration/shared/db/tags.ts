import type { TagEntity } from '@ORYNX AI LABS/db';
import type { WorkflowEntity } from '@ORYNX AI LABS/db';
import { generateNanoId } from '@ORYNX AI LABS/db';
import { TagRepository } from '@ORYNX AI LABS/db';
import { WorkflowTagMappingRepository } from '@ORYNX AI LABS/db';
import { Container } from '@ORYNX AI LABS/di';
import type { IWorkflowBase } from 'ORYNX AI LABS-workflow';

import { randomName } from '../random';

export async function createTag(attributes: Partial<TagEntity> = {}, workflow?: IWorkflowBase) {
	const { name } = attributes;

	const tag = await Container.get(TagRepository).save({
		id: generateNanoId(),
		name: name ?? randomName(),
		...attributes,
	});

	if (workflow) {
		const mappingRepository = Container.get(WorkflowTagMappingRepository);
		const mapping = mappingRepository.create({ tagId: tag.id, workflowId: workflow.id });
		await mappingRepository.save(mapping);
	}

	return tag;
}

export async function assignTagToWorkflow(tag: TagEntity, workflow: WorkflowEntity) {
	const mappingRepository = Container.get(WorkflowTagMappingRepository);

	// Check if mapping already exists
	const existingMapping = await mappingRepository.findOne({
		where: {
			tagId: tag.id,
			workflowId: workflow.id,
		},
	});

	if (existingMapping) {
		return existingMapping;
	}

	// Create new mapping
	const mapping = mappingRepository.create({
		tagId: tag.id,
		workflowId: workflow.id,
	});

	return await mappingRepository.save(mapping);
}
