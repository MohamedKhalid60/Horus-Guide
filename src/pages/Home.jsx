import { Link } from 'react-router-dom'
import PlaceCard from '../components/PlaceCard.jsx'
import { places, tourismTypes } from '../data/places.js'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">Smart tourism guide for Egypt</p>
          <h1>Horus <span>Guide</span></h1>
          <p className="hero-text">
            Welcome to a distinctive travel experience, from planning to arrival.
            Point your camera at a landmark, and Horus Guide uses AI image
            recognition to tell you what you are looking at — with its story,
            read aloud if you like.
          </p>
          <div className="hero-actions">
            <Link className="btn" to="/recognize">📷 Recognize a landmark</Link>
            <Link className="btn ghost" to="/places">Explore places</Link>
          </div>
        </div>
      </section>

      <section className="section container">
        <h2>Tourism types</h2>
        <div className="grid types">
          {tourismTypes.map((type) => (
            <article key={type.id} className="type-card">
              <h3>{type.title}</h3>
              <p>{type.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section container">
        <h2>Featured places</h2>
        <div className="grid places">
          {places.slice(0, 3).map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      </section>

      <section className="section container services">
        <h2>Our services</h2>
        <div className="grid types">
          <article className="type-card">
            <h3>AI Image Recognition</h3>
            <p>Upload or photograph a landmark and get its name with a confidence score.</p>
          </article>
          <article className="type-card">
            <h3>Audio Guide</h3>
            <p>Listen to the description of every place with text-to-speech.</p>
          </article>
          <article className="type-card">
            <h3>Tourism Guide</h3>
            <p>Explore Egyptian destinations by type: ancient, beach, Islamic, and eco.</p>
          </article>
        </div>
      </section>
    </>
  )
}
