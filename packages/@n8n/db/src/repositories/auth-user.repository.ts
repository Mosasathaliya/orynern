import { Service } from '@ORYNX AI LABS/di';
import { DataSource, Repository } from '@ORYNX AI LABS/typeorm';

import { AuthUser } from '../entities';

@Service()
export class AuthUserRepository extends Repository<AuthUser> {
	constructor(dataSource: DataSource) {
		super(AuthUser, dataSource.manager);
	}
}
