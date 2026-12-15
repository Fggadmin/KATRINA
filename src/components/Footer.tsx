import { Link } from "react-router-dom"
import { business, fullAddress } from "../data/business"
import { CardBrands } from "./CardBrands"

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div>
          <img
            className="site-footer__logo"
            src="/logo-pink.png"
            alt={business.tradingName}
            width={720}
            height={325}
          />
          <p className="site-footer__legal">{business.legalName}</p>
          <p className="muted">
            Registered and operating in {business.jurisdiction}.
          </p>
          <p className="muted">
            Registration / entity ID: {business.registrationNumber}
          </p>
        </div>

        <div>
          <h2 className="site-footer__heading">Contact</h2>
          <address className="site-footer__address">
            {fullAddress}
            <br />
            <a href={business.phoneHref}>{business.phone}</a>
            <br />
            <a href={`mailto:${business.email}`}>{business.email}</a>
          </address>
          <p className="muted">{business.hours}</p>
        </div>

        <div>
          <h2 className="site-footer__heading">Policies</h2>
          <ul className="site-footer__links">
            <li>
              <Link to="/terms">Terms &amp; Conditions</Link>
            </li>
            <li>
              <Link to="/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/refunds">Refund &amp; Cancellation Policy</Link>
            </li>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="site-footer__heading">Payments</h2>
          <p className="muted">
            Card charges appear on your statement as{" "}
            <strong>{business.billingDescriptor}</strong>. All prices are in{" "}
            {business.currency}.
          </p>
          <CardBrands />
        </div>
      </div>

      <div className="site-footer__bar">
        <p>
          © {new Date().getFullYear()} {business.legalName}. All rights
          reserved. Merchant outlet country: United States.
        </p>
      </div>
    </footer>
  )
}
