"use client"

import { Menu, Search, User, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Header() {
  return (
    <header className="w-full">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-4 lg:px-12">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <svg
            width="40"
            height="50"
            viewBox="0 0 40 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-[#4a4a4a]"
          >
            <path
              d="M20 0C10 0 5 8 5 15C5 20 7 23 7 23C3 25 0 30 0 35C0 43 8 50 20 50C32 50 40 43 40 35C40 30 37 25 33 23C33 23 35 20 35 15C35 8 30 0 20 0Z"
              fill="currentColor"
            />
            <ellipse cx="13" cy="20" rx="3" ry="4" fill="white" />
            <ellipse cx="27" cy="20" rx="3" ry="4" fill="white" />
            <ellipse cx="13" cy="21" rx="1.5" ry="2" fill="#333" />
            <ellipse cx="27" cy="21" rx="1.5" ry="2" fill="#333" />
            <path
              d="M15 30C15 30 17 33 20 33C23 33 25 30 25 30"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-3xl font-light text-[#4a4a4a]">Catus</span>
        </div>

        {/* Search bar */}
        <div className="hidden flex-1 max-w-xl mx-8 md:flex">
          <div className="flex w-full">
            <Input
              type="text"
              placeholder="O que você está buscando?"
              className="rounded-r-none border-r-0 bg-[#f5f5f5] border-[#e0e0e0] h-12"
            />
            <Button className="rounded-l-none bg-[#a8c5c5] hover:bg-[#96b3b3] text-[#333] font-medium px-8 h-12">
              Buscar
            </Button>
          </div>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="text-[#4a4a4a]">
            <User className="h-6 w-6" />
          </Button>
          <Button variant="ghost" size="icon" className="text-[#4a4a4a]">
            <ShoppingCart className="h-6 w-6" />
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex items-center gap-6 px-6 py-3 lg:px-12 border-t border-[#e0e0e0]">
        <Button variant="ghost" size="icon" className="text-[#5a9a9a]">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Menu</span>
        </Button>
        <div className="hidden lg:flex items-center gap-8">
          <a href="#" className="text-[#4a4a4a] hover:text-[#5a9a9a] transition-colors">
            Vestibulum porta
          </a>
          <a href="#" className="text-[#4a4a4a] hover:text-[#5a9a9a] transition-colors">
            Nulla tristique
          </a>
          <a href="#" className="text-[#4a4a4a] hover:text-[#5a9a9a] transition-colors">
            Etiam tincidunt
          </a>
          <a href="#" className="text-[#4a4a4a] hover:text-[#5a9a9a] transition-colors">
            Donec nunc
          </a>
          <a href="#" className="text-[#4a4a4a] hover:text-[#5a9a9a] transition-colors">
            Etiam varius
          </a>
          <a href="#" className="text-[#4a4a4a] hover:text-[#5a9a9a] transition-colors">
            Praesent in
          </a>
        </div>
      </nav>
    </header>
  )
}
