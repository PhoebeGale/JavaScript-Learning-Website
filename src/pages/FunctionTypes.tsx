
import { useEffect } from 'react'
import {
  functionTypeLessons,
  functionTypesIntroduction,
} from '../data/functionTypes'
import '../styles/LessonStyles.css'

type FunctionTypesProps = {
  activeLesson: string
  onNavigate: (topic: string) => void
}

const functionTypeSubtopics = [
  'Function Declaration',
  'Function Expression',
  'Arrow Function',
  'Anonymous Function',
  'Callback Function',
  'Higher-Order Function',
  'Default Parameter Function',
  'Rest Parameter Function',
  'IIFE',
  'Generator Function',
  'Async Function',
  'Object Method',
  'Constructor Function',
  'Recursive Function',
  'Factory Function',
]

const getFunctionSectionId = (subtopic: string) =>
  `function-types-${subtopic
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[()]/g, '')
    .replace(/-+/g, '-')}`

export default function FunctionTypes({
  activeLesson,
  onNavigate,
}: FunctionTypesProps) {
  useEffect(() => {
    const mainContent = document.querySelector<HTMLElement>(
      '.main-content',
    )

    if (!mainContent) return

    if (activeLesson === 'Function Types') {
      mainContent.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
      return
    }

    const lessonIndex = functionTypeSubtopics.indexOf(activeLesson)

    if (lessonIndex < 0) return

    const target = document.getElementById(
      getFunctionSectionId(activeLesson),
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
        id="function-types-top"
      >
        <p className="js-basics-eyebrow">
          {functionTypesIntroduction.category}
        </p>

        <h1>{functionTypesIntroduction.title}</h1>

        <p className="js-basics-description">
          {functionTypesIntroduction.description}
        </p>
      </header>

      <div className="function-types-overview">
        {functionTypesIntroduction.sections.map((section) => (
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

      {functionTypeSubtopics.map((subtopic, index) => {
        const lesson = functionTypeLessons[subtopic]

        if (!lesson) return null

        return (
          <section
            className={`js-basics-lesson ${
              index === 0 ? 'function-types-first-lesson' : ''
            }`}
            id={getFunctionSectionId(subtopic)}
            key={subtopic}
          >
            <header className="js-basics-header">
              <p className="js-basics-eyebrow">
                Function Types · Lesson {index + 1} of{' '}
                {functionTypeSubtopics.length}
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
            onClick={() => onNavigate('Array Types')}
          >
            <span aria-hidden="true">←</span>
            Previous Topic
          </button>

          <span className="js-topic-position">Topic 6 of 6</span>
        </footer>

    </article>
  )
}
