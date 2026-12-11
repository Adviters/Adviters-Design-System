import type { Meta, StoryObj } from '@storybook/react-vite'
import { Sidebar } from './Sidebar'

const meta = {
  title: 'Components/Sidebar',
  component: Sidebar,
} satisfies Meta<typeof Sidebar>

export default meta
type Story = StoryObj<typeof meta>

export const Expanded: Story = {
  args: {
    groups: [
      {
        id: 'main',
        items: [
          { id: 'home', label: 'Home', href: '#home', active: true },
          { id: 'projects', label: 'Projects', href: '#projects' },
        ],
      },
      {
        id: 'admin',
        label: 'Platform',
        items: [{ id: 'users', label: 'Users', href: '#users' }],
      },
    ],
  },
}

export const Empty: Story = {
  args: { groups: [] },
}
