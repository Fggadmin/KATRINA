import { Link } from "react-router-dom"
import { business, fullAddress } from "../data/business"

const effectiveDate = "December 14, 2026"

export function Refunds() {
  return (
    <article className="page">
      <header className="page-hero">
        <p className="eyebrow">Legal</p>
        <h1>Refund &amp; Cancellation Policy</h1>
        <p className="lede">Effective date: {effectiveDate}</p>
      </header>

      <div className="page-body prose legal">
        <p>
          This policy explains cancellations, late arrivals, no-shows, and
          refunds for hair services from{" "}
          <strong>{business.legalName}</strong> (trading as{" "}
          <strong>{business.tradingName}</strong>). It forms part of our{" "}
          <Link to="/terms">Terms &amp; Conditions</Link>.
        </p>

        <h2>1. Contact for cancellations and refunds</h2>
        <p>
          Email <a href={`mailto:${business.email}`}>{business.email}</a> or
          call <a href={business.phoneHref}>{business.phone}</a>. Include your
          full name, appointment date/time, service booked, and the last four
          digits of the card used if requesting a refund. Studio address:{" "}
          {fullAddress}.
        </p>

        <h2>2. Rescheduling</h2>
        <ul>
          <li>
            You may reschedule once at no charge with at least{" "}
            <strong>24 hours’ notice</strong> before your appointment.
          </li>
          <li>
            Rescheduling with less than 24 hours’ notice may be treated as a
            late cancellation (see below), except for documented emergencies at
            our discretion.
          </li>
        </ul>

        <h2>3. Cancellation by the client</h2>
        <ul>
          <li>
            <strong>Standard appointments</strong> (cut, color, blowout, event
            styling at the studio): Cancel at least 24 hours before your start
            time for a full refund of any prepaid amount (excluding
            non-refundable event deposits described below).
          </li>
          <li>
            <strong>Late cancel (under 24 hours) or no-show:</strong> Prepaid
            amounts are non-refundable. If you have not prepaid, we may charge a
            fee equal to 50% of the booked service price (minimum{" "}
            {business.currency} 25) to your card on file or require payment
            before rebooking.
          </li>
          <li>
            <strong>Special-event / bridal deposits:</strong> Deposits paid to
            hold a date are non-refundable unless we cancel the booking. The
            deposit is applied to your final service total when you keep the
            appointment.
          </li>
        </ul>

        <h2>4. Late arrival</h2>
        <p>
          Arriving more than 15 minutes late may require shortening the service
          to finish on time for the next client, or rescheduling. If we cannot
          complete the service due to late arrival, the appointment may be
          treated as a late cancellation.
        </p>

        <h2>5. Cancellation by Katrina</h2>
        <p>
          If we must cancel and cannot offer a suitable new time within a
          reasonable period, you receive a full refund of amounts paid for the
          affected appointment, including any deposit for that booking.
        </p>

        <h2>6. Satisfaction &amp; service corrections</h2>
        <p>
          If you are unhappy with a service result, contact us within{" "}
          <strong>7 days</strong>. When reasonable, we will offer a corrective
          appointment at no additional service charge. Refunds for completed
          services are considered case-by-case and are not guaranteed once the
          service has been fully delivered.
        </p>

        <h2>7. Refund method and timing</h2>
        <p>
          Approved refunds are issued to the{" "}
          <strong>original payment method</strong>. Card refunds typically
          appear within 5–10 business days depending on your bank. Statement
          descriptor for the original charge:{" "}
          <strong>{business.billingDescriptor}</strong>.
        </p>

        <h2>8. Retail products</h2>
        <p>
          Unopened retail products may be returned within 14 days with receipt
          for a refund to the original payment method. Opened products cannot be
          returned for hygiene reasons unless required by law.
        </p>

        <h2>9. Chargebacks</h2>
        <p>
          Please contact us before filing a card dispute so we can resolve the
          issue quickly. We will provide booking and service records to our
          processor as appropriate.
        </p>

        <h2>10. Governing law</h2>
        <p>
          This policy is governed by the laws of the State of Louisiana, United
          States. Merchant outlet country: United States.
        </p>

        <h2>11. Questions</h2>
        <p>
          <Link to="/contact">Contact customer service</Link> ·{" "}
          <a href={`mailto:${business.email}`}>{business.email}</a> ·{" "}
          <a href={business.phoneHref}>{business.phone}</a>
        </p>
      </div>
    </article>
  )
}
