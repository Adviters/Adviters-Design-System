import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DataTable } from './DataTable'

describe('DataTable', () => {
  it('renders the column headers', () => {
    render(
      <DataTable headers={['Name', { label: 'Role', align: 'right' }]}>
        <tr>
          <td>Ada</td>
          <td>Admin</td>
        </tr>
      </DataTable>,
    )

    expect(screen.getByRole('columnheader', { name: 'Name' })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: 'Role' })).toHaveClass('text-right')
  })
})
