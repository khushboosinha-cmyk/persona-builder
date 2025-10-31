import React from 'react'
import './PersonaCard.css'

function PersonaCard({ personaData }) {
  const { 
    name, age, education, status, occupation, location, techLiterate,
    imageUrl, quote, bio, coreNeeds, frustrations, personality, brands,
    paymentMedium, platform
  } = personaData
  
  const hasData = name || age || education || status || occupation || location || 
                  techLiterate || imageUrl || quote || bio || 
                  coreNeeds.some(n => n) || frustrations.some(f => f) || 
                  personality.some(p => p) || brands.some(b => b)

  return (
    <div className="persona-card-wrapper">
      {!hasData ? (
        <div className="empty-state">
          <div className="empty-icon">👤</div>
          <p>Start typing to see your persona come to life!</p>
        </div>
      ) : (
        <div className="persona-layout">
          {/* Left Column */}
          <div className="left-column">
            {/* Profile Card */}
            <div className="profile-card">
              {name && <h1 className="persona-name">{name}</h1>}
              
              {imageUrl && (
                <div className="persona-image-container">
                  <img 
                    src={imageUrl} 
                    alt={name || 'Persona'} 
                    className="persona-image"
                    onError={(e) => {
                      e.target.style.display = 'none'
                    }}
                  />
                </div>
              )}
              
              <div className="persona-details">
                {age && (
                  <div className="detail-row">
                    <div className="detail-label">Age</div>
                    <div className="detail-value">{age}</div>
                  </div>
                )}
                {education && (
                  <div className="detail-row">
                    <div className="detail-label">Education</div>
                    <div className="detail-value">{education}</div>
                  </div>
                )}
                {status && (
                  <div className="detail-row">
                    <div className="detail-label">Status</div>
                    <div className="detail-value">{status}</div>
                  </div>
                )}
                {occupation && (
                  <div className="detail-row">
                    <div className="detail-label">Occupation</div>
                    <div className="detail-value">{occupation}</div>
                  </div>
                )}
                {location && (
                  <div className="detail-row">
                    <div className="detail-label">Location</div>
                    <div className="detail-value">{location}</div>
                  </div>
                )}
                {techLiterate && (
                  <div className="detail-row">
                    <div className="detail-label">Tech Literate</div>
                    <div className="detail-value">{techLiterate}</div>
                  </div>
                )}
              </div>
            </div>

            {/* Quote Card */}
            {quote && (
              <div className="quote-card">
                <div className="quote-icon">"</div>
                <p className="quote-text">{quote}</p>
              </div>
            )}

            {/* Personality Card */}
            {personality.some(p => p) && (
              <div className="personality-card">
                <h3 className="card-title">Personality</h3>
                <div className="personality-pills">
                  {personality.filter(p => p).map((trait, index) => (
                    <div key={index} className="pill">{trait}</div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="right-column">
            {/* Bio Card */}
            {bio && (
              <div className="bio-card">
                <h3 className="card-title">Bio</h3>
                <p className="card-text">{bio}</p>
              </div>
            )}

            {/* Core Needs Card */}
            {coreNeeds.some(n => n) && (
              <div className="needs-card">
                <h3 className="card-title">Core needs</h3>
                <div className="bullet-list">
                  {coreNeeds.filter(n => n).map((need, index) => (
                    <div key={index} className="bullet-item">
                      <span className="bullet">•</span>
                      <p className="bullet-text">{need}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Frustrations Card */}
            {frustrations.some(f => f) && (
              <div className="frustrations-card">
                <h3 className="card-title">Frustrations</h3>
                <div className="bullet-list">
                  {frustrations.filter(f => f).map((frustration, index) => (
                    <div key={index} className="bullet-item">
                      <span className="bullet">•</span>
                      <p className="bullet-text">{frustration}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Brands Card */}
            {brands.some(b => b) && (
              <div className="brands-card">
                <h3 className="card-title">Brands</h3>
                <div className="brands-grid">
                  {brands.filter(b => b).map((brand, index) => (
                    <div key={index} className="brand-image-wrapper">
                      <img 
                        src={brand} 
                        alt={`Brand ${index + 1}`}
                        className="brand-image"
                        onError={(e) => {
                          e.target.style.display = 'none'
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Payment Medium & Platform Row */}
            <div className="bottom-row">
              {/* Payment Medium Card */}
              {paymentMedium.length > 0 && (
                <div className="payment-card">
                  <h3 className="card-title">Payment medium</h3>
                  <div className="options-list">
                    {paymentMedium.includes('cash') && (
                      <div className="option-item">
                        <div className="option-icon">💵</div>
                        <p className="option-label">Cash/Cheque</p>
                      </div>
                    )}
                    {paymentMedium.includes('digital') && (
                      <div className="option-item">
                        <div className="option-icon">💳</div>
                        <p className="option-label">Digital Payment</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Platform Card */}
              {platform.length > 0 && (
                <div className="platform-card">
                  <h3 className="card-title">Platform</h3>
                  <div className="options-list">
                    {platform.includes('website') && (
                      <div className="option-item">
                        <div className="option-icon">🖥️</div>
                        <p className="option-label">Website</p>
                      </div>
                    )}
                    {platform.includes('mobile') && (
                      <div className="option-item">
                        <div className="option-icon">📱</div>
                        <p className="option-label">Mobile App</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PersonaCard
