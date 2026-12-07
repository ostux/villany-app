<script setup lang="ts">
import type { CircuitFigure } from '../../circuits'
import ImpedanceTriangle from './ImpedanceTriangle.vue'
import PhasorDiagram from './PhasorDiagram.vue'
import WaveformPlot from './WaveformPlot.vue'

defineProps<{ figure: CircuitFigure }>()
</script>

<template>
  <div class="bg-gray-800 border border-gray-700 rounded-lg p-3 flex flex-col items-center">
    <h4 class="m-0 mb-2 text-base font-semibold text-gray-300">{{ figure.title }}</h4>
    <ImpedanceTriangle v-if="figure.kind === 'triangle' && figure.triangle" v-bind="figure.triangle" />
    <PhasorDiagram v-else-if="figure.kind === 'phasor' && figure.phasor" :vectors="figure.phasor.vectors" />
    <WaveformPlot v-else-if="figure.kind === 'waveform' && figure.waveform" v-bind="figure.waveform" />
  </div>
</template>
