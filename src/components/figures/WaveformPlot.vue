<script setup lang="ts">
import { computed } from 'vue'
import FigureText from './FigureText.vue'

// Two sine waves over one period; shiftDeg > 0: second wave leads, < 0: second wave lags
const props = defineProps<{ shiftDeg: number; firstLabel: string; secondLabel: string }>()

const W = 320
const H = 170
const left = 24
const right = W - 12
const mid = 85
const amp = 48

function wavePath(shiftDeg: number): string {
  const steps = 120
  const pts: string[] = []
  for (let i = 0; i <= steps; i++) {
    const deg = (i / steps) * 360
    const x = left + (i / steps) * (right - left)
    const y = mid - amp * Math.sin(((deg + shiftDeg) * Math.PI) / 180)
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return pts.join(' ')
}

const first = computed(() => wavePath(0))
const second = computed(() => wavePath(props.shiftDeg))
const shiftText = computed(() => {
  const a = Math.abs(props.shiftDeg).toFixed(1).replace('.', ',')
  const verb = props.shiftDeg > 0 ? 'siet' : 'késik'
  return `${props.secondLabel} ${verb} ${props.firstLabel}-hoz képest: ${a}°`
})
</script>

<template>
  <svg :viewBox="`0 0 ${W} ${H}`" class="w-full max-w-[360px] h-auto" xmlns="http://www.w3.org/2000/svg">
    <line :x1="left" :y1="mid" :x2="right" :y2="mid" stroke="#6b7280" stroke-width="1" />
    <line :x1="left" :y1="mid - amp - 10" :x2="left" :y2="mid + amp + 10" stroke="#6b7280" stroke-width="1" />
    <path :d="first" fill="none" stroke="#fbbf24" stroke-width="2.5" />
    <path :d="second" fill="none" stroke="#60a5fa" stroke-width="2.5" />
    <FigureText :x="left + 6" :y="mid - amp - 12" :label="firstLabel" color="#fbbf24" anchor="start" />
    <FigureText :x="left + 26" :y="mid - amp - 12" :label="secondLabel" color="#60a5fa" anchor="start" />
    <text :x="W / 2" :y="H - 8" text-anchor="middle" fill="#9ca3af" font-size="12">{{ shiftText }}</text>
  </svg>
</template>
