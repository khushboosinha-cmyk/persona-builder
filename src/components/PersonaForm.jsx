import React from 'react'
import './PersonaForm.css'

function PersonaForm({ personaData, onInputChange, onArrayChange, onCheckboxChange }) {
  return (
    <div className="persona-form">
      <h2>Persona Details</h2>
      <p className="form-subtitle">Fill in all the information below to create a comprehensive user persona</p>
      
      {/* Profile Section */}
      <div className="form-section">
        <h3 className="section-title">Profile Information</h3>
        
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={personaData.name}
            onChange={(e) => onInputChange('name', e.target.value)}
            placeholder="e.g., Kristin Watson"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="imageUrl">Image URL</label>
          <input
            id="imageUrl"
            type="text"
            value={personaData.imageUrl}
            onChange={(e) => onInputChange('imageUrl', e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="form-input"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="age">Age</label>
            <input
              id="age"
              type="text"
              value={personaData.age}
              onChange={(e) => onInputChange('age', e.target.value)}
              placeholder="e.g., 27"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="education">Education</label>
            <input
              id="education"
              type="text"
              value={personaData.education}
              onChange={(e) => onInputChange('education', e.target.value)}
              placeholder="e.g., Masters in Business"
              className="form-input"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="status">Status</label>
            <input
              id="status"
              type="text"
              value={personaData.status}
              onChange={(e) => onInputChange('status', e.target.value)}
              placeholder="e.g., Single"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="occupation">Occupation</label>
            <input
              id="occupation"
              type="text"
              value={personaData.occupation}
              onChange={(e) => onInputChange('occupation', e.target.value)}
              placeholder="e.g., Sales Manager"
              className="form-input"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="location">Location</label>
            <input
              id="location"
              type="text"
              value={personaData.location}
              onChange={(e) => onInputChange('location', e.target.value)}
              placeholder="e.g., Sydney"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="techLiterate">Tech Literate</label>
            <input
              id="techLiterate"
              type="text"
              value={personaData.techLiterate}
              onChange={(e) => onInputChange('techLiterate', e.target.value)}
              placeholder="e.g., High"
              className="form-input"
            />
          </div>
        </div>
      </div>

      {/* Bio & Quote Section */}
      <div className="form-section">
        <h3 className="section-title">Bio & Quote</h3>
        
        <div className="form-group">
          <label htmlFor="bio">Bio</label>
          <textarea
            id="bio"
            value={personaData.bio}
            onChange={(e) => onInputChange('bio', e.target.value)}
            placeholder="Write a brief biography about this persona..."
            className="form-textarea"
            rows="4"
          />
        </div>

        <div className="form-group">
          <label htmlFor="quote">Quote</label>
          <textarea
            id="quote"
            value={personaData.quote}
            onChange={(e) => onInputChange('quote', e.target.value)}
            placeholder="A quote that represents this persona..."
            className="form-textarea"
            rows="3"
          />
        </div>
      </div>

      {/* Personality Section */}
      <div className="form-section">
        <h3 className="section-title">Personality Traits</h3>
        <div className="form-group">
          {[0, 1, 2, 3].map((index) => (
            <input
              key={index}
              type="text"
              value={personaData.personality[index]}
              onChange={(e) => onArrayChange('personality', index, e.target.value)}
              placeholder={`Trait ${index + 1} (e.g., Introvert, Thinker)`}
              className="form-input"
              style={{ marginBottom: '8px' }}
            />
          ))}
        </div>
      </div>

      {/* Core Needs Section */}
      <div className="form-section">
        <h3 className="section-title">Core Needs</h3>
        <div className="form-group">
          {[0, 1, 2].map((index) => (
            <textarea
              key={index}
              value={personaData.coreNeeds[index]}
              onChange={(e) => onArrayChange('coreNeeds', index, e.target.value)}
              placeholder={`Core need ${index + 1}...`}
              className="form-textarea"
              rows="2"
              style={{ marginBottom: '8px' }}
            />
          ))}
        </div>
      </div>

      {/* Frustrations Section */}
      <div className="form-section">
        <h3 className="section-title">Frustrations</h3>
        <div className="form-group">
          {[0, 1, 2].map((index) => (
            <textarea
              key={index}
              value={personaData.frustrations[index]}
              onChange={(e) => onArrayChange('frustrations', index, e.target.value)}
              placeholder={`Frustration ${index + 1}...`}
              className="form-textarea"
              rows="2"
              style={{ marginBottom: '8px' }}
            />
          ))}
        </div>
      </div>

      {/* Brands Section */}
      <div className="form-section">
        <h3 className="section-title">Brands (Image URLs)</h3>
        <div className="form-group">
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <input
              key={index}
              type="text"
              value={personaData.brands[index]}
              onChange={(e) => onArrayChange('brands', index, e.target.value)}
              placeholder={`Brand ${index + 1} image URL`}
              className="form-input"
              style={{ marginBottom: '8px' }}
            />
          ))}
        </div>
      </div>

      {/* Payment & Platform Section */}
      <div className="form-section">
        <h3 className="section-title">Payment Medium</h3>
        <div className="checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={personaData.paymentMedium.includes('cash')}
              onChange={(e) => onCheckboxChange('paymentMedium', 'cash', e.target.checked)}
            />
            Cash/Cheque
          </label>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={personaData.paymentMedium.includes('digital')}
              onChange={(e) => onCheckboxChange('paymentMedium', 'digital', e.target.checked)}
            />
            Digital Payment
          </label>
        </div>
      </div>

      <div className="form-section">
        <h3 className="section-title">Platform</h3>
        <div className="checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={personaData.platform.includes('website')}
              onChange={(e) => onCheckboxChange('platform', 'website', e.target.checked)}
            />
            Website
          </label>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={personaData.platform.includes('mobile')}
              onChange={(e) => onCheckboxChange('platform', 'mobile', e.target.checked)}
            />
            Mobile App
          </label>
        </div>
      </div>
    </div>
  )
}

export default PersonaForm
