import { Menu, Moon, Search, Sun } from 'lucide-react'
import './Header.css'

type HeaderProps = {
  variant: 'landing' | 'learning'
  darkMode: boolean
  onToggleDarkMode: () => void
  onHomeClick?: () => void
  onAboutClick?: () => void
  onCoursesClick?: () => void
  onToggleMobileMenu?: () => void
  search?: string
  onSearchChange?: (value: string) => void
}

export default function Header({
  variant,
  darkMode,
  onToggleDarkMode,
  onHomeClick,
  onAboutClick,
  onCoursesClick,
  onToggleMobileMenu,
  search = '',
  onSearchChange,
}: HeaderProps) {
  const isLanding = variant === 'landing'

  return (
    <header className={`shared-header ${isLanding ? 'landing-header' : 'learning-header'}`}>
      <button
        type="button"
        className="landing-brand"
        onClick={onHomeClick}
        aria-label="Go to homepage"
      >
        <span className="landing-brand-mark">JS</span>
        <span className="landing-brand-copy">
          <strong>JavaScript</strong>
          <small>CODE · LEARN · GROW</small>
        </span>
      </button>

      {isLanding ? (
        <nav className="landing-nav" aria-label="Main navigation">
          <button type="button" className="landing-nav-link" onClick={onHomeClick}>Home</button>
          <button type="button" className="landing-nav-link" onClick={onAboutClick}>About</button>
          <button type="button" className="landing-nav-link" onClick={onCoursesClick}>Courses</button>
        </nav>
      ) : (
        <div className="learning-header-actions">
          <div className="topbar-search">
            <Search size={18} />
            <input
              aria-label="Search lessons"
              placeholder="Search lessons..."
              value={search}
              onChange={(event) => onSearchChange?.(event.target.value)}
            />
            <kbd>Ctrl K</kbd>
          </div>

          <button
            type="button"
            className="learning-menu-button"
            aria-label="Open navigation"
            onClick={onToggleMobileMenu}
          >
            <Menu size={20} />
          </button>
        </div>
      )}

      <button
        type="button"
        className="landing-theme-toggle"
        onClick={onToggleDarkMode}
        aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {darkMode ? <Sun size={19} /> : <Moon size={19} />}
      </button>
    </header>
  )
}