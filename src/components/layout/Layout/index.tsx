import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Nav from '../Nav'
import Footer from '../Footer'
import GhostCursor from '../../Ghost'

const Layout = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      {/* Global ghost cursor — fixed overlay, pointer-events: none */}
      <GhostCursor
        color="#B497CF"
        brightness={2.5}
        edgeIntensity={0}
        trailLength={55}
        inertia={0.45}
        grainIntensity={0.04}
        bloomStrength={0.12}
        bloomRadius={1}
        bloomThreshold={0.02}
        fadeDelayMs={800}
        fadeDurationMs={1200}
        mixBlendMode="screen"
        zIndex={9999}
      />

      <Nav />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
