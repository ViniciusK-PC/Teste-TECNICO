import { Facebook, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#4a4a4a] text-white py-12 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Logo and Description */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <svg
              width="40"
              height="50"
              viewBox="0 0 40 50"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-white"
            >
              <path
                d="M20 0C10 0 5 8 5 15C5 20 7 23 7 23C3 25 0 30 0 35C0 43 8 50 20 50C32 50 40 43 40 35C40 30 37 25 33 23C33 23 35 20 35 15C35 8 30 0 20 0Z"
                fill="currentColor"
              />
              <ellipse cx="13" cy="20" rx="3" ry="4" fill="#4a4a4a" />
              <ellipse cx="27" cy="20" rx="3" ry="4" fill="#4a4a4a" />
              <ellipse cx="13" cy="21" rx="1.5" ry="2" fill="#333" />
              <ellipse cx="27" cy="21" rx="1.5" ry="2" fill="#333" />
              <path
                d="M15 30C15 30 17 33 20 33C23 33 25 30 25 30"
                stroke="#4a4a4a"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-3xl font-light">Catus</span>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean vitae orci velit.
            Vestibulum lacus lorem, rutrum non tempor sit amet, ullamcorper ac orci. Proin libero
            lacus, blandit id ante sit amet.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-[#4a4a4a] transition-colors"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-[#4a4a4a] transition-colors"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Institucional */}
        <div>
          <h3 className="font-bold text-lg mb-2">Institucional</h3>
          <div className="w-12 h-0.5 bg-[#5a9a9a] mb-6" />
          <ul className="space-y-3">
            <li>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Sobre nós
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Dolor sit amet
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Consectetur
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Adipiscing elit
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Aliquam
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Metus sapien
              </a>
            </li>
          </ul>
        </div>

        {/* Dúvidas */}
        <div>
          <h3 className="font-bold text-lg mb-2">Dúvidas</h3>
          <div className="w-12 h-0.5 bg-[#5a9a9a] mb-6" />
          <ul className="space-y-3">
            <li>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Fale Conosco
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Comunicados
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Política de Troca e Devolução
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Como Comprar
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
