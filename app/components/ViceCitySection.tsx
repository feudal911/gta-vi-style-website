'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function ViceCitySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const image = imageRef.current
    const title = titleRef.current
    const text = textRef.current
    const stats = statsRef.current

    if (!section || !image || !title || !text || !stats) return

    // ScrollTrigger para efeito parallax na imagem
    ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      animation: gsap.to(image, {
        y: -100,
        scale: 1.1,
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

    // ScrollTrigger para animação do texto
    ScrollTrigger.create({
      trigger: section,
      start: "top 70%",
      end: "top 30%",
      scrub: true,
      animation: gsap.fromTo(text, 
        { 
          opacity: 0, 
          x: -100,
          rotationY: -15
        },
        { 
          opacity: 1, 
          x: 0,
          rotationY: 0,
          ease: "power2.out"
        }
      )
    })

    // ScrollTrigger para animação das estatísticas
    ScrollTrigger.create({
      trigger: section,
      start: "top 60%",
      end: "top 40%",
      scrub: true,
      animation: gsap.fromTo(stats, 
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
      {/* Imagem de fundo com parallax */}
      <div 
        ref={imageRef}
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />

      {/* Overlay gradiente */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent z-10" />

      {/* Conteúdo */}
      <div className="relative z-20 container mx-auto px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Coluna esquerda - Título e texto */}
          <div className="text-white">
            <h2 
              ref={titleRef}
              className="text-6xl md:text-7xl font-bold mb-8 leading-tight"
            >
              VICE CITY
            </h2>
            
            <div 
              ref={textRef}
              className="space-y-6 text-lg md:text-xl leading-relaxed"
            >
              <p>
                Uma cidade que nunca dorme, onde o luxo e o perigo se encontram nas sombras dos arranha-céus art déco.
              </p>
              <p>
                Explore as praias douradas de Vice Beach, navegue pelos canais de Downtown, e descubra os segredos escondidos nos becos de Little Havana.
              </p>
              <p>
                Uma metrópole inspirada na vibrante Miami dos anos 80, repleta de neon, música eletrônica e uma atmosfera que respira nostalgia e rebeldia.
              </p>
            </div>
          </div>

          {/* Coluna direita - Estatísticas */}
          <div 
            ref={statsRef}
            className="grid grid-cols-2 gap-8"
          >
            <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
              <div className="text-4xl font-bold text-gta-gold mb-2">2.5x</div>
              <div className="text-sm text-gray-300">Maior que GTA V</div>
            </div>
            
            <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
              <div className="text-4xl font-bold text-gta-gold mb-2">100+</div>
              <div className="text-sm text-gray-300">Missões únicas</div>
            </div>
            
            <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
              <div className="text-4xl font-bold text-gta-gold mb-2">4K</div>
              <div className="text-sm text-gray-300">Resolução nativa</div>
            </div>
            
            <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
              <div className="text-4xl font-bold text-gta-gold mb-2">60fps</div>
              <div className="text-sm text-gray-300">Performance</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
