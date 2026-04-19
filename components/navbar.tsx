"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 lg:px-20">
      <Link 
        href="/" 
        className="text-sm tracking-tight text-foreground transition-opacity hover:opacity-60"
        data-cursor-text="Home"
      >
        Fatma Mourad <span className="text-muted-foreground">. Product Designer</span>
      </Link>

      <div className="flex items-center gap-8">
        <Link
          href="/"
          className={`text-sm transition-opacity hover:opacity-60 ${
            pathname === "/" ? "text-foreground" : "text-muted-foreground"
          }`}
          data-cursor-text="View Work"
        >
          Work
        </Link>
        <Link
          href="/about"
          className={`text-sm transition-opacity hover:opacity-60 ${
            pathname === "/about" ? "text-foreground" : "text-muted-foreground"
          }`}
          data-cursor-text="About Me"
        >
          About
        </Link>
        <a
          href="/Fatma Mourad - Product Designer.pdf"
          download="Fatma Mourad - Product Designer.pdf"
          className="text-sm text-muted-foreground transition-opacity hover:opacity-60"
          data-cursor-text="Download PDF"
        >
          Resume
        </a>
      </div>
    </nav>
  )
}
