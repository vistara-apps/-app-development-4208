import React, { useState } from 'react'
import { ArrowLeft, Sparkles, Upload, Palette } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { PromptInput } from './PromptInput'
import { StyleSelector } from './StyleSelector'

export function ProjectCreator() {
  const { state, dispatch } = useApp()
  const { currentProject } = state
  
  const [formData, setFormData] = useState({
    projectName: currentProject?.projectName || '',
    description: currentProject?.description || '',
    stylePreset: currentProject?.stylePreset || 'anime',
    characterReferences: currentProject?.characterReferences || []
  })

  const [step, setStep] = useState(1)

  const handleBack = () => {
    dispatch({ type: 'SET_VIEW', payload: 'dashboard' })
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1)
    } else {
      handleCreateStoryboard()
    }
  }

  const handleCreateStoryboard = async () => {
    if (!formData.projectName.trim() || !formData.description.trim()) {
      alert('Please fill in all required fields')
      return
    }

    dispatch({ type: 'SET_LOADING', payload: true })

    // Simulate AI storyboard generation
    const project = {
      id: `project-${Date.now()}`,
      userId: state.user.id,
      projectName: formData.projectName,
      description: formData.description,
      stylePreset: formData.stylePreset,
      characterReferences: formData.characterReferences,
      storyboardScenes: [],
      generatedVideoUrl: null
    }

    // Add project and navigate to storyboard editor
    setTimeout(() => {
      dispatch({ type: 'ADD_PROJECT', payload: project })
      dispatch({ type: 'SET_LOADING', payload: false })
      dispatch({ type: 'SET_VIEW', payload: 'storyboard-editor' })
    }, 2000)
  }

  if (state.isLoading) {
    return (
      <div className="text-center py-20">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mx-auto mb-4 animate-pulse">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-text mb-2">Creating your project...</h2>
        <p className="text-muted">Our AI is preparing your storyboard canvas</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={handleBack}
          className="btn-secondary inline-flex items-center space-x-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>
        
        <div className="flex items-center space-x-2 text-sm text-muted">
          <span>Step {step} of 3</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
        <div 
          className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500"
          style={{ width: `${(step / 3) * 100}%` }}
        />
      </div>

      <div className="card p-8">
        {step === 1 && (
          <div>
            <h1 className="text-3xl font-bold text-text mb-2">Create New Project</h1>
            <p className="text-muted mb-8">Let's start by giving your story a name and description</p>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Project Name *
                </label>
                <input
                  type="text"
                  value={formData.projectName}
                  onChange={(e) => handleInputChange('projectName', e.target.value)}
                  placeholder="My Amazing Story"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Story Description *
                </label>
                <PromptInput 
                  value={formData.description}
                  onChange={(value) => handleInputChange('description', value)}
                  placeholder="Describe your story... A brave knight embarks on a quest to save the kingdom from an ancient dragon..."
                  variant="large"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h1 className="text-3xl font-bold text-text mb-2">Choose Your Style</h1>
            <p className="text-muted mb-8">Select an artistic style that matches your vision</p>
            
            <StyleSelector 
              selected={formData.stylePreset}
              onSelect={(style) => handleInputChange('stylePreset', style)}
              variant="grid"
            />
          </div>
        )}

        {step === 3 && (
          <div>
            <h1 className="text-3xl font-bold text-text mb-2">Character References</h1>
            <p className="text-muted mb-8">Optional: Upload reference images or describe your main characters</p>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
              <Upload className="w-12 h-12 text-muted mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text mb-2">Upload Character References</h3>
              <p className="text-muted mb-4">
                Drop images here or describe your characters in text
              </p>
              <button className="btn-secondary">
                Choose Files
              </button>
            </div>
            
            <div className="mt-6">
              <label className="block text-sm font-medium text-text mb-2">
                Character Descriptions (Optional)
              </label>
              <textarea
                rows={4}
                placeholder="Describe your main characters... The protagonist is a young woman with long red hair wearing medieval armor..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
          <button 
            onClick={() => setStep(Math.max(1, step - 1))}
            className="btn-secondary"
            disabled={step === 1}
          >
            Previous
          </button>
          
          <button 
            onClick={handleNext}
            className="btn-primary inline-flex items-center space-x-2"
            disabled={step === 1 && (!formData.projectName.trim() || !formData.description.trim())}
          >
            <span>{step === 3 ? 'Generate Storyboard' : 'Next'}</span>
            {step === 3 && <Sparkles className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  )
}