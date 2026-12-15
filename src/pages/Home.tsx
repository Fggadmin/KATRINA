import { Link } from "react-router-dom"
import { business, formatServicePrice, services } from "../data/business"

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2400&q=80"

export function Home() {
  return (
    <>
      <section className="hero" aria-label="Welcome">
        <div className="hero__media" aria-hidden="true">
          <img
            src={HERO_IMAGE}
            alt=""
            width={2400}
            height={1600}
            fetchPriority="high"
          />
          <div className="hero__veil" />
        </div>

        <div className="hero__content">
          <img
            className="hero__logo animate-in"
            src="/logo-white.png"
            alt="Glam by Katrina Jarreau"
            width={720}
            height={325}
          />
          <h1 className="hero__headline animate-in animate-in--2">
            Hair care for New Orleans clients, by appointment.
          </h1>
          <p className="hero__lede animate-in animate-in--3">
            Cuts, color, blowouts, and event styling in New Orleans, Louisiana —
            clear pricing in USD and secure card payments.
          </p>
          <div className="hero__actions animate-in animate-in--4">
            <Link to="/services#book" className="btn">
              View services &amp; pricing
            </Link>
            <Link to="/contact" className="btn btn--ghost">
              Book with Katrina
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--about-tease">
        <div className="section__inner about-split">
          <figure className="about-photo">
            <img
              src="/about.jpg"
              alt="Katrina styling a client in her New Orleans studio"
              width={682}
              height={1024}
            />
          </figure>
          <div className="about-copy">
            <p className="eyebrow">About</p>
            <h2>A New Orleans stylist you can trust.</h2>
            <p>
              {business.description} Every visit includes a clear service
              description, confirmed pricing before you pay, and published
              policies for refunds, privacy, and terms.
            </p>
            <Link to="/about" className="text-link">
              Meet Katrina
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="services-preview">
        <div className="section__inner">
          <div className="section__intro">
            <p className="eyebrow">Services</p>
            <h2>Menu &amp; published prices</h2>
            <p className="lede">
              All prices are in {business.currency}. “From” prices may vary by
              hair length or density — the final total is confirmed before your
              card is charged.
            </p>
          </div>

          <ul className="service-list">
            {services.map((service) => (
              <li key={service.id} className="service-row">
                <div>
                  <h3>{service.name}</h3>
                  <p>{service.summary}</p>
                  <p className="service-meta">
                    {service.duration} · {service.delivery}
                  </p>
                </div>
                <p className="service-price">
                  <span className="service-price__amount">
                    {formatServicePrice(service)}
                  </span>
                  <span className="service-price__currency">
                    {business.currency}
                  </span>
                </p>
              </li>
            ))}
          </ul>

          <div className="section__cta">
            <Link to="/services" className="btn">
              Full service menu
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--trust">
        <div className="section__inner">
          <p className="eyebrow">How booking works</p>
          <h2>Transparent appointments and payments.</h2>
          <ol className="steps">
            <li>
              <strong>Choose a service</strong>
              <span>
                Review the menu, timing, and price (or starting price) in USD.
              </span>
            </li>
            <li>
              <strong>Confirm your appointment</strong>
              <span>
                Reach out by phone or email. We confirm date, time, studio
                location, and the amount due before payment.
              </span>
            </li>
            <li>
              <strong>Secure card payment</strong>
              <span>
                Charges appear as <em>{business.billingDescriptor}</em>. Terms,
                privacy, and refund policies are linked in the footer on every
                page.
              </span>
            </li>
          </ol>
        </div>
      </section>
    </>
  )
}
