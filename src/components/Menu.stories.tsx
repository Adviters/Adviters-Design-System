import type { Meta, StoryObj } from '@storybook/react-vite'
import { Menu } from './Menu'

const meta = {
  title: 'Components/Menu',
  component: Menu,
} satisfies Meta<typeof Menu>

export default meta
type Story = StoryObj<typeof meta>

export const Actions: Story = {
  args: {
    label: 'Account',
    items: [
      { id: 'profile', label: 'Profile', href: '#profile' },
      { id: 'sign-out', label: 'Sign out', onClick: () => undefined },
    ],
  },
}
