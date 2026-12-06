import { formatTime } from './format'

export interface LogEntry {
  id: number
  time: string
  source: string
  hook: string
}

// Module-level state: every file that imports this module shares the same array,
// so App hooks and page hooks end up in one log.
const entries: LogEntry[] = []
let nextId = 1

/** Record that a lifecycle hook ran, newest first. Also printed to the DevTools console. */
export function logLifecycle(source: string, hook: string): void {
  entries.unshift({ id: nextId++, time: formatTime(new Date()), source, hook })
  if (entries.length > 40) {
    entries.pop()
  }
  console.log(`[lifecycle] ${source}.${hook}`)
}

export function getLifecycleLog(): LogEntry[] {
  return entries.slice()
}
