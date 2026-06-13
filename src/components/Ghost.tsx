import { useEffect, useRef, useMemo } from 'react'
import type { CSSProperties } from 'react'
import './GhostCursor.css'

interface GhostCursorProps {
  color?: string
  brightness?: number
  edgeIntensity?: number
  trailLength?: number
  inertia?: number
  grainIntensity?: number
  bloomStrength?: number
  bloomRadius?: number
  bloomThreshold?: number
  fadeDelayMs?: number
  fadeDurationMs?: number
  mixBlendMode?: string
  zIndex?: number
  className?: string
  style?: CSSProperties
}

interface TrailPoint {
  x: number
  y: number
}

function hexToRgb(hex: string): [number, number, number] {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return m
    ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)]
    : [180, 150, 207]
}

const GhostCursor = ({
  color = '#B497CF',
  brightness = 2,
  edgeIntensity: _edgeIntensity,
  trailLength = 50,
  inertia = 0.5,
  grainIntensity: _grainIntensity,
  bloomStrength = 0.1,
  bloomRadius = 1,
  bloomThreshold: _bloomThreshold,
  fadeDelayMs = 1000,
  fadeDurationMs = 1500,
  mixBlendMode = 'screen',
  zIndex = 9999,
  className = '',
  style,
}: GhostCursorProps) => {
  void _edgeIntensity; void _grainIntensity; void _bloomThreshold

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)
  const cursorRef = useRef({ x: -9999, y: -9999 })
  const targetRef = useRef({ x: -9999, y: -9999 })
  const trailRef = useRef<TrailPoint[]>([])
  const lastMoveRef = useRef(0)

  const rgb = useMemo(() => hexToRgb(color), [color])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const handleMouse = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY }
      lastMoveRef.current = performance.now()
    }

    const animate = (time: number) => {
      // Lerp cursor toward target
      const lerp = 1 - inertia
      cursorRef.current.x += (targetRef.current.x - cursorRef.current.x) * lerp
      cursorRef.current.y += (targetRef.current.y - cursorRef.current.y) * lerp

      if (cursorRef.current.x > -100) {
        trailRef.current.push({ x: cursorRef.current.x, y: cursorRef.current.y })
        if (trailRef.current.length > trailLength) trailRef.current.shift()
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const timeSinceMove = time - lastMoveRef.current
      let alpha = 1
      if (timeSinceMove > fadeDelayMs) {
        alpha = 1 - Math.min((timeSinceMove - fadeDelayMs) / fadeDurationMs, 1)
      }

      if (alpha <= 0 || trailRef.current.length < 2) {
        if (alpha <= 0) trailRef.current = []
        rafRef.current = requestAnimationFrame(animate)
        return
      }

      const [r, g, b] = rgb
      const n = trailRef.current.length

      for (let i = 1; i < n; i++) {
        const t = i / n
        const pt = trailRef.current[i]
        const prev = trailRef.current[i - 1]
        const segAlpha = Math.min(t * alpha * brightness * bloomStrength * 4, 1)
        const radius = (0.5 + t * 3) * bloomRadius * 6

        const grad = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, radius * 2.5)
        grad.addColorStop(0, `rgba(${r},${g},${b},${segAlpha})`)
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`)

        ctx.save()
        ctx.shadowBlur = radius * 3
        ctx.shadowColor = `rgba(${r},${g},${b},${segAlpha * 0.5})`
        ctx.lineWidth = radius
        ctx.strokeStyle = grad
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(prev.x, prev.y)
        ctx.lineTo(pt.x, pt.y)
        ctx.stroke()
        ctx.restore()
      }

      rafRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouse)
    window.addEventListener('resize', resize)
    resize()
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouse)
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(rafRef.current)
    }
  }, [color, brightness, trailLength, inertia, bloomStrength, bloomRadius, fadeDelayMs, fadeDurationMs, rgb])

  const mergedStyle = useMemo<CSSProperties>(
    () => ({
      position: 'fixed',
      inset: 0,
      pointerEvents: 'none',
      zIndex,
      mixBlendMode: mixBlendMode as CSSProperties['mixBlendMode'],
      ...style,
    }),
    [zIndex, mixBlendMode, style],
  )

  return (
    <div
      className={`ghost-cursor ${className}`}
      style={mergedStyle}
    >
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
    </div>
  )
}

export default GhostCursor
