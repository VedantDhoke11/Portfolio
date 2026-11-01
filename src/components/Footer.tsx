export default function Footer() {
  return (
    <footer>
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
        <div className="py-8 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs text-ink-3">
          <p>© {new Date().getFullYear()} Vedant Dhoke · Mumbai, India</p>
          <p>Built with Next.js and Tailwind CSS.</p>
          <a href="#home" className="hover:text-ink transition-colors w-fit">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
