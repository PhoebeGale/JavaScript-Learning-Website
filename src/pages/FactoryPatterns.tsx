import { useEffect } from 'react'
import {
  factoryPatternTopics,
  factoryPatternsIntroduction,
  factoryPatternLessons,
} from '../data/factoryPatterns'
import '../styles/LessonStyles.css'

type FactoryPatternsProps = {
  activeLesson: string
  onNavigate: (topic: string) => void
}

const getFactorySectionId = (topic: string) =>
  `factory-patterns-${topic
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[()\\/]/g, '')
    .replace(/-+/g, '-')}`

export default function FactoryPatterns({
  activeLesson,
  onNavigate,
}: FactoryPatternsProps) {
  useEffect(() => {
    const mainContent = document.querySelector<HTMLElement>(
      '.main-content',
    )

    if (!mainContent) return

    if (activeLesson === 'Factory Patterns') {
      mainContent.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
      return
    }

    const lessonIndex = factoryPatternTopics.indexOf(activeLesson)

    if (lessonIndex < 0) return

    const target = document.getElementById(
      getFactorySectionId(activeLesson),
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
        id="factory-patterns-top"
      >
        <p className="js-basics-eyebrow">
          Factory Patterns
        </p>

        <h1>{factoryPatternsIntroduction.title}</h1>

        <p className="js-basics-description">
          {factoryPatternsIntroduction.description}
        </p>
      </header>

      {/* Factory Patterns Introduction */}

      <div className="factory-patterns-overview">
        {factoryPatternsIntroduction.sections.map((section) => (
          <section
            className="js-content-section"
            key={section.heading}
          >
            <h2>{section.heading}</h2>

            {section.paragraphs?.map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex}>{paragraph}</p>
            ))}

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

      {/* All 20 Factory Pattern Lessons */}

      {factoryPatternTopics.map((topic, index) => {
        const lesson = factoryPatternLessons[topic]

        return (
          <section
            className={`js-basics-lesson ${
              index === 0 ? 'function-types-first-lesson' : ''
            }`}
            id={getFactorySectionId(topic)}
            key={topic}
          >
            <header className="js-basics-header">
              <p className="js-basics-eyebrow">
                Factory Patterns · Lesson {index + 1} of{' '}
                {factoryPatternTopics.length}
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
                {lesson.explanation.map((item, explanationIndex) => (
                  <li key={explanationIndex}>
                    <span className="js-explanation-number">
                      {String(explanationIndex + 1).padStart(
                        2,
                        '0',
                      )}
                    </span>

                    <p>{item}</p>
                  </li>
                ))}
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
          onClick={() => onNavigate('Function Types')}
        >
          <span aria-hidden="true">←</span>
          Previous Topic
        </button>

        <span className="js-topic-position">
          Factory Patterns · 20 Lessons
        </span>
      </footer>
    </article>
  )
}