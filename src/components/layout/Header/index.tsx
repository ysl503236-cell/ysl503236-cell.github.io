import { NavLink } from 'react-router-dom'
import type { NavItem } from '../../../types'

const NAV_ITEMS: NavItem[] = [
  { label: '首页', path: '/' },
  { label: '关于', path: '/about' },
  { label: '项目', path: '/projects' },
  { label: '联系', path: '/contact' },
]

const Header = () => {
  return (
    <header>
      <nav>
        <div className="logo">
          {/* Logo / Name placeholder */}
        </div>
        <ul>
          {NAV_ITEMS.map(item => (
            <li key={item.path}>
              <NavLink to={item.path} end={item.path === '/'}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
