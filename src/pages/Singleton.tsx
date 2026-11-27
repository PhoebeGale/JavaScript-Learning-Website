import { useEffect } from 'react'
import {
  singletonTopics,
  singletonIntroduction,
  singletonLessons,
} from '../data/singleton'
import '../styles/LessonStyles.css'

type SingletonProps = {
  activeLesson: string
  onNavigate: (topic: string) => void
}

const getSingletonSectionId = (topic: string) =>
  `singleton-${topic
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[()\\/]/g, '')
    .replace(/-+/g, '-')}`

export default function Singleton({
  activeLesson,
  onNavigate,
}: SingletonProps) {
  useEffect(() => {
    const mainContent = document.querySelector<HTMLElement>(
      '.main-content',
    )

    if (!mainContent) return

    if (activeLesson === 'Singleton') {
      mainContent.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
      return
    }

    const lessonIndex = singletonTopics.indexOf(activeLesson)

    if (lessonIndex < 0) return

    const target = document.getElementById(
      getSingletonSectionId(activeLesson),
    )

    if (!target) return

    const containerTop = mainContent.getBoundingClientRect().top
    const targetTop = target.getBoundingClientRect().top

    mainContent.scrollTo({
      top: mainContent.scrollTop + targetTop - containerTop,
      behavior: 'smooth',
    })
  }, [activeLesson])

  return (
    <article className="topic-page js-basics">
      <header
        className="js-basics-header"
        id="singleton-top"
      >
        <p className="js-basics-eyebrow">
          Singleton Pattern
        </p>

        <h1>{singletonIntroduction.title}</h1>

        <p className="js-basics-description">
          {singletonIntroduction.description}
        </p>
      </header>

      {/* Singleton Introduction */}

      <div className="singleton-overview">
        {singletonIntroduction.sections.map((section) => (
          <section
            className="js-content-section"
            key={section.heading}
          >
            <h2>{section.heading}</h2>

            {section.paragraphs?.map(
              (paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ),
            )}

            {section.bullets && (
              <ul className="js-content-list">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* All 20 Singleton Lessons */}

      {singletonTopics.map((topic, index) => {
        const lesson = singletonLessons[topic]

        return (
          <section
            className={`js-basics-lesson ${
              index === 0 ? 'function-types-first-lesson' : ''
            }`}
            id={getSingletonSectionId(topic)}
            key={topic}
          >
            <header className="js-basics-header">
              <p className="js-basics-eyebrow">
                Singleton · Lesson {index + 1} of{' '}
                {singletonTopics.length}
              </p>

              <h1>{lesson.title}</h1>

              <p className="js-basics-description">
                {lesson.description}
              </p>
            </header>

            {/* Lesson Sections */}

            {lesson.sections.map((section) => (
              <section
                className="js-content-section"
                key={section.heading}
              >
                <h2>{section.heading}</h2>

                {section.paragraphs?.map(
                  (paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ),
                )}

                {section.bullets && (
                  <ul className="js-content-list">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Example */}

            <section className="js-content-section">
              <h2>Example</h2>

              <div className="js-code-card">
                <div className="js-code-toolbar">
                  <span className="js-code-language">
                    <span className="js-code-dot" />
                    JavaScript
                  </span>

                  <span className="js-code-caption">
                    CODE
                  </span>
                </div>

                <pre className="js-code-block">
                  <code>{lesson.code}</code>
                </pre>
              </div>
            </section>

            {/* Expected Output */}

            <section className="js-content-section">
              <h2>Expected Output</h2>

              <pre className="js-expected-output">
                <code>{lesson.output}</code>
              </pre>

              <p className="js-content-caption">
                Expected result when the example runs as shown.
              </p>
            </section>

            {/* Code Explanation */}

            <section className="js-content-section">
              <h2>Code Explanation</h2>

              <ol className="js-explanation-list">
                {lesson.explanation.map(
                  (item, explanationIndex) => (
                    <li key={explanationIndex}>
                      <span className="js-explanation-number">
                        {String(explanationIndex + 1).padStart(
                          2,
                          '0',
                        )}
                      </span>

                      <p>{item}</p>
                    </li>
                  ),
                )}
              </ol>
            </section>

            {/* Practice */}

            <section className="js-content-section js-practice">
              <h2>Try it yourself</h2>

              <p>{lesson.practice}</p>
            </section>
          </section>
        )
      })}

      {/* Navigation */}

      <footer className="js-topic-navigation">
        <button
          type="button"
          className="js-topic-prev"
          onClick={() => onNavigate('Factory Patterns')}
        >
          <span aria-hidden="true">←</span>
          Previous Topic
        </button>

        <span className="js-topic-position">
          Singleton · 20 Lessons
        </span>
      </footer>
    </article>
  )
}