<script setup lang="ts">
import { computed } from 'vue'

// SVG text with simple subscript support: "X_L" -> X with subscript L
const props = defineProps<{
  x: number
  y: number
  label: string
  anchor?: 'start' | 'middle' | 'end'
  color?: string
}>()

const parts = computed(() => {
  const i = props.label.indexOf('_')
  if (i < 0) return { main: props.label, sub: '' }
  return { main: props.label.slice(0, i), sub: props.label.slice(i + 1) }
})
</script>

<template>
  <text
    :x="x"
    :y="y"
    :text-anchor="anchor ?? 'middle'"
    :fill="color ?? '#f3f4f6'"
    class="figure-text"
  >{{ parts.main }}<tspan v-if="parts.sub" dy="4" font-size="10">{{ parts.sub }}</tspan></text>
</template>

<style scoped>
.figure-text {
  font-size: 14px;
  font-weight: 700;
  paint-order: stroke;
  stroke: #1f2937;
  stroke-width: 3px;
  stroke-linejoin: round;
}
</style>
