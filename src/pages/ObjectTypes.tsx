
import { useEffect } from 'react'
import {
  objectTypeLessons,
  objectTypesIntroduction,
} from '../data/objectTypes'
import '../styles/LessonStyles.css'

type ObjectTypesProps = {
  activeLesson: string
  onNavigate: (topic: string) => void
}

const objectTypeSubtopics = [
  'Object Literal',
  'Array',
  'Date',
  'Math',
  'String Object',
  'Number Object',
  'Function',
  'RegExp',
]

const getObjectSectionId = (subtopic: string) => {
  switch (subtopic) {
    case 'Object Literal':
      return 'object-types-object-literal'
    case 'String Object':
      return 'object-types-string-object'
    case 'Number Object':
      return 'object-types-number-object'
    default:
      return `object-types-${subtopic.toLowerCase().replace(/\s+/g, '-')}`
  }
}

export default function ObjectTypes({
  activeLesson,
  onNavigate,
}: ObjectTypesProps) {
  useEffect(() => {
    const mainContent = document.querySelector<HTMLElement>(
      '.main-content',
    )

    if (!mainContent) return

    if (activeLesson === 'Types of Objects') {
      mainContent.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
      return
    }

    const lessonIndex = objectTypeSubtopics.indexOf(activeLesson)

    if (lessonIndex < 0) return

    const target = document.getElementById(
      getObjectSectionId(activeLesson),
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
      <header className="js-basics-header" id="object-types-top">
        <p className="js-basics-eyebrow">
          {objectTypesIntroduction.category}
        </p>

        <h1>{objectTypesIntroduction.title}</h1>

        <p className="js-basics-description">
          {objectTypesIntroduction.description}
        </p>
      </header>

      <div className="object-types-overview">
        {objectTypesIntroduction.sections.map((section) => (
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

      {objectTypeSubtopics.map((subtopic, index) => {
        const lesson = objectTypeLessons[subtopic]

        return (
          <section
            className={`js-basics-lesson ${
              index === 0 ? 'object-types-first-lesson' : ''
            }`}
            id={getObjectSectionId(subtopic)}
            key={subtopic}
          >
            <header className="js-basics-header">
              <p className="js-basics-eyebrow">
                Types of Objects · Lesson {index + 1} of 8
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
          onClick={() => onNavigate('Data Types')}
        >
          <span aria-hidden="true">←</span>
          Previous Topic
        </button>

        <span className="js-topic-position">
          Topic 4 of 6
        </span>

        <button
          type="button"
          className="js-topic-next"
          onClick={() => onNavigate('Array Types')}
        >
          Next Topic
          <span aria-hidden="true">→</span>
        </button>
      </footer>
    </article>
  )
}
