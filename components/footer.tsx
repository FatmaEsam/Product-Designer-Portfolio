import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8 md:px-12 lg:px-20">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-muted-foreground">© 2026</span>
        
        <div className="flex items-center gap-6">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground transition-opacity hover:opacity-60"
            data-cursor-text="Open LinkedIn"
          >
            LinkedIn
          </a>
          <a
            href="mailto:fatma@example.com"
            className="text-sm text-muted-foreground transition-opacity hover:opacity-60"
            data-cursor-text="Send Email"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
