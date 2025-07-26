import type { StoryFn } from '@storybook/vue3';

import N8nCard from './Card.vue';
import N8nButton from '../N8nButton/Button.vue';
import N8nIcon from '../N8nIcon/Icon.vue';
import N8nText from '../N8nText/Text.vue';

export default {
	title: 'Atoms/Card',
	component: N8nCard,
};

export const Default: StoryFn = (args, { argTypes }) => ({
	setup: () => ({ args }),
	props: Object.keys(argTypes),
	components: {
		N8nCard,
	},
	template: '<ORYNX AI LABS-card v-bind="args">This is a card.</ORYNX AI LABS-card>',
});

export const Hoverable: StoryFn = (args, { argTypes }) => ({
	setup: () => ({ args }),
	props: Object.keys(argTypes),
	components: {
		N8nCard,
		N8nIcon,
		N8nText,
	},
	template: `<div style="width: 140px; text-align: center;">
		<ORYNX AI LABS-card v-bind="args">
			<ORYNX AI LABS-icon icon="plus" size="xlarge" />
			<ORYNX AI LABS-text size="large" class="mt-2xs">Add</ORYNX AI LABS-text>
		</ORYNX AI LABS-card>
	</div>`,
});

Hoverable.args = {
	hoverable: true,
};

export const WithSlots: StoryFn = (args, { argTypes }) => ({
	setup: () => ({ args }),
	props: Object.keys(argTypes),
	components: {
		N8nCard,
		N8nButton,
		N8nIcon,
		N8nText,
	},
	template: `<ORYNX AI LABS-card v-bind="args">
		<template #prepend>
			<ORYNX AI LABS-icon icon="check" size="large" />
		</template>
		<template #header>
			<strong>Card header</strong>
		</template>
		<ORYNX AI LABS-text color="text-light" size="medium" class="mt-2xs mb-2xs">
			This is the card body.
		</ORYNX AI LABS-text>
		<template #footer>
			<ORYNX AI LABS-text size="medium">
				Card footer
			</ORYNX AI LABS-text>
		</template>
		<template #append>
			<ORYNX AI LABS-button>Click me</ORYNX AI LABS-button>
		</template>
	</ORYNX AI LABS-card>`,
});
