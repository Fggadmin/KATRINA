import { Link } from "react-router-dom"
import { business, fullAddress } from "../data/business"

export function About() {
  return (
    <article className="page">
      <header className="page-hero">
        <p className="eyebrow">About</p>
        <h1>Glam by Katrina Jarreau</h1>
        <p className="lede">
          Professional hairstylist based in New Orleans, Louisiana — cuts,
          color, and styling for clients by appointment.
        </p>
      </header>

      <div className="page-body">
        <img
          className="about-brand-logo"
          src="/logo-pink.png"
          alt="Glam by Katrina Jarreau"
          width={720}
          height={325}
        />
        <figure className="about-photo about-photo--page">
          <img
            src="/about.jpg"
            alt="Katrina Jarreau styling a client in her New Orleans studio"
            width={682}
            height={1024}
          />
        </figure>

        <div className="prose">
          <p>
            {business.tradingName} is the trading name of{" "}
            <strong>{business.legalName}</strong>, a United States business
            registered and operating in the {business.jurisdiction}. Our merchant
            outlet country is the United States. All hair services are delivered
            in person at our New Orleans studio (or on-location for special events
            when arranged in writing).
          </p>
          <p>
            Katrina focuses on personalized hair care: listening to what you want,
            recommending what will work with your hair, and delivering a finished
            look you can maintain. Services are appointment-only. We do not sell
            unclear packages or charge your card before confirming the service and
            price.
          </p>
          <h2>Business details</h2>
          <ul>
            <li>
              <strong>Legal name:</strong> {business.legalName}
            </li>
            <li>
              <strong>Trading name:</strong> {business.tradingName}
            </li>
            <li>
              <strong>Studio address:</strong> {fullAddress}
            </li>
            <li>
              <strong>Registration / entity ID:</strong>{" "}
              {business.registrationNumber}
            </li>
            <li>
              <strong>Customer service:</strong>{" "}
              <a href={`mailto:${business.email}`}>{business.email}</a> ·{" "}
              <a href={business.phoneHref}>{business.phone}</a>
            </li>
            <li>
              <strong>Hours:</strong> {business.hours}
            </li>
            <li>
              <strong>Card statement descriptor:</strong>{" "}
              {business.billingDescriptor}
            </li>
          </ul>
          <p>
            Ready for an appointment?{" "}
            <Link to="/services">See the service menu</Link> or{" "}
            <Link to="/contact">contact Katrina</Link>.
          </p>
        </div>
      </div>
    </article>
  )
}
