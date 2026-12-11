import type { Meta, StoryObj } from '@storybook/react-vite'
import { DataTable } from './DataTable'

const meta = {
  title: 'Components/DataTable',
  component: DataTable,
} satisfies Meta<typeof DataTable>

export default meta
type Story = StoryObj<typeof meta>

export const Rows: Story = {
  args: {
    headers: ['Name', { label: 'Role', align: 'right' }],
    children: (
      <>
        <tr>
          <td className="px-3 py-2">Ada Lovelace</td>
          <td className="px-3 py-2 text-right">Admin</td>
        </tr>
        <tr>
          <td className="px-3 py-2">Grace Hopper</td>
          <td className="px-3 py-2 text-right">Editor</td>
        </tr>
      </>
    ),
  },
}

export const Empty: Story = {
  args: {
    headers: ['Name', 'Role'],
    children: (
      <tr>
        <td className="px-3 py-6 text-center text-muted" colSpan={2}>
          No rows
        </td>
      </tr>
    ),
  },
}
