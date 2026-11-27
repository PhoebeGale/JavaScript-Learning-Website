
import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import './MainLayout.css'

type MainLayoutProps = {
  children: ReactNode
  activeLesson: string
  onSelectLesson: (lesson: string) => void
  onGoHome: () => void
  darkMode: boolean
  onToggleDarkMode: () => void
}

export default function MainLayout({
  children,
  activeLesson,
  onSelectLesson,
  onGoHome,
  darkMode,
  onToggleDarkMode,
}: MainLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [showBackToTop, setShowBackToTop] = useState(false)

  const selectLesson = (lesson: string) => {
    onSelectLesson(lesson)
    setSearch('')
    setMobileOpen(false)
  }

  useEffect(() => {
    const mainContent = document.querySelector<HTMLElement>('.main-content')

    if (!mainContent) return

    const handleScroll = () => {
      setShowBackToTop(mainContent.scrollTop > 300)
    }

    mainContent.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => {
      mainContent.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div className={`app-shell ${darkMode ? 'dark-mode' : ''}`}>
      <Header
        variant="learning"
        darkMode={darkMode}
        onToggleDarkMode={onToggleDarkMode}
        onToggleMobileMenu={() => setMobileOpen(true)}
        search={search}
        onSearchChange={setSearch}
        onHomeClick={onGoHome}
      />

      <div className="workspace-container">
        <div className="workspace">
          <Sidebar
            activeLesson={activeLesson}
            onSelectLesson={selectLesson}
            search={search}
            mobileOpen={mobileOpen}
            onCloseMobile={() => setMobileOpen(false)}
          />

          <main className="main-content">
            {children}
          </main>

          {showBackToTop && (
            <button
              type="button"
              className="floating-back-to-top"
              onClick={() => {
                document.querySelector<HTMLElement>('.main-content')?.scrollTo({
                  top: 0,
                  behavior: 'smooth',
                })
              }}
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp size={20} />
            </button>
          )}

        </div>
      </div>
    </div>
  )
}
