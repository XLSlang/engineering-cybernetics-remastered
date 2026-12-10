<template>
  <div class="eq" v-html="html"></div>
</template>

<script setup>
import { computed } from 'vue'
import katex from 'katex'
import 'katex/dist/katex.min.css'

const props = defineProps({
  tex: { type: String, required: true },
  tag: { type: String, default: '' }
})

const html = computed(() => {
  return katex.renderToString(props.tex, {
    displayMode: true,
    throwOnError: false,
    strict: false
  })
})
</script>