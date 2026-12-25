import { useRef, useState } from 'react'
import { fileToBase64, predictImage } from '../services/prediction.js'
import { places } from '../data/places.js'
import PlaceCard from '../components/PlaceCard.jsx'

export default function Recognize() {
  const [preview, setPreview] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  const handleFile = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    setError('')
    setResult(null)
    setPreview(URL.createObjectURL(file))
    setLoading(true)
    try {
      const base64 = await fileToBase64(file)
      const prediction = await predictImage(base64)
      setResult(prediction)
    } catch {
      setError(
        'The recognition service did not respond. It may be sleeping or offline — ' +
        'check VITE_PREDICTION_API_URL in your .env file and try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const matchedPlace = result
    ? places.find((p) => p.name.toLowerCase().includes(String(result.name).toLowerCase()))
    : null

  return (
    <section className="section container recognize">
      <h2>Recognize a landmark</h2>
      <p className="muted">
        Upload a photo, or take one with your camera. Horus Guide sends it to the
        AI prediction service and tells you which landmark it is.
      </p>

      <div
        className="dropzone"
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
      >
        {preview ? (
          <img src={preview} alt="Your uploaded landmark" />
        ) : (
          <p>📷<br />Click to upload or take a photo</p>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        hidden
        onChange={handleFile}
      />

      {loading && <p className="status">Recognizing… please wait</p>}
      {error && <p className="status error">{error}</p>}
      {result && (
        <div className="result">
          <h3>Prediction: {result.name}</h3>
          {result.score !== undefined && (
            <p>Confidence score: {typeof result.score === 'number' && result.score <= 1
              ? `${Math.round(result.score * 100)}%`
              : result.score}</p>
          )}
        </div>
      )}
      {matchedPlace && (
        <div className="grid places single">
          <PlaceCard place={matchedPlace} />
        </div>
      )}
    </section>
  )
}
