import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { BRAND } from '../data/brand';

// Module-level flag: plays once on initial entry to '/' and never replays on internal navigation
let hasPlayedIntroOnEntry = false;

interface SpiceParticle {
  angle: number;
  baseRadius: number;
  orbitFactor: number;
  speed: number;
  size: number;
  alpha: number;
  color: string;
  wobbleAmp: number;
  wobbleFreq: number;
  wobblePhase: number;
  side: 'left' | 'right';
  driftOut: number;
  depth: 'far' | 'mid' | 'near';
  twinkleSpeed: number;
  twinklePhase: number;
}

const PALETTE_COLORS = [
  '#D98A35', // Golden Amber
  '#F2E5D0', // Champagne Cream
  '#C46B45', // Terracotta
  '#F5B962', // Warm Saffron Highlight
  '#E69A45', // Bright Spice Gold
];

function createSpiceParticles(count: number, minDim: number): SpiceParticle[] {
  const ringCore = Math.min(minDim * 0.27, 235);
  const particles: SpiceParticle[] = [];

  for (let i = 0; i < count; i++) {
    const r = Math.random();
    const depth: 'far' | 'mid' | 'near' = r < 0.25 ? 'far' : r < 0.85 ? 'mid' : 'near';
    const isRogue = Math.random() < 0.14;
    const spread = isRogue
      ? ringCore * (1.2 + Math.random() * 1.15)
      : ringCore * (0.68 + Math.random() * 0.58);

    particles.push({
      angle: Math.random() * Math.PI * 2,
      baseRadius: spread,
      orbitFactor: 0.72 + Math.random() * 0.52,
      speed: (0.45 + Math.random() * 0.95) * (depth === 'far' ? 0.55 : depth === 'near' ? 1.25 : 1),
      size:
        depth === 'far'
          ? 1.6 + Math.random() * 2.2
          : depth === 'near'
            ? 1.4 + Math.random() * 1.9
            : 0.7 + Math.random() * 1.45,
      alpha:
        depth === 'far'
          ? 0.22 + Math.random() * 0.25
          : depth === 'near'
            ? 0.55 + Math.random() * 0.45
            : 0.4 + Math.random() * 0.55,
      color: PALETTE_COLORS[Math.floor(Math.random() * PALETTE_COLORS.length)],
      wobbleAmp: 4 + Math.random() * 18,
      wobbleFreq: 0.8 + Math.random() * 2.2,
      wobblePhase: Math.random() * Math.PI * 2,
      side: i % 2 === 0 ? 'left' : 'right',
      driftOut: isRogue ? 18 + Math.random() * 44 : 0,
      depth,
      twinkleSpeed: 1.5 + Math.random() * 3.5,
      twinklePhase: Math.random() * Math.PI * 2,
    });
  }

  return particles;
}

export function CinematicIntro() {
  const { pathname } = useLocation();
  const [shouldShow, setShouldShow] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (hasPlayedIntroOnEntry) return false;
    if (pathname !== '/') return false;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      hasPlayedIntroOnEntry = true;
      return false;
    }
    return true;
  });

  const overlayRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);
  const centerLineRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const logoGroupRef = useRef<HTMLDivElement>(null);
  const logoImgRef = useRef<HTMLImageElement>(null);
  const brandTextRef = useRef<HTMLDivElement>(null);
  const skipBtnRef = useRef<HTMLButtonElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const dismissIntro = () => {
    hasPlayedIntroOnEntry = true;
    if (tlRef.current) {
      tlRef.current.kill();
    }
    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.4,
        ease: 'power2.inOut',
        onComplete: () => setShouldShow(false),
      });
    } else {
      setShouldShow(false);
    }
  };

  useEffect(() => {
    if (!shouldShow) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Stage 2 Particle Swirl Animation State driven by GSAP timeline
    const vortexState = {
      entryProgress: 0, // 0 = offscreen left/right streams, 1 = orbiting vortex
      convergeProgress: 0, // 0 = wide orbit, 1 = gently drawn closer around logo
      expandProgress: 0, // 0 = steady vortex, 1 = drifts outward during final camera zoom
      globalOpacity: 0,
      spinRate: 1.35,
    };

    const canvas = canvasRef.current;
    const ctx2d = canvas?.getContext('2d') ?? null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: SpiceParticle[] = [];

    const resizeCanvas = () => {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      if (ctx2d) {
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      const isMobile = width < 640;
      particles = createSpiceParticles(isMobile ? 950 : 1850, Math.min(width, height));
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const renderParticles = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      if (ctx2d && vortexState.globalOpacity > 0.01) {
        // Semi-transparent espresso veil creates organic motion-blur trails
        ctx2d.globalCompositeOperation = 'source-over';
        ctx2d.fillStyle = 'rgba(25, 11, 6, 0.24)';
        ctx2d.fillRect(0, 0, width, height);

        ctx2d.globalCompositeOperation = 'lighter';
        const cx = width * 0.5;
        const cy = height * 0.5;
        const entry = vortexState.entryProgress;
        const converge = vortexState.convergeProgress;
        const expand = vortexState.expandProgress;
        const masterAlpha = vortexState.globalOpacity;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.angle += p.speed * vortexState.spinRate * dt;

          const wobble =
            Math.sin(elapsed * p.wobbleFreq + p.wobblePhase) * p.wobbleAmp * entry;
          const targetR =
            p.baseRadius * (1 - converge * 0.16) +
            wobble +
            p.driftOut * (0.35 + expand * 2.2) +
            expand * 180;

          // Incoming stream offset from left & right edges smoothly spiraling into orbit
          const invEntry = 1 - entry;
          const streamCurve = invEntry * invEntry;
          const startXOffset = (p.side === 'left' ? -width * 0.65 : width * 0.65) * streamCurve;
          const startYOffset =
            (p.side === 'left' ? height * 0.16 : -height * 0.16) * streamCurve;

          const x = cx + Math.cos(p.angle) * targetR * p.orbitFactor + startXOffset;
          const y = cy + Math.sin(p.angle) * targetR + startYOffset;

          // Keep center logo clear & readable once logo appears
          const dx = x - cx;
          const dy = y - cy;
          const distSq = dx * dx + dy * dy;
          const clearRadius = Math.min(width, height) * 0.135;
          if (converge > 0.25 && distSq < clearRadius * clearRadius) {
            continue;
          }

          const twinkle =
            0.65 + 0.35 * Math.sin(elapsed * p.twinkleSpeed + p.twinklePhase);
          const alpha = p.alpha * twinkle * masterAlpha * Math.min(1, entry * 1.35);
          if (alpha <= 0.02) continue;

          ctx2d.globalAlpha = alpha;
          ctx2d.fillStyle = p.color;

          if (p.depth === 'far') {
            ctx2d.beginPath();
            ctx2d.arc(x, y, p.size * 1.4, 0, Math.PI * 2);
            ctx2d.fill();
          } else {
            ctx2d.beginPath();
            ctx2d.arc(x, y, p.size, 0, Math.PI * 2);
            ctx2d.fill();
          }
        }
        ctx2d.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(renderParticles);
    };

    rafId = requestAnimationFrame(renderParticles);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          hasPlayedIntroOnEntry = true;
          setShouldShow(false);
        },
      });
      tlRef.current = tl;

      // STAGE 1: Central Champagne Line & Luxury Theatre Curtains Opening
      tl.fromTo(
        centerLineRef.current,
        { scaleY: 0, opacity: 0 },
        { scaleY: 1, opacity: 1, duration: 0.7, ease: 'power3.out' }
      )
        .to(centerLineRef.current, { opacity: 0, duration: 0.25, ease: 'power2.out' }, '+=0.05')
        .to(
          leftCurtainRef.current,
          { xPercent: -100, duration: 1.15, ease: 'power4.inOut' },
          '<'
        )
        .to(
          rightCurtainRef.current,
          { xPercent: 100, duration: 1.15, ease: 'power4.inOut' },
          '<'
        )

        // STAGE 2: Golden Spice Dust Swirl emerges from left & right streams into orbital vortex
        .to(
          vortexState,
          {
            globalOpacity: 1,
            entryProgress: 1,
            duration: 1.75,
            ease: 'power3.out',
          },
          '-=0.55'
        )
        // Soft golden spotlight blooms behind center as vortex forms
        .fromTo(
          spotlightRef.current,
          { opacity: 0, scale: 0.6 },
          { opacity: 1, scale: 1, duration: 1.1, ease: 'power2.out' },
          '-=1.05'
        )

        // MSK Logo emerges initially as a subtle dark silhouette in the center
        .fromTo(
          logoGroupRef.current,
          { scale: 0.52, opacity: 0 },
          { scale: 0.88, opacity: 0.24, duration: 0.7, ease: 'power2.out' },
          '-=0.85'
        )
        .set(logoImgRef.current, { filter: 'brightness(0.22) contrast(1.2) blur(3px)' }, '<')

        // Golden particles gently converge toward the center & illuminate the actual MSK Logo sharp & bright
        .to(vortexState, {
          convergeProgress: 1,
          spinRate: 0.55,
          duration: 1.15,
          ease: 'power2.inOut',
        })
        .to(
          logoGroupRef.current,
          {
            scale: 1,
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
          },
          '<'
        )
        .to(
          logoImgRef.current,
          {
            filter: 'brightness(1) contrast(1) blur(0px)',
            duration: 1.05,
            ease: 'power2.out',
          },
          '<'
        )

        // Brand Name Animation below logo
        .fromTo(
          brandTextRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
          '-=0.55'
        )

        // Brief hold while golden spice-dust vortex slowly rotates around the logo
        .to({}, { duration: 0.65 })

        // CINEMATIC FINISH: Smooth camera zoom through the MSK Logo into existing homepage
        .to([brandTextRef.current, skipBtnRef.current], {
          opacity: 0,
          y: 12,
          duration: 0.35,
          ease: 'power2.in',
        })
        .to(
          vortexState,
          {
            expandProgress: 1,
            globalOpacity: 0,
            duration: 1.25,
            ease: 'power2.inOut',
          },
          '-=0.15'
        )
        .to(
          logoGroupRef.current,
          {
            scale: 20,
            duration: 1.8,
            ease: 'power3.in',
          },
          '<'
        )
        .to(
          [backdropRef.current, spotlightRef.current, canvasRef.current],
          {
            opacity: 0,
            duration: 1.2,
            ease: 'power2.inOut',
          },
          '-=1.35'
        )
        .to(
          logoGroupRef.current,
          {
            opacity: 0,
            duration: 0.55,
            ease: 'power2.out',
          },
          '-=0.55'
        );
    }, overlayRef);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, [shouldShow]);

  if (!shouldShow) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-label="MSK Shahul Bhai Biryani Cinematic Brand Intro"
      className="fixed inset-0 z-[100] flex h-[100svh] w-screen items-center justify-center overflow-hidden"
    >
      {/* Deep Espresso Brown Stage Backdrop */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_56%_at_50%_50%,#281008_0%,#190B06_60%,#110703_100%)]"
      />

      {/* Stage 2: High-Performance Golden Spice Dust Particle Vortex Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
      />

      {/* Soft Golden Amber & Champagne Spotlight Behind MSK Logo */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute top-1/2 left-1/2 z-[6] h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(242,229,208,0.36)_0%,rgba(217,138,53,0.32)_38%,rgba(196,107,69,0.16)_58%,rgba(25,11,6,0)_76%)] blur-2xl sm:h-[460px] sm:w-[460px]"
      />

      {/* Centered Actual MSK Shahul Bhai Logo + Brand Name */}
      <div className="relative z-10 flex items-center justify-center px-6 text-center">
        <div
          ref={logoGroupRef}
          style={{
            opacity: 0,
            transformOrigin: 'center center',
            willChange: 'transform, opacity',
          }}
          className="relative flex items-center justify-center"
        >
          <div className="flex h-36 w-36 items-center justify-center rounded-full border border-[#F2E5D0]/55 bg-[#FFF9F0] p-4 shadow-[0_0_85px_rgba(217,138,53,0.45),0_20px_55px_rgba(0,0,0,0.72)] sm:h-52 sm:w-52 sm:p-5">
            <img
              ref={logoImgRef}
              src={BRAND.logoWebp}
              alt="MSK Shahul Bhai Biryani official logo"
              width={420}
              height={520}
              className="h-full w-auto object-contain"
            />
          </div>
        </div>

        <div
          ref={brandTextRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute top-full left-1/2 mt-7 w-max -translate-x-1/2 text-center"
        >
          <h2 className="font-serif text-2xl font-bold tracking-[0.14em] text-[#F2E5D0] sm:text-4xl">
            MSK Shahul Bhai
          </h2>
          <p className="mt-2 text-[10px] font-semibold tracking-[0.42em] text-[#D98A35] uppercase sm:text-xs">
            BIRYANI &amp; CATERING
          </p>
        </div>
      </div>

      {/* STAGE 1: LEFT & RIGHT LUXURY THEATRE CURTAIN PANELS */}
      <div
        ref={leftCurtainRef}
        aria-hidden="true"
        style={{
          willChange: 'transform',
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(25,11,6,0.96) 0px, rgba(40,16,8,0.92) 38px, rgba(72,30,17,0.45) 74px, rgba(25,11,6,0.98) 114px), linear-gradient(180deg, #190B06 0%, #281008 50%, #190B06 100%)',
        }}
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 border-r border-[#F2E5D0]/15 shadow-[14px_0_40px_rgba(0,0,0,0.85)]"
      />
      <div
        ref={rightCurtainRef}
        aria-hidden="true"
        style={{
          willChange: 'transform',
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(25,11,6,0.96) 0px, rgba(40,16,8,0.92) 38px, rgba(72,30,17,0.45) 74px, rgba(25,11,6,0.98) 114px), linear-gradient(180deg, #190B06 0%, #281008 50%, #190B06 100%)',
        }}
        className="pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2 border-l border-[#F2E5D0]/15 shadow-[-14px_0_40px_rgba(0,0,0,0.85)]"
      />

      {/* STAGE 1: THIN CENTRAL VERTICAL CHAMPAGNE LINE */}
      <div
        ref={centerLineRef}
        aria-hidden="true"
        style={{ transformOrigin: 'center center', willChange: 'transform, opacity' }}
        className="pointer-events-none absolute inset-y-0 left-1/2 z-30 w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#F2E5D0] to-transparent shadow-[0_0_16px_rgba(242,229,208,0.85),0_0_32px_rgba(196,107,69,0.55)]"
      />

      {/* Skip Intro Button */}
      <button
        ref={skipBtnRef}
        type="button"
        onClick={dismissIntro}
        className="absolute top-5 right-5 z-40 cursor-pointer rounded-full border border-[#F2E5D0]/25 bg-[#190B06]/75 px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#F2E5D0] uppercase backdrop-blur-md transition-colors hover:border-[#D98A35] hover:bg-[#C46B45] hover:text-[#FFF9F0] sm:top-7 sm:right-8"
      >
        Skip Intro
      </button>
    </div>
  );
}
