export function drawFig41(ctx, w, h) {
  const ink = '#1f2328', sub = '#57606a', line = '#d0d7de', accent = '#8a5a2b'
  ctx.strokeStyle = ink; ctx.fillStyle = ink
  ctx.lineWidth = 1.6
  ctx.font = "14px 'Noto Sans SC',sans-serif"

  function arrowHead(x, y, a) {
    ctx.fillStyle = ink
    ctx.beginPath(); ctx.moveTo(x, y)
    ctx.lineTo(x - 9 * Math.cos(a - 0.4), y - 9 * Math.sin(a - 0.4))
    ctx.lineTo(x - 9 * Math.cos(a + 0.4), y - 9 * Math.sin(a + 0.4))
    ctx.closePath(); ctx.fill()
  }
  function arrow(x1, y1, x2, y2) {
    ctx.strokeStyle = ink
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke()
    arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1))
  }
  function box(x, y, bw, bh, label, sublabel) {
    ctx.fillStyle = '#fffdf8'; ctx.strokeStyle = ink
    ctx.fillRect(x, y, bw, bh); ctx.strokeRect(x, y, bw, bh)
    ctx.textAlign = 'center'
    ctx.fillStyle = ink
    if (sublabel) {
      ctx.fillText(label, x + bw / 2, y + bh / 2 - 2)
      ctx.font = "11px 'Noto Sans SC',sans-serif"
      ctx.fillStyle = sub; ctx.fillText(sublabel, x + bw / 2, y + bh / 2 + 14)
      ctx.font = "14px 'Noto Sans SC',sans-serif"
    } else {
      ctx.fillText(label, x + bw / 2, y + bh / 2 + 5)
    }
    ctx.textAlign = 'start'
  }
  function circle(x, y, r) {
    ctx.fillStyle = '#fffdf8'; ctx.strokeStyle = ink
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke()
  }

  const cy = 70
  const jx = 112, jr = 16
  const tap = 344

  // 输入 R(s)
  ctx.fillStyle = ink; ctx.fillText('R(s)', 20, cy - 8)
  arrow(50, cy, jx - jr, cy)

  // 求和点
  circle(jx, cy, jr)
  ctx.fillStyle = ink
  ctx.fillText('+', jx - 24, cy - 6)
  ctx.fillText('−', jx + 10, cy + 26)

  // 误差 E(s) 送入对象
  arrow(jx + jr, cy, 176, cy)
  ctx.fillStyle = sub; ctx.fillText('E(s)', 140, cy - 8)

  // 对象 G(s)
  box(176, cy - 26, 84, 52, 'G(s)', '对象')

  // 前向输出：到引出点，再送到输出端
  arrow(260, cy, tap, cy)
  ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(tap, cy, 3, 0, Math.PI * 2); ctx.fill()
  arrow(tap, cy, 444, cy)
  ctx.fillStyle = ink; ctx.fillText('Y(s)', 452, cy - 8)

  // 反馈回路：由引出点向下、向左、再向上回到求和点
  ctx.strokeStyle = ink
  ctx.beginPath()
  ctx.moveTo(tap, cy); ctx.lineTo(tap, cy + 64); ctx.lineTo(jx, cy + 64); ctx.stroke()
  arrowHead(tap, cy + 44, Math.PI / 2)   // 引出后向下
  arrow(jx, cy + 64, jx, cy + jr)        // 向上进入求和点

  // 反馈环节 H(s)
  box(190, cy + 38, 84, 52, 'H(s)', '反馈')
}
