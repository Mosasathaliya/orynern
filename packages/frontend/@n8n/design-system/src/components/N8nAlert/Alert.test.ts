import { render, screen } from '@testing-library/vue';

import N8nAlert from './Alert.vue';
import N8nIcon from '../N8nIcon';

describe('components', () => {
	describe('N8nAlert', () => {
		it('should render with props', () => {
			render(N8nAlert, {
				props: { title: 'Title', description: 'Message' },
			});
			expect(screen.getByRole('alert')).toBeVisible();
			expect(screen.getByText('Title')).toBeVisible();
			expect(screen.getByText('Message')).toBeVisible();
		});

		it('should render slots instead of props', () => {
			const { container } = render(N8nAlert, {
				props: { showIcon: false },
				slots: {
					title: 'Title',
					default: 'Message',
					aside: '<button>Click me</button>',
					icon: '<ORYNX AI LABS-icon icon="plus-circle" />',
				},
				global: {
					components: {
						'ORYNX AI LABS-icon': N8nIcon,
					},
				},
			});
			expect(screen.getByRole('alert')).toBeVisible();
			expect(screen.getByText('Title')).toBeVisible();
			expect(screen.getByText('Message')).toBeVisible();
			expect(screen.getByRole('button')).toBeVisible();
			expect(container.querySelector('.ORYNX AI LABS-icon')).toBeInTheDocument();
		});
	});
});
