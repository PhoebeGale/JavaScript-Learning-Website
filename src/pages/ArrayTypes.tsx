
import { useEffect } from 'react'
import {
  arrayTypesIntroduction,
  arrayTypeLessons,
} from '../data/arrayTypes'
import '../styles/LessonStyles.css'

type ArrayTypesProps = {
  activeLesson: string
  onNavigate: (topic: string) => void
}

const arraySubtopics = [
  'Number Array',
  'String Array',
  'Mixed-Type Array',
  'Nested / 2D Array',
  'Array of Objects',
]

const getArraySectionId = (subtopic: string) => {
  switch (subtopic) {
    case 'Number Array':
      return 'array-types-number-array'
    case 'String Array':
      return 'array-types-string-array'
    case 'Mixed-Type Array':
      return 'array-types-mixed-type-array'
    case 'Nested / 2D Array':
      return 'array-types-nested-2d-array'
    case 'Array of Objects':
      return 'array-types-array-of-objects'
    default:
      return ''
  }
}

export default function ArrayTypes({
  activeLesson,
  onNavigate,
}: ArrayTypesProps) {
  useEffect(() => {
    const mainContent = document.querySelector<HTMLElement>(
      '.main-content',
    )

    if (!mainContent) return

    if (activeLesson === 'Array Types') {
      mainContent.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
      return
    }

    const sectionId = getArraySectionId(activeLesson)
    if (!sectionId) return

    const target = document.getElementById(sectionId)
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
      <header className="js-basics-header" id="array-types-top">
        <p className="js-basics-eyebrow">
          {arrayTypesIntroduction.category}
        </p>

        <h1>{arrayTypesIntroduction.title}</h1>

        <p className="js-basics-description">
          {arrayTypesIntroduction.description}
        </p>
      </header>

      <div className="array-types-overview">
        {arrayTypesIntroduction.sections.map((section) => (
          <section
            className="js-content-section"
            key={section.heading}
          >
            <h2>{section.heading}</h2>

            {section.paragraphs?.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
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

      {arraySubtopics.map((subtopic, index) => {
        const lesson = arrayTypeLessons[subtopic]

        return (
          <section
            className={`js-basics-lesson ${
              index === 0 ? 'array-types-first-lesson' : ''
            }`}
            id={getArraySectionId(subtopic)}
            key={subtopic}
          >
            <header className="js-basics-header">
              <p className="js-basics-eyebrow">
                Array Types · Lesson {index + 1} of{' '}
                {arraySubtopics.length}
              </p>

              <h1>{lesson.title}</h1>

              <p className="js-basics-description">
                {lesson.description}
              </p>
            </header>

            {lesson.sections.map((section) => (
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

            <section className="js-content-section">
              <h2>Example</h2>

              <div className="js-code-card">
                <div className="js-code-toolbar">
                  <span className="js-code-language">
                    <span className="js-code-dot" />
                    JavaScript
                  </span>

                  <span className="js-code-caption">CODE</span>
                </div>

                <pre className="js-code-block">
                  <code>{lesson.code}</code>
                </pre>
              </div>
            </section>

            <section className="js-content-section">
              <h2>Expected Output</h2>

              <pre className="js-expected-output">
                <code>{lesson.output}</code>
              </pre>

              <p className="js-content-caption">
                Expected result when the example runs as shown.
              </p>
            </section>

            <section className="js-content-section">
              <h2>Code Explanation</h2>

              <ol className="js-explanation-list">
                {lesson.explanation.map((item, explanationIndex) => (
                  <li key={explanationIndex}>
                    <span className="js-explanation-number">
                      {String(explanationIndex + 1).padStart(2, '0')}
                    </span>

                    <p>{item}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="js-content-section js-practice">
              <h2>Try it yourself</h2>
              <p>{lesson.practice}</p>
            </section>
          </section>
        )
      })}

      <footer className="js-topic-navigation">
        <button
          type="button"
          className="js-topic-prev"
          onClick={() => onNavigate('Types of Objects')}
        >
          <span aria-hidden="true">←</span>
          Previous Topic
        </button>

        <span className="js-topic-position">
          Topic 5 of 6
        </span>

        <button
          type="button"
          className="js-topic-next"
          onClick={() => onNavigate('Function Types')}
        >
          Next Topic
          <span aria-hidden="true">→</span>
        </button>
      </footer>
    </article>
  )
}
