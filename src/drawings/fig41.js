export function drawFig41(ctx, w, h) {
  const ink = '#1f2328', sub = '#57606a', line = '#d0d7de', accent = '#8a5a2b'
  ctx.strokeStyle = ink; ctx.fillStyle = ink
  ctx.lineWidth = 1.6
  ctx.font = "14px 'Noto Sans SC',sans-serif"

  function arrow(x1, y1, x2, y2) {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke()
    const a = Math.atan2(y2 - y1, x2 - x1)
    ctx.beginPath(); ctx.moveTo(x2, y2)
    ctx.lineTo(x2 - 8 * Math.cos(a - 0.4), y2 - 8 * Math.sin(a - 0.4))
    ctx.lineTo(x2 - 8 * Math.cos(a + 0.4), y2 - 8 * Math.sin(a + 0.4))
    ctx.closePath(); ctx.fill()
  }
  function box(x, y, bw, bh, label) {
    ctx.fillStyle = '#fffdf8'; ctx.strokeStyle = ink
    ctx.fillRect(x, y, bw, bh); ctx.strokeRect(x, y, bw, bh)
    ctx.fillStyle = ink; ctx.fillText(label, x + bw / 2 - 14, y + bh / 2 + 5)
  }
  function circle(x, y, r) {
    ctx.fillStyle = '#fffdf8'; ctx.strokeStyle = ink
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke()
  }

  const cy = 70
  // input
  ctx.fillStyle = ink; ctx.fillText('R(s)', 20, cy - 8)
  arrow(50, cy, 95, cy)
  // comparator
  circle(110, cy, 15)
  ctx.fillStyle = ink; ctx.fillText('+', 94, cy - 10)
  ctx.fillText('−', 100, cy + 18)
  // to G
  arrow(125, cy, 175, cy)
  ctx.fillStyle = sub; ctx.fillText('E(s)', 138, cy - 8)
  // G box
  box(175, cy - 25, 80, 50, 'G(s)')
  // output
  arrow(255, cy, 360, cy)
  ctx.fillStyle = ink; ctx.fillText('Y(s)', 370, cy - 8)
  arrow(360, cy, 430, cy)
  // tap
  ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(320, cy, 3, 0, Math.PI * 2); ctx.fill()
  // feedback down
  ctx.strokeStyle = ink
  ctx.beginPath(); ctx.moveTo(320, cy); ctx.lineTo(320, cy + 60); ctx.lineTo(110, cy + 60); ctx.lineTo(110, cy + 15); ctx.stroke()
  // arrow up at comparator
  arrow(110, cy + 35, 110, cy + 16)
  // H box
  box(175, cy + 35, 80, 50, 'H(s)')
  ctx.fillStyle = sub; ctx.fillText('反馈', 270, cy + 56)
}
