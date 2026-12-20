import { useEffect } from "react"
import { Routes, Route, useLocation } from "react-router"
import Home from "./pages/Home"
import ArticlePage from "./pages/ArticlePage"
import NotFound from "./pages/NotFound"

export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <main className="px-6 py-12 max-w-5xl mx-auto">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ArticlePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  )
}
