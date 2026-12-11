import { useLocalStorage } from '@vueuse/core'
import { computed, inject, type InjectionKey, provide, type Ref, ref } from 'vue'

export type LogColumnKey = 'severity' | 'timestamp' | 'service'

export interface LogColumnsState {
  widths: Record<LogColumnKey, Ref<number>>
  draggingColumn: Ref<LogColumnKey | null>
  startResize: (column: LogColumnKey, event: MouseEvent) => void
  nudge: (column: LogColumnKey, delta: number) => void
  resetColumn: (column: LogColumnKey) => void
}

export const DEFAULT_LOG_COLUMN_WIDTHS: Record<LogColumnKey, number> = {
  severity: 64,
  timestamp: 168,
  service: 140,
}

const COLUMN_LIMITS: Record<LogColumnKey, { min: number; max: number }> = {
  severity: { min: 60, max: 220 },
  timestamp: { min: 100, max: 340 },
  service: { min: 80, max: 360 },
}

function clamp(column: LogColumnKey, value: number): number {
  const { min, max } = COLUMN_LIMITS[column]
  return Math.round(Math.min(max, Math.max(min, value)))
}

/**
 * Resizable, persisted widths for the log view columns. The header and the
 * rows share one instance (via provide/inject) so they stay aligned while
 * dragging.
 */
export function useLogColumns(storageKey: string): LogColumnsState {
  const stored = useLocalStorage(storageKey, { ...DEFAULT_LOG_COLUMN_WIDTHS })

  function widthFor(column: LogColumnKey): Ref<number> {
    return computed({
      get: () => clamp(column, Number(stored.value[column]) || DEFAULT_LOG_COLUMN_WIDTHS[column]),
      set: (value: number) => {
        stored.value = { ...stored.value, [column]: clamp(column, value) }
      },
    })
  }

  const draggingColumn = ref<LogColumnKey | null>(null)

  function startResize(column: LogColumnKey, event: MouseEvent) {
    event.preventDefault()
    draggingColumn.value = column
    const startX = event.clientX
    const startWidth = stored.value[column] ?? DEFAULT_LOG_COLUMN_WIDTHS[column]
    document.body.style.userSelect = 'none'
    document.body.style.cursor = 'col-resize'

    function onMouseMove(moveEvent: MouseEvent) {
      stored.value = { ...stored.value, [column]: clamp(column, startWidth + moveEvent.clientX - startX) }
    }

    function onMouseUp() {
      draggingColumn.value = null
      document.body.style.userSelect = ''
      document.body.style.cursor = ''
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
  }

  function nudge(column: LogColumnKey, delta: number) {
    const current = stored.value[column] ?? DEFAULT_LOG_COLUMN_WIDTHS[column]
    stored.value = { ...stored.value, [column]: clamp(column, current + delta) }
  }

  function resetColumn(column: LogColumnKey) {
    stored.value = { ...stored.value, [column]: DEFAULT_LOG_COLUMN_WIDTHS[column] }
  }

  return {
    widths: {
      severity: widthFor('severity'),
      timestamp: widthFor('timestamp'),
      service: widthFor('service'),
    },
    draggingColumn,
    startResize,
    nudge,
    resetColumn,
  }
}

const logColumnsKey: InjectionKey<LogColumnsState> = Symbol('log-columns')

export function provideLogColumns(state: LogColumnsState): void {
  provide(logColumnsKey, state)
}

// Used by rows rendered outside the log view (e.g. span details drawer),
// which have no header to resize from. They show relative timestamps
// ("2 h ago") instead of exact ones, so the timestamp column can be
// narrower than in the main log view.
const fallbackLogColumnWidths: Record<LogColumnKey, Ref<number>> = {
  severity: ref(DEFAULT_LOG_COLUMN_WIDTHS.severity),
  timestamp: ref(96),
  service: ref(DEFAULT_LOG_COLUMN_WIDTHS.service),
}

export function useInjectedLogColumns(): Record<LogColumnKey, Ref<number>> {
  const provided = inject(logColumnsKey, null)
  return provided ? provided.widths : fallbackLogColumnWidths
}
