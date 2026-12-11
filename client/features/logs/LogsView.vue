<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { computed } from 'vue'
import { type LogColumnKey, provideLogColumns, useLogColumns } from '~/composables/useLogColumns'
import { useLogs } from '~/composables/useLogs'
import Button from '~/ui/components/Button.vue'
import EmptyState from '~/ui/components/EmptyState.vue'
import NumberBadge from '~/ui/components/NumberBadge.vue'
import Toolbar from '~/ui/components/Toolbar.vue'
import LogRow from './LogRow.vue'

const { logs, clearAllLogs } = useLogs()

const columns = useLogColumns('log-column-widths')
provideLogColumns(columns)

const draggingColumn = columns.draggingColumn

const resizableColumns: { key: LogColumnKey; label: string }[] = [
  { key: 'severity', label: 'Severity' },
  { key: 'timestamp', label: 'Timestamp' },
  { key: 'service', label: 'Service' },
]

const headerGridStyle = computed(() => ({
  gridTemplateColumns:
    `${columns.widths.severity.value}px ${columns.widths.timestamp.value}px ${columns.widths.service.value}px 1fr 24px`,
}))
</script>

<template>
  <div class="h-full flex flex-col bg-base min-h-0">
    <Toolbar>
      <template #start>
        <span class="text-sm color-base font-medium">Logs</span>
        <NumberBadge :value="logs.length" />
      </template>
      <template #end>
        <Button size="sm" icon="icon-[ph--trash]" @click="clearAllLogs">
          Clear
        </Button>
      </template>
    </Toolbar>

    <template v-if="logs.length">
      <div class="flex-1 overflow-y-auto relative min-h-0">
        <div
          class="sticky top-0 z-nav bg-base border-b border-base grid items-center gap-3 px-3 py-1.5"
          :style="headerGridStyle"
        >
          <div v-for="column in resizableColumns" :key="column.key" class="relative min-w-0">
            <span class="text-micro color-faint font-medium uppercase tracking-wide">{{ column.label }}</span>
            <button
              type="button"
              class="group absolute inset-y-0 -right-1.5 w-3 z-10 flex items-center justify-center cursor-col-resize"
              :aria-label="`Resize ${column.label} column`"
              title="Drag to resize · double-click to reset"
              @mousedown="columns.startResize(column.key, $event)"
              @dblclick="columns.resetColumn(column.key)"
              @keydown.left.prevent="columns.nudge(column.key, $event.shiftKey ? -1 : -8)"
              @keydown.right.prevent="columns.nudge(column.key, $event.shiftKey ? 1 : 8)"
            >
              <span
                class="h-4 w-px rounded-full transition-colors"
                :class="draggingColumn === column.key ? 'bg-primary' : 'bg-active group-hover:bg-primary/50'"
              />
            </button>
          </div>
          <span class="text-micro color-faint font-medium uppercase tracking-wide">Message</span>
          <span />
        </div>
        <div>
          <div v-for="log in logs" :key="log.log_id">
            <LogRow :log="log" />
          </div>
        </div>
      </div>
    </template>

    <EmptyState
      v-else
      icon="icon-[ph--article-duotone]"
      title="No logs yet"
    >
      <template #hint>
        Waiting for logs from instrumented applications
      </template>
    </EmptyState>
  </div>
</template>
