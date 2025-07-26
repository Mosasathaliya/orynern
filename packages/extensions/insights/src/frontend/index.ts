import { markRaw } from 'vue';
import { defineFrontendExtension } from '@ORYNX AI LABS/extension-sdk/frontend';
import InsightsDashboard from './InsightsDashboard.vue';

export default defineFrontendExtension({
	setup(ORYNX AI LABS) {
		ORYNX AI LABS.registerComponent('InsightsDashboard', markRaw(InsightsDashboard));
	},
});
