import { useState, type FormEvent } from "react"
import { business, fullAddress } from "../data/business"

export function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") || "").trim()
    const email = String(data.get("email") || "").trim()
    const message = String(data.get("message") || "").trim()
    const subject = encodeURIComponent(`Hair appointment inquiry from ${name || "website"}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    )
    setSent(true)
    window.location.href = `mailto:${business.email}?subject=${subject}&body=${body}`
  }

  return (
    <article className="page">
      <header className="page-hero">
        <p className="eyebrow">Contact</p>
        <h1>Book &amp; customer service</h1>
        <p className="lede">
          Reach Katrina for appointments, billing questions, cancellations, or
          privacy requests. We respond during studio hours: {business.hours}.
        </p>
      </header>

      <div className="page-body contact-grid">
        <section>
          <h2>Merchant contact details</h2>
          <address className="contact-card">
            <p>
              <strong>{business.legalName}</strong>
              <br />
              Trading as {business.tradingName} — Hair services
            </p>
            <p>{fullAddress}</p>
            <p>
              Phone:{" "}
              <a href={business.phoneHref}>{business.phone}</a>
              <br />
              Email:{" "}
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </p>
            <p>
              Merchant outlet country: United States
              <br />
              Jurisdiction: {business.jurisdiction}
            </p>
          </address>
        </section>

        <section>
          <h2>Send a message</h2>
          {sent ? (
            <p className="form-success" role="status">
              Your email app should open with your message. If it does not,
              write us directly at{" "}
              <a href={`mailto:${business.email}`}>{business.email}</a>.
            </p>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <label>
                Full name
                <input name="name" type="text" autoComplete="name" required />
              </label>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder="Service you want, preferred dates, and any notes about your hair"
                />
              </label>
              <button type="submit" className="btn">
                Send message
              </button>
            </form>
          )}
        </section>
      </div>
    </article>
  )
}
