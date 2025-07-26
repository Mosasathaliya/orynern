import type { IDataObject } from 'ORYNX AI LABS-workflow';

export interface IAirtopResponse extends IDataObject {
	sessionId?: string;
	data: IDataObject & {
		modelResponse?: string;
	};
	meta: IDataObject & {
		status?: string;
		screenshots?: Array<{ dataUrl: string }>;
	};
	errors: IDataObject[];
	warnings: IDataObject[];
}

export interface IAirtopInteractionRequest extends IDataObject {
	text?: string;
	waitForNavigation?: boolean;
	elementDescription?: string;
	pressEnterKey?: boolean;
	configuration: {
		visualAnalysis?: {
			scope: string;
		};
		waitForNavigationConfig?: {
			waitUntil: string;
		};
	};
}
