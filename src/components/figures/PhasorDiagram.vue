<script setup lang="ts">
import { computed } from 'vue'
import type { FigureVector } from '../../circuits'
import FigureText from './FigureText.vue'

// Vector diagram. Data convention: +y points UP (inductive voltage / capacitive current).
const props = defineProps<{ vectors: FigureVector[] }>()

const W = 320
const H = 230
const M = 42

interface Arrow {
  label: string
  color: string
  dashed: boolean
  x1: number
  y1: number
  x2: number
  y2: number
  head: string
  lx: number
  ly: number
}

const arrows = computed<Arrow[]>(() => {
  const vs = props.vectors
  const pts: { x: number; y: number }[] = [{ x: 0, y: 0 }]
  for (const v of vs) {
    const f = v.from ?? { x: 0, y: 0 }
    pts.push(f, { x: f.x + v.x, y: f.y + v.y })
  }
  const minX = Math.min(...pts.map(p => p.x))
  const maxX = Math.max(...pts.map(p => p.x))
  const minY = Math.min(...pts.map(p => p.y))
  const maxY = Math.max(...pts.map(p => p.y))
  const rx = Math.max(maxX - minX, 1e-9)
  const ry = Math.max(maxY - minY, 1e-9)
  const sc = Math.min((W - 2 * M) / rx, (H - 2 * M) / ry)
  const ox = M - minX * sc + (W - 2 * M - rx * sc) / 2
  const oy = H - M + minY * sc - (H - 2 * M - ry * sc) / 2
  const tx = (x: number) => ox + x * sc
  const ty = (y: number) => oy - y * sc

  const cx = pts.reduce((a, p) => a + tx(p.x), 0) / pts.length
  const cy = pts.reduce((a, p) => a + ty(p.y), 0) / pts.length

  return vs.map(v => {
    const f = v.from ?? { x: 0, y: 0 }
    const x1 = tx(f.x), y1 = ty(f.y)
    const x2 = tx(f.x + v.x), y2 = ty(f.y + v.y)
    const len = Math.hypot(x2 - x1, y2 - y1) || 1
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len
    const a = 9, b = 4.5
    const head = [
      [x2, y2],
      [x2 - ux * a + uy * b, y2 - uy * a - ux * b],
      [x2 - ux * a - uy * b, y2 - uy * a + ux * b]
    ].map(p => p.join(',')).join(' ')
    // label next to the middle of the arrow, pushed away from the figure centre
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
    let nx = uy, ny = -ux
    if ((mx - cx) * nx + (my - cy) * ny < 0) { nx = -nx; ny = -ny }
    return {
      label: v.label,
      color: v.color ?? '#f3f4f6',
      dashed: !!v.dashed,
      x1, y1, x2, y2, head,
      lx: mx + nx * 14,
      ly: my + ny * 14 + 5
    }
  })
})
</script>

<template>
  <svg :viewBox="`0 0 ${W} ${H}`" class="w-full max-w-[360px] h-auto" xmlns="http://www.w3.org/2000/svg">
    <g v-for="a in arrows" :key="a.label">
      <line
        :x1="a.x1" :y1="a.y1" :x2="a.x2" :y2="a.y2"
        :stroke="a.color" stroke-width="2.5" stroke-linecap="round"
        :stroke-dasharray="a.dashed ? '6 4' : undefined"
      />
      <polygon :points="a.head" :fill="a.color" />
      <FigureText :x="a.lx" :y="a.ly" :label="a.label" :color="a.color" />
    </g>
  </svg>
</template>
