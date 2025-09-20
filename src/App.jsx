import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { Dashboard } from './components/Dashboard'
import { ProjectCreator } from './components/ProjectCreator'
import { StoryboardEditor } from './components/StoryboardEditor'
import { VideoGenerator } from './components/VideoGenerator'
import { AppProvider } from './context/AppContext'

function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  )
}

export default App