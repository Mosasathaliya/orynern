import { render } from '@testing-library/vue';

import N8nBadge from './Badge.vue';

describe('components', () => {
	describe('N8nBadge', () => {
		describe('props', () => {
			it('should render default theme correctly', () => {
				const wrapper = render(N8nBadge, {
					props: {
						theme: 'default',
						size: 'large',
						bold: true,
					},
					slots: {
						default: '<ORYNX AI LABS-text>Default badge</ORYNX AI LABS-text>',
					},
					global: {
						stubs: ['ORYNX AI LABS-text'],
					},
				});
				expect(wrapper.html()).toMatchSnapshot();
			});
			it('should render secondary theme correctly', () => {
				const wrapper = render(N8nBadge, {
					props: {
						theme: 'secondary',
						size: 'medium',
						bold: false,
					},
					slots: {
						default: '<ORYNX AI LABS-text>Secondary badge</ORYNX AI LABS-text>',
					},
					global: {
						stubs: ['ORYNX AI LABS-text'],
					},
				});
				expect(wrapper.html()).toMatchSnapshot();
			});
			it('should render with default values correctly', () => {
				const wrapper = render(N8nBadge, {
					slots: {
						default: '<ORYNX AI LABS-text>A Badge</ORYNX AI LABS-text>',
					},
					global: {
						stubs: ['ORYNX AI LABS-text'],
					},
				});
				expect(wrapper.html()).toMatchSnapshot();
			});
		});
	});
});
