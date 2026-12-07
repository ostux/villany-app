<script setup lang="ts">
import { computed } from 'vue'
import FigureText from './FigureText.vue'

// Right triangle: base along x, height along y (negative height = drawn downwards)
const props = defineProps<{
  base: number
  height: number
  baseLabel: string
  heightLabel: string
  hypLabel: string
  angleLabel: string
}>()

const W = 300
const H = 190
const down = computed(() => props.height < 0)

// Schematic proportions: the aspect ratio is clamped so very flat / very tall triangles stay readable
const drawn = computed(() => {
  const ratio = Math.min(Math.max(props.base / Math.max(Math.abs(props.height), 1e-9), 0.45), 2.2)
  let h = 105
  let b = ratio * h
  if (b > 190) {
    h = (h * 190) / b
    b = 190
  }
  return { b, h }
})

const sign = computed(() => (down.value ? 1 : -1)) // svg direction of the height
const x0 = 45
const y0 = computed(() => (down.value ? 45 : H - 45))
const pb = computed(() => ({ x: x0 + drawn.value.b, y: y0.value }))
const pc = computed(() => ({ x: pb.value.x, y: y0.value + sign.value * drawn.value.h }))

const arcPath = computed(() => {
  const r = 28
  const ang = Math.atan2(pc.value.y - y0.value, pc.value.x - x0)
  const ex = x0 + r * Math.cos(ang)
  const ey = y0.value + r * Math.sin(ang)
  const sweep = down.value ? 1 : 0
  return `M ${x0 + r},${y0.value} A ${r} ${r} 0 0 ${sweep} ${ex},${ey}`
})

const angleLabelPos = computed(() => {
  const ang = Math.atan2(pc.value.y - y0.value, pc.value.x - x0) / 2
  const r = 40
  return { x: x0 + r * Math.cos(ang), y: y0.value + r * Math.sin(ang) + 5 }
})
</script>

<template>
  <svg :viewBox="`0 0 ${W} ${H}`" class="w-full max-w-[320px] h-auto" xmlns="http://www.w3.org/2000/svg">
    <polygon
      :points="`${x0},${y0} ${pb.x},${pb.y} ${pc.x},${pc.y}`"
      fill="rgba(251,191,36,0.08)"
      stroke="#f3f4f6"
      stroke-width="2"
      stroke-linejoin="round"
    />
    <!-- right angle marker -->
    <path
      :d="`M ${pb.x - 10},${pb.y} L ${pb.x - 10},${pb.y + sign * 10} L ${pb.x},${pb.y + sign * 10}`"
      fill="none"
      stroke="#9ca3af"
      stroke-width="1.5"
    />
    <path :d="arcPath" fill="none" stroke="#fbbf24" stroke-width="1.5" />
    <FigureText :x="angleLabelPos.x" :y="angleLabelPos.y" :label="angleLabel" color="#fbbf24" />
    <FigureText :x="(x0 + pb.x) / 2" :y="y0 + (down ? -10 : 20)" :label="baseLabel" color="#fbbf24" />
    <FigureText :x="pb.x + 16" :y="(pb.y + pc.y) / 2 + 5" :label="heightLabel" :color="down ? '#f87171' : '#60a5fa'" anchor="start" />
    <FigureText
      :x="(x0 + pc.x) / 2 - 8"
      :y="(y0 + pc.y) / 2 + (down ? 18 : -8)"
      :label="hypLabel"
      color="#34d399"
      anchor="end"
    />
  </svg>
</template>
