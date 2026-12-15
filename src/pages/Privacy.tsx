import { Link } from "react-router-dom"
import { business, fullAddress } from "../data/business"

const effectiveDate = "December 14, 2026"

export function Privacy() {
  return (
    <article className="page">
      <header className="page-hero">
        <p className="eyebrow">Legal</p>
        <h1>Privacy Policy</h1>
        <p className="lede">Effective date: {effectiveDate}</p>
      </header>

      <div className="page-body prose legal">
        <p>
          This Privacy Policy explains how <strong>{business.legalName}</strong>{" "}
          (“Katrina,” “we,” “us”), trading as{" "}
          <strong>{business.tradingName}</strong>, collects, uses, shares, and
          protects personal information when you visit our website, book a hair
          appointment, or contact us.
        </p>

        <h2>1. Who we are</h2>
        <p>
          Controller / business: {business.legalName}, {fullAddress}, United
          States. Contact:{" "}
          <a href={`mailto:${business.email}`}>{business.email}</a>,{" "}
          <a href={business.phoneHref}>{business.phone}</a>.
        </p>

        <h2>2. Information we collect</h2>
        <ul>
          <li>
            <strong>Identity &amp; contact data:</strong> name, email address,
            phone number, and mailing address if you provide it.
          </li>
          <li>
            <strong>Appointment &amp; service data:</strong> services requested,
            appointment times, hair history notes you share, allergies or
            sensitivities you disclose, and photos you send for style reference.
          </li>
          <li>
            <strong>Payment data:</strong> payments are processed by our
            third-party payment processor. We receive payment confirmation,
            partial card metadata (such as last four digits and card brand), and
            billing name/address as needed for receipts and fraud prevention. We
            do not store full card numbers or CVV codes on our systems.
          </li>
          <li>
            <strong>Technical data:</strong> IP address, browser type, device
            type, and pages visited if standard web analytics or hosting logs
            are enabled.
          </li>
        </ul>

        <h2>3. How we use personal information</h2>
        <ul>
          <li>To schedule and deliver hair services</li>
          <li>To respond to inquiries and provide customer service</li>
          <li>To process payments and prevent fraud</li>
          <li>To send booking confirmations, reminders, and receipts</li>
          <li>To comply with legal, tax, and card-network obligations</li>
          <li>
            With your consent, to send occasional studio updates (you may opt
            out at any time)
          </li>
        </ul>

        <h2>4. Legal bases (where applicable)</h2>
        <p>
          We process information as needed to perform a contract with you, to
          comply with law, for legitimate interests such as securing our
          website and improving services, and with consent where required for
          marketing.
        </p>

        <h2>5. Sharing</h2>
        <p>We may share information with:</p>
        <ul>
          <li>
            Payment processors and banks to complete card transactions and
            handle disputes
          </li>
          <li>Scheduling or messaging tools used to run the studio</li>
          <li>
            Professional advisors (e.g., accountant or attorney) under
            confidentiality
          </li>
          <li>
            Authorities when required by law or to protect rights and safety
          </li>
        </ul>
        <p>We do not sell personal information.</p>

        <h2>6. Security</h2>
        <p>
          We use commercially reasonable administrative, technical, and physical
          safeguards, including HTTPS on our website and processor-level
          security for card data. No method of transmission or storage is 100%
          secure.
        </p>

        <h2>7. Retention</h2>
        <p>
          We retain booking, invoice, and client-service notes as needed for the
          relationship and for tax, accounting, and dispute periods (typically
          up to seven years for financial records unless a longer period is
          required).
        </p>

        <h2>8. Your choices and rights</h2>
        <p>
          Depending on your location, you may have rights to access, correct,
          delete, or restrict certain personal information. To make a request,
          email <a href={`mailto:${business.email}`}>{business.email}</a> with
          the subject line “Privacy Request.” We may need to verify your
          identity. California residents may contact us regarding CCPA/CPRA
          disclosures; we do not sell or “share” personal information for
          cross-context behavioral advertising as those terms are commonly
          defined.
        </p>

        <h2>9. Children</h2>
        <p>
          Our website and booking tools are intended for adults booking
          services. Minors may receive hair services only with a parent or
          guardian present and responsible for payment, as we arrange at
          booking. We do not knowingly collect personal information from
          children online.
        </p>

        <h2>10. International visitors</h2>
        <p>
          Our merchant outlet and studio are in the United States. If you
          contact us from outside the U.S., you understand information may be
          processed in the United States.
        </p>

        <h2>11. Changes</h2>
        <p>
          We may update this Privacy Policy by posting a revised version with a
          new effective date.
        </p>

        <h2>12. Contact</h2>
        <p>
          Privacy questions:{" "}
          <a href={`mailto:${business.email}`}>{business.email}</a> ·{" "}
          <a href={business.phoneHref}>{business.phone}</a> · {fullAddress}. See
          also our <Link to="/contact">Contact</Link> page.
        </p>
      </div>
    </article>
  )
}
