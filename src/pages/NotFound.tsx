import { Link } from "react-router-dom"

export function NotFound() {
  return (
    <article className="page">
      <header className="page-hero">
        <h1>Page not found</h1>
        <p className="lede">
          That link does not exist. Return home or contact us for help.
        </p>
        <Link to="/" className="btn">
          Back to home
        </Link>
      </header>
    </article>
  )
}
