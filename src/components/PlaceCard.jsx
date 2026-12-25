import { useState } from 'react'

export default function PlaceCard({ place }) {
  const [expanded, setExpanded] = useState(false)

  const speak = () => {
    const utterance = new SpeechSynthesisUtterance(`${place.name}. ${place.description}`)
    utterance.lang = 'en-US'
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }

  return (
    <article className="place-card">
      <div className="place-media" aria-hidden="true">
        <span>{place.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
        <em>{place.type}</em>
      </div>
      <div className="place-body">
        <h3>{place.name}</h3>
        <p className="place-city">{place.city}</p>
        <p className={`place-desc ${expanded ? 'expanded' : ''}`}>{place.description}</p>
        <div className="place-actions">
          <button type="button" onClick={() => setExpanded(!expanded)}>
            {expanded ? 'See less' : 'See more'}
          </button>
          <button type="button" onClick={speak}>🔊 Listen</button>
        </div>
      </div>
    </article>
  )
}
