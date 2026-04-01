import Image from "next/image"

export function Hero() {
  return (
    <section className="relative w-full h-[500px] lg:h-[600px]">
      <Image
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-mWtuejvwi09wVi9DVq7M89KB3825jO.png"
        alt="Sala de estar moderna com sofá e poltrona verde"
        fill
        className="object-cover object-center"
        priority
      />
    </section>
  )
}
