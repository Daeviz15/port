"use client"

import { useState, useEffect } from "react"
import LoadingScreen from "../components/LoadingScreen"
import NavBar from "../components/NavBar"
import Home from "../components/sections/Home"
import About from "../components/sections/About"
import Project from "../components/sections/Project"
import Contact from "../components/sections/Contact"

export default function Portfolio() {
  const [loading, setLoading] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLoadingComplete = () => {
    setLoading(false)
  }

  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, window.location.pathname)
    }
    window.scrollTo(0, 0)

    const handleHashChange = () => {
      setMenuOpen(false)
    }

    window.addEventListener("hashchange", handleHashChange)
    return () => window.removeEventListener("hashchange", handleHashChange)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}

      <NavBar menuOpen={menuOpen} setOpen={setMenuOpen} />

      <main className="relative z-10">
        <Home load={loading} />
        <About />
        <Project />
        <Contact />
      </main>
    </div>
  )
}
