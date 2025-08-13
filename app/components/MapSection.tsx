'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const mapLocations = [
  {
    name: "Vice Beach",
    description: "Praias douradas e vida noturna vibrante",
    x: "20%",
    y: "70%",
    color: "bg-blue-500"
  },
  {
    name: "Downtown",
    description: "Centro financeiro e arranha-céus art déco",
    x: "50%",
    y: "40%",
    color: "bg-red-500"
  },
  {
    name: "Little Havana",
    description: "Cultura latina e música cubana",
    x: "80%",
    y: "60%",
    color: "bg-yellow-500"
  },
  {
    name: "Vice Port",
    description: "Porto industrial e contrabando",
    x: "30%",
    y: "30%",
    color: "bg-green-500"
  },
  {
    name: "Starfish Island",
    description: "Ilha exclusiva dos ricos e famosos",
    x: "70%",
    y: "20%",
    color: "bg-purple-500"
  }
]

export default function MapSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const mapRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const locationsRef = useRef<HTMLDivElement>(null)
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    const map = mapRef.current
    const title = titleRef.current
    const locations = locationsRef.current

    if (!section || !map || !title || !locations) return

    // ScrollTrigger para efeito parallax no mapa
    ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      animation: gsap.to(map, {
        y: -100,
        scale: 1.2,
        ease: "none"
      })
    })

    // ScrollTrigger para animação do título
    ScrollTrigger.create({
      trigger: section,
      start: "top 80%",
      end: "top 20%",
      scrub: true,
      animation: gsap.fromTo(title, 
        { 
          opacity: 0, 
          y: 100,
          scale: 0.8
        },
        { 
          opacity: 1, 
          y: 0,
          scale: 1,
          ease: "power2.out"
        }
      )
    })

    // ScrollTrigger para animação das localizações
    ScrollTrigger.create({
      trigger: section,
      start: "top 70%",
      end: "top 30%",
      scrub: true,
      animation: gsap.fromTo(locations, 
        { 
          opacity: 0, 
          y: 50,
          scale: 0.9
        },
        { 
          opacity: 1, 
          y: 0,
          scale: 1,
          ease: "back.out(1.7)"
        }
      )
    })

    // Animação individual para cada localização
    const locationMarkers = locations.querySelectorAll('.location-marker')
    locationMarkers.forEach((marker, index) => {
      ScrollTrigger.create({
        trigger: marker,
        start: "top 85%",
        end: "top 15%",
        scrub: true,
        animation: gsap.fromTo(marker, 
          { 
            opacity: 0, 
            scale: 0,
            rotation: 180
          },
          { 
            opacity: 1, 
            scale: 1,
            rotation: 0,
            ease: "back.out(1.7)"
          }
        )
      })
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        trigger.kill()
      })
    }
  }, [])

  return (
    <section 
      ref={sectionRef} 
      className="section-fullscreen relative flex items-center"
    >
      {/* Background do mapa */}
      <div 
        ref={mapRef}
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />

      {/* Overlay escuro */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* Conteúdo */}
      <div className="relative z-20 container mx-auto px-8 lg:px-16 text-center">
        {/* Título da seção */}
        <h2 
          ref={titleRef}
          className="text-6xl md:text-7xl font-bold mb-16 text-white"
        >
          MAPA DO MUNDO
        </h2>

        {/* Container do mapa interativo */}
        <div className="relative w-full h-96 lg:h-[500px] mb-16">
          {/* Mapa base */}
          <div className="w-full h-full bg-gradient-to-br from-blue-900/30 to-green-900/30 rounded-lg border border-white/20 backdrop-blur-sm">
            {/* Localizações do mapa */}
            <div 
              ref={locationsRef}
              className="relative w-full h-full"
            >
              {mapLocations.map((location, index) => (
                <div
                  key={location.name}
                  className="location-marker absolute group cursor-pointer"
                  style={{
                    left: location.x,
                    top: location.y,
                    transform: 'translate(-50%, -50%)'
                  }}
                  onMouseEnter={() => setHoveredLocation(location.name)}
                  onMouseLeave={() => setHoveredLocation(null)}
                >
                  {/* Marcador da localização */}
                  <div className={`w-4 h-4 ${location.color} rounded-full border-2 border-white shadow-lg transition-all duration-300 group-hover:scale-150 group-hover:shadow-2xl`} />
                  
                  {/* Linha de conexão */}
                  <div className="absolute top-1/2 left-1/2 w-8 h-0.5 bg-white/50 transform -translate-y-1/2 translate-x-2" />
                  
                  {/* Nome da localização */}
                  <div className="absolute top-1/2 left-full ml-4 transform -translate-y-1/2 whitespace-nowrap">
                    <h3 className="text-white font-bold text-lg mb-1">
                      {location.name}
                    </h3>
                    <p className="text-gray-300 text-sm max-w-48 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {location.description}
                    </p>
                  </div>

                  {/* Efeito de pulso */}
                  <div className={`absolute inset-0 w-4 h-4 ${location.color} rounded-full animate-ping opacity-75`} />
                </div>
              ))}
            </div>
          </div>

          {/* Informações do mapa */}
          <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm rounded-lg p-4 text-white text-left">
            <h4 className="font-bold text-lg mb-2">VICE CITY</h4>
            <p className="text-sm text-gray-300">
              Uma cidade vasta e diversificada com mais de 100 locais únicos para explorar.
            </p>
          </div>
        </div>

        {/* Estatísticas do mundo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
            <div className="text-4xl font-bold text-gta-gold mb-2">100+</div>
            <div className="text-sm text-gray-300">Locais únicos</div>
          </div>
          
          <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
            <div className="text-4xl font-bold text-gta-gold mb-2">24/7</div>
            <div className="text-sm text-gray-300">Vida noturna</div>
          </div>
          
          <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
            <div className="text-4xl font-bold text-gta-gold mb-2">∞</div>
            <div className="text-sm text-gray-300">Possibilidades</div>
          </div>
        </div>

        {/* Botão de ação */}
        <div className="mt-12">
          <button className="btn-gta text-lg px-12 py-4">
            EXPLORAR MUNDO
          </button>
        </div>
      </div>
    </section>
  )
}
