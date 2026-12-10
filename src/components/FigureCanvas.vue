<template>
  <figure>
    <canvas ref="canvasRef" :width="width" :height="height"></canvas>
    <figcaption v-html="caption"></figcaption>
  </figure>
</template>

<script setup>
import { ref } from 'vue'
import { useCanvas } from '../composables/useCanvas'

const props = defineProps({
  width: { type: Number, default: 460 },
  height: { type: Number, default: 260 },
  caption: { type: String, default: '' },
  draw: { type: Function, required: true }
})

const canvasRef = ref(null)
useCanvas(canvasRef, props.draw)
</script>
