export function drawFig13(ctx, w, h) {
  const ink = '#1f2328', sub = '#57606a', line = '#d0d7de',
        accent = '#8a5a2b', soft = '#b98a55', red = '#a63a2b'
  const leftOX = 70, rightOX = 380, oy = h / 2
  const ytop = 30, ybot = h - 30, rightMax = w - 40

  ctx.strokeStyle = ink; ctx.fillStyle = ink
  ctx.beginPath()
  ctx.moveTo(leftOX, ytop); ctx.lineTo(leftOX, ybot)
  ctx.moveTo(leftOX, oy); ctx.lineTo(rightOX - 30, oy)
  ctx.stroke()
  ctx.font = "14px 'Noto Sans SC',sans-serif"
  ctx.fillText('f(y)', leftOX - 30, ytop + 6)
  ctx.fillText('y', rightOX - 26, oy + 20)

  const y1 = oy + 48, y2 = oy, y3 = oy - 48
  function fyPx(v) {
    const raw = leftOX + 46 * (v * (v + 1) * (v - 1))
    return Math.max(leftOX - 10, Math.min(rightOX - 40, raw))
  }

  ctx.strokeStyle = accent; ctx.beginPath()
  let first = true
  for (let yy = ybot - 20; yy >= ytop + 20; yy -= 2) {
    const v = (yy - y2) / 48
    if (v < -1.15 || v > 1.15) continue
    const px = fyPx(v)
    if (first) { ctx.moveTo(px, yy); first = false }
    else ctx.lineTo(px, yy)
  }
  ctx.stroke()

  ;[['y₁', y1], ['y₂', y2], ['y₃', y3]].forEach(([label, yy]) => {
    ctx.strokeStyle = line; ctx.setLineDash([4, 4])
    ctx.beginPath(); ctx.moveTo(leftOX, yy); ctx.lineTo(rightMax, yy); ctx.stroke()
    ctx.setLineDash([])
    ctx.fillStyle = sub; ctx.fillText(label, leftOX - 26, yy + 5)
  })

  ctx.strokeStyle = ink; ctx.fillStyle = ink
  ctx.beginPath()
  ctx.moveTo(rightOX, ytop); ctx.lineTo(rightOX, ybot)
  ctx.moveTo(rightOX, oy); ctx.lineTo(rightMax, oy)
  ctx.stroke()
  ctx.beginPath(); ctx.moveTo(rightMax + 6, oy); ctx.lineTo(rightMax - 6, oy - 5); ctx.lineTo(rightMax - 6, oy + 5); ctx.closePath(); ctx.fill()
  ctx.fillText('y', rightOX - 22, ytop + 6)
  ctx.fillText('t', rightMax - 2, oy + 24)

  function traj(startY, targetY, bend) {
    ctx.beginPath()
    for (let i = 0; i <= 60; i++) {
      const s = i / 60
      const px = rightOX + (rightMax - rightOX) * s
      const yy = targetY + (startY - targetY) * Math.exp(-bend * s)
      i === 0 ? ctx.moveTo(px, yy) : ctx.lineTo(px, yy)
    }
    ctx.stroke()
  }

  ctx.strokeStyle = soft; ctx.lineWidth = 1.4
  traj(ybot - 30, y3, 1.8)
  traj(y2 - 34, y3, 2.0)
  traj(y2 + 34, y1, 2.0)
  traj(ytop + 26, y1, 1.8)

  ctx.strokeStyle = red
  traj(y2 - 8, y3, 2.6)
  traj(y2 + 8, y1, 2.6)
}
