import type { Meta, StoryObj } from '@storybook/react-vite'
import { Field } from './Field'
import { Input } from './Input'
import { Select } from './Select'
import { Textarea } from './Textarea'

const meta = {
  title: 'Components/Inputs',
  component: Input,
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const TextField: Story = {
  args: { placeholder: 'Project name' },
}

export const Disabled: Story = {
  args: { value: 'Read only', disabled: true },
}

export const WithLabel: Story = {
  render: () => (
    <Field label="Email" required>
      <Input type="email" placeholder="ada@adviters.com" />
    </Field>
  ),
}

export const WithError: Story = {
  render: () => (
    <div className="flex max-w-sm flex-col gap-4">
      <Field label="Name" error="Name is required" required>
        <Input placeholder="Name" />
      </Field>
      <Textarea invalid placeholder="Describe the change" defaultValue="" />
      <Select defaultValue="open">
        <option value="open">Open</option>
        <option value="done">Done</option>
      </Select>
    </div>
  ),
}
