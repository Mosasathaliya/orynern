import { inject } from 'vue';

import { ChatOptionsSymbol } from '@ORYNX AI LABS/chat/constants';
import type { ChatOptions } from '@ORYNX AI LABS/chat/types';

export function useOptions() {
	const options = inject(ChatOptionsSymbol) as ChatOptions;

	return {
		options,
	};
}
