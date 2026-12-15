import { useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { business } from "../data/business"

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link
          to="/"
          className="brand"
          onClick={() => setOpen(false)}
          aria-label={`${business.tradingName} — Home`}
        >
          <img
            className="brand__logo brand__logo--pink"
            src="/logo-pink.png"
            alt=""
            width={720}
            height={325}
          />
          <img
            className="brand__logo brand__logo--white"
            src="/logo-white.png"
            alt=""
            width={720}
            height={325}
          />
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span className="nav-toggle__bars" data-open={open || undefined} />
        </button>

        <nav
          id="primary-nav"
          className="primary-nav"
          data-open={open || undefined}
          aria-label="Primary"
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                isActive ? "primary-nav__link is-active" : "primary-nav__link"
              }
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/services#book"
            className="btn btn--small"
            onClick={() => setOpen(false)}
          >
            Book appointment
          </Link>
        </nav>
      </div>
    </header>
  )
}
