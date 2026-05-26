import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function HeroSection() {
  const portraitRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    // Hero heading words reveal
    tl.from(words.current, {
      y: 60,
      opacity: 0,
      filter: 'blur(10px)',
      duration: 1.2,
      stagger: 0.1,
      ease: 'power4.out',
    }).to(
      [leftRef.current, centerRef.current, rightRef.current],
      { opacity: 1, duration: 1.2, stagger: 0.15, ease: 'power2.out' },
      '-=0.9'
    );

    // Portrait float
    gsap.to(portraitRef.current, {
      y: -18,
      duration: 5,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    });

    // Magnetic effect
    const handleMouseMove = (e: MouseEvent) => {
      const el = portraitRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 400) {
        gsap.to(el, { x: dx / 15, y: dy / 15, scale: 1 + (1 - dist / 400) * 0.05, duration: 0.6, ease: 'power3.out' });
      } else {
        gsap.to(el, { x: 0, y: 0, scale: 1, duration: 1, ease: 'elastic.out(1, 0.3)' });
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const addWordRef = (el: HTMLSpanElement | null, i: number) => {
    if (el) words.current[i] = el;
  };

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden perspective-container bg-[#0C0C0C]">

      {/* Ambient blobs */}
      <div className="absolute inset-0 z-0 opacity-15 gpu pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-primary-container/20 blur-[200px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary-container/20 blur-[180px] rounded-full" />
      </div>

      {/* ── LARGE HERO HEADING (background layer) ── */}
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none px-4"
           style={{ top: '8%' }}>
        <h1
          className="font-kanit font-black uppercase text-center select-none w-full"
          style={{
            fontSize: 'clamp(72px, 14vw, 200px)',
            lineHeight: 0.9,
            letterSpacing: '-0.04em',
            background: 'linear-gradient(180deg, #E5E7EB 0%, #6B7280 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            whiteSpace: 'nowrap',
          }}
        >
          {["HI,", "I'M", 'PRINCE'].map((word, i) => (
            <span
              key={word}
              className="overflow-hidden inline-block"
              style={{ marginRight: i < 2 ? '0.25em' : 0 }}
            >
              <span
                ref={(el) => addWordRef(el, i)}
                className="inline-block gpu"
              >
                {word}
              </span>
            </span>
          ))}
        </h1>
      </div>

      {/* ── BOTTOM CONTENT LAYER ── */}
      {/* Fills remaining height, portrait centered, tagline left, CTA right */}
      <div className="relative z-20 flex flex-col justify-end flex-1 pb-12 md:pb-16 px-5 md:px-margin-desktop min-h-screen">

        {/* Three-column bottom strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end w-full max-w-container-max mx-auto">

          {/* Left — tagline */}
          <div ref={leftRef} className="order-2 md:order-1 mb-4 md:mb-0" style={{ opacity: 0 }}>
            <p className="font-kanit text-[18px] md:text-[20px] font-light text-on-surface-variant max-w-[280px] leading-relaxed">
              an ai engineer driven by building scalable and intelligent solutions.
              specialized in technical mastery and generative ai.
            </p>
          </div>

          {/* Center — portrait */}
          <div ref={centerRef} className="order-1 md:order-2 flex justify-center" style={{ opacity: 0 }}>
            <div
              ref={portraitRef}
              className="relative rounded-full overflow-hidden border border-outline-variant/30 gpu cursor-pointer"
              style={{ width: 'clamp(220px, 28vw, 360px)', height: 'clamp(220px, 28vw, 360px)' }}
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDADbqiGJav5cYhrTBDXswyhg3eeiE0fZ2jeBsxyVkDDbftC9oiQUULRa00ZAuoVCOlgqEedDyNSXWqZAjNO0e_GHyk29qU5ovApInmmFBiMTWfMFPH-0hi2YA8fdTOix3iUeeYx6vpPQF65OIwjJynLUALFFm1tn2oMr58yDIjPe6A7qKhQtwaRtg7v2b9M6MDm1AIJgWejFcFyxjNS2pbjg0M_XwdWajyGBAHInMyGddO-_kVmHlTAslOaVqpXWJi05_e3cMZJA"
                alt="Prince — AI Backend Engineer"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-110"
              />
            </div>
          </div>

          {/* Right — CTA */}
          <div ref={rightRef} className="order-3 flex md:justify-end items-end" style={{ opacity: 0 }}>
            <a
              href="https://github.com/Princevaish"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 group shine-button rounded-full p-2"
            >
              <span className="font-kanit text-[12px] font-semibold tracking-[0.15em] uppercase text-on-surface">
                Start a Project
              </span>
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-outline flex items-center justify-center group-hover:bg-primary group-hover:text-surface group-hover:-rotate-45 transition-all duration-500 ease-out bg-surface/50 backdrop-blur">
                <span className="material-symbols-outlined text-xl md:text-2xl">arrow_outward</span>
              </div>
            </a>
          </div>

        </div>
      </div>

    </section>
  );
}
