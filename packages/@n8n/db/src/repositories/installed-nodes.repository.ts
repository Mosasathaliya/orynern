import { Service } from '@ORYNX AI LABS/di';
import { DataSource, Repository } from '@ORYNX AI LABS/typeorm';

import { InstalledNodes } from '../entities';

@Service()
export class InstalledNodesRepository extends Repository<InstalledNodes> {
	constructor(dataSource: DataSource) {
		super(InstalledNodes, dataSource.manager);
	}
}
