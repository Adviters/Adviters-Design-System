import type { Meta, StoryObj } from '@storybook/react-vite'
import { Heading, Text } from '../components/Text'
import { ThemeToggle } from '../theme/ThemeToggle'

const swatches = [
  'bg',
  'surface',
  'text',
  'muted',
  'primary',
  'primary-soft',
  'danger',
  'success',
  'warning',
  'sidebar',
] as const

const meta = {
  title: 'Foundations/Colors',
  component: ThemeToggle,
} satisfies Meta<typeof ThemeToggle>

export default meta
type Story = StoryObj<typeof meta>

export const Palette: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <Heading level={2}>Colors</Heading>
        <ThemeToggle />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {swatches.map((name) => (
          <div key={name} className="overflow-hidden rounded-md border border-border">
            <div className="h-14" style={{ background: `var(--ds-${name})` }} />
            <Text size="sm" className="px-2 py-1">
              {name}
            </Text>
          </div>
        ))}
      </div>
    </div>
  ),
}

export const Typography: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Heading level={1}>Sora display</Heading>
      <Text>Manrope body for product UI.</Text>
      <Text tone="muted" size="sm">
        Muted caption
      </Text>
    </div>
  ),
}
