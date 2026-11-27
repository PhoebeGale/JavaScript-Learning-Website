
import { useEffect } from 'react'
import { lessons } from '../data/lessons'
import '../styles/LessonStyles.css'

type GettingStartedProps = {
  activeLesson: string
  onNavigate: (topic: string) => void
}

const basicsLessons = [
  'Introduction',
  'What is JavaScript?',
  'Basic Syntax and Comments',
]

export default function GettingStarted({
  activeLesson,
  onNavigate,
}: GettingStartedProps) {
  useEffect(() => {
    const mainContent = document.querySelector<HTMLElement>(
      '.main-content',
    )

    if (!mainContent) return

    if (
      activeLesson === 'JavaScript Basics' ||
      activeLesson === 'Introduction'
    ) {
      mainContent.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
      return
    }

    const lessonIndex = basicsLessons.indexOf(activeLesson)

    if (lessonIndex < 0) return

    const target = document.getElementById(`basics-${lessonIndex}`)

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
      {basicsLessons.map((lessonName, index) => {
        const lesson = lessons[lessonName]

        return (
          <section
            className="js-basics-lesson"
            id={`basics-${index}`}
            key={lessonName}
          >
            <header className="js-basics-header">
              <p className="js-basics-eyebrow">
                JavaScript Basics · Lesson {index + 1} of 3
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

                {section.paragraphs?.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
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
            </section>

            <section className="js-content-section">
              <h2>Code Explanation</h2>

              <ol className="js-explanation-list">
                {lesson.explanation.map((item, i) => (
                  <li key={i}>
                    <span className="js-explanation-number">
                      {String(i + 1).padStart(2, '0')}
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
          onClick={() => onNavigate('Function Types')}
        >
          ← Previous Topic
        </button>

        <span className="js-topic-position">
          JavaScript Basics · Topic 1
        </span>

        <button
          type="button"
          className="js-topic-next"
          onClick={() => onNavigate('Variables')}
        >
          Next Topic →
        </button>
      </footer>
    </article>
  )
}
