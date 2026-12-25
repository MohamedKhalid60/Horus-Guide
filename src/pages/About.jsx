import { founders } from '../data/places.js'

export default function About() {
  return (
    <section className="section container">
      <h2>About Horus Guide</h2>
      <p className="about-text">
        Horus Guide is a graduation project that brings AI image recognition to
        Egyptian tourism. A visitor photographs a landmark, the system predicts
        what it is, and the guide presents its description — written and spoken —
        alongside tourism types and featured places across Egypt.
      </p>
      <h2>The founders</h2>
      <div className="grid founders">
        {founders.map((name) => (
          <article key={name} className="founder">
            <span aria-hidden="true">{name.replace('M-', '').charAt(0)}</span>
            <h3>{name}</h3>
          </article>
        ))}
      </div>
    </section>
  )
}
