export function drawFig31(ctx, w, h) {
  const ink = '#1f2328', sub = '#57606a', line = '#d0d7de', accent = '#8a5a2b', red = '#a63a2b'
  const ox = 60, oy = h - 50, xmax = w - 40, ytop = 30
  const y0 = 90, Km = 120

  ctx.strokeStyle = ink; ctx.fillStyle = ink
  ctx.beginPath(); ctx.moveTo(ox, ytop); ctx.lineTo(ox, oy); ctx.lineTo(xmax, oy); ctx.stroke()
  ctx.beginPath(); ctx.moveTo(ox, ytop - 6); ctx.lineTo(ox - 5, ytop + 6); ctx.lineTo(ox + 5, ytop + 6); ctx.closePath(); ctx.fill()
  ctx.beginPath(); ctx.moveTo(xmax + 6, oy); ctx.lineTo(xmax - 6, oy - 5); ctx.lineTo(xmax - 6, oy + 5); ctx.closePath(); ctx.fill()
  ctx.font = "14px 'Noto Sans SC',sans-serif"
  ctx.fillText('y', ox - 18, ytop + 4)
  ctx.fillText('t', xmax - 2, oy + 20)

  // steady value line
  ctx.strokeStyle = line; ctx.setLineDash([5, 4])
  ctx.beginPath(); ctx.moveTo(ox, oy - Km); ctx.lineTo(xmax - 10, oy - Km); ctx.stroke()
  ctx.setLineDash([])
  ctx.fillStyle = sub; ctx.fillText('Kxₘ', ox - 36, oy - Km + 5)

  // y_c
  ctx.strokeStyle = red; ctx.beginPath()
  for (let i = 0; i <= 120; i++) {
    const t = i / 120 * 4
    const yv = y0 * Math.exp(-t)
    const px = ox + (xmax - ox - 20) * t / 4
    const py = oy - yv
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)
  }
  ctx.stroke()
  ctx.fillStyle = red; ctx.fillText('y_c(t)', ox + 30, oy - y0 + 30)

  // y_i
  ctx.strokeStyle = accent; ctx.beginPath()
  for (let i = 0; i <= 120; i++) {
    const t = i / 120 * 4
    const yv = Km * (1 - Math.exp(-t))
    const px = ox + (xmax - ox - 20) * t / 4
    const py = oy - yv
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)
  }
  ctx.stroke()
  ctx.fillStyle = accent; ctx.fillText('y_i(t)', xmax - 120, oy - Km + 28)

  // tau marker
  const tauX = ox + (xmax - ox - 20) * 1 / 4
  const tauY = oy - Km * (1 - Math.exp(-1))
  ctx.strokeStyle = sub; ctx.setLineDash([3, 3])
  ctx.beginPath(); ctx.moveTo(tauX, oy); ctx.lineTo(tauX, tauY); ctx.lineTo(ox, tauY); ctx.stroke()
  ctx.setLineDash([])
  ctx.fillStyle = sub; ctx.fillText('τ', tauX - 4, oy + 18)
  ctx.fillText('0.632Kxₘ', ox + 4, tauY - 6)
  ctx.fillStyle = ink
  ctx.beginPath(); ctx.arc(tauX, tauY, 2.5, 0, Math.PI * 2); ctx.fill()
}
