import React from 'react'
import { Check } from 'lucide-react'
import { clsx } from 'clsx'

const styles = [
  {
    id: 'anime',
    name: 'Anime',
    description: 'Japanese animation style with vibrant colors',
    preview: 'linear-gradient(135deg, #ff6b9d, #ff8e8e, #ffd93d)'
  },
  {
    id: 'watercolor',
    name: 'Watercolor',
    description: 'Soft, flowing artistic style',
    preview: 'linear-gradient(135deg, #a8e6cf, #dcedc1, #ffd3a5)'
  },
  {
    id: 'photorealistic',
    name: 'Photorealistic',
    description: 'Lifelike, detailed imagery',
    preview: 'linear-gradient(135deg, #667eea, #764ba2, #f093fb)'
  },
  {
    id: 'cartoon',
    name: 'Cartoon',
    description: 'Playful, exaggerated style',
    preview: 'linear-gradient(135deg, #4facfe, #00f2fe, #43e97b)'
  },
  {
    id: 'comic',
    name: 'Comic Book',
    description: 'Bold lines and dramatic colors',
    preview: 'linear-gradient(135deg, #fa709a, #fee140, #ff9a9e)'
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Clean, simple design',
    preview: 'linear-gradient(135deg, #667eea, #764ba2, #c471ed)'
  }
]

export function StyleSelector({ selected, onSelect, variant = 'carousel' }) {
  const isCarousel = variant === 'carousel'

  return (
    <div className="space-y-4">
      <div className={clsx(
        'grid gap-4',
        isCarousel ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      )}>
        {styles.map((style) => (
          <div
            key={style.id}
            onClick={() => onSelect(style.id)}
            className={clsx(
              'relative p-4 rounded-xl cursor-pointer transition-all duration-250 border-2',
              selected === style.id
                ? 'border-primary shadow-lg'
                : 'border-gray-200 hover:border-gray-300'
            )}
          >
            {/* Style Preview */}
            <div 
              className="w-full h-24 rounded-lg mb-3"
              style={{ background: style.preview }}
            />
            
            {/* Style Info */}
            <div className="space-y-1">
              <h3 className="font-semibold text-text">{style.name}</h3>
              <p className="text-sm text-muted">{style.description}</p>
            </div>
            
            {/* Selection Indicator */}
            {selected === style.id && (
              <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}