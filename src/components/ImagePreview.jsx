import React, { useState } from 'react'
import { Image, Expand } from 'lucide-react'

export function ImagePreview({ 
  src, 
  alt = "Generated scene", 
  variant = "storyboardScene" 
}) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  const isCharacterRef = variant === 'characterReference'
  
  const handleImageLoad = () => {
    setImageLoaded(true)
  }

  const handleImageError = () => {
    setImageError(true)
  }

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded)
  }

  return (
    <>
      <div 
        className={`
          relative bg-gray-100 rounded-lg overflow-hidden cursor-pointer
          ${isCharacterRef ? 'aspect-square' : 'aspect-video'}
          ${imageLoaded ? '' : 'animate-pulse'}
        `}
        onClick={toggleExpanded}
      >
        {/* Loading placeholder */}
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Image className="w-8 h-8 text-gray-400" />
          </div>
        )}

        {/* Error state */}
        {imageError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50">
            <Image className="w-8 h-8 text-gray-400 mb-2" />
            <span className="text-xs text-gray-500">Failed to load</span>
          </div>
        )}

        {/* Generated placeholder since we can't load real images */}
        {!imageError && (
          <div 
            className="w-full h-full bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 flex items-center justify-center"
            onLoad={handleImageLoad}
          >
            <div className="text-white text-center p-4">
              <Image className="w-8 h-8 mx-auto mb-2 opacity-80" />
              <div className="text-xs opacity-80">AI Generated Scene</div>
            </div>
          </div>
        )}

        {/* Expand icon */}
        <div className="absolute top-2 right-2 bg-black/20 rounded-full p-1 opacity-0 hover:opacity-100 transition-opacity">
          <Expand className="w-4 h-4 text-white" />
        </div>
      </div>

      {/* Expanded view modal */}
      {isExpanded && (
        <div 
          className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
          onClick={toggleExpanded}
        >
          <div className="max-w-4xl max-h-full">
            <div className="bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 rounded-lg flex items-center justify-center aspect-video">
              <div className="text-white text-center p-8">
                <Image className="w-16 h-16 mx-auto mb-4 opacity-80" />
                <div className="text-lg opacity-80">AI Generated Scene</div>
                <div className="text-sm opacity-60 mt-2">{alt}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}