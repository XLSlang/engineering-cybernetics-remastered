export function drawFig51(ctx, w, h) {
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
    ctx.fillText(label, x + bw / 2, y + bh / 2 - 2)
    ctx.font = "11px 'Noto Sans SC',sans-serif"
    ctx.fillStyle = sub; ctx.fillText(sublabel, x + bw / 2, y + bh / 2 + 14)
    ctx.font = "14px 'Noto Sans SC',sans-serif"
    ctx.textAlign = 'start'
  }
  function circle(x, y, r) {
    ctx.fillStyle = '#fffdf8'; ctx.strokeStyle = ink
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke()
  }
  // 向量信号斜杠标记
  function vectorMark(x, y) {
    ctx.strokeStyle = ink
    ctx.beginPath(); ctx.moveTo(x - 3, y + 3); ctx.lineTo(x + 3, y - 3); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(x + 1, y + 4); ctx.lineTo(x + 7, y - 2); ctx.stroke()
  }

  const cy = 96
  const jx = 132, jr = 16
  const dx = 198, dw = 96
  const wx = 362, ww = 104
  const tap = 512

  // 输入指令 r(s)
  ctx.fillStyle = ink; ctx.fillText('r(s)', 20, cy - 8)
  ctx.font = "11px 'Noto Sans SC',sans-serif"; ctx.fillStyle = sub
  ctx.fillText('(n 维指令)', 12, cy + 16)
  ctx.font = "14px 'Noto Sans SC',sans-serif"
  arrow(66, cy, jx - jr, cy)
  vectorMark(100, cy)

  // 求和点
  circle(jx, cy, jr)
  ctx.fillStyle = ink
  ctx.fillText('+', jx - 24, cy - 6)
  ctx.fillText('−', jx + 10, cy + 26)

  // 误差 e 送入解耦网络
  arrow(jx + jr, cy, dx, cy)
  ctx.fillStyle = sub; ctx.fillText('e(s)', 156, cy - 8)
  vectorMark(176, cy)

  // 解耦网络 D(s)
  box(dx, cy - 32, dw, 64, 'D(s)', '解耦网络')

  // 解耦后的控制量 u
  arrow(dx + dw, cy, wx, cy)
  ctx.fillStyle = sub; ctx.fillText('u(s)', 312, cy - 8)
  vectorMark(332, cy)

  // 对象 W(s)
  box(wx, cy - 32, ww, 64, 'W(s)', '被控对象')

  // 输出 y
  arrow(wx + ww, cy, tap + 60, cy)
  ctx.fillStyle = ink; ctx.fillText('y(s)', tap + 66, cy - 8)
  ctx.font = "11px 'Noto Sans SC',sans-serif"; ctx.fillStyle = sub
  ctx.fillText('(n 维输出)', tap + 50, cy + 18)
  ctx.font = "14px 'Noto Sans SC',sans-serif"
  ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(tap, cy, 3, 0, Math.PI * 2); ctx.fill()

  // 单位反馈：向下、向左、向上回到求和点
  ctx.strokeStyle = ink
  ctx.beginPath()
  ctx.moveTo(tap, cy); ctx.lineTo(tap, cy + 66); ctx.lineTo(jx, cy + 66); ctx.stroke()
  arrowHead(tap, cy + 46, Math.PI / 2)
  arrow(jx, cy + 66, jx, cy + jr)
  ctx.fillStyle = sub; ctx.fillText('单位反馈 I', dx + 8, cy + 62)

  // 说明文字
  ctx.fillStyle = accent
  ctx.font = "13px 'Noto Sans SC',sans-serif"
  ctx.fillText('取 D(s)=W⁻¹(s)·diag{μᵢ(s)}，使 W(s)D(s) 为对角矩阵，则各通道互不影响', 18, cy + 108)
}
