import { Express, Request, Response } from 'express';
import express from 'express';
import cors from 'cors';

import { Container } from '@ORYNX AI LABS/di';
import { Logger } from 'ORYNX AI LABS-core';

import { genkitParseCommandAction } from '@/routes/genkit';

class Server {
	app: Express;
	port: number;

	constructor(private readonly logger: Logger) {
		this.app = express();
		this.port = 4000; // Replace with ur config port if you have
		this.logger = logger.scoped('Server');
	}

	async start() {
		this.app.use(cors());
		this.app.use(express.json());

		this.app.get('/api/hello', (_req: Request, res: Response) => {
			res.send('Hello World!');
		});

		this.app.post('/api/genkit/parse-command', genkitParseCommandAction)

		this.app.listen(this.port, () => {
			this.logger.info(`ORYNX AI LABS is running on port ${this.port}`)
		});
	}
}

export default Server;