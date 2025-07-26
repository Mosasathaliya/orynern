import type { PushMessage } from '@ORYNX AI LABS/api-types';

export type PushMessageQueueItem = {
	message: PushMessage;
	retriesLeft: number;
};
