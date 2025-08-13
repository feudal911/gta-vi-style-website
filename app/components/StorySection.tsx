'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function StorySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const storyRef = useRef<HTMLDivElement>(null)
  const backgroundRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const title = titleRef.current
    const story = storyRef.current
    const background = backgroundRef.current
    const cta = ctaRef.current

    if (!section || !title || !story || !background || !cta) return

    // ScrollTrigger para efeito parallax no background
    ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      animation: gsap.to(background, {
        y: -80,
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

    // ScrollTrigger para animação da história
    ScrollTrigger.create({
      trigger: section,
      start: "top 70%",
      end: "top 30%",
      scrub: true,
      animation: gsap.fromTo(story, 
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

    // ScrollTrigger para animação do CTA
    ScrollTrigger.create({
      trigger: section,
      start: "top 60%",
      end: "top 40%",
      scrub: true,
      animation: gsap.fromTo(cta, 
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

    // Animação de texto com efeito de digitação
    const storyTexts = story.querySelectorAll('.story-text')
    storyTexts.forEach((text, index) => {
      ScrollTrigger.create({
        trigger: text,
        start: "top 85%",
        end: "top 15%",
        scrub: true,
        animation: gsap.fromTo(text, 
          { 
            opacity: 0, 
            x: index % 2 === 0 ? -100 : 100,
            rotationY: index % 2 === 0 ? -10 : 10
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

      {/* Overlay gradiente */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80 z-10" />

      {/* Conteúdo */}
      <div className="relative z-20 container mx-auto px-8 lg:px-16 text-center">
        {/* Título da seção */}
        <h2 
          ref={titleRef}
          className="text-6xl md:text-7xl font-bold mb-16 text-white"
        >
          A HISTÓRIA
        </h2>

        {/* História principal */}
        <div 
          ref={storyRef}
          className="max-w-4xl mx-auto mb-16 space-y-8"
        >
          <div className="story-text text-white text-lg md:text-xl leading-relaxed">
            <p className="mb-6">
              Em uma cidade onde o sonho americano se transforma em pesadelo, duas almas perdidas encontram seu destino nas ruas de Vice City.
            </p>
            
            <p className="mb-6">
              <span className="text-gta-gold font-bold">Lucia</span>, uma jovem ambiciosa com um passado misterioso, e <span className="text-gta-gold font-bold">Jason</span>, um ex-soldado em busca de redenção, formam uma parceria improvável que mudará para sempre o destino da cidade.
            </p>
            
            <p className="mb-6">
              Quando um golpe milionário dá errado, eles se veem presos em uma teia de traição, corrupção e violência que se estende dos becos de Little Havana até os corredores de poder de Downtown.
            </p>
            
            <p className="mb-6">
              Em um mundo onde todos têm um preço e ninguém é o que parece, eles devem aprender a confiar um no outro enquanto lutam para sobreviver em uma cidade que nunca dorme.
            </p>
            
            <p>
              <span className="text-gta-gold font-bold">GTA VI</span> não é apenas um jogo - é uma experiência cinematográfica que redefine os limites do que é possível em um mundo aberto.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div 
          ref={ctaRef}
          className="text-center"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-8">
            ESTÁ PRONTO PARA A AVENTURA?
          </h3>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="btn-gta text-lg px-12 py-4 order-2 sm:order-1">
              PRÉ-VENDA AGORA
            </button>
            
            <button className="btn-gta bg-transparent border-2 border-gta-gold text-gta-gold hover:bg-gta-gold hover:text-black text-lg px-12 py-4 order-1 sm:order-2">
              ASSISTIR TRAILER
            </button>
          </div>
          
          <p className="text-gray-400 mt-8 text-sm">
            Lançamento previsto para 2025
          </p>
        </div>

        {/* Footer */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center text-gray-500 text-sm">
          <p>© 2025 Rockstar Games. Todos os direitos reservados.</p>
          <p className="mt-2">Uma experiência de mundo aberto como você nunca viu antes.</p>
        </div>
      </div>
    </section>
  )
}
