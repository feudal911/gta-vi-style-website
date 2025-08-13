'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const BranchesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const branchesRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const branches = branchesRef.current;
    const title = titleRef.current;
    const description = descriptionRef.current;

    if (!section || !branches || !title || !description) return;

    // Timeline principal para a seção
    const tl = gsap.timeline();

    // Animação inicial do título
    tl.fromTo(title, 
      { opacity: 0, y: 100, scale: 0.8 },
      { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power3.out" }
    );

    // Animação da descrição
    tl.fromTo(description,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.5"
    );

    // ScrollTrigger para os ramos crescendo
    ScrollTrigger.create({
      trigger: section,
      start: "top center",
      end: "bottom center",
      scrub: true,
      animation: gsap.timeline()
        .to(branches, {
          scale: 1.2,
          duration: 1,
          ease: "power2.out"
        })
        .to(branches, {
          scale: 1.5,
          duration: 1,
          ease: "power2.out"
        }, "+=0.5")
    });

    // ScrollTrigger para movimento parallax dos ramos
    ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      animation: gsap.to(branches, {
        y: -100,
        rotation: 5,
        duration: 1,
        ease: "power1.out"
      })
    });

    // ScrollTrigger para crescimento individual dos ramos
    const branchElements = branches.querySelectorAll('.branch');
    branchElements.forEach((branch, index) => {
      ScrollTrigger.create({
        trigger: section,
        start: `top+=${index * 100} center`,
        end: `bottom-=${(branchElements.length - index) * 100} center`,
        scrub: true,
        animation: gsap.timeline()
          .to(branch, {
            scale: 1.3,
            rotation: index % 2 === 0 ? 15 : -15,
            duration: 1,
            ease: "power2.out"
          })
          .to(branch, {
            scale: 1.8,
            rotation: index % 2 === 0 ? 25 : -25,
            duration: 1,
            ease: "power2.out"
          }, "+=0.3")
      });
    });

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="section-fullscreen relative overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-green-700"
    >
             {/* Background com textura de folhas */}
       <div className="absolute inset-0 opacity-20">
         <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
       </div>

      {/* Conteúdo principal */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h2 
          ref={titleRef}
          className="text-6xl md:text-8xl font-bold text-white mb-8 drop-shadow-2xl"
        >
          RAMOS
        </h2>
        
        <p 
          ref={descriptionRef}
          className="text-xl md:text-2xl text-green-100 mb-16 max-w-3xl leading-relaxed"
        >
          Crescendo e se expandindo como a natureza selvagem de Vice City
        </p>

        {/* Container dos ramos */}
        <div 
          ref={branchesRef}
          className="relative w-full max-w-6xl h-96 flex items-center justify-center"
        >
          {/* Ramo central */}
          <div className="branch absolute w-4 h-64 bg-gradient-to-t from-brown-800 via-brown-600 to-brown-400 rounded-full transform rotate-12 origin-bottom">
            {/* Galhos laterais */}
            <div className="absolute top-1/4 left-0 w-3 h-20 bg-gradient-to-r from-brown-700 to-brown-500 rounded-full transform -rotate-45 origin-left"></div>
            <div className="absolute top-1/2 right-0 w-3 h-24 bg-gradient-to-l from-brown-700 to-brown-500 rounded-full transform rotate-45 origin-right"></div>
            <div className="absolute top-3/4 left-0 w-2 h-16 bg-gradient-to-r from-brown-700 to-brown-500 rounded-full transform -rotate-30 origin-left"></div>
          </div>

          {/* Ramo esquerdo */}
          <div className="branch absolute left-1/4 w-3 h-48 bg-gradient-to-t from-brown-800 via-brown-600 to-brown-400 rounded-full transform -rotate-15 origin-bottom">
            <div className="absolute top-1/3 right-0 w-2 h-18 bg-gradient-to-l from-brown-700 to-brown-500 rounded-full transform rotate-60 origin-right"></div>
            <div className="absolute top-2/3 left-0 w-2 h-14 bg-gradient-to-r from-brown-700 to-brown-500 rounded-full transform -rotate-30 origin-left"></div>
          </div>

          {/* Ramo direito */}
          <div className="branch absolute right-1/4 w-3 h-52 bg-gradient-to-t from-brown-800 via-brown-600 to-brown-400 rounded-full transform rotate-20 origin-bottom">
            <div className="absolute top-1/4 left-0 w-2 h-20 bg-gradient-to-r from-brown-700 to-brown-500 rounded-full transform -rotate-60 origin-left"></div>
            <div className="absolute top-1/2 right-0 w-2 h-16 bg-gradient-to-l from-brown-700 to-brown-500 rounded-full transform rotate-30 origin-right"></div>
          </div>

          {/* Ramos menores */}
          <div className="branch absolute left-1/3 top-1/4 w-2 h-32 bg-gradient-to-t from-brown-700 to-brown-500 rounded-full transform -rotate-25 origin-bottom"></div>
          <div className="branch absolute right-1/3 top-1/3 w-2 h-28 bg-gradient-to-t from-brown-700 to-brown-500 rounded-full transform rotate-35 origin-bottom"></div>
          <div className="branch absolute left-1/2 top-1/2 w-2 h-24 bg-gradient-to-t from-brown-700 to-brown-500 rounded-full transform -rotate-10 origin-bottom"></div>

          {/* Folhas decorativas */}
          <div className="absolute top-1/4 left-1/4 w-6 h-6 bg-green-500 rounded-full opacity-60 transform rotate-45"></div>
          <div className="absolute top-1/3 right-1/3 w-4 h-4 bg-green-400 rounded-full opacity-70 transform -rotate-30"></div>
          <div className="absolute top-1/2 left-1/3 w-5 h-5 bg-green-600 rounded-full opacity-50 transform rotate-15"></div>
          <div className="absolute top-2/3 right-1/4 w-3 h-3 bg-green-300 rounded-full opacity-80 transform -rotate-20"></div>
        </div>

        {/* Texto flutuante */}
        <div className="absolute bottom-20 left-10 text-green-200 text-sm opacity-60 transform -rotate-12">
          Crescimento Natural
        </div>
        <div className="absolute bottom-32 right-16 text-green-200 text-sm opacity-60 transform rotate-12">
          Expansão Selvagem
        </div>
        <div className="absolute top-1/3 left-20 text-green-200 text-sm opacity-60 transform -rotate-45">
          Vida Urbana
        </div>
      </div>

      {/* Efeito de partículas flutuantes */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-green-300 rounded-full opacity-30 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default BranchesSection;
