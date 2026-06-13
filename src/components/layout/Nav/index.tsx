import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { cn } from '../../../utils'

const NAV_LINKS = [
  { to: '/', zh: '首页', en: 'Home', end: true },
  { to: '/about', zh: '关于我', en: 'About' },
  { to: '/work', zh: '工作经历', en: 'Work' },
  { to: '/projects', zh: '项目案例', en: 'Projects' },
  { to: '/vibe-coding', zh: 'Vibe 作品集', en: 'Vibe Coding' },
]

const Nav = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 w-full z-50 bg-primary-container/50 backdrop-blur-md transition-all duration-300',
        scrolled && 'shadow-sm'
      )}
    >
      <nav className={cn(
        'flex justify-between items-center max-w-container-grid mx-auto px-margin-mobile md:px-gutter transition-all duration-300',
        scrolled ? 'py-3' : 'py-6'
      )}>
        {/* Logo */}
        <NavLink to="/" className="group flex flex-col leading-tight">
          <span className="text-headline-md font-semibold text-on-surface group-hover:text-primary transition-colors">
            Celine Yi
          </span>
          <span className="text-[10px] tracking-[0.12em] text-secondary uppercase">
            Product Manager
          </span>
        </NavLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center leading-tight transition-colors group',
                  isActive ? 'text-on-surface' : 'text-on-surface-variant hover:text-primary'
                )
              }
            >
              {({ isActive }) => (
                <span className={cn(
                  'text-[14px] font-[500]',
                  isActive && 'border-b-2 border-primary pb-0.5'
                )}>
                  {link.en}
                </span>
              )}
            </NavLink>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-on-surface"
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined">
            {menuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden bg-primary-container/50 border-t border-primary-container/30 px-margin-mobile py-4 flex flex-col gap-1">
          {NAV_LINKS.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  'py-3 flex items-baseline gap-2 border-b border-outline-variant/20',
                  isActive ? 'text-primary' : 'text-on-surface-variant'
                )
              }
              onClick={() => setMenuOpen(false)}
            >
              <span className="text-[15px] font-[500]">{link.en}</span>
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}

export default Nav
