<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div class="flex flex-1 overflow-hidden bg-base min-h-0">
    <div
      class="h-full shrink-0 overflow-hidden"
      :style="{ width: `${listWidth}px`, maxWidth: 'calc(100% - 280px)' }"
    >
      <TraceList
        v-model:selected-trace-id="selectedTraceId"
        :traces="filteredTraces"
        @clear-traces="clearTraces"
        @select-trace="selectedTraceId = $event"
      />
    </div>
    
    <div
      class="relative z-40 w-0 shrink-0 cursor-col-resize border-l border-base transition-colors hover:border-active before:absolute before:inset-y-0 before:-left-1 before:w-2 before:content-['']"
      :class="{ 'border-active!': listDragging }"
      @mousedown="onListColMouseDown"
    />

    <div class="flex-1 min-w-0">
      <TraceDetail v-if="selectedTrace" :trace="selectedTrace" :spans="traceSpans" :loading="traceLoading" />
      <EmptyState
        v-else
        icon="icon-[ph--tree-structure-duotone]"
        title="No trace selected"
      >
        <template #hint>
          Select a trace from the list to view its waterfall timeline and span details
        </template>
      </EmptyState>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useResizablePanel } from '~/composables/useResizablePanel'
import { useServiceFilter } from '~/composables/useServiceFilter'
import { useTraces } from '~/composables/useTraces'
import EmptyState from '~/ui/components/EmptyState.vue'
import type { Span } from '~shared/types'
import TraceDetail from './TraceDetail.vue'
import TraceList from './TraceList.vue'

/** The trace list stops being usable below this width (toolbar + search
 * field). Pixel-based like the waterfall's name column; the max keeps the
 * detail pane from being crushed on wide windows. */
const {
  width: listWidth,
  dragging: listDragging,
  // The list pane sits left of the handle: dragging right grows it.
  onMouseDownLeft: onListColMouseDown,
} = useResizablePanel('traces-list-width', 320, { min: 220, max: 560 })

const selectedTraceId = ref<string | null>(null)

const { traces, getSpansForTrace, clearAllTraces } = useTraces()

const { filteredTraces } = useServiceFilter(traces)

const traceSpans = ref<Span[]>([])
const traceLoading = ref(false)

const clearTraces = async () => {
  selectedTraceId.value = null
  await clearAllTraces()
}

const selectedTrace = computed(() => {
  if (!selectedTraceId.value) return null
  return traces.value.find(t => t.trace_id === selectedTraceId.value) || null
})

watch(selectedTraceId, async (id) => {
  if (!id) {
    traceSpans.value = []
    return
  }
  traceLoading.value = true
  try {
    traceSpans.value = await getSpansForTrace(id)
  } finally {
    traceLoading.value = false
  }
})

watch(
  () => traces.value[0],
  (newTrace) => {
    if (newTrace && !selectedTraceId.value) {
      selectedTraceId.value = newTrace.trace_id
    }
  },
)

watch(
  () => filteredTraces.value[0],
  (newFirst) => {
    if (selectedTraceId.value && !traces.value.find(t => t.trace_id === selectedTraceId.value)) {
      selectedTraceId.value = newFirst?.trace_id || null
    }
  },
)
</script>