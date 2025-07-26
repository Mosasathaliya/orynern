import type { AllEntities } from 'ORYNX AI LABS-workflow';

type NodeMap = {
	session: 'create' | 'save' | 'terminate';
	window: 'create' | 'close' | 'takeScreenshot' | 'load';
	extraction: 'getPaginated' | 'query' | 'scrape';
	interaction: 'click' | 'hover' | 'type';
};

export type AirtopType = AllEntities<NodeMap>;
