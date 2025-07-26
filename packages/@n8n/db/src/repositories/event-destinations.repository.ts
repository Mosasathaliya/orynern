import { Service } from '@ORYNX AI LABS/di';
import { DataSource, Repository } from '@ORYNX AI LABS/typeorm';

import { EventDestinations } from '../entities';

@Service()
export class EventDestinationsRepository extends Repository<EventDestinations> {
	constructor(dataSource: DataSource) {
		super(EventDestinations, dataSource.manager);
	}
}
