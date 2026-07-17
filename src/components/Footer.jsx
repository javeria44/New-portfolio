export default function Footer() {
  return (
    <footer className="hairline py-8">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-[10px] uppercase tracking-widest2 text-muted">
          © {new Date().getFullYear()} Javeria Sajid — Crafted in React
        </p>
        <p className="font-display italic text-sm text-gold">Frontend / React Developer</p>
      </div>
    </footer>
  )
}
