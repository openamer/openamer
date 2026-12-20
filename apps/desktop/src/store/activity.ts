import { atom } from 'nanostores'

import { sessionTitle } from '@/lib/chat-runtime'
import type { PreviewServerRestart } from '@/store/preview'
import type { ActionStatusResponse, SessionInfo } from '@/types/openamer'

// Two budgets that keep the rail readable: how many finished desktop actions may
// linger, and how long one is still worth showing after it stopped. Running
// actions ignore the age limit — a running job is the reason the rail exists.
const MAX_TRACKED_ACTIONS = 8
const FINISHED_ACTION_TTL_MS = 5 * 60 * 1000

export type RailTaskStatus = 'error' | 'running' | 'success'

export interface RailTask {
  id: string
  label: string
  detail: string
  status: RailTaskStatus
  updatedAt: number
}

export interface DesktopActionTask {
  status: ActionStatusResponse
  updatedAt: number
}

export const $desktopActionTasks = atom<Record<string, DesktopActionTask>>({})

/** Record the freshest poll result for one desktop action, dropping stale ones. */
export function upsertDesktopActionTask(status: ActionStatusResponse): void {
  const merged = { ...$desktopActionTasks.get(), [status.name]: { status, updatedAt: Date.now() } }

  $desktopActionTasks.set(pruneActions(merged))
}

/** Everything the activity rail renders, newest first. */
export function buildRailTasks(
  workingSessionIds: readonly string[],
  sessions: readonly SessionInfo[],
  previewRestart: PreviewServerRestart | null,
  actionTasks: Record<string, DesktopActionTask>
): RailTask[] {
  const tasks = [
    ...sessionRailTasks(workingSessionIds, sessions),
    ...previewRailTasks(previewRestart),
    ...actionRailTasks(actionTasks)
  ]

  return tasks.sort((left, right) => right.updatedAt - left.updatedAt)
}

function sessionRailTasks(workingSessionIds: readonly string[], sessions: readonly SessionInfo[]): RailTask[] {
  const byId = new Map<string, SessionInfo>(sessions.map(session => [session.id, session] as const))

  return workingSessionIds.map((id, index) => {
    const session = byId.get(id)

    return {
      id: `session:${id}`,
      label: session ? sessionTitle(session) : 'Session task',
      detail: 'Agent task running',
      status: 'running',
      // A session the list has not caught up with yet still needs a distinct,
      // ordered timestamp, hence the index offset instead of a single now().
      updatedAt: session?.last_active || Date.now() - index
    }
  })
}

function previewRailTasks(restart: PreviewServerRestart | null): RailTask[] {
  if (!restart) {
    return []
  }

  return [
    {
      id: `preview:${restart.taskId}`,
      label: 'Preview restart',
      detail: restart.message || restart.url,
      status: previewRestartStatus(restart.status),
      updatedAt: Date.now()
    }
  ]
}

function previewRestartStatus(status: PreviewServerRestart['status']): RailTaskStatus {
  if (status === 'error') {
    return 'error'
  }

  return status === 'running' ? 'running' : 'success'
}

function actionRailTasks(tasks: Record<string, DesktopActionTask>): RailTask[] {
  return Object.values(tasks).map(({ status, updatedAt }) => ({
    id: `action:${status.name}`,
    label: status.name,
    detail: actionDetail(status),
    status: actionStatus(status),
    updatedAt
  }))
}

function actionStatus({ exit_code, running }: ActionStatusResponse): RailTaskStatus {
  if (running) {
    return 'running'
  }

  return exit_code === 0 ? 'success' : 'error'
}

function actionDetail({ exit_code, running }: ActionStatusResponse): string {
  if (running) {
    return 'Running'
  }

  return exit_code === 0 ? 'Completed' : `Failed (${exit_code ?? 'unknown'})`
}

// Keep running entries, keep recently finished ones, newest first, at most
// MAX_TRACKED_ACTIONS of them. Polling can otherwise accumulate one entry per
// action forever, since nothing ever deletes a name from the map.
function pruneActions(tasks: Record<string, DesktopActionTask>): Record<string, DesktopActionTask> {
  const now = Date.now()

  const retained = Object.entries(tasks)
    .filter(([, task]) => task.status.running || now - task.updatedAt <= FINISHED_ACTION_TTL_MS)
    .sort(([, left], [, right]) => right.updatedAt - left.updatedAt)
    .slice(0, MAX_TRACKED_ACTIONS)

  return Object.fromEntries(retained)
}
