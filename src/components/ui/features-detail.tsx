"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface DashboardTab {
  id: number;
  title: string;
  src: string;
  alt: string;
}

interface FeaturesDetailProps {
  heading?: string;
  description?: string;
  dashboardTabs?: DashboardTab[];
}

export default function FeaturesDetail({
  heading = "Not everything powerful has to look complicated",
  description = "Explore the key features that make our platform a game-changer for businesses of all sizes.",
  dashboardTabs = [
    {
      id: 1,
      title: "Innovation",
      src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80",
      alt: "Innovation Dashboard",
    },
    {
      id: 2,
      title: "Technology",
      src: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=1200&q=80",
      alt: "Technology Solutions",
    },
    {
      id: 3,
      title: "Analytics",
      src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200&q=80",
      alt: "Analytics Platform",
    },
    {
      id: 4,
      title: "Intelligence",
      src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&q=80",
      alt: "AI Intelligence",
    },
    {
      id: 5,
      title: "Future",
      src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&q=80",
      alt: "Future Technology",
    }
  ]
}: FeaturesDetailProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const headingRef = useRef<HTMLHeadingElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)
  const sliderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline()

    tl.fromTo(
      headingRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    )
      .fromTo(
        textRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.4"
      )
      .fromTo(
        sliderRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.2"
      )

    gsap.to(".hero-blur", {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    })

    const slideInterval = setInterval(() => {
      nextSlide()
    }, 5000)

    return () => {
      tl.kill()
      clearInterval(slideInterval)
    }
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === dashboardTabs.length - 1 ? 0 : prev + 1))
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <div ref={sectionRef} className="py-8 md:py-16">
      <div className="mx-auto">
        <div>
          <div className="container mx-auto mb-8">
            <h1 ref={headingRef} className="text-4xl text-left font-bold tracking-tight sm:text-5xl">{heading}</h1>
            <p ref={textRef} className="mt-4 text-lg text-muted-foreground text-left">{description}</p>
          </div>
          <div
            ref={sliderRef}
            className="relative h-[60vh] md:h-[70vh] overflow-hidden"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              {dashboardTabs.map((tab, index) => {
                const position = index - currentSlide;
                const isActive = position === 0;
                const zIndex = isActive ? 30 : 20 - Math.abs(position);
                const scale = isActive ? 1 : 1 - 0.1;

                const translateX = position * 100;

                return (
                  <div
                    key={tab.id}
                    className={`absolute transition-all duration-500 ease-in-out rounded-2xl border-4 ${isActive ? 'border-primary/20' : 'border-border/50'} ${isActive ? 'shadow-2xl' : 'shadow-md'}`}
                    style={{
                      transform: `translateX(${translateX}%) scale(${scale})`,
                      zIndex
                    }}
                  >
                    <div className="relative aspect-[16/9] w-[50vw] md:w-[55vw] max-w-full rounded-2xl overflow-hidden">
                      <img
                        src={tab.src}
                        alt={tab.alt}
                        className="w-full h-full object-cover"
                      />
                      {isActive && (
                        <div className="absolute inset-0 bg-black/5 rounded-2xl"></div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center gap-8 mt-8">
            {dashboardTabs.map((tab, index) => (
              <button
                key={tab.id}
                onClick={() => goToSlide(index)}
                className={`p-2 text-sm font-medium transition-all ${currentSlide === index
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"}`}
              >
                {tab.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
