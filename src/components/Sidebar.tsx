import {
  ChevronDown,
  ChevronRight,
  Leaf,
  X,
  Trophy,
} from 'lucide-react'
import { useState } from 'react'
import { navigationGroups } from '../data/navigation'
import './Sidebar.css'

type SidebarProps = {
  activeLesson: string
  onSelectLesson: (lesson: string) => void
  search: string
  mobileOpen: boolean
  onCloseMobile: () => void
}

export default function Sidebar({
  activeLesson,
  onSelectLesson,
  search,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const [expanded, setExpanded] = useState<string[]>([
    'JavaScript Basics',
  ])

  const toggleGroup = (title: string) => {
    setExpanded((current) =>
      current.includes(title)
        ? current.filter((item) => item !== title)
        : [...current, title],
    )
  }

  const selectLesson = (lesson: string) => {
    onSelectLesson(lesson)
    onCloseMobile()
  }

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close navigation"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={[
          'sidebar',
          mobileOpen ? 'sidebar-mobile-open' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <div className="sidebar-heading">
          <span>YOUR LEARNING PATH</span>

          {mobileOpen && (
            <button
              type="button"
              className="sidebar-icon-button sidebar-mobile-close"
              aria-label="Close sidebar"
              onClick={onCloseMobile}
            >
              <X size={20} />
            </button>
          )}
        </div>

        <nav className="sidebar-nav" aria-label="Learning topics">
          {navigationGroups.map((group) => {
            const isExpanded = expanded.includes(group.title)

            const normalizedSearch = search.toLowerCase().trim()

            const topicMatches = group.title
              .toLowerCase()
              .includes(normalizedSearch)

            const visibleLessons = group.lessons.filter((lesson) =>
              lesson.toLowerCase().includes(normalizedSearch),
            )

            if (
              normalizedSearch &&
              !topicMatches &&
              visibleLessons.length === 0
            ) {
              return null
            }

            const isParentActive =
              activeLesson === group.title ||
              group.lessons.includes(activeLesson)

            // The Basics topic opens at its first lesson.
            const parentDestination =
              group.title === 'JavaScript Basics'
                ? 'Introduction'
                : group.title

            return (
              <section
                className="sidebar-group"
                key={group.title}
              >
                <div
                  className={[
                    'sidebar-group-heading',
                    isParentActive ? 'active' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <button
                    type="button"
                    className="sidebar-group-title-button"
                    aria-current={
                      activeLesson === group.title ? 'page' : undefined
                    }
                    onClick={() => selectLesson(parentDestination)}
                  >
                    <span className="sidebar-group-title">
                      {group.title}
                    </span>
                  </button>

                  <button
                    type="button"
                    className="sidebar-toggle-button"
                    aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${group.title}`}
                    aria-expanded={isExpanded}
                    onClick={() => toggleGroup(group.title)}
                  >
                    {isExpanded ? (
                      <ChevronDown
                        className="sidebar-chevron"
                        size={16}
                      />
                    ) : (
                      <ChevronRight
                        className="sidebar-chevron"
                        size={16}
                      />
                    )}
                  </button>
                </div>

                {(isExpanded || (normalizedSearch && topicMatches)) && (
                  <div className="sidebar-lessons">
                    {visibleLessons.map((lesson) => {
                      const isActive = activeLesson === lesson

                      return (
                        <button
                          type="button"
                          key={lesson}
                          className={[
                            'sidebar-lesson',
                            isActive ? 'active' : '',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                          aria-current={
                            isActive ? 'page' : undefined
                          }
                          onClick={() => selectLesson(lesson)}
                          title={lesson}
                        >
                          <span className="sidebar-lesson-dot" />
                          <span className="sidebar-lesson-title">
                            {lesson}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                )}
              </section>
            )
          })}
          <button
            type="button"
            className={[
              'sidebar-challenge-link',
              activeLesson === 'JavaScript Challenge' ? 'active' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={() => selectLesson('JavaScript Challenge')}
          >
            <Trophy size={18} />
            <span>Challenge Center</span>
          </button>
        </nav>

        <div className="sidebar-note">
          <span className="sidebar-note-sparkle">✳</span>
          <Leaf size={23} strokeWidth={1.8} />
          <p>Small steps build big skills.</p>
          <span className="sidebar-handwritten">
            You got this!
          </span>
        </div>
      </aside>
    </>
  )
}
