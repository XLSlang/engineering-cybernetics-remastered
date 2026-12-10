import { onMounted, nextTick } from 'vue'

export function useCanvas(refEl, drawFn) {
  onMounted(() => {
    nextTick(() => {
      const canvas = refEl.value
      if (!canvas) return
      const dpr = window.devicePixelRatio || 1
      const w = canvas.width, h = canvas.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      const ctx = canvas.getContext('2d')
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.lineWidth = 1.6
      drawFn(ctx, w, h)
    })
  })
}
