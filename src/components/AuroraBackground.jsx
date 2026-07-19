export default function AuroraBackground() {
  return (
    <div className="aurora-layer" aria-hidden="true">
      <div
        className="aurora-blob w-[520px] h-[520px] bg-indigo top-[-120px] left-[-100px] animate-float"
      />
      <div
        className="aurora-blob w-[420px] h-[420px] bg-lilac/70 top-[10%] right-[-140px] animate-floatSlow"
      />
      <div
        className="aurora-blob w-[480px] h-[480px] bg-indigoDeep top-[55%] left-[-160px] animate-float"
        style={{ animationDelay: '3s' }}
      />
      <div
        className="aurora-blob w-[360px] h-[360px] bg-indigoBright/70 bottom-[-140px] right-[10%] animate-floatSlow"
        style={{ animationDelay: '2s' }}
      />
      <div className="absolute inset-0 bg-ink/40" />
    </div>
  )
}
