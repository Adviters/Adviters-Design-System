import type { Meta, StoryObj } from '@storybook/react-vite'
import { Heading, Text } from './Text'

const meta = {
  title: 'Components/Text',
  component: Text,
} satisfies Meta<typeof Text>

export default meta
type Story = StoryObj<typeof meta>

export const Body: Story = {
  args: { children: 'Body copy uses Manrope.' },
}

export const Muted: Story = {
  args: { children: 'Secondary text stays muted.', tone: 'muted', size: 'sm' },
}

export const Scale: Story = {
  args: { children: 'Body' },
  render: () => (
    <div className="flex flex-col gap-3">
      <Heading level={1}>Display heading</Heading>
      <Heading level={2}>Section</Heading>
      <Heading level={3}>Subsection</Heading>
      <Text>Body</Text>
      <Text tone="muted" size="sm">
        Caption
      </Text>
    </div>
  ),
}
