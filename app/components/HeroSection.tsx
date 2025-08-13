'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const logo = logoRef.current
    const video = videoRef.current
    const overlay = overlayRef.current

    if (!section || !logo || !video || !overlay) return

    // Timeline principal para a seção hero
    const tl = gsap.timeline()

    // Animação inicial do logo
    tl.fromTo(logo, 
      { 
        opacity: 0, 
        scale: 0.5, 
        y: 100 
      },
      { 
        opacity: 1, 
        scale: 1, 
        y: 0, 
        duration: 1.5, 
        ease: "power2.out" 
      }
    )

    // Animação do overlay
    tl.fromTo(overlay, 
      { 
        opacity: 0 
      },
      { 
        opacity: 1, 
        duration: 1 
      }, 
      "-=0.5"
    )

    // Animação do vídeo (fade in)
    tl.fromTo(video, 
      { 
        opacity: 0, 
        scale: 1.1 
      },
      { 
        opacity: 1, 
        scale: 1, 
        duration: 2 
      }, 
      "-=1"
    )

    // ScrollTrigger para efeito parallax no vídeo
    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom top",
      scrub: true,
      animation: gsap.to(video, {
        y: 100,
        ease: "none"
      })
    })

    // ScrollTrigger para fade out do logo ao rolar
    ScrollTrigger.create({
      trigger: section,
      start: "top center",
      end: "center center",
      scrub: true,
      animation: gsap.to(logo, {
        opacity: 0,
        y: -50,
        ease: "none"
      })
    })

    // ScrollTrigger para fade in do overlay ao rolar
    ScrollTrigger.create({
      trigger: section,
      start: "top center",
      end: "center center",
      scrub: true,
      animation: gsap.to(overlay, {
        opacity: 0.8,
        ease: "none"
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
      className="section-fullscreen relative flex items-center justify-center"
    >
      {/* Vídeo de fundo */}
      <video
        ref={videoRef}
        className="parallax-bg"
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
      >
        <source src="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4" type="video/mp4" />
        {/* Fallback para imagem se o vídeo não carregar */}
      </video>

      {/* Overlay escuro */}
      <div 
        ref={overlayRef}
        className="absolute inset-0 bg-black bg-opacity-40 z-10"
      />

      {/* Logo e título principal */}
      <div 
        ref={logoRef}
        className="relative z-20 text-center text-white"
      >
        <h1 className="text-8xl md:text-9xl font-bold mb-6 tracking-wider">
          GTA VI
        </h1>
        <p className="text-xl md:text-2xl font-light tracking-widest mb-8 opacity-90">
          VICE CITY
        </p>
        <button className="btn-gta">
          ASSISTIR TRAILER
        </button>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
