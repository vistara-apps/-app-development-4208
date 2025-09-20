import React, { useState, useEffect } from 'react'
import { ArrowLeft, Plus, Play, Edit3, Trash2, RotateCcw } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { PromptInput } from './PromptInput'
import { ImagePreview } from './ImagePreview'

export function StoryboardEditor() {
  const { state, dispatch } = useApp()
  const { currentProject, user } = state
  const [scenes, setScenes] = useState(currentProject?.storyboardScenes || [])
  const [isGenerating, setIsGenerating] = useState(false)
  const [editingScene, setEditingScene] = useState(null)

  useEffect(() => {
    // Generate initial scenes if none exist
    if (scenes.length === 0) {
      generateInitialScenes()
    }
  }, [])

  const generateInitialScenes = async () => {
    if (!currentProject || user.generationCredits <= 0) return

    setIsGenerating(true)
    dispatch({ type: 'USE_CREDIT' })

    // Simulate AI scene generation based on story description
    const storyDescription = currentProject.description
    const mockScenes = [
      {
        id: 'scene-1',
        projectId: currentProject.id,
        textDescription: `Opening scene: ${storyDescription.slice(0, 100)}...`,
        imageUrl: '/api/placeholder/400/300',
        promptUsed: `${currentProject.stylePreset} style, opening scene, ${storyDescription.slice(0, 50)}`,
        order: 1
      },
      {
        id: 'scene-2',
        projectId: currentProject.id,
        textDescription: `Main action: Character embarks on their journey`,
        imageUrl: '/api/placeholder/400/300',
        promptUsed: `${currentProject.stylePreset} style, main character, journey begins`,
        order: 2
      },
      {
        id: 'scene-3',
        projectId: currentProject.id,
        textDescription: `Conflict: The main challenge appears`,
        imageUrl: '/api/placeholder/400/300',
        promptUsed: `${currentProject.stylePreset} style, dramatic conflict, tension`,
        order: 3
      },
      {
        id: 'scene-4',
        projectId: currentProject.id,
        textDescription: `Resolution: The story concludes`,
        imageUrl: '/api/placeholder/400/300',
        promptUsed: `${currentProject.stylePreset} style, resolution, happy ending`,
        order: 4
      }
    ]

    setTimeout(() => {
      setScenes(mockScenes)
      
      // Update project in context
      const updatedProject = {
        ...currentProject,
        storyboardScenes: mockScenes
      }
      dispatch({ type: 'UPDATE_PROJECT', payload: updatedProject })
      setIsGenerating(false)
    }, 3000)
  }

  const handleBack = () => {
    dispatch({ type: 'SET_VIEW', payload: 'dashboard' })
  }

  const handleAddScene = () => {
    if (user.generationCredits <= 0) {
      alert('No credits remaining. Please upgrade to continue.')
      return
    }

    const newScene = {
      id: `scene-${Date.now()}`,
      projectId: currentProject.id,
      textDescription: '',
      imageUrl: null,
      promptUsed: '',
      order: scenes.length + 1
    }
    
    setEditingScene(newScene)
  }

  const handleGenerateScene = async (sceneDescription) => {
    if (!sceneDescription.trim() || user.generationCredits <= 0) return

    setIsGenerating(true)
    dispatch({ type: 'USE_CREDIT' })

    // Simulate AI image generation
    setTimeout(() => {
      const newScene = {
        ...editingScene,
        textDescription: sceneDescription,
        imageUrl: '/api/placeholder/400/300',
        promptUsed: `${currentProject.stylePreset} style, ${sceneDescription}`
      }

      const updatedScenes = [...scenes, newScene]
      setScenes(updatedScenes)
      
      // Update project
      const updatedProject = {
        ...currentProject,
        storyboardScenes: updatedScenes
      }
      dispatch({ type: 'UPDATE_PROJECT', payload: updatedProject })
      
      setEditingScene(null)
      setIsGenerating(false)
    }, 2000)
  }

  const handleRegenerateScene = async (scene) => {
    if (user.generationCredits <= 0) {
      alert('No credits remaining. Please upgrade to continue.')
      return
    }

    setIsGenerating(true)
    dispatch({ type: 'USE_CREDIT' })

    // Simulate regeneration
    setTimeout(() => {
      const updatedScenes = scenes.map(s => 
        s.id === scene.id 
          ? { ...s, imageUrl: `/api/placeholder/400/300?v=${Date.now()}` }
          : s
      )
      setScenes(updatedScenes)
      
      const updatedProject = {
        ...currentProject,
        storyboardScenes: updatedScenes
      }
      dispatch({ type: 'UPDATE_PROJECT', payload: updatedProject })
      setIsGenerating(false)
    }, 2000)
  }

  const handleDeleteScene = (sceneId) => {
    const updatedScenes = scenes.filter(s => s.id !== sceneId)
    setScenes(updatedScenes)
    
    const updatedProject = {
      ...currentProject,
      storyboardScenes: updatedScenes
    }
    dispatch({ type: 'UPDATE_PROJECT', payload: updatedProject })
  }

  const handleGenerateVideo = () => {
    if (scenes.length === 0) {
      alert('Please add at least one scene before generating video.')
      return
    }
    dispatch({ type: 'SET_VIEW', payload: 'video-generator' })
  }

  if (!currentProject) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-text mb-4">No project selected</h2>
        <button 
          onClick={handleBack}
          className="btn-primary"
        >
          Back to Dashboard
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <button 
            onClick={handleBack}
            className="btn-secondary inline-flex items-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          
          <div>
            <h1 className="text-2xl font-bold text-text">{currentProject.projectName}</h1>
            <p className="text-muted text-sm">Storyboard Editor</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button 
            onClick={handleAddScene}
            className="btn-secondary inline-flex items-center space-x-2"
            disabled={user.generationCredits <= 0}
          >
            <Plus className="w-4 h-4" />
            <span>Add Scene</span>
          </button>
          
          <button 
            onClick={handleGenerateVideo}
            className="btn-primary inline-flex items-center space-x-2"
            disabled={scenes.length === 0}
          >
            <Play className="w-4 h-4" />
            <span>Generate Video</span>
          </button>
        </div>
      </div>

      {/* Loading State */}
      {isGenerating && (
        <div className="card p-8 text-center mb-8">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Edit3 className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-text mb-2">Generating scene...</h3>
          <p className="text-muted">Our AI is creating your visual story</p>
        </div>
      )}

      {/* Scene Editor Modal */}
      {editingScene && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="card p-6 max-w-lg w-full">
            <h3 className="text-lg font-semibold text-text mb-4">Create New Scene</h3>
            <PromptInput
              placeholder="Describe this scene... A mysterious figure approaches the castle gates..."
              variant="withHistory"
              onGenerate={handleGenerateScene}
            />
            <div className="flex justify-end space-x-3 mt-4">
              <button 
                onClick={() => setEditingScene(null)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Scenes Grid */}
      {scenes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scenes.map((scene, index) => (
            <div key={scene.id} className="card p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-muted">Scene {index + 1}</span>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => handleRegenerateScene(scene)}
                    className="p-1 hover:bg-gray-100 rounded"
                    disabled={user.generationCredits <= 0}
                  >
                    <RotateCcw className="w-4 h-4 text-muted" />
                  </button>
                  <button
                    onClick={() => handleDeleteScene(scene.id)}
                    className="p-1 hover:bg-red-50 rounded"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </div>

              <ImagePreview 
                src={scene.imageUrl}
                alt={scene.textDescription}
                variant="storyboardScene"
              />

              <p className="text-sm text-text mt-3 line-clamp-3">
                {scene.textDescription}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="card p-12 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Edit3 className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-xl font-semibold text-text mb-2">Creating your storyboard...</h3>
          <p className="text-muted">Our AI is analyzing your story and generating initial scenes</p>
        </div>
      )}
    </div>
  )
}