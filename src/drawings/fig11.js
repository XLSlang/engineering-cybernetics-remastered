export function drawFig11(ctx, w, h) {
  const ink = '#1f2328', sub = '#57606a', line = '#d0d7de',
        accent = '#8a5a2b', red = '#a63a2b'
  const ox = 56, oy = h - 46, xmax = w - 36, ytop = 24

  ctx.strokeStyle = ink; ctx.fillStyle = ink
  ctx.beginPath()
  ctx.moveTo(ox, ytop); ctx.lineTo(ox, oy); ctx.lineTo(xmax, oy)
  ctx.stroke()
  ctx.beginPath(); ctx.moveTo(ox, ytop - 6); ctx.lineTo(ox - 5, ytop + 6); ctx.lineTo(ox + 5, ytop + 6); ctx.closePath(); ctx.fill()
  ctx.beginPath(); ctx.moveTo(xmax + 6, oy); ctx.lineTo(xmax - 6, oy - 5); ctx.lineTo(xmax - 6, oy + 5); ctx.closePath(); ctx.fill()
  ctx.font = "15px 'Noto Sans SC',sans-serif"
  ctx.fillText('y', ox - 22, ytop + 2)
  ctx.fillText('t', xmax - 2, oy + 24)

  const y0 = 120
  ctx.strokeStyle = line; ctx.setLineDash([4, 4])
  ctx.beginPath(); ctx.moveTo(ox, oy - y0); ctx.lineTo(ox + 10, oy - y0); ctx.stroke()
  ctx.setLineDash([])
  ctx.fillStyle = sub; ctx.fillText('y₀', ox - 26, oy - y0 + 5)

  ctx.strokeStyle = accent; ctx.beginPath()
  for (let i = 0; i <= 100; i++) {
    const t = i / 100 * 4
    const yv = y0 * Math.exp(-t)
    const px = ox + (xmax - ox) * t / 4
    const py = oy - yv
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)
  }
  ctx.stroke()
  ctx.fillStyle = accent; ctx.fillText('k>0', xmax - 90, oy - y0 + 40)

  ctx.strokeStyle = red; ctx.beginPath()
  let started = false
  for (let i = 0; i <= 100; i++) {
    const t = i / 100 * 1.6
    const yv = y0 * Math.exp(t * 1.35)
    const py = oy - yv
    if (py < ytop) break
    const px = ox + (xmax - ox) * t / 1.6
    if (!started) { ctx.moveTo(px, py); started = true }
    else ctx.lineTo(px, py)
  }
  ctx.stroke()
  ctx.fillStyle = red; ctx.fillText('k<0', xmax - 90, ytop + 30)
}
