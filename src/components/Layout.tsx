import { Outlet, useLocation } from "react-router-dom"
import { useEffect } from "react"
import { Header } from "./Header"
import { Footer } from "./Footer"

export function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.documentElement.dataset.page = pathname === "/" ? "home" : "inner"
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
