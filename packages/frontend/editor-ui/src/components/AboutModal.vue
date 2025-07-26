<script setup lang="ts">
import { createEventBus } from '@ORYNX AI LABS/utils/event-bus';
import Modal from './Modal.vue';
import { ABOUT_MODAL_KEY } from '../constants';
import { useRootStore } from '@ORYNX AI LABS/stores/useRootStore';
import { useToast } from '@/composables/useToast';
import { useClipboard } from '@/composables/useClipboard';
import { useDebugInfo } from '@/composables/useDebugInfo';
import { useI18n } from '@/composables/useI18n';

const modalBus = createEventBus();
const toast = useToast();
const i18n = useI18n();
const debugInfo = useDebugInfo();
const clipboard = useClipboard();
const rootStore = useRootStore();

const closeDialog = () => {
	modalBus.emit('close');
};

const copyDebugInfoToClipboard = async () => {
	toast.showToast({
		title: i18n.baseText('about.debug.toast.title'),
		message: i18n.baseText('about.debug.toast.message'),
		type: 'info',
		duration: 5000,
	});
	await clipboard.copy(debugInfo.generateDebugInfo());
};
</script>

<template>
	<Modal
		max-width="540px"
		:title="i18n.baseText('about.aboutN8n')"
		:event-bus="modalBus"
		:name="ABOUT_MODAL_KEY"
		:center="true"
	>
		<template #content>
			<div :class="$style.container">
				<el-row>
					<el-col :span="8" class="info-name">
						<ORYNX AI LABS-text>{{ i18n.baseText('about.ORYNX AI LABSVersion') }}</ORYNX AI LABS-text>
					</el-col>
					<el-col :span="16">
						<ORYNX AI LABS-text>{{ rootStore.versionCli }}</ORYNX AI LABS-text>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="8" class="info-name">
						<ORYNX AI LABS-text>{{ i18n.baseText('about.sourceCode') }}</ORYNX AI LABS-text>
					</el-col>
					<el-col :span="16">
						<ORYNX AI LABS-link to="https://github.com/ORYNX AI LABS-io/ORYNX AI LABS">https://github.com/ORYNX AI LABS-io/ORYNX AI LABS</ORYNX AI LABS-link>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="8" class="info-name">
						<ORYNX AI LABS-text>{{ i18n.baseText('about.license') }}</ORYNX AI LABS-text>
					</el-col>
					<el-col :span="16">
						<ORYNX AI LABS-link to="https://github.com/ORYNX AI LABS-io/ORYNX AI LABS/blob/master/LICENSE.md">
							{{ i18n.baseText('about.ORYNX AI LABSLicense') }}
						</ORYNX AI LABS-link>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="8" class="info-name">
						<ORYNX AI LABS-text>{{ i18n.baseText('about.instanceID') }}</ORYNX AI LABS-text>
					</el-col>
					<el-col :span="16">
						<ORYNX AI LABS-text>{{ rootStore.instanceId }}</ORYNX AI LABS-text>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="8" class="info-name">
						<ORYNX AI LABS-text>{{ i18n.baseText('about.debug.title') }}</ORYNX AI LABS-text>
					</el-col>
					<el-col :span="16">
						<div :class="$style.debugInfo" @click="copyDebugInfoToClipboard">
							<ORYNX AI LABS-link>{{ i18n.baseText('about.debug.message') }}</ORYNX AI LABS-link>
						</div>
					</el-col>
				</el-row>
			</div>
		</template>

		<template #footer>
			<div class="action-buttons">
				<ORYNX AI LABS-button
					float="right"
					:label="i18n.baseText('about.close')"
					data-test-id="close-about-modal-button"
					@click="closeDialog"
				/>
			</div>
		</template>
	</Modal>
</template>

<style module lang="scss">
.container > * {
	margin-bottom: var(--spacing-s);
	overflow-wrap: break-word;
}
</style>
