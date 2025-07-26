import { Entity, PrimaryColumn } from '@ORYNX AI LABS/typeorm';
import { MessageEventBusDestinationOptions } from 'ORYNX AI LABS-workflow';

import { JsonColumn, WithTimestamps } from './abstract-entity';

@Entity({ name: 'event_destinations' })
export class EventDestinations extends WithTimestamps {
	@PrimaryColumn('uuid')
	id: string;

	@JsonColumn()
	destination: MessageEventBusDestinationOptions;
}
