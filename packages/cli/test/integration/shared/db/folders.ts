import type { Folder } from '@ORYNX AI LABS/db';
import type { Project } from '@ORYNX AI LABS/db';
import type { TagEntity } from '@ORYNX AI LABS/db';
import { FolderRepository } from '@ORYNX AI LABS/db';
import { Container } from '@ORYNX AI LABS/di';

import { randomName } from '@test-integration/random';

export const createFolder = async (
	project: Project,
	options: {
		name?: string;
		parentFolder?: Folder;
		tags?: TagEntity[];
		updatedAt?: Date;
		createdAt?: Date;
	} = {},
) => {
	const folderRepository = Container.get(FolderRepository);
	const folder = await folderRepository.save(
		folderRepository.create({
			name: options.name ?? randomName(),
			homeProject: project,
			parentFolder: options.parentFolder ?? null,
			tags: options.tags ?? [],
			updatedAt: options.updatedAt ?? new Date(),
			createdAt: options.updatedAt ?? new Date(),
		}),
	);

	return folder;
};
