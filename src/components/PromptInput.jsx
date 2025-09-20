import React, { useState } from 'react'
import { Send, RotateCcw } from 'lucide-react'

export function PromptInput({ 
  value, 
  onChange, 
  placeholder = "Describe your scene...", 
  variant = "default",
  onGenerate 
}) {
  const [localValue, setLocalValue] = useState(value || '')

  const handleChange = (e) => {
    setLocalValue(e.target.value)
    if (onChange) {
      onChange(e.target.value)
    }
  }

  const handleGenerate = () => {
    if (onGenerate && localValue.trim()) {
      onGenerate(localValue)
    }
  }

  const isLarge = variant === 'large'
  const withHistory = variant === 'withHistory'

  return (
    <div className="space-y-3">
      <div className="relative">
        <textarea
          value={localValue}
          onChange={handleChange}
          placeholder={placeholder}
          rows={isLarge ? 4 : 3}
          className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
        />
        
        {onGenerate && (
          <button
            onClick={handleGenerate}
            disabled={!localValue.trim()}
            className="absolute right-2 bottom-2 p-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        )}
      </div>

      {withHistory && (
        <div className="flex items-center space-x-2">
          <button className="flex items-center space-x-1 text-sm text-muted hover:text-text">
            <RotateCcw className="w-3 h-3" />
            <span>Use previous prompt</span>
          </button>
        </div>
      )}
      
      <div className="text-xs text-muted">
        {localValue.length}/500 characters
      </div>
    </div>
  )
}