type BrandMarkProps = {
  className?: string
}

export default function BrandMark({ className = '' }: BrandMarkProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-baseline whitespace-nowrap  font-black  leading-none tracking-[-0.075em] ${className}`}
    >
      <span className="mr-1 font-sans text-[1.15em] not-italic text-[#00C8D8] drop-shadow-[0_0_8px_rgba(0,200,216,0.45)]">&gt;</span>
      <span className="-ml-1 mr-1 font-mono text-[1.15em] not-italic text-lime-400">_</span>
      <span className="text-white">evan.</span>
      <span className="bg-gradient-to-r from-[#00C8D8] via-[#54E8B4] to-[#A3E635] bg-clip-text text-transparent">x404</span>
    </span>
  )
}
