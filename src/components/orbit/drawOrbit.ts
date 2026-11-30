// Plano lógico del dibujo. El lienzo escala con el contenedor y la densidad de pantalla.
const width = 620
const height = 486
const cx = 310
const cy = 237
const radius = 137
const tau = Math.PI * 2
export type OrbitView = 'mesh' | 'meridians' | 'stars'

function noise(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return value - Math.floor(value)
}

function ringPoint(angle: number, major: number, minor: number, tilt: number) {
  const x = major * Math.cos(angle)
  const y = minor * Math.sin(angle)
  return [cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt)] as const
}

function ring(ctx: CanvasRenderingContext2D, major: number, minor: number, tilt: number, start: number, end: number) {
  ctx.beginPath()
  ctx.ellipse(cx, cy, major, minor, tilt, start, end)
  ctx.stroke()
}

function drawSky(ctx: CanvasRenderingContext2D) {
  for (let index = 0; index < 230; index++) {
    const x = noise(index * 2) * width
    const y = noise(index * 2 + 1) * height
    const power = noise(index + 1000)
    ctx.fillStyle = 'rgba(169,182,238,' + (0.15 + power * 0.52) + ')'
    const size = 0.45 + power * power * 1.2
    ctx.fillRect(x, y, size, size)
    if (power > 0.977) {
      ctx.fillRect(x - 2.1, y + 0.5, 5.5, 0.65)
      ctx.fillRect(x + 0.5, y - 2.1, 0.65, 5.5)
    }
  }
  const haze = ctx.createRadialGradient(cx - 12, cy + 4, 70, cx, cy, 244)
  haze.addColorStop(0, 'rgba(89,55,188,.20)')
  haze.addColorStop(0.55, 'rgba(73,65,191,.10)')
  haze.addColorStop(1, 'rgba(54,60,170,0)')
  ctx.fillStyle = haze
  ctx.fillRect(0, 0, width, height)
}

function drawRings(ctx: CanvasRenderingContext2D, front: boolean) {
  const start = front ? 0 : Math.PI
  const end = start + Math.PI
  const spectrum = ctx.createLinearGradient(71, 323, 540, 118)
  spectrum.addColorStop(0, '#9888e6')
  spectrum.addColorStop(0.3, '#c3aaff')
  spectrum.addColorStop(0.6, '#8f9bff')
  spectrum.addColorStop(1, '#68b9ed')
  ctx.save()
  ctx.strokeStyle = spectrum
  for (const [major, minor, thickness, opacity] of [
    [245, 66, 0.65, 0.63], [237, 60, 1.05, 0.88], [232, 58, 0.65, 0.40], [211, 53, 0.55, 0.49],
  ] as const) {
    ctx.lineWidth = thickness
    ctx.globalAlpha = opacity
    ring(ctx, major, minor, -0.397, start, end)
  }
  ctx.setLineDash([0.8, 4])
  ctx.lineWidth = 1
  ctx.globalAlpha = 0.46
  ring(ctx, 251, 70, -0.397, start, end)
  ctx.setLineDash([])
  ctx.globalAlpha = 0.48
  ctx.lineWidth = 0.65
  ring(ctx, 187, 101, 0.72, start, end)
  ctx.strokeStyle = '#83a6ed'
  ctx.globalAlpha = 0.32
  ring(ctx, 172, 90, -1.14, start, end)
  for (const [angle, major, minor, tilt, size, color] of [
    [2.87, 237, 60, -0.397, 3.4, '#cab3ff'],
    [5.91, 245, 66, -0.397, 3.1, '#91e1ff'],
    [0.24, 187, 101, 0.72, 2.1, '#99bbff'],
    [4.46, 172, 90, -1.14, 1.7, '#baabff'],
  ] as const) {
    if ((angle < Math.PI) !== front) continue
    const [x, y] = ringPoint(angle, major, minor, tilt)
    ctx.globalAlpha = 1
    const glow = ctx.createRadialGradient(x, y, 0, x, y, size * 4.8)
    glow.addColorStop(0, color)
    glow.addColorStop(0.22, color + '99')
    glow.addColorStop(1, color + '00')
    ctx.fillStyle = glow
    ctx.fillRect(x - size * 5, y - size * 5, size * 10, size * 10)
    ctx.fillStyle = '#e6edff'
    ctx.beginPath()
    ctx.arc(x, y, size * 0.73, 0, tau)
    ctx.fill()
  }
  ctx.restore()
}

function surface(latitude: number, longitude: number, wave: boolean) {
  const displacement = wave ? 0.076 * Math.sin(3 * longitude + 2 * latitude) + 0.044 * Math.sin(5 * latitude - 2 * longitude) + 0.024 * Math.sin(6 * longitude - 3 * latitude) : 0
  const lat = latitude + displacement * Math.cos(latitude)
  const x = Math.cos(lat) * Math.cos(longitude)
  const y = Math.sin(lat)
  const z = Math.cos(lat) * Math.sin(longitude)
  const north = y * 0.970 - z * 0.243
  return { x: x * 0.94 - north * 0.341, y: x * 0.341 + north * 0.94, z: y * 0.243 + z * 0.970 }
}

function drawSphere(ctx: CanvasRenderingContext2D, view: OrbitView) {
  const base = ctx.createRadialGradient(cx - 75, cy - 53, 2, cx + 10, cy + 2, radius * 1.13)
  base.addColorStop(0, '#30315e')
  base.addColorStop(0.41, '#1e2149')
  base.addColorStop(0.78, '#10172e')
  base.addColorStop(1, '#131931')
  ctx.fillStyle = base
  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, tau)
  ctx.fill()
  const rows = view === 'stars' ? 56 : 114
  for (let row = 1; row < rows; row++) {
    const latitude = (row / rows - 0.5) * Math.PI
    const columns = Math.max(12, Math.round(350 * Math.cos(latitude)))
    for (let col = 0; col < columns; col++) {
      const grain = noise(row * 523 + col)
      if (view === 'stars' && grain < 0.54) continue
      if (view === 'meridians' && col % 5 !== 0 && row % 6 !== 0) continue
      const longitude = ((col + (row % 2) * 0.22) / columns) * tau
      const point = surface(latitude, longitude, view === 'mesh')
      if (point.z < 0) continue
      const light = Math.max(0, -0.53 * point.x + 0.55 * point.y + 0.48 * point.z)
      const ridge = (1 + Math.sin(latitude * 14 + longitude * 2.1 + 1.35 * Math.sin(3 * longitude))) / 2
      const rim = (1 - point.z) ** 3
      const intensity = Math.min(1, 0.07 + light * 0.35 + ridge ** 2 * 0.32 + rim * 0.29 + grain * 0.14)
      const blueSide = (point.x + 1) / 2
      const r = Math.round(85 + 103 * (1 - blueSide) + 39 * intensity)
      const g = Math.round(81 + 77 * blueSide + 46 * intensity)
      const b = Math.round(217 + 38 * intensity)
      ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + intensity + ')'
      const size = view === 'stars' ? 0.65 + grain * 1.15 : 0.56 + intensity * 0.88
      ctx.fillRect(cx + radius * point.x, cy - radius * point.y, size, size * 0.87)
    }
  }
  ctx.lineWidth = 0.75
  ctx.strokeStyle = 'rgba(164,163,255,.37)'
  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, tau)
  ctx.stroke()
}

export function drawOrbit(canvas: HTMLCanvasElement, view: OrbitView, displayWidth: number) {
  const ctx = canvas.getContext('2d')
  if (!ctx || displayWidth === 0) return
  const pixels = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(displayWidth * pixels)
  canvas.height = Math.round(canvas.width * height / width)
  ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0)
  drawSky(ctx)
  drawRings(ctx, false)
  drawSphere(ctx, view)
  drawRings(ctx, true)
}
