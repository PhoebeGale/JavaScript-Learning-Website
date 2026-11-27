import '../styles/HomePage.css'
import Header from '../components/Header'

import {
  BookOpen,
  ChevronRight,
  Code2,
  Flower2,
  Layers3,
  Leaf,
  Sparkles,
} from 'lucide-react'

type HomePageProps = {
  onStartLearning: () => void
  onBrowseTopics: () => void
  onNavigate: (topic: string) => void
  darkMode: boolean
  onToggleDarkMode: () => void
}

const features = [
  {
    title: 'Clear explanations',
    description: 'Understand each topic with simple, friendly examples.',
    icon: BookOpen,
    iconClass: 'icon-peach',
  },
  {
    title: 'Organized topics',
    description: 'From the first concepts to more advanced functions.',
    icon: Layers3,
    iconClass: 'icon-sage',
  },
  {
    title: 'Code examples',
    description: 'See how each idea works with real JavaScript.',
    icon: Code2,
    iconClass: 'icon-yellow',
  },
  {
    title: 'Learn at your own pace',
    description: 'A calm, focused space to grow your coding skills.',
    icon: Flower2,
    iconClass: 'icon-sage',
  },
]

export default function HomePage({
  onStartLearning,
  onBrowseTopics,
  onNavigate,
  darkMode,
  onToggleDarkMode,
}: HomePageProps) {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <div className={`landing-page ${darkMode ? 'dark-mode' : ''}`} id="home">
      {/* Landing navigation */}
      <Header
        variant="landing"
        onHomeClick={() => scrollToSection('home')}
        onAboutClick={() => scrollToSection('about')}
        onCoursesClick={() => scrollToSection('courses')}
        darkMode={darkMode}
        onToggleDarkMode={onToggleDarkMode}
      />

      {/* Main hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">

          <h1 id="hero-title">
            Learn
            <span>JavaScript</span>
          </h1>

          <p className="hero-description">
            A simple and friendly guide to JavaScript. Understand the basics,
            explore examples, and build your skills step by step.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="button-primary"
              onClick={onStartLearning}
            >
              Start learning
              <ChevronRight size={18} />
            </button>

            <button
              type="button"
              className="button-secondary"
              onClick={() => {
                onBrowseTopics()
                scrollToSection('courses')
              }}
            >
              Browse topics
            </button>
          </div>

          <p className="hero-note handwritten">
            little lessons, big growth <Flower2 size={19} fill="currentColor" />
          </p>
        </div>

        {/* Decorative JavaScript illustration */}
        <div className="hero-art" aria-label="JavaScript code illustration">
          <div className="art-sun" />

          <Sparkles className="art-sparkle sparkle-one" size={24} />
          <Leaf className="art-leaf leaf-one" size={48} />
          <Leaf className="art-bottom-leaf" size={34} />

          <span className="art-sparkle sparkle-two">✧</span>

          <div className="code-window">
            <div className="window-dots">
              <i />
              <i />
              <i />
            </div>

            <div className="window-code">
              <span>console.log(</span>
              <br />
              &nbsp;&nbsp;<em>"Hello, world!"</em>
              <br />
              );
            </div>
          </div>

          <div className="js-sticker">JS</div>
        </div>
      </section>

      {/* Features / About */}
      <section
        className="about-section"
        id="about"
        aria-label="About this learning website"
      >
        <div className="about-heading">
          <h2>What makes learning easier?</h2>
        </div>

        <div className="feature-grid">
          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <article className="feature-card" key={feature.title}>
                <div className={`feature-icon ${feature.iconClass}`}>
                  <Icon size={23} strokeWidth={1.8} />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            )
          })}
        </div>
      </section>

      {/* Course overview */}
      <section className="landing-courses" id="courses">
        <div className="about-heading">
          <div>
            <h2>Where would you like to begin?</h2>
            <p>
              Explore the main JavaScript topics and learn at your own pace.
            </p>
          </div>

          <button
            type="button"
            className="button-primary"
            onClick={onStartLearning}
          >
            Explore lessons
            <ChevronRight size={17} />
          </button>
        </div>

        <div className="course-preview-grid">
          {[
            {
              number: '01',
              title: 'JavaScript Basics',
              description: 'Meet JavaScript and learn the basic syntax.',
              destination: 'Getting Started',
            },
            {
              number: '02',
              title: 'Variables',
              description: 'Understand let, const, and var.',
              destination: 'Variables',
            },
            {
              number: '03',
              title: 'Data Types',
              description: 'Explore the different kinds of values.',
              destination: 'Data Types',
            },
            {
              number: '04',
              title: 'Types of Objects',
              description: 'Discover objects and built-in features.',
              destination: 'Types of Objects',
            },
            {
              number: '05',
              title: 'Array Types',
              description: 'Learn how to organize collections of data.',
              destination: 'Array Types',
            },
            {
              number: '06',
              title: 'Function Types',
              description: 'Explore different ways to write functions.',
              destination: 'Function Types',
            },
            {
              number: '07',
              title: 'Factory Patterns',
              description: 'Learn how factory functions create and return objects.',
              destination: 'Factory Patterns',
            },
            {
              number: '08',
              title: 'Singleton Pattern',
              description: 'Explore how a single shared instance is created and used.',
              destination: 'Singleton',
            },
          ].map((course) => (
            <button
              type="button"
              className="course-preview-card"
              key={course.number}
              onClick={() => onNavigate(course.destination)}
            >
              <span className="course-number">{course.number}</span>
              <span className="course-preview-copy">
                <strong>{course.title}</strong>
                <span>{course.description}</span>
              </span>
              <ChevronRight size={18} className="course-arrow" />
            </button>
          ))}
        </div>
      </section>

      {/* Footer */}
        <footer className="page-footer">
        <span>© 2026 · All rights reserved.</span>
        <span>Every line of code is a new beginning.</span>
        </footer>
    </div>
  )
}
