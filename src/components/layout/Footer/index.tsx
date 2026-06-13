const Footer = () => {
  return (
    <footer className="w-full py-16 bg-surface border-t border-outline-variant/30">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-container-text mx-auto px-margin-mobile gap-6 md:gap-0">
        <div className="text-center md:text-left">
          <span className="text-label-md text-secondary">
            © {new Date().getFullYear()} Celine Yi
          </span>
          <span className="text-label-md text-secondary/50 ml-2">版权所有 · All rights reserved.</span>
        </div>
        <div className="flex gap-8">
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-label-md text-secondary hover:text-primary transition-colors opacity-80 hover:opacity-100"
          >
            Twitter
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-label-md text-secondary hover:text-primary transition-colors opacity-80 hover:opacity-100"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-label-md text-secondary hover:text-primary transition-colors opacity-80 hover:opacity-100"
          >
            Github
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
