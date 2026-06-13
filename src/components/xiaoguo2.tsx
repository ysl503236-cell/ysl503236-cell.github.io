import { useEffect, useRef } from 'react'
import './Strands.css'

interface StrandsProps {
  colors?: string[]
  count?: number
  speed?: number
  amplitude?: number
  waviness?: number
  thickness?: number
  glow?: number
  taper?: number
  spread?: number
  intensity?: number
  saturation?: number
  opacity?: number
  scale?: number
  glass?: boolean
  refraction?: number
  dispersion?: number
  glassSize?: number
  hueShift?: number
  style?: React.CSSProperties
  className?: string
}

interface StrandState {
  color: string
  phase: number
  speedMult: number
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return m
    ? { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) }
    : { r: 200, g: 180, b: 255 }
}

const Strands = ({
  colors = ['#c8b4e8', '#675684', '#d2bdf2', '#ebdcff'],
  count = 3,
  speed = 0.5,
  amplitude = 1,
  waviness = 1,
  thickness = 0.7,
  glow = 2.6,
  taper: _taper,
  spread: _spread,
  intensity: _intensity,
  saturation: _saturation,
  opacity = 1,
  scale: _scale,
  glass: _glass,
  refraction: _refraction,
  dispersion: _dispersion,
  glassSize: _glassSize,
  hueShift: _hueShift,
  style,
  className = '',
}: StrandsProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)
  const timeRef = useRef(0)
  const strandsRef = useRef<StrandState[]>([])

  // Suppress intentionally-unused param warnings
  void _taper; void _spread; void _intensity; void _saturation
  void _scale; void _glass; void _refraction; void _dispersion
  void _glassSize; void _hueShift

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const initStrands = () => {
      strandsRef.current = Array.from({ length: count }, (_, i) => ({
        color: colors[i % colors.length],
        phase: (i / count) * Math.PI * 2,
        speedMult: 0.6 + Math.random() * 0.8,
      }))
    }

    const resize = () => {
      canvas.width = container.offsetWidth
      canvas.height = container.offsetHeight
      initStrands()
    }

    const drawStrand = (s: StrandState, t: number) => {
      const W = canvas.width
      const H = canvas.height
      const rgb = hexToRgb(s.color)
      const pts = 10

      ctx.beginPath()
      for (let i = 0; i <= pts; i++) {
        const x = (i / pts) * W
        const y =
          H / 2 +
          Math.sin(t * s.speedMult * speed + s.phase + i * waviness * 0.7) *
            amplitude *
            H *
            0.22 +
          Math.sin(t * s.speedMult * speed * 0.5 + s.phase * 1.3 + i * 0.4) *
            amplitude *
            H *
            0.08
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }

      const lineW = thickness * 3
      const glowR = glow * 10

      ctx.shadowBlur = glowR
      ctx.shadowColor = `rgba(${rgb.r},${rgb.g},${rgb.b},0.8)`
      ctx.strokeStyle = `rgba(${rgb.r},${rgb.g},${rgb.b},${opacity})`
      ctx.lineWidth = lineW
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.stroke()
      ctx.shadowBlur = 0
    }

    const animate = () => {
      timeRef.current += 0.008
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (const s of strandsRef.current) {
        drawStrand(s, timeRef.current)
      }
      rafRef.current = requestAnimationFrame(animate)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(container)
    resize()
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafRef.current)
      ro.disconnect()
    }
  }, [colors, count, speed, amplitude, waviness, thickness, glow, opacity])

  return (
    <div
      ref={containerRef}
      className={`strands-container ${className}`}
      style={{ width: '100%', height: '100%', ...style }}
    >
      <canvas ref={canvasRef} />
    </div>
  )
}

export default Strands
