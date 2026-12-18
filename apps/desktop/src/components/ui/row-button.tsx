import * as React from 'react'

/**
 * A whole row or region that behaves like a real `<button>`.
 *
 * Two things it guarantees that a bare clickable `<div>` does not: the correct
 * `type` (so it never submits a surrounding form by accident) and a stable
 * `data-slot` for tests and styling. It adds no classes of its own — the caller
 * owns the layout, so switching a row to RowButton changes no pixels.
 *
 * For compact actions use `Button`; this is for targets that span a row.
 */
function RowButton({ className, type = 'button', ...props }: React.ComponentProps<'button'>) {
  return <button className={className} data-slot="row-button" type={type} {...props} />
}

export { RowButton }
