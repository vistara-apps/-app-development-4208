import React, { useState, useEffect } from 'react'
import { ArrowLeft, Play, Download, Settings, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { VideoPlayer } from './VideoPlayer'

export function VideoGenerator() {
  const { state, dispatch } = useApp()
  const { currentProject } = state
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationProgress, setGenerationProgress] = useState(0)
  const [videoGenerated, setVideoGenerated] = useState(!!currentProject?.generatedVideoUrl)

  useEffect(() => {
    if (!videoGenerated && currentProject?.storyboardScenes?.length > 0) {
      startVideoGeneration()
    }
  }, [])

  const startVideoGeneration = async () => {
    setIsGenerating(true)
    setGenerationProgress(0)

    // Simulate video generation progress
    const interval = setInterval(() => {
      setGenerationProgress(prev => {
        const newProgress = prev + Math.random() * 15
        if (newProgress >= 100) {
          clearInterval(interval)
          completeVideoGeneration()
          return 100
        }
        return newProgress
      })
    }, 500)
  }

  const completeVideoGeneration = () => {
    const videoUrl = '/api/placeholder/video/demo.mp4'
    
    // Update project with generated video
    const updatedProject = {
      ...currentProject,
      generatedVideoUrl: videoUrl
    }
    
    dispatch({ type: 'UPDATE_PROJECT', payload: updatedProject })
    setVideoGenerated(true)
    setIsGenerating(false)
  }

  const handleBack = () => {
    dispatch({ type: 'SET_VIEW', payload: 'storyboard-editor' })
  }

  const handleDownload = () => {
    // In a real app, this would trigger a download
    alert('Video download started!')
  }

  const handleRegenerateVideo = () => {
    setVideoGenerated(false)
    startVideoGeneration()
  }

  if (!currentProject) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-text mb-4">No project selected</h2>
        <button onClick={handleBack} className="btn-primary">
          Back to Dashboard
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <button 
            onClick={handleBack}
            className="btn-secondary inline-flex items-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Editor</span>
          </button>
          
          <div>
            <h1 className="text-2xl font-bold text-text">{currentProject.projectName}</h1>
            <p className="text-muted text-sm">Video Generator</p>
          </div>
        </div>

        {videoGenerated && (
          <div className="flex items-center space-x-3">
            <button 
              onClick={handleRegenerateVideo}
              className="btn-secondary inline-flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Regenerate</span>
            </button>
            
            <button 
              onClick={handleDownload}
              className="btn-primary inline-flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download</span>
            </button>
          </div>
        )}
      </div>

      {/* Generation Progress */}
      {isGenerating && (
        <div className="card p-8 text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mx-auto mb-6 animate-pulse">
            <Play className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="text-2xl font-bold text-text mb-2">Generating Your Video</h2>
          <p className="text-muted mb-6">
            Our AI is animating your storyboard scenes and adding transitions
          </p>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <div 
              className="bg-gradient-to-r from-primary to-accent h-3 rounded-full transition-all duration-500"
              style={{ width: `${generationProgress}%` }}
            />
          </div>
          
          <div className="text-sm text-muted">
            {Math.round(generationProgress)}% complete
          </div>
          
          {/* Generation Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 text-left">
            <div className={`p-4 rounded-lg ${generationProgress > 20 ? 'bg-green-50 border border-green-200' : 'bg-gray-50'}`}>
              <div className="flex items-center space-x-2 mb-2">
                <div className={`w-2 h-2 rounded-full ${generationProgress > 20 ? 'bg-green-500' : 'bg-gray-300'}`} />
                <span className="font-medium text-sm">Scene Animation</span>
              </div>
              <p className="text-xs text-muted">Adding motion to static scenes</p>
            </div>
            
            <div className={`p-4 rounded-lg ${generationProgress > 60 ? 'bg-green-50 border border-green-200' : 'bg-gray-50'}`}>
              <div className="flex items-center space-x-2 mb-2">
                <div className={`w-2 h-2 rounded-full ${generationProgress > 60 ? 'bg-green-500' : 'bg-gray-300'}`} />
                <span className="font-medium text-sm">Transitions</span>
              </div>
              <p className="text-xs text-muted">Creating smooth scene transitions</p>
            </div>
            
            <div className={`p-4 rounded-lg ${generationProgress > 90 ? 'bg-green-50 border border-green-200' : 'bg-gray-50'}`}>
              <div className="flex items-center space-x-2 mb-2">
                <div className={`w-2 h-2 rounded-full ${generationProgress > 90 ? 'bg-green-500' : 'bg-gray-300'}`} />
                <span className="font-medium text-sm">Final Render</span>
              </div>
              <p className="text-xs text-muted">Compiling final video</p>
            </div>
          </div>
        </div>
      )}

      {/* Generated Video */}
      {videoGenerated && (
        <div className="space-y-6">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-text">Your Generated Video</h3>
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                  Complete
                </span>
              </div>
            </div>
            
            <VideoPlayer 
              src={currentProject.generatedVideoUrl}
              poster="/api/placeholder/800/450"
            />
          </div>

          {/* Video Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card p-6">
              <h4 className="font-semibold text-text mb-3">Video Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Duration:</span>
                  <span className="text-text">24 seconds</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Resolution:</span>
                  <span className="text-text">1920x1080</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Style:</span>
                  <span className="text-text capitalize">{currentProject.stylePreset}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Scenes:</span>
                  <span className="text-text">{currentProject.storyboardScenes?.length || 0}</span>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <h4 className="font-semibold text-text mb-3">Sharing Options</h4>
              <div className="space-y-3">
                <button className="w-full btn-secondary text-left">
                  Share on Social Media
                </button>
                <button className="w-full btn-secondary text-left">
                  Generate Embed Code
                </button>
                <button className="w-full btn-secondary text-left">
                  Copy Shareable Link
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}