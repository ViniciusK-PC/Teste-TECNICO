import { Mail } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function Newsletter() {
  return (
    <section className="bg-white py-8 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-6 lg:gap-12">
        {/* Icon and Text */}
        <div className="flex items-center gap-4">
          <div className="text-[#333]">
            <svg
              width="60"
              height="50"
              viewBox="0 0 60 50"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="2"
                y="8"
                width="56"
                height="38"
                rx="2"
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
              />
              <path
                d="M2 12L30 30L58 12"
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
              />
              <path
                d="M25 2L30 8L35 2"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <p className="text-[#333] font-medium">Fique por dentro das</p>
            <p className="text-[#333] font-bold text-lg">novidades e descontos!</p>
          </div>
        </div>

        {/* Form Fields */}
        <div className="flex flex-col sm:flex-row flex-1 gap-4 w-full lg:w-auto">
          <Input
            type="text"
            placeholder="Nome"
            className="flex-1 h-12 border-[#e0e0e0] bg-white"
          />
          <Input
            type="email"
            placeholder="E-mail"
            className="flex-1 h-12 border-[#e0e0e0] bg-white"
          />
          <Button className="h-12 px-8 bg-[#5a9a9a] hover:bg-[#4a8a8a] text-white">
            Enviar
          </Button>
        </div>
      </div>
    </section>
  )
}
