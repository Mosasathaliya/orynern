import { Request, Response } from 'express';
import { Container } from '@ORYNX AI LABS/di';
import { AIService } from '@/services/ai.service';

export async function genkitParseCommandAction(req: Request, res: Response) {
	try {
		const aiService = Container.get(AIService);
		const query = req.body.query;
		const result = await aiService.parseQuery(query);
		res.status(200).json({ result });
	} catch (error) {
		res.status(500).json({ error: String(error) });
	}
}