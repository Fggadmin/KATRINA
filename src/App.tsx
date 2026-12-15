import {
  Navigate,
  RouterProvider,
  createBrowserRouter,
} from "react-router-dom"
import { Layout } from "./components/Layout"
import { About } from "./pages/About"
import { Contact } from "./pages/Contact"
import { Home } from "./pages/Home"
import { NotFound } from "./pages/NotFound"
import { Privacy } from "./pages/Privacy"
import { Refunds } from "./pages/Refunds"
import { Services } from "./pages/Services"
import { Terms } from "./pages/Terms"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "services", element: <Services /> },
      { path: "contact", element: <Contact /> },
      { path: "terms", element: <Terms /> },
      { path: "privacy", element: <Privacy /> },
      { path: "refunds", element: <Refunds /> },
      {
        path: "terms-and-conditions",
        element: <Navigate to="/terms" replace />,
      },
      {
        path: "privacy-policy",
        element: <Navigate to="/privacy" replace />,
      },
      { path: "*", element: <NotFound /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
