import { Link } from "react-router-dom"
import {
  business,
  formatServicePrice,
  services,
} from "../data/business"

export function Services() {
  return (
    <article className="page">
      <header className="page-hero">
        <p className="eyebrow">Services &amp; pricing</p>
        <h1>Hair service menu</h1>
        <p className="lede">
          All prices are in {business.currency} and confirmed before payment.
          “From” prices may adjust for hair length, density, or color
          complexity. Louisiana sales tax, if applicable, will be shown on your
          receipt.
        </p>
      </header>

      <div className="page-body">
        <ul className="service-detail-list">
          {services.map((service) => (
            <li key={service.id} id={service.id} className="service-detail">
              <div className="service-detail__top">
                <h2>{service.name}</h2>
                <p className="service-price">
                  <span className="service-price__amount">
                    {formatServicePrice(service)}
                  </span>
                  <span className="service-price__currency">
                    {business.currency}
                  </span>
                </p>
              </div>
              <p>{service.details}</p>
              <dl className="spec-list">
                <div>
                  <dt>Duration</dt>
                  <dd>{service.duration}</dd>
                </div>
                <div>
                  <dt>Delivery</dt>
                  <dd>{service.delivery}</dd>
                </div>
                <div>
                  <dt>Payment timing</dt>
                  <dd>
                    Due at booking confirmation or at the appointment, as agreed
                    in writing. Event deposits may be required to hold a date.
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>

        <section className="callout" id="book">
          <h2>How to book</h2>
          <ol>
            <li>
              Email{" "}
              <a href={`mailto:${business.email}`}>{business.email}</a> or call{" "}
              <a href={business.phoneHref}>{business.phone}</a> with the service
              you want and preferred dates.
            </li>
            <li>
              We confirm appointment time, studio location, and the total in{" "}
              {business.currency} (including any deposit).
            </li>
            <li>
              You pay by secure card. Your statement will show{" "}
              <strong>{business.billingDescriptor}</strong>.
            </li>
          </ol>
          <p>
            By booking, you agree to our{" "}
            <Link to="/terms">Terms &amp; Conditions</Link> and{" "}
            <Link to="/refunds">Refund &amp; Cancellation Policy</Link>.
          </p>
          <Link to="/contact" className="btn">
            Contact to book
          </Link>
        </section>

        <section className="prose">
          <h2>How services are delivered</h2>
          <p>
            Hair services are performed in person at our New Orleans, Louisiana
            studio during booked appointment times. Special-event styling may be
            delivered on-location when arranged in writing; any travel fee is
            disclosed before payment. There is no shipping of goods unless a
            retail product purchase is expressly agreed; product prices and any
            shipping cost in {business.currency} will be confirmed before your
            card is charged.
          </p>
        </section>
      </div>
    </article>
  )
}
