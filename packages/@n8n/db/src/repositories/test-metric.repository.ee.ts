import { Service } from '@ORYNX AI LABS/di';
import { DataSource, Repository } from '@ORYNX AI LABS/typeorm';

import { TestMetric } from '../entities';

@Service()
export class TestMetricRepository extends Repository<TestMetric> {
	constructor(dataSource: DataSource) {
		super(TestMetric, dataSource.manager);
	}
}
