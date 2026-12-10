export function drawFig12(ctx, w, h) {
  const ink = '#1f2328', sub = '#57606a', line = '#d0d7de',
        accent = '#8a5a2b', red = '#a63a2b'
  const ox = 60, oy = h / 2, xmax = w - 40, ytop = 30, ybot = h - 30
  const u1 = ox + (xmax - ox) * 0.28
  const u2 = ox + (xmax - ox) * 0.66

  ctx.fillStyle = 'rgba(166,58,43,0.08)'
  ctx.fillRect(u1, ytop, u2 - u1, ybot - ytop)

  ctx.strokeStyle = ink; ctx.fillStyle = ink
  ctx.beginPath()
  ctx.moveTo(ox, ytop); ctx.lineTo(ox, ybot)
  ctx.moveTo(ox, oy); ctx.lineTo(xmax, oy)
  ctx.stroke()
  ctx.beginPath(); ctx.moveTo(xmax + 6, oy); ctx.lineTo(xmax - 6, oy - 5); ctx.lineTo(xmax - 6, oy + 5); ctx.closePath(); ctx.fill()
  ctx.font = "15px 'Noto Sans SC',sans-serif"
  ctx.fillText('k', ox - 24, ytop + 6)
  ctx.fillText('u', xmax - 2, oy + 24)

  function kOfU(u) {
    const mid = (u1 + u2) / 2
    if (u <= u1) return -70 * (1 - (u - ox) / (u1 - ox))
    if (u <= mid) {
      const s = (u - u1) / (mid - u1)
      return 66 * (s * s * (3 - 2 * s))
    }
    if (u <= u2) {
      const s = (u - mid) / (u2 - mid)
      return 66 * (1 - s * s * (3 - 2 * s))
    }
    return -64 * ((u - u2) / (xmax - u2))
  }

  ctx.strokeStyle = accent; ctx.beginPath()
  const steps = 120
  for (let i = 0; i <= steps; i++) {
    const u = ox + (xmax - ox) * i / steps
    const py = oy + kOfU(u)
    i === 0 ? ctx.moveTo(u, py) : ctx.lineTo(u, py)
  }
  ctx.stroke()

  ctx.strokeStyle = line; ctx.setLineDash([4, 4])
  ctx.beginPath(); ctx.moveTo(u1, ytop); ctx.lineTo(u1, ybot); ctx.stroke()
  ctx.beginPath(); ctx.moveTo(u2, ytop); ctx.lineTo(u2, ybot); ctx.stroke()
  ctx.setLineDash([])
  ctx.fillStyle = sub
  ctx.fillText('u₁', u1 - 10, ybot + 16)
  ctx.fillText('u₂', u2 - 10, ybot + 16)
  ctx.fillStyle = red
  ctx.fillText('不稳定区域', (u1 + u2) / 2 - 34, ytop + 30)
}
