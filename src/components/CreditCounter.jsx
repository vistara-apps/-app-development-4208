import React from 'react'
import { Zap } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function CreditCounter({ variant = 'inline' }) {
  const { state } = useApp()
  const { generationCredits } = state.user

  if (variant === 'banner' && generationCredits <= 1) {
    return (
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
        <div className="flex items-center space-x-2">
          <Zap className="w-5 h-5 text-orange-500" />
          <div>
            <p className="text-sm font-medium text-orange-800">
              Low on credits! You have {generationCredits} generation{generationCredits !== 1 ? 's' : ''} remaining.
            </p>
            <p className="text-xs text-orange-600 mt-1">
              Upgrade to continue creating unlimited stories.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center space-x-2 px-3 py-1 bg-accent/10 rounded-lg">
      <Zap className="w-4 h-4 text-accent" />
      <span className="text-sm font-medium text-text">{generationCredits}</span>
    </div>
  )
}