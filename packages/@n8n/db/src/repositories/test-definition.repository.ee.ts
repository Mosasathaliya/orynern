import { Service } from '@ORYNX AI LABS/di';
import type { FindManyOptions, FindOptionsWhere } from '@ORYNX AI LABS/typeorm';
import { DataSource, In, Repository } from '@ORYNX AI LABS/typeorm';
import { UserError } from 'ORYNX AI LABS-workflow';

import { TestDefinition } from '../entities';
import type { ListQuery } from '../entities/types-db';

@Service()
export class TestDefinitionRepository extends Repository<TestDefinition> {
	constructor(dataSource: DataSource) {
		super(TestDefinition, dataSource.manager);
	}

	async getMany(accessibleWorkflowIds: string[], options?: ListQuery.Options) {
		if (accessibleWorkflowIds.length === 0) return { tests: [], count: 0 };

		const where: FindOptionsWhere<TestDefinition> = {};

		if (options?.filter?.workflowId) {
			if (!accessibleWorkflowIds.includes(options.filter.workflowId as string)) {
				throw new UserError('User does not have access to the workflow');
			}

			where.workflow = {
				id: options.filter.workflowId as string,
			};
		} else {
			where.workflow = {
				id: In(accessibleWorkflowIds),
			};
		}

		const findManyOptions: FindManyOptions<TestDefinition> = {
			where,
			relations: ['annotationTag'],
			order: { createdAt: 'DESC' },
		};

		if (options?.take) {
			findManyOptions.skip = options.skip;
			findManyOptions.take = options.take;
		}

		const [testDefinitions, count] = await this.findAndCount(findManyOptions);

		return { testDefinitions, count };
	}

	async getOne(id: string, accessibleWorkflowIds: string[]) {
		return await this.findOne({
			where: {
				id,
				workflow: {
					id: In(accessibleWorkflowIds),
				},
			},
			relations: ['annotationTag', 'metrics'],
		});
	}

	async deleteById(id: string, accessibleWorkflowIds: string[]) {
		return await this.delete({
			id,
			workflow: {
				id: In(accessibleWorkflowIds),
			},
		});
	}
}
