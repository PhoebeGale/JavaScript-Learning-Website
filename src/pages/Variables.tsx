
import { useEffect } from 'react'
import {
  variableLessons,
  variablesIntroduction,
} from '../data/variables'
import '../styles/LessonStyles.css'

type VariablesProps = {
  activeLesson: string
  onNavigate: (topic: string) => void
}

const variableSubtopics = ['let', 'const', 'var']

export default function Variables({
  activeLesson,
  onNavigate,
}: VariablesProps) {
  useEffect(() => {
    const mainContent = document.querySelector<HTMLElement>(
      '.main-content',
    )

    if (!mainContent) return

    if (activeLesson === 'Variables') {
      mainContent.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
      return
    }

    const lessonIndex = variableSubtopics.indexOf(activeLesson)

    if (lessonIndex < 0) return

    const target = document.getElementById(
      `variables-${activeLesson}`,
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
      <header className="js-basics-header" id="variables-top">
        <p className="js-basics-eyebrow">
          {variablesIntroduction.category}
        </p>
        <h1>{variablesIntroduction.title}</h1>
        <p className="js-basics-description">
          {variablesIntroduction.description}
        </p>
      </header>

      <div className="variables-overview">
        {variablesIntroduction.sections.map((section) => (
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

      {variableSubtopics.map((subtopic, index) => {
        const lesson = variableLessons[subtopic]

        return (
          <section
            className={`js-basics-lesson ${
              index === 0 ? 'variables-first-lesson' : ''
            }`}
            id={`variables-${subtopic}`}
            key={subtopic}
          >
            <header className="js-basics-header">
              <p className="js-basics-eyebrow">
                Variables · Lesson {index + 1} of 3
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
          onClick={() => onNavigate('Introduction')}
        >
          <span aria-hidden="true">←</span>
          Previous Topic
        </button>

        <span className="js-topic-position">
          Topic 2 of 6
        </span>

        <button
          type="button"
          className="js-topic-next"
          onClick={() => onNavigate('Data Types')}
        >
          Next Topic
          <span aria-hidden="true">→</span>
        </button>
      </footer>
    </article>
  )
}
