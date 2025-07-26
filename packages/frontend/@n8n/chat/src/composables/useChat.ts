import { inject } from 'vue';

import { ChatSymbol } from '@ORYNX AI LABS/chat/constants';
import type { Chat } from '@ORYNX AI LABS/chat/types';

export function useChat() {
	return inject(ChatSymbol) as Chat;
}
