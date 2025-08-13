'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const characters = [
  {
    name: "LUCIA",
    role: "Protagonista",
    description: "Uma jovem ambiciosa em busca de sua fortuna nas ruas de Vice City.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
  },
  {
    name: "JASON",
    role: "Co-protagonista",
    description: "Um ex-soldado com um passado misterioso e habilidades letais.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
  },
  {
    name: "TONY",
    role: "Antagonista",
    description: "O implacável chefe do crime organizado de Vice City.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
  },
  {
    name: "MARIA",
    role: "Aliada",
    description: "Uma informante confiável com conexões em toda a cidade.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
  }
]

export default function CharactersSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const charactersRef = useRef<HTMLDivElement>(null)
  const backgroundRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const title = titleRef.current
    const characters = charactersRef.current
    const background = backgroundRef.current

    if (!section || !title || !characters || !background) return

    // ScrollTrigger para efeito parallax no background
    ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      animation: gsap.to(background, {
        y: -50,
        scale: 1.05,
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
          rotationX: -15
        },
        { 
          opacity: 1, 
          y: 0,
          rotationX: 0,
          ease: "power2.out"
        }
      )
    })

    // ScrollTrigger para animação dos personagens
    ScrollTrigger.create({
      trigger: section,
      start: "top 70%",
      end: "top 30%",
      scrub: true,
      animation: gsap.fromTo(characters, 
        { 
          opacity: 0, 
          y: 100,
          scale: 0.8
        },
        { 
          opacity: 1, 
          y: 0,
          scale: 1,
          ease: "back.out(1.7)"
        }
      )
    })

    // Animação individual para cada personagem
    const characterCards = characters.querySelectorAll('.character-card')
    characterCards.forEach((card, index) => {
      ScrollTrigger.create({
        trigger: card,
        start: "top 85%",
        end: "top 15%",
        scrub: true,
        animation: gsap.fromTo(card, 
          { 
            opacity: 0, 
            x: index % 2 === 0 ? -100 : 100,
            rotationY: index % 2 === 0 ? -15 : 15
          },
          { 
            opacity: 1, 
            x: 0,
            rotationY: 0,
            ease: "power2.out"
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
      {/* Background com parallax */}
      <div 
        ref={backgroundRef}
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />

      {/* Overlay escuro */}
      <div className="absolute inset-0 bg-black/60 z-10" />

      {/* Conteúdo */}
      <div className="relative z-20 container mx-auto px-8 lg:px-16 text-center">
        {/* Título da seção */}
        <h2 
          ref={titleRef}
          className="text-6xl md:text-7xl font-bold mb-16 text-white"
        >
          PERSONAGENS
        </h2>

        {/* Grid de personagens */}
        <div 
          ref={charactersRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {characters.map((character, index) => (
            <div 
              key={character.name}
              className="character-card group relative overflow-hidden rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 transition-all duration-500 hover:scale-105 hover:bg-white/20"
            >
              {/* Imagem do personagem */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src={character.image}
                  alt={character.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay gradiente */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </div>

              {/* Informações do personagem */}
              <div className="p-6 text-white">
                <h3 className="text-2xl font-bold mb-2 text-gta-gold">
                  {character.name}
                </h3>
                <p className="text-sm text-gray-300 mb-3 uppercase tracking-wider">
                  {character.role}
                </p>
                <p className="text-sm leading-relaxed text-gray-200">
                  {character.description}
                </p>
              </div>

              {/* Efeito de brilho no hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </div>
          ))}
        </div>

        {/* Botão de ação */}
        <div className="mt-16">
          <button className="btn-gta text-lg px-12 py-4">
            EXPLORAR HISTÓRIAS
          </button>
        </div>
      </div>
    </section>
  )
}
