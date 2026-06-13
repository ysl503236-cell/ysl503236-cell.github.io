import { useEffect, useRef } from 'react'
import './Lightfall.css'

interface LightfallProps {
  colors?: string[]
  backgroundColor?: string
  speed?: number
  streakCount?: number
  streakWidth?: number
  streakLength?: number
  glow?: number
  density?: number
  twinkle?: number
  zoom?: number
  backgroundGlow?: number
  opacity?: number
  mouseInteraction?: boolean
  mouseStrength?: number
  mouseRadius?: number
  color1?: string
  color2?: string
  color3?: string
  style?: React.CSSProperties
  className?: string
}

interface Streak {
  x: number
  y: number
  speed: number
  length: number
  width: number
  colorIdx: number
  opacity: number
  twinklePhase: number
  twinkleSpeed: number
}

function hexToRgb(hex: string): [number, number, number] {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return m
    ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)]
    : [200, 180, 255]
}

const Lightfall = ({
  colors = ['#d2bdf2', '#c8b4e8', '#ebdcff'],
  backgroundColor = '#0f0a1e',
  speed = 0.5,
  streakCount = 40,
  streakWidth = 1,
  streakLength = 1,
  glow = 1,
  density = 0.6,
  twinkle = 1,
  zoom: _zoom,
  backgroundGlow: _backgroundGlow,
  opacity = 1,
  mouseInteraction = false,
  mouseStrength = 0.5,
  mouseRadius = 1,
  color1: _color1,
  color2: _color2,
  color3: _color3,
  style,
  className = '',
}: LightfallProps) => {
  void _zoom; void _backgroundGlow; void _color1; void _color2; void _color3

  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)
  const streaksRef = useRef<Streak[]>([])
  const mouseRef = useRef({ x: -9999, y: -9999 })
  const lastTimeRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const makeStreak = (W: number, H: number, fresh: boolean): Streak => ({
      x: Math.random() * W,
      y: fresh ? Math.random() * H : -Math.random() * H * 0.5,
      speed: (0.8 + Math.random() * 1.4) * speed * 80,
      length: (20 + Math.random() * 100) * streakLength,
      width: (0.5 + Math.random() * 1.5) * streakWidth,
      colorIdx: Math.floor(Math.random() * colors.length),
      opacity: (0.3 + Math.random() * 0.7) * opacity,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: (0.5 + Math.random() * 2.5) * twinkle,
    })

    const resize = () => {
      canvas.width = container.offsetWidth
      canvas.height = container.offsetHeight
      const n = Math.max(5, Math.floor(density * streakCount))
      streaksRef.current = Array.from({ length: n }, () =>
        makeStreak(canvas.width, canvas.height, true),
      )
    }

    const animate = (time: number) => {
      const dt = Math.min((time - lastTimeRef.current) / 1000, 0.05)
      lastTimeRef.current = time

      ctx.fillStyle = backgroundColor
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      for (const s of streaksRef.current) {
        s.y += s.speed * dt
        s.twinklePhase += s.twinkleSpeed * dt
        const twinkleMod = twinkle > 0 ? 0.7 + 0.3 * Math.sin(s.twinklePhase) : 1

        if (mouseInteraction && mouseRef.current.x > 0) {
          const dx = s.x - mouseRef.current.x
          const dy = s.y - mouseRef.current.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const r = mouseRadius * 100
          if (dist < r && dist > 0) {
            s.x += (dx / dist) * mouseStrength * 2 * (1 - dist / r)
          }
        }

        if (s.y - s.length > canvas.height) {
          const fresh = makeStreak(canvas.width, canvas.height, false)
          Object.assign(s, fresh)
        }

        const [r, g, b] = hexToRgb(colors[s.colorIdx])
        const a = s.opacity * twinkleMod

        const grad = ctx.createLinearGradient(s.x, s.y - s.length, s.x, s.y)
        grad.addColorStop(0, `rgba(${r},${g},${b},0)`)
        grad.addColorStop(1, `rgba(${r},${g},${b},${Math.min(a, 1)})`)

        ctx.save()
        ctx.shadowBlur = glow * 10
        ctx.shadowColor = `rgba(${r},${g},${b},${Math.min(a * 0.6, 1)})`
        ctx.strokeStyle = grad
        ctx.lineWidth = s.width
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(s.x, s.y - s.length)
        ctx.lineTo(s.x, s.y)
        ctx.stroke()
        ctx.restore()
      }

      rafRef.current = requestAnimationFrame(animate)
    }

    const handleMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }

    const ro = new ResizeObserver(resize)
    ro.observe(container)
    resize()
    rafRef.current = requestAnimationFrame(animate)

    if (mouseInteraction) window.addEventListener('mousemove', handleMouse)

    return () => {
      cancelAnimationFrame(rafRef.current)
      ro.disconnect()
      if (mouseInteraction) window.removeEventListener('mousemove', handleMouse)
    }
  }, [
    colors,
    backgroundColor,
    speed,
    streakCount,
    streakWidth,
    streakLength,
    glow,
    density,
    twinkle,
    opacity,
    mouseInteraction,
    mouseStrength,
    mouseRadius,
  ])

  return (
    <div
      ref={containerRef}
      className={`lightfall-container ${className}`}
      style={{ width: '100%', height: '100%', ...style }}
    >
      <canvas ref={canvasRef} />
    </div>
  )
}

export default Lightfall
