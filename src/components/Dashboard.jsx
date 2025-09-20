import React from 'react'
import { Plus, Play, Edit, Trash2, Clock } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { CreditCounter } from './CreditCounter'

export function Dashboard() {
  const { state, dispatch } = useApp()
  const { projects, user } = state

  const handleCreateProject = () => {
    dispatch({ type: 'SET_VIEW', payload: 'create-project' })
  }

  const handleOpenProject = (project) => {
    dispatch({ type: 'SET_CURRENT_PROJECT', payload: project })
    if (project.storyboardScenes.length > 0) {
      dispatch({ type: 'SET_VIEW', payload: 'storyboard-editor' })
    } else {
      dispatch({ type: 'SET_VIEW', payload: 'create-project' })
    }
  }

  const handleDeleteProject = (projectId, e) => {
    e.stopPropagation()
    // In a real app, this would delete from the backend
    console.log('Delete project:', projectId)
  }

  return (
    <div className="animate-fade-in">
      <CreditCounter variant="banner" />
      
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold text-text mb-4">
          Ignite your visual stories
        </h1>
        <p className="text-lg text-muted max-w-2xl mx-auto mb-8">
          Transform your ideas into stunning animated videos with AI-powered storyboard generation, 
          consistent character design, and one-click video synthesis.
        </p>
        <button 
          onClick={handleCreateProject}
          className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Start New Project</span>
        </button>
      </div>

      {/* Projects Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-text">Your Projects</h2>
          <button 
            onClick={handleCreateProject}
            className="btn-secondary inline-flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>New Project</span>
          </button>
        </div>

        {projects.length === 0 ? (
          <div className="card p-12 text-center">
            <div className="w-16 h-16 bg-muted/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Play className="w-8 h-8 text-muted" />
            </div>
            <h3 className="text-xl font-semibold text-text mb-2">No projects yet</h3>
            <p className="text-muted mb-6">Create your first AI-powered story video to get started.</p>
            <button 
              onClick={handleCreateProject}
              className="btn-primary"
            >
              Create Your First Project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div 
                key={project.id}
                className="card p-6 cursor-pointer hover:shadow-lg transition-all duration-250 group"
                onClick={() => handleOpenProject(project)}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-text group-hover:text-primary transition-colors">
                    {project.projectName}
                  </h3>
                  <button
                    onClick={(e) => handleDeleteProject(project.id, e)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-50 rounded"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
                
                <p className="text-muted text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs text-muted">
                    <Clock className="w-3 h-3" />
                    <span>2 hours ago</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {project.generatedVideoUrl ? (
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-md">
                        Complete
                      </span>
                    ) : project.storyboardScenes.length > 0 ? (
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-md">
                        In Progress
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                        Draft
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Edit className="w-6 h-6 text-primary" />
          </div>
          <h3 className="font-semibold text-text mb-2">AI Storyboard</h3>
          <p className="text-sm text-muted">Generate visual storyboards from text descriptions</p>
        </div>
        
        <div className="card p-6 text-center">
          <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Play className="w-6 h-6 text-accent" />
          </div>
          <h3 className="font-semibold text-text mb-2">Style Consistency</h3>
          <p className="text-sm text-muted">Maintain character and visual style across scenes</p>
        </div>
        
        <div className="card p-6 text-center">
          <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-6 h-6 text-purple-500" />
          </div>
          <h3 className="font-semibold text-text mb-2">Video Synthesis</h3>
          <p className="text-sm text-muted">One-click animated video generation</p>
        </div>
      </div>
    </div>
  )
}