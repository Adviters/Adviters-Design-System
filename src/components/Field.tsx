import { cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from 'react'

type ControlProps = {
  id?: string
  required?: boolean
  'aria-invalid'?: boolean
  'aria-describedby'?: string
}

export function Field({
  label,
  error,
  required = false,
  htmlFor,
  children,
}: {
  label: string
  error?: string
  required?: boolean
  htmlFor?: string
  children: ReactNode
}) {
  const autoId = useId()
  const childId =
    isValidElement<ControlProps>(children) && children.props.id?.trim() ? children.props.id : undefined
  const controlId = htmlFor ?? childId ?? autoId
  const errorId = `${controlId}-error`
  const invalid = Boolean(error)

  const control = isValidElement<ControlProps>(children)
    ? cloneElement(children as ReactElement<ControlProps>, {
        id: controlId,
        required: required || undefined,
        'aria-invalid': invalid || undefined,
        'aria-describedby': invalid ? errorId : undefined,
      })
    : children

  return (
    <div className="flex min-w-0 flex-col gap-1.5 text-sm">
      <label htmlFor={controlId} className="font-medium text-text">
        {label}
        {required ? (
          <span className="text-danger" aria-hidden="true">
            {' '}
            *
          </span>
        ) : null}
      </label>
      {control}
      {error ? (
        <span id={errorId} className="text-xs text-danger" role="alert">
          {error}
        </span>
      ) : null}
    </div>
  )
}
