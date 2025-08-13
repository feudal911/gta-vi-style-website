'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HeroSection from '@/components/HeroSection'
import ViceCitySection from '@/components/ViceCitySection'
import CharactersSection from '@/components/CharactersSection'
import MapSection from '@/components/MapSection'
import BranchesSection from '@/components/BranchesSection'
import StorySection from '@/components/StorySection'

// Registrar o plugin ScrollTrigger
gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Configuração global do ScrollTrigger
    ScrollTrigger.config({
      ignoreMobileResize: true,
    })

    // Limpar todas as instâncias do ScrollTrigger ao desmontar
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <main ref={mainRef} className="relative">
      {/* Seção Hero com vídeo de fundo */}
      <HeroSection />
      
      {/* Seção Vice City */}
      <ViceCitySection />
      
      {/* Seção Personagens */}
      <CharactersSection />
      
      {/* Seção Mapa */}
      <MapSection />
      
      {/* Seção Ramos */}
      <BranchesSection />
      
      {/* Seção História */}
      <StorySection />
    </main>
  )
}
