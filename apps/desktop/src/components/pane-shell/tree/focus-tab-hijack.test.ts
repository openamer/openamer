import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

/**
 * The Focus layout packs `workspace` and `files` into one tab group. When `files`
 * unhides reactively — its cwd only arrives with the first reply, or with a new
 * session — the active tab must not be taken away from whatever the user is
 * looking at. That is the "files panel hijacks the tab about a second after the
 * first reply" bug.
 *
 * The guard is `frontPaneInGroup`: it only claims the active slot when the
 * currently active pane is not itself showable, so a group with nothing to show
 * still ends up fronting a valid tab.
 */

/** Register both panes, then build the same single-group packing FOCUS_TREE uses. */
async function createFocusGroup() {
  const tree = await import('@/components/pane-shell/tree/store')
  const model = await import('@/components/pane-shell/tree/model')
  const { registry } = await import('@/contrib/registry')

  for (const id of ['workspace', 'files']) {
    registry.register({ area: 'panes', data: {}, id, render: () => null, title: id })
  }

  // sessions | (workspace + files sharing one group), with workspace fronted —
  // mirrors controller.tsx's FOCUS_TREE.
  tree.declareDefaultTree(
    model.split(
      'row',
      [
        model.group(['sessions'], { id: 'grp-sessions' }),
        model.group(['workspace', 'files'], { active: 'workspace', id: 'grp-focus' })
      ],
      [1, 4.6]
    )
  )

  const activePaneOf = (paneId: string) => model.findGroupOfPane(tree.$layoutTree.get()!, paneId)?.active ?? null

  return { activePaneOf, tree }
}

describe('reactive unhide in a shared (Focus) group', () => {
  beforeEach(() => {
    window.localStorage.clear()
    vi.resetModules()
  })

  afterEach(() => {
    vi.resetModules()
  })

  it('does not steal the active tab from workspace when files unhides', async () => {
    const { activePaneOf, tree } = await createFocusGroup()

    // Detached chat: no cwd yet, so files is hidden and workspace holds the slot.
    tree.setTreePaneHidden('files', true)
    expect(activePaneOf('workspace')).toBe('workspace')

    // The first reply adopts a cwd, and the workspace wiring unhides files.
    tree.setTreePaneHidden('files', false)

    expect(tree.$hiddenTreePanes.get().has('files')).toBe(false)
    // The user stays on the new session; files must not take the tab over.
    expect(activePaneOf('workspace')).toBe('workspace')
  })

  it('still fronts the unhidden pane when the active tab is not showable', async () => {
    const { activePaneOf, tree } = await createFocusGroup()

    // Nothing in the group is showable, so even the active pane is hidden.
    tree.setTreePaneHidden('workspace', true)
    tree.setTreePaneHidden('files', true)

    tree.setTreePaneHidden('files', false)

    // With no showable active pane the reactive unhide takes the slot, so the
    // group fronts a valid tab (preserves #65375's "visible next time" intent).
    expect(activePaneOf('files')).toBe('files')
  })
})
