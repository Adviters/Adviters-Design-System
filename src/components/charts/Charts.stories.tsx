import type { Meta, StoryObj } from '@storybook/react-vite'
import { BarChart } from './BarChart'
import { DonutChart } from './DonutChart'
import { LineChart } from './LineChart'

const points = [
  { label: 'Mon', value: 12 },
  { label: 'Tue', value: 18 },
  { label: 'Wed', value: 9 },
  { label: 'Thu', value: 22 },
]

const meta = {
  title: 'Components/Charts',
  component: BarChart,
} satisfies Meta<typeof BarChart>

export default meta
type Story = StoryObj<typeof meta>

export const Bars: Story = {
  args: { data: points, ariaLabel: 'Items by day' },
}

export const Line: Story = {
  args: { data: points, ariaLabel: 'Trend' },
  render: () => <LineChart data={points} ariaLabel="Trend" />,
}

export const Donut: Story = {
  args: { data: points, ariaLabel: 'Share' },
  render: () => (
    <DonutChart
      ariaLabel="Share"
      data={[
        { key: 'open', label: 'Open', value: 8 },
        { key: 'done', label: 'Done', value: 14 },
        { key: 'blocked', label: 'Blocked', value: 3 },
      ]}
    />
  ),
}

export const Empty: Story = {
  args: { data: [], ariaLabel: 'Empty chart' },
}
