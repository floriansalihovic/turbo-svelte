<script module>
	import preview from '../.storybook/preview';
	import { CounterView } from '@repo/ui';
	import { expect, userEvent } from 'storybook/test';

	const { Story } = preview.meta({
		title: 'Example/CounterView',
		component: CounterView,
		tags: ['autodocs'],
		parameters: {
			layout: 'centered'
		}
	});
</script>

<Story
	name="Primary"
	play={async ({ canvas }) => {
		const increment = canvas.getByRole('button', { name: '+' });
		const decrement = canvas.getByRole('button', { name: '-' });
		const count = canvas.getByText(/Current count:/);

		await userEvent.click(increment);
		await expect(count).toHaveTextContent('Current count: 1');

		await userEvent.click(decrement);
		await expect(count).toHaveTextContent('Current count: 0');
	}}
/>
