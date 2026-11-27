
import { useState } from 'react'
import './App.css'

import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import GettingStarted from './pages/GettingStarted'
import Variables from './pages/Variables'
import DataTypes from './pages/DataTypes'
import ObjectTypes from './pages/ObjectTypes'
import ArrayTypes from './pages/ArrayTypes'
import FunctionTypes from './pages/FunctionTypes'
import FactoryPatterns from './pages/FactoryPatterns'
import Singleton from './pages/Singleton'
import JavaScriptChallenge from './pages/JavaScriptChallenge'

function App() {
  const [activePage, setActivePage] = useState('Home')
  const [darkMode, setDarkMode] = useState(false)

  const renderPage = () => {
    switch (activePage) {
      case 'JavaScript Basics':
      case 'Getting Started':
      case 'Introduction':
      case 'What is JavaScript?':
      case 'JavaScript in Web Development':
      case 'Basic Syntax and Comments':
      case 'Your First JavaScript Program':
        return (
          <GettingStarted
            activeLesson={activePage}
            onNavigate={setActivePage}
          />
        )

      case 'Variables':
      case 'let':
      case 'const':
      case 'var':
        return (
          <Variables
            activeLesson={activePage}
            onNavigate={setActivePage}
          />
        )

      case 'Data Types':
      case 'String':
      case 'Number':
      case 'BigInt':
      case 'Boolean':
      case 'Undefined':
      case 'Null':
      case 'Array':
      case 'Object':
        return (
          <DataTypes
            activeLesson={activePage}
            onNavigate={setActivePage}
          />
        )

      case 'Types of Objects':
      case 'Object Literal':
      case 'Date':
      case 'Math':
      case 'String Object':
      case 'Number Object':
      case 'Function':
      case 'RegExp':
        return (
          <ObjectTypes
            activeLesson={activePage}
            onNavigate={setActivePage}
          />
        )

      case 'Array Types':
      case 'Number Array':
      case 'String Array':
      case 'Mixed-Type Array':
      case 'Nested / 2D Array':
      case 'Array of Objects':
        return (
          <ArrayTypes
            activeLesson={activePage}
            onNavigate={setActivePage}
          />
        )

      case 'Function Types':
      case 'Function Declaration':
      case 'Function Expression':
      case 'Arrow Function':
      case 'Anonymous Function':
      case 'Callback Function':
      case 'Higher-Order Function':
      case 'Default Parameter Function':
      case 'Rest Parameter Function':
      case 'IIFE':
      case 'Generator Function':
      case 'Async Function':
      case 'Object Method':
      case 'Constructor Function':
      case 'Recursive Function':
        return (
          <FunctionTypes
            activeLesson={activePage}
            onNavigate={setActivePage}
          />
        )

      case 'Factory Patterns':
      case 'Simple Factory':
      case 'Factory Method':
      case 'Abstract Factory':
      case 'Static Factory':
      case 'Function Factory':
      case 'Class-Based Factory':
      case 'Constructor Factory':
      case 'Factory Function with Switch':
      case 'Factory Function with If/Else':
      case 'Factory with Object Mapping':
      case 'Factory with Dictionary / Lookup Table':
      case 'Factory with Registration':
      case 'Factory with Dependency Injection':
      case 'Factory with Configuration':
      case 'Factory with Prototype':
      case 'Factory with Builder Pattern':
      case 'Factory with Singleton':
      case 'Factory with Strategy Pattern':
      case 'Factory with Dependency Injection Container':
      case 'Factory with Plugin Architecture':
        return (
          <FactoryPatterns
            activeLesson={activePage}
            onNavigate={setActivePage}
          />
        )
      
      case 'Singleton Pattern':
      case 'Singleton':
      case 'Class Singleton':
      case 'Static Property Singleton':
      case 'Private Constructor-style Singleton':
      case 'Static Method Singleton':
      case 'Closure Singleton':
      case 'Module Singleton':
      case 'IIFE Singleton':
      case 'Object Literal Singleton':
      case 'Factory Singleton':
      case 'Lazy Singleton':
      case 'Eager Singleton':
      case 'Database Singleton':
      case 'Logger Singleton':
      case 'Configuration Singleton':
      case 'Cache Singleton':
      case 'Authentication Singleton':
      case 'Session Singleton':
      case 'API Client Singleton':
      case 'Event Manager Singleton':
      case 'State Manager Singleton':
        return (
          <Singleton
            activeLesson={activePage}
            onNavigate={setActivePage}
          />
        )

      case 'JavaScript Challenge':
        return <JavaScriptChallenge />
      

      default:
        return (
          <GettingStarted
            activeLesson={activePage}
            onNavigate={setActivePage}
          />
        )
    }
  }

  // Show the landing page without the course layout.
  if (activePage === 'Home') {
    return (
      <HomePage
        onStartLearning={() => setActivePage('Introduction')}
        onBrowseTopics={() => {
          document.getElementById('courses')?.scrollIntoView({
            behavior: 'smooth',
          })
        }}
        onNavigate={setActivePage}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((previous) => !previous)}
      />
    )
  }

  // Show the learning platform after entering the course.
  return (
    <MainLayout
      activeLesson={activePage}
      onSelectLesson={setActivePage}
      onGoHome={() => setActivePage('Home')}
      darkMode={darkMode}
      onToggleDarkMode={() => setDarkMode(!darkMode)}
    >
      {renderPage()}
    </MainLayout>
  )
}

export default App
