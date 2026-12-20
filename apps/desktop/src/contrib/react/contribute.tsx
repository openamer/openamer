/**
 * Mount-scoped contribution — the "reverse portal" companion to `Slot`.
 *
 * `ctx.register` is for PERMANENT contributions: registered at plugin load and
 * alive for as long as the plugin is. `<Contribute>` is for chrome that belongs
 * to a mounted surface — while the owning component is mounted its `children`
 * render inside the target area's Slot, and on unmount the contribution disposes
 * itself. No route sniffing, no `when()` polling: React's lifecycle IS the
 * visibility contract, so a page's titlebar control leaves with the page.
 *
 * Children stay LIVE. They are projected through a nanostore that the registered
 * render subscribes to, so caller state reaches the slot on every render without
 * re-registering (which would churn every other slot in the area).
 */

import { useStore } from '@nanostores/react'
import { atom, type WritableAtom } from 'nanostores'
import { type ReactNode, useEffect, useRef } from 'react'

import { registry } from '../registry'

/** Renders whatever the owning `<Contribute>` last pushed into the atom. */
function ProjectedNode({ $node }: { $node: WritableAtom<ReactNode> }) {
  return <>{useStore($node)}</>
}

export interface ContributeProps {
  /** Target area id (e.g. `titleBar.center`). */
  area: string
  /** Stable contribution id — namespace it (`kanban:board-switcher`). */
  id: string
  order?: number
  children: ReactNode
}

export function Contribute({ area, children, id, order }: ContributeProps) {
  const $node = useRef<WritableAtom<ReactNode>>(null!)

  $node.current ??= atom<ReactNode>(null)

  // Push the latest children into the projection after every render.
  useEffect(() => {
    $node.current.set(children)
  })

  // The registration follows the identity props only. The projection it installs
  // is stable, which is exactly why new children never cause a re-register.
  useEffect(
    () => registry.register({ area, id, order, render: () => <ProjectedNode $node={$node.current} /> }),
    [area, id, order]
  )

  return null
}
