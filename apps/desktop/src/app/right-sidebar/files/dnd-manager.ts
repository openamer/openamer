import { createDragDropManager, type DragDropManager } from 'dnd-core'
import { HTML5Backend } from 'react-dnd-html5-backend'

let sharedManager: DragDropManager | null = null

/**
 * Process-wide react-dnd manager for the file tree.
 *
 * Why not let the tree own its backend? react-arborist wraps every `<Tree>` in
 * its own react-dnd `DndProvider` with `HTML5Backend`, and react-dnd v14 parks
 * that provider's manager in a global ref-counted slot which is discarded once
 * the last consumer unmounts. A keyed remount of the tree (cwd change, collapse
 * toggle) can therefore drop and rebuild the slot while the previous backend
 * still holds the `window.__isReactDndHtml5Backend` flag; the replacement then
 * throws "Cannot have two HTML5 backends at the same time." during `setup()`
 * and the tree error boundary is stuck, since "Try again" remounts straight
 * back into the same race.
 *
 * Handing arborist a stable `dndManager` skips the singleton lookup entirely,
 * so exactly one backend claims the window flag for the app's whole lifetime.
 */
export function getFileTreeDndManager(): DragDropManager {
  if (!sharedManager) {
    sharedManager = createDragDropManager(HTML5Backend)
  }

  return sharedManager
}
