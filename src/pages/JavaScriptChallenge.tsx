
import { useState } from 'react'
import { RotateCcw, Trophy, CheckCircle2, XCircle, ArrowLeft } from 'lucide-react'
import { challengeSections } from '../data/challengeQuestions'
import '../styles/JavaScriptChallenge.css'

export default function JavaScriptChallenge() {
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [bestScores, setBestScores] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('javascript-challenge-best-scores')
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })

  const section = challengeSections.find(
    (item) => item.id === activeSectionId
  )

  const score = section
    ? section.questions.reduce((total, question) => {
        return total + (
          selectedAnswers[question.id] === question.correctAnswer ? 1 : 0
        )
      }, 0)
    : 0

  const handleAnswer = (questionId: number, answer: string) => {
    if (submitted) return

    setSelectedAnswers((previous) => ({
      ...previous,
      [questionId]: answer,
    }))
  }

  const handleSubmit = () => {
    if (!section) return

    if (section.questions.some((question) => !selectedAnswers[question.id])) {
      alert('Please answer all questions before submitting.')
      return
    }

    setSubmitted(true)

    const previousBest = bestScores[section.id] ?? 0
    const newBest = Math.max(previousBest, score)

    if (newBest > previousBest) {
      const updatedScores = {
        ...bestScores,
        [section.id]: newBest,
      }

      setBestScores(updatedScores)

      try {
        localStorage.setItem(
          'javascript-challenge-best-scores',
          JSON.stringify(updatedScores)
        )
      } catch {
        // Progress still works for the current session if storage is unavailable.
      }
    }
  }

  const handleRetry = () => {
    setSelectedAnswers({})
    setSubmitted(false)
  }

  const handleOpenSection = (sectionId: string) => {
    setActiveSectionId(sectionId)
    setSelectedAnswers({})
    setSubmitted(false)
  }

  const handleBack = () => {
    setActiveSectionId(null)
    setSelectedAnswers({})
    setSubmitted(false)
  }

  return (
    <div className="challenge-page">
      <div className="challenge-header">
        <div className="challenge-heading-content">
          <span className="challenge-eyebrow">TEST YOUR LEARNING</span>
          <h1>JavaScript Learning Quest</h1>
          <p>
            Challenge yourself and see how much you've learned
            throughout your JavaScript lessons.
          </p>
        </div>
      </div>

      <div className="challenge-overview">
        <div className="challenge-overview-icon">
          <Trophy size={24} />
        </div>

        <div>
          <h2>Your Knowledge, Your Challenge</h2>
          <p>
            Answer the questions, check your results, and learn
            from every mistake. You can retry any challenge.
          </p>
        </div>
      </div>

      {!section ? (
        <div className="challenge-topic-selection">
            <div className="challenge-topic-heading">
                <span className="challenge-eyebrow">YOUR LEARNING JOURNEY</span>
                <h2>Follow Your JavaScript Trail</h2>
                <p>
                Practice one topic at a time, build your understanding, and
                revisit any challenge whenever you want.
                </p>
            </div>

            <div className="challenge-trail">
                {challengeSections.map((item, index) => {
                const hasCompleted = bestScores[item.id] !== undefined;

                return (
                    <div className="challenge-trail-item" key={item.id}>
                    <div className="challenge-trail-marker-column">
                        <div
                        className={`challenge-trail-marker ${
                            hasCompleted ? "trail-completed" : ""
                        }`}
                        >
                        {String(index + 1).padStart(2, "0")}
                        </div>

                        {index !== challengeSections.length - 1 && (
                        <div
                            className={`challenge-trail-connector ${
                            hasCompleted ? "trail-connector-completed" : ""
                            }`}
                        />
                        )}
                    </div>

                    <div className="challenge-trail-content">
                        <div className="challenge-trail-card">
                        <div className="challenge-trail-card-top">
                            <span className="challenge-trail-label">
                            STEP {String(index + 1).padStart(2, "0")}
                            </span>

                            {hasCompleted && (
                            <span className="challenge-trail-status">
                                <CheckCircle2 size={15} />
                                Completed
                            </span>
                            )}
                        </div>

                        <h3>{item.title}</h3>

                        <p>{item.description}</p>

                        <div className="challenge-trail-card-bottom">
                            <span className="challenge-trail-question-count">
                            {item.questions.length} Questions
                            </span>

                            {hasCompleted && (
                            <span className="challenge-trail-best">
                                Best: {bestScores[item.id]}/{item.questions.length}
                            </span>
                            )}
                        </div>

                        <button
                            className="challenge-trail-button"
                            onClick={() => handleOpenSection(item.id)}
                        >
                            {hasCompleted ? "Practice Again" : "Start Practice"}
                            <span>→</span>
                        </button>
                        </div>
                    </div>
                    </div>
                );
                })}
            </div>
            </div>
      ) : (
        <>
          <button
            type="button"
            className="challenge-back-button"
            onClick={handleBack}
          >
            <ArrowLeft size={17} />
            Back to Topics
          </button>

          <div className="challenge-section-heading">
            <div>
              <span className="challenge-eyebrow">
                CHALLENGE{' '}
                {String(
                  challengeSections.findIndex(
                    (item) => item.id === section.id
                  ) + 1
                ).padStart(2, '0')}
              </span>

              <h2>{section.title}</h2>
              <p>{section.description}</p>
            </div>

            <span className="challenge-question-count">
              {section.questions.length} Questions
            </span>
          </div>

          {section.questions.map((question, index) => {
            const isCorrect =
              selectedAnswers[question.id] === question.correctAnswer

            return (
              <div
                className={[
                  'challenge-question-card',
                  submitted
                    ? isCorrect
                      ? 'question-correct'
                      : 'question-incorrect'
                    : '',
                ].filter(Boolean).join(' ')}
                key={question.id}
              >
                <div className="challenge-question-top">
                  <span className="challenge-question-number">
                    Question {index + 1}
                  </span>

                  <span className="challenge-question-type">
                    {question.type === 'true-false'
                      ? 'TRUE OR FALSE'
                      : 'MULTIPLE CHOICE'}
                  </span>
                </div>

                <h3>{question.question}</h3>

                <div className="challenge-choices">
                  {question.choices.map((choice) => {
                    const isSelected = selectedAnswers[question.id] === choice
                    const isAnswer = choice === question.correctAnswer

                    let choiceClass = ''

                    if (submitted && isAnswer) {
                      choiceClass = 'choice-correct'
                    } else if (submitted && isSelected && !isAnswer) {
                      choiceClass = 'choice-incorrect'
                    } else if (isSelected) {
                      choiceClass = 'choice-selected'
                    }

                    return (
                      <button
                        type="button"
                        key={choice}
                        className={`challenge-choice ${choiceClass}`}
                        disabled={submitted}
                        onClick={() => handleAnswer(question.id, choice)}
                      >
                        <span className="choice-marker">
                          {submitted && isAnswer ? (
                            <CheckCircle2 size={18} />
                          ) : submitted && isSelected ? (
                            <XCircle size={18} />
                          ) : (
                            <span className="choice-circle" />
                          )}
                        </span>

                        <span className="choice-text">{choice}</span>
                      </button>
                    )
                  })}
                </div>

                {submitted && (
                  <div className="challenge-explanation">
                    <strong>
                      {isCorrect ? 'Correct!' : 'Incorrect'}
                    </strong>

                    {!isCorrect && (
                      <p className="challenge-correct-answer">
                        Correct answer: {question.correctAnswer}
                      </p>
                    )}

                    <p>{question.explanation}</p>
                  </div>
                )}
              </div>
            )
          })}

          {!submitted ? (
            <button
              type="button"
              className="challenge-submit-button"
              onClick={handleSubmit}
            >
              Check My Answers
            </button>
          ) : (
            <div className="challenge-results">
              <div className="challenge-results-icon">
                <Trophy size={30} />
              </div>

              <span className="challenge-eyebrow">
                CHALLENGE COMPLETED
              </span>

              <h2>Your Results</h2>

              <div className="challenge-score">
                {score} <span>/ {section.questions.length}</span>
              </div>

              <p className="challenge-score-message">
                {score === section.questions.length
                  ? 'Perfect score! Excellent work!'
                  : score >= section.questions.length * 0.7
                    ? 'Great job! You have a good understanding of this topic.'
                    : 'Keep practicing! Review the explanations and try again.'}
              </p>

              {bestScores[section.id] !== undefined && (
                <p className="challenge-best-score">
                  Your best score: {bestScores[section.id]}/
                  {section.questions.length}
                </p>
              )}

              <div className="challenge-result-actions">
                <button
                  type="button"
                  className="challenge-retry-button"
                  onClick={handleRetry}
                >
                  <RotateCcw size={18} />
                  Try Again
                </button>

                <button
                  type="button"
                  className="challenge-back-result-button"
                  onClick={handleBack}
                >
                  Back to Topics
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
