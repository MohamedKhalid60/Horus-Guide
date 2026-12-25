import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <section className="section container contact">
      <h2>Contact us</h2>
      <p className="muted">
        We would love to hear from you. If you have any query or suggestion,
        you can contact us here.
      </p>
      {sent ? (
        <p className="status">Message sent. We’ll contact you soon.</p>
      ) : (
        <form onSubmit={submit}>
          <label htmlFor="name">Name</label>
          <input id="name" type="text" placeholder="Your name" required />
          <label htmlFor="email">Email</label>
          <input id="email" type="email" placeholder="Your email" required />
          <label htmlFor="message">Message</label>
          <textarea id="message" rows="6" placeholder="Your message" required />
          <button className="btn" type="submit">Send message</button>
        </form>
      )}
    </section>
  )
}
