import { Link } from "react-router-dom"
import {
  business,
  formatServicePrice,
  fullAddress,
  services,
} from "../data/business"

const effectiveDate = "December 14, 2026"

export function Terms() {
  return (
    <article className="page">
      <header className="page-hero">
        <p className="eyebrow">Legal</p>
        <h1>Terms &amp; Conditions</h1>
        <p className="lede">Effective date: {effectiveDate}</p>
      </header>

      <div className="page-body prose legal">
        <p>
          These Terms &amp; Conditions (“Terms”) govern your purchase and use of
          hair services from <strong>{business.legalName}</strong> (“Katrina,”
          “we,” “us,” or “our”), trading as{" "}
          <strong>{business.tradingName}</strong>. By booking or paying for a
          service, you agree to these Terms.
        </p>

        <h2>1. Merchant identity</h2>
        <ul>
          <li>
            <strong>Legal entity:</strong> {business.legalName}
          </li>
          <li>
            <strong>Trading name:</strong> {business.tradingName}
          </li>
          <li>
            <strong>Registered / studio address:</strong> {fullAddress}
          </li>
          <li>
            <strong>Registration / entity ID:</strong>{" "}
            {business.registrationNumber}
          </li>
          <li>
            <strong>Merchant outlet country:</strong> United States
          </li>
          <li>
            <strong>Governing jurisdiction:</strong> {business.jurisdiction}
          </li>
          <li>
            <strong>Customer service:</strong>{" "}
            <a href={`mailto:${business.email}`}>{business.email}</a>,{" "}
            <a href={business.phoneHref}>{business.phone}</a>
          </li>
          <li>
            <strong>Billing descriptor:</strong> Charges on your card statement
            appear as <strong>{business.billingDescriptor}</strong>
          </li>
        </ul>

        <h2>2. Description of goods and services</h2>
        <p>
          We provide professional in-person hair services, including cuts,
          color, blowouts, and special-event styling. Services are delivered by
          appointment at our New Orleans studio, or on-location for events when
          arranged in writing. Current menu and prices:
        </p>
        <ul>
          {services.map((s) => (
            <li key={s.id}>
              <strong>{s.name}</strong> — {formatServicePrice(s)}{" "}
              {business.currency} ({s.duration}). {s.summary}
            </li>
          ))}
        </ul>
        <p>
          Full descriptions are on our <Link to="/services">Services</Link>{" "}
          page. Custom color work, extensions, and bridal parties may be quoted
          separately after consultation. Retail hair products, if offered, are
          sold at the stated shelf or invoice price.
        </p>

        <h2>3. Pricing, currency, and payment</h2>
        <ul>
          <li>
            Prices are stated in United States Dollars ({business.currency}).
            “From” prices may vary by hair length, density, or service
            complexity; the final amount is confirmed before payment.
          </li>
          <li>
            Applicable sales tax, if any, will be disclosed on your receipt or
            invoice.
          </li>
          <li>
            Payment is accepted by major credit and debit cards through our
            payment processor. We do not store full card numbers on our servers.
          </li>
          <li>
            Deposits for special-event bookings are charged when the date is
            held, as stated in your booking confirmation.
          </li>
        </ul>

        <h2>4. Delivery of services</h2>
        <p>
          Hair services are performed in person at the confirmed appointment
          time at our New Orleans, Louisiana studio (or the agreed on-location
          address for event styling). There is no shipping for salon services.
          If you purchase retail products to be shipped, shipping method, cost
          in {business.currency}, and estimated delivery time will be confirmed
          in writing before payment.
        </p>

        <h2>5. Cancellation and refunds</h2>
        <p>
          Cancellations, late arrivals, no-shows, and refunds are governed by
          our <Link to="/refunds">Refund &amp; Cancellation Policy</Link>, which
          is incorporated into these Terms by reference.
        </p>

        <h2>6. Client responsibilities &amp; health</h2>
        <p>
          You agree to provide accurate contact and billing information and to
          arrive on time. Please disclose known allergies, scalp conditions, or
          prior chemical services that may affect results. Patch tests for color
          may be recommended. Results can vary based on hair history and
          condition; we will discuss realistic outcomes during consultation.
        </p>

        <h2>7. Limitation of liability</h2>
        <p>
          To the fullest extent permitted by Louisiana and U.S. law, our total
          liability arising out of any appointment will not exceed the amount
          you paid us for that specific service. We are not liable for indirect,
          incidental, or consequential damages.
        </p>

        <h2>8. Dispute resolution and governing law</h2>
        <p>
          These Terms are governed by the laws of the State of Louisiana,
          United States, without regard to conflict-of-law rules. Exclusive venue
          for disputes lies in the state or federal courts located in Orleans
          Parish, Louisiana, unless applicable consumer law requires otherwise.
          Please contact us first at{" "}
          <a href={`mailto:${business.email}`}>{business.email}</a> to resolve
          concerns in good faith.
        </p>

        <h2>9. Changes</h2>
        <p>
          We may update these Terms by posting a revised version on this page
          with a new effective date. Material changes apply to purchases made
          after the updated date.
        </p>

        <h2>10. Contact</h2>
        <p>
          Questions about these Terms:{" "}
          <Link to="/contact">Contact Us</Link> · {fullAddress} ·{" "}
          <a href={`mailto:${business.email}`}>{business.email}</a> ·{" "}
          <a href={business.phoneHref}>{business.phone}</a>
        </p>
      </div>
    </article>
  )
}
