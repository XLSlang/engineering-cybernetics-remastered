export function drawFig32(ctx, w, h) {
  const ink = '#1f2328', sub = '#57606a', line = '#d0d7de', accent = '#8a5a2b', red = '#a63a2b', blue = '#3a6a8a'
  const ox = 60, oy = h - 50, xmax = w - 40, ytop = 30
  const K = 110

  ctx.strokeStyle = ink; ctx.fillStyle = ink
  ctx.beginPath(); ctx.moveTo(ox, ytop); ctx.lineTo(ox, oy); ctx.lineTo(xmax, oy); ctx.stroke()
  ctx.beginPath(); ctx.moveTo(ox, ytop - 6); ctx.lineTo(ox - 5, ytop + 6); ctx.lineTo(ox + 5, ytop + 6); ctx.closePath(); ctx.fill()
  ctx.beginPath(); ctx.moveTo(xmax + 6, oy); ctx.lineTo(xmax - 6, oy - 5); ctx.lineTo(xmax - 6, oy + 5); ctx.closePath(); ctx.fill()
  ctx.font = "14px 'Noto Sans SC',sans-serif"
  ctx.fillText('y', ox - 18, ytop + 4)
  ctx.fillText('t', xmax - 2, oy + 20)

  // steady line
  ctx.strokeStyle = line; ctx.setLineDash([5, 4])
  ctx.beginPath(); ctx.moveTo(ox, oy - K); ctx.lineTo(xmax - 10, oy - K); ctx.stroke()
  ctx.setLineDash([])
  ctx.fillStyle = sub; ctx.fillText('K', ox - 18, oy - K + 5)

  function plot(fn, color) {
    ctx.strokeStyle = color; ctx.beginPath()
    let started = false
    for (let i = 0; i <= 240; i++) {
      const t = i / 240 * 8
      const yv = fn(t)
      const px = ox + (xmax - ox - 20) * t / 8
      const py = oy - yv * K
      if (!started) { ctx.moveTo(px, py); started = true }
      else ctx.lineTo(px, py)
    }
    ctx.stroke()
  }

  // underdamped zeta=0.25
  plot(t => {
    const z = 0.25, wn = 1.6, wd = wn * Math.sqrt(1 - z * z)
    return 1 - Math.exp(-z * wn * t) * (Math.cos(wd * t) + (z / Math.sqrt(1 - z * z)) * Math.sin(wd * t))
  }, red)

  // critical zeta=1
  plot(t => {
    const wn = 1.6
    return 1 - Math.exp(-wn * t) * (1 + wn * t)
  }, accent)

  // overdamped zeta=1.8
  plot(t => {
    const z = 1.8, wn = 1.6
    const s1 = -wn * (z - Math.sqrt(z * z - 1))
    const s2 = -wn * (z + Math.sqrt(z * z - 1))
    return 1 - (s2 * Math.exp(s1 * t) - s1 * Math.exp(s2 * t)) / (s2 - s1)
  }, blue)

  ctx.font = "13px 'Noto Sans SC',sans-serif"
  ctx.fillStyle = red; ctx.fillText('ζ=0.25', xmax - 150, ytop + 18)
  ctx.fillStyle = accent; ctx.fillText('ζ=1', xmax - 150, ytop + 36)
  ctx.fillStyle = blue; ctx.fillText('ζ=1.8', xmax - 150, ytop + 54)
}
