'use client'

export default function Footer() {
  return (
    <footer className="bg-surface-dark">
      <div className="border-t border-surface-border-dark" />
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 px-6 md:px-10 py-4 h-auto md:h-16 text-center md:text-left">
        <p className="text-xs text-text-on-dark/60 font-primary">Oracule</p>
        <p className="text-xs text-text-on-dark/40 font-primary">Lagos, Nigeria</p>
        <div className="flex items-center gap-1 text-xs font-primary">
          <a
            href="https://github.com/KingImperio"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-on-dark/60 hover:text-text-on-dark transition-colors duration-200"
          >
            GitHub
          </a>
          <span className="text-text-on-dark/40"> · </span>
          <a
            href="https://linkedin.com/in/agbalaya-adam"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-on-dark/60 hover:text-text-on-dark transition-colors duration-200"
          >
            LinkedIn
          </a>
          <span className="text-text-on-dark/40"> · </span>
          <a
            href="https://x.com/FolaAdam"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-on-dark/60 hover:text-text-on-dark transition-colors duration-200"
          >
            Twitter
          </a>
        </div>
      </div>
    </footer>
  )
}
