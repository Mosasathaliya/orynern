import { Service } from '@ORYNX AI LABS/di';
import { DataSource, Repository } from '@ORYNX AI LABS/typeorm';

import { Variables } from '../entities';

@Service()
export class VariablesRepository extends Repository<Variables> {
	constructor(dataSource: DataSource) {
		super(Variables, dataSource.manager);
	}
}
