import React from 'react'
import { Sparkles, User, CreditCard } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Dashboard } from './Dashboard'
import { ProjectCreator } from './ProjectCreator'
import { StoryboardEditor } from './StoryboardEditor'
import { VideoGenerator } from './VideoGenerator'
import { CreditCounter } from './CreditCounter'

export function AppShell() {
  const { state, dispatch } = useApp()
  const { currentView, user } = state

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />
      case 'create-project':
        return <ProjectCreator />
      case 'storyboard-editor':
        return <StoryboardEditor />
      case 'video-generator':
        return <VideoGenerator />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div 
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() => dispatch({ type: 'SET_VIEW', payload: 'dashboard' })}
            >
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-text">StorySpark AI</span>
            </div>

            {/* User Info & Credits */}
            <div className="flex items-center space-x-4">
              <CreditCounter />
              <div className="flex items-center space-x-2 text-sm text-muted">
                <User className="w-4 h-4" />
                <span>{user.email}</span>
              </div>
              <button className="btn-secondary flex items-center space-x-2">
                <CreditCard className="w-4 h-4" />
                <span className="hidden sm:inline">Upgrade</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderCurrentView()}
      </main>
    </div>
  )
}