import React, { useState } from 'react'
import PersonaForm from './components/PersonaForm'
import PersonaCard from './components/PersonaCard'
import './App.css'

function App() {
  const [personaData, setPersonaData] = useState({
    name: '',
    age: '',
    education: '',
    status: '',
    occupation: '',
    location: '',
    techLiterate: '',
    imageUrl: '',
    quote: '',
    bio: '',
    coreNeeds: ['', '', ''],
    frustrations: ['', '', ''],
    personality: ['', '', '', ''],
    brands: ['', '', '', '', '', ''],
    paymentMedium: [],
    platform: []
  })

  const handleInputChange = (field, value) => {
    setPersonaData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleArrayChange = (field, index, value) => {
    setPersonaData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }))
  }

  const handleCheckboxChange = (field, value, checked) => {
    setPersonaData(prev => ({
      ...prev,
      [field]: checked 
        ? [...prev[field], value]
        : prev[field].filter(item => item !== value)
    }))
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Persona Builder</h1>
        <p>Create detailed user personas with live preview</p>
      </header>
      
      <div className="main-content">
        <div className="form-section">
          <PersonaForm 
            personaData={personaData}
            onInputChange={handleInputChange}
            onArrayChange={handleArrayChange}
            onCheckboxChange={handleCheckboxChange}
          />
        </div>
        
        <div className="preview-section">
          <PersonaCard personaData={personaData} />
        </div>
      </div>
    </div>
  )
}

export default App


