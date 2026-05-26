import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GradientButton } from '../ui/GradientButton';
import { FadeIn } from '../animations/FadeIn';

gsap.registerPlugin(ScrollTrigger);

const ABOUT_TEXT =
  "AI Backend Engineer with hands-on experience building production-grade AI systems using Django, FastAPI, LangChain, RAG pipelines, and agentic workflows. I design scalable backend architectures that integrate LLMs, vector databases, and intelligent automation into real-world applications — from AI SaaS platforms to document intelligence systems. Strong focus on clean APIs, scalable design, and shipping AI products that work in production.";

const floatingAssets = [
  { icon: 'terminal', delay: '0s' },
  { icon: 'smart_toy', delay: '0.5s', mt: true },
  { icon: 'hub', delay: '0.25s', mtn: true },
  { icon: 'database', delay: '0.75s' },
];

export function AboutSection() {
  const paraRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = paraRef.current;
    if (!el) return;
    const chars = Array.from(el.querySelectorAll('.reveal-char'));
    gsap.to(chars, {
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      stagger: 0.02,
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        end: 'bottom 35%',
        scrub: true,
      },
    });
  }, []);

  const chars = ABOUT_TEXT.split('').map((c, i) => (
    <span
      key={i}
      className="reveal-char inline-block"
      style={{ opacity: 0.1, filter: 'blur(4px)', transform: 'translateY(4px)', willChange: 'transform, opacity, filter' }}
    >
      {c === ' ' ? '\u00A0' : c}
    </span>
  ));

  return (
    <section id="about" className="relative py-40 px-5 md:px-margin-desktop bg-surface overflow-hidden">
      <div className="max-w-container-max mx-auto relative z-10">
        <FadeIn y={40}>
          <h2 className="font-kanit font-bold text-[48px] md:text-[80px] hero-gradient mb-20 uppercase tracking-tighter leading-[1.1]">
            ABOUT ME
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div className="flex flex-col gap-12">
            <p
              ref={paraRef}
              className="font-kanit font-medium text-[40px] leading-tight text-on-surface"
              style={{ lineHeight: 1.2 }}
            >
              {chars}
            </p>
            <div>
              <a href="https://www.linkedin.com/in/prince-vaish-43a40636a/" target="_blank" rel="noopener noreferrer">
                <GradientButton size="lg">Connect on LinkedIn</GradientButton>
              </a>
            </div>
          </div>

          <div className="hidden md:flex flex-col justify-center items-center relative">
            <div className="grid grid-cols-2 gap-8 perspective-container">
              {floatingAssets.map(({ icon, delay, mt, mtn }, i) => (
                <div
                  key={i}
                  className={`w-48 h-48 bg-surface-container border border-outline-variant/20 flex items-center justify-center rounded-xl p-8 hover:bg-primary/5 transition-colors duration-500 gpu ${mt ? 'mt-12' : ''} ${mtn ? '-mt-12' : ''}`}
                  style={{ animation: `float 5s ease-in-out ${delay} infinite alternate` }}
                >
                  <span className="material-symbols-outlined text-primary" style={{ fontSize: '60px', fontVariationSettings: "'FILL' 1" }}>
                    {icon}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          from { transform: translateY(0px); }
          to { transform: translateY(-20px); }
        }
      `}</style>
    </section>
  );
}
