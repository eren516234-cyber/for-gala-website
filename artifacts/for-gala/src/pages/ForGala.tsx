import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useSpring } from 'framer-motion';

// --- REAL IMAGE ASSETS ---
import roseImg from "@assets/generated_images/rose.png";
import tulipImg from "@assets/generated_images/tulip.png";
import daisyImg from "@assets/generated_images/daisy.png";
import babysBreathImg from "@assets/generated_images/babys_breath.png";
import catImg from "@assets/generated_images/cat.png";
import teddyImg from "@assets/generated_images/teddy.png";
import butterflyImg from "@assets/generated_images/butterfly.png";
import envelopeImg from "@assets/generated_images/envelope.png";
import coffeeImg from "@assets/generated_images/coffee.png";
import starsClusterImg from "@assets/generated_images/stars_cluster.png";
import ribbonBowImg from "@assets/generated_images/ribbon_bow.png";
import bookImg from "@assets/generated_images/book.png";

// --- GLOBAL SVGS ---
const TornEdgeSVG = () => (
  <svg viewBox="0 0 1440 48" className="w-full h-12 md:h-20 block text-[#FAF8F5] fill-current drop-shadow-sm" preserveAspectRatio="none">
    <path d="M0,48 L1440,48 L1440,24 Q1420,40 1400,20 T1360,30 T1320,15 T1280,35 T1240,10 T1200,40 T1160,20 T1120,35 T1080,15 T1040,30 T1000,10 T960,35 T920,20 T880,40 T840,15 T800,30 T760,10 T720,35 T680,20 T640,40 T600,15 T560,30 T520,10 T480,35 T440,20 T400,40 T360,15 T320,30 T280,10 T240,35 T200,20 T160,40 T120,15 T80,30 T40,10 T0,24 Z" />
  </svg>
);

const WavyGroundSVG = () => (
  <svg viewBox="0 0 1440 120" className="w-full block fill-[#E4E9DC]/60 backdrop-blur-md" preserveAspectRatio="none">
    <path d="M0,120 L1440,120 L1440,60 C1120,120 960,0 720,60 C480,120 320,0 0,60 Z" />
  </svg>
);

const HeartSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

const PaperPlaneSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 2L11 13" />
    <path d="M22 2L15 22L11 13L2 9L22 2Z" />
  </svg>
);

const ShootingStarSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none">
    <path d="M10,90 L90,10" stroke="url(#tailGrad)" strokeWidth="2" strokeLinecap="round" />
    <circle cx="90" cy="10" r="3" fill="#FFF" />
    <defs>
      <linearGradient id="tailGrad" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stopColor="transparent" />
        <stop offset="100%" stopColor="#FFF" stopOpacity="0.8" />
      </linearGradient>
    </defs>
  </svg>
);

// --- UTILITY COMPONENTS ---

interface FloatingElementProps {
  children: React.ReactNode;
  x: string | number;
  y: string | number;
  duration?: number;
  delay?: number;
  rotate?: number;
  scrollSpeed?: number;
}
const FloatingElement = ({ children, x, y, duration = 4, delay = 0, rotate = 0, scrollSpeed = 0 }: FloatingElementProps) => {
  const { scrollY } = useScroll();
  const yOffset = useTransform(scrollY, [0, 2000], [0, scrollSpeed * 2000]);
  
  return (
    <motion.div
      className="absolute z-10 pointer-events-none"
      style={{ left: x, top: y, y: yOffset }}
      initial={{ rotate }}
      animate={{ y: [0, -15, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  );
};

const SectionTitle = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const [showBurst, setShowBurst] = useState(false);
  
  return (
    <motion.div 
      className={`relative inline-block ${className}`}
      onViewportEnter={() => setShowBurst(true)}
      viewport={{ once: true, amount: 0.8 }}
    >
      {showBurst && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none w-full h-full">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-accent"
              initial={{ scale: 0, opacity: 1, x: 0, y: 0 }}
              animate={{ 
                scale: [0, 1.5, 0], 
                opacity: [1, 1, 0],
                x: Math.cos(i * 60 * Math.PI / 180) * 60,
                y: Math.sin(i * 60 * Math.PI / 180) * 60
              }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          ))}
        </div>
      )}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ type: "spring", stiffness: 180, damping: 22 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

// --- GLOBAL EFFECTS ---

const GlobalEffects = () => {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  
  const [ambientHearts, setAmbientHearts] = useState<{id: number, x: number}[]>([]);

  // Cursor sparkle
  useEffect(() => {
    let maxParticles = 15;
    let particles: HTMLElement[] = [];
    const types = ['✦', '♥', '•'];
    let typeIdx = 0;

    const onMouseMove = (e: MouseEvent) => {
      // Throttle slightly
      if (Math.random() > 0.6) return;

      const el = document.createElement('div');
      el.innerText = types[typeIdx++ % types.length];
      el.style.position = 'fixed';
      el.style.left = e.clientX + 'px';
      el.style.top = e.clientY + 'px';
      el.style.pointerEvents = 'none';
      el.style.zIndex = '9999';
      el.style.color = 'var(--color-accent)';
      el.style.fontSize = '12px';
      el.style.transform = 'translate(-50%, -50%) scale(0.5)';
      el.style.transition = 'transform 0.5s ease-out, opacity 0.5s ease-out';
      document.body.appendChild(el);

      void el.offsetWidth; // reflow
      el.style.transform = `translate(-50%, ${-20 - Math.random()*20}px) scale(1.5) rotate(${Math.random()*45 - 20}deg)`;
      el.style.opacity = '0';

      particles.push(el);
      if (particles.length > maxParticles) {
        const old = particles.shift();
        old?.remove();
      }

      setTimeout(() => {
        if (el.parentNode) el.remove();
        particles = particles.filter(p => p !== el);
      }, 500);
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  // Ambient floating hearts
  useEffect(() => {
    const interval = setInterval(() => {
      setAmbientHearts(prev => {
        const next = [...prev, { id: Date.now(), x: Math.random() * 90 + 5 }];
        // keep max 5 hearts
        if (next.length > 5) return next.slice(1);
        return next;
      });
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Scroll Progress Indicator */}
      <div className="fixed left-2 top-1/4 bottom-1/4 w-1 bg-muted/50 rounded-full z-50 overflow-hidden shadow-sm hidden md:block">
        <motion.div 
          className="w-full bg-gradient-to-b from-primary to-accent origin-top"
          style={{ scaleY, height: "100%" }}
        />
      </div>

      {/* Ambient Hearts Container */}
      <div className="fixed inset-0 pointer-events-none z-[1]">
        <AnimatePresence>
          {ambientHearts.map(heart => (
            <motion.div
              key={heart.id}
              className="absolute bottom-0 text-primary/30"
              style={{ left: `${heart.x}%` }}
              initial={{ y: 50, opacity: 0, scale: 0.5 }}
              animate={{ y: -window.innerHeight, opacity: [0, 0.6, 0], scale: 1.5 }}
              transition={{ duration: 15, ease: "linear" }}
              onAnimationComplete={() => setAmbientHearts(p => p.filter(h => h.id !== heart.id))}
            >
              <HeartSVG className="w-8 h-8" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
};

// --- SECTION 1: HERO ---

const HeroSection = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, -300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const titleText = "For Gala.";

  return (
    <motion.section 
      className="relative h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-[hsl(36_45%_96%)] paper-texture"
      style={{ y, opacity }}
    >
      {/* Floating Elements */}
      <FloatingElement x="75%" y="70%" duration={6} scrollSpeed={0.3}>
        <img src={catImg} alt="Cat" className="w-[280px] object-contain opacity-90 drop-shadow-xl" />
      </FloatingElement>
      <FloatingElement x="10%" y="75%" duration={7} delay={1} scrollSpeed={0.4}>
        <img src={teddyImg} alt="Teddy" className="w-[200px] object-contain opacity-85 drop-shadow-lg" />
      </FloatingElement>
      <FloatingElement x="80%" y="20%" duration={5} scrollSpeed={0.1}>
        <motion.img 
          src={starsClusterImg} 
          alt="Stars" 
          className="w-[120px] object-contain"
          animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </FloatingElement>
      <FloatingElement x="15%" y="15%" duration={8} delay={0.5} scrollSpeed={0.2}>
        <motion.img 
          src={ribbonBowImg} 
          alt="Ribbon" 
          className="w-[140px] object-contain drop-shadow-md"
          animate={{ rotate: [-5, 5, -5] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </FloatingElement>

      {/* Autonomous Butterfly */}
      <motion.div 
        className="absolute top-[30%] left-0 pointer-events-none z-20"
        animate={{ x: ['-20vw', '120vw'], y: [0, -40, 20, -20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        <img src={butterflyImg} alt="Butterfly" className="w-[100px] drop-shadow-md" />
      </motion.div>

      {/* Center Content */}
      <div className="z-30 flex flex-col items-center select-none">
        <h1 className="font-dancing text-[clamp(72px,12vw,120px)] font-bold text-foreground leading-none drop-shadow-sm flex">
          {titleText.split('').map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 14, delay: i * 0.08 }}
              className={char === ' ' ? 'w-6' : ''}
            >
              {char}
            </motion.span>
          ))}
        </h1>
        <motion.div
          initial={{ opacity: 0, rotate: -2 }}
          animate={{ opacity: 1, rotate: -2 }}
          transition={{ delay: titleText.length * 0.08 + 0.3, duration: 1 }}
          className="mt-4"
        >
          <span className="font-caveat text-4xl md:text-5xl text-primary drop-shadow-sm">
            from Shourya
          </span>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-12 flex flex-col items-center gap-3 z-30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="font-caveat text-2xl text-muted-foreground">scroll softly</span>
        <motion.div 
          className="w-[1px] h-16 bg-gradient-to-b from-muted-foreground/80 to-transparent"
          animate={{ y: [0, 8, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.section>
  );
};

// --- SECTION 2: FIRST THING ---

const FirstThingSection = () => {
  return (
    <section className="relative min-h-[110vh] flex flex-col bg-gradient-to-b from-[#FAF8F5] to-[#F3EFE9] z-10 pb-20">
      <div className="absolute top-0 w-full -translate-y-[98%] z-20 pointer-events-none">
        <TornEdgeSVG />
      </div>

      <div className="flex-1 flex items-center justify-center relative px-6 w-full max-w-4xl mx-auto pt-24">
        {/* Decorative Parallax Images */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <FloatingElement x="0%" y="10%" scrollSpeed={-0.2} rotate={-20} duration={6}>
            <img src={roseImg} alt="Rose" className="w-[180px] md:w-[260px] opacity-90 drop-shadow-xl" />
          </FloatingElement>
          <FloatingElement x="80%" y="60%" scrollSpeed={-0.1} rotate={15} duration={7} delay={1}>
            <img src={daisyImg} alt="Daisy" className="w-[150px] md:w-[220px] opacity-90 drop-shadow-lg" />
          </FloatingElement>
          <motion.div
            className="absolute right-[10%] top-[20%] text-primary/30"
            animate={{ x: [0, -400], y: [0, 100], opacity: [0, 1, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          >
            <PaperPlaneSVG className="w-16 h-16" />
          </motion.div>
        </div>

        {/* Main Card */}
        <motion.div 
          className="glass-card rounded-[2rem] p-8 md:p-16 relative w-full z-30"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
        >
          {/* Washi tape corners */}
          <div className="absolute -top-4 -left-6 w-32 h-8 washi-tape rotate-[-15deg] shadow-sm z-40" />
          <div className="absolute -top-3 -right-4 w-24 h-8 washi-tape rotate-[10deg] shadow-sm z-40 opacity-80" />

          {/* Sticky Note */}
          <motion.div 
            className="absolute -top-12 right-12 md:-right-8 bg-[#FDF9E2] p-4 shadow-[3px_5px_15px_rgba(0,0,0,0.08)] w-48 rotate-[6deg] z-50 rounded-sm border border-[#F3EAC2]"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", delay: 0.6 }}
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-4 bg-[#E2B7A8]/40 -translate-y-1/2 rotate-[-3deg]" />
            <p className="font-caveat text-2xl text-foreground text-center leading-tight pt-2">
              this one's from the heart ↓
            </p>
          </motion.div>

          <SectionTitle>
            <h2 className="font-playfair italic text-3xl md:text-4xl text-foreground/80 mb-10 text-center">
              The first thing you should know...
            </h2>
          </SectionTitle>

          <div className="font-crimson text-xl md:text-[26px] leading-[1.8] text-foreground space-y-8">
            <p>
              Thank you for always being there. Not just when it was convenient, not just when I asked — but in those quiet moments when I didn't even know I needed someone. You showed up. You always do.
            </p>
            <p>
              Thank you for listening. Really listening. Not to respond. Not to fix things. Just to be there while I found my way through my own words.
            </p>
            <p>
              And thank you — most of all — for understanding me even when I couldn't explain myself. Even when I didn't make sense. You made me feel like I made sense anyway.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// --- SECTION 3: POLAROIDS ---

interface PolaroidCardProps {
  frontImg: string;
  backText: string;
  rotation: number;
  delay: number;
  index: number;
}
const PolaroidCard = ({ frontImg, backText, rotation, delay, index }: PolaroidCardProps) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      className="relative cursor-pointer w-72 h-[380px] shrink-0"
      style={{ perspective: 1500 }}
      initial={{ opacity: 0, y: 50, rotate: rotation - 15 }}
      whileInView={{ opacity: 1, y: 0, rotate: rotation }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 120, damping: 15, delay }}
      whileHover={{ scale: 1.05, zIndex: 40 }}
      onClick={() => setFlipped(!flipped)}
      data-testid={`polaroid-${index}`}
    >
      <motion.div
        className="w-full h-full relative preserve-3d shadow-[0_15px_40px_rgba(0,0,0,0.12)] rounded-sm"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 180, damping: 20 }}
      >
        {/* Front */}
        <div 
          className="absolute inset-0 bg-[#FCFAF8] p-4 flex flex-col rounded-sm border border-[#EBE5DE]"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 washi-tape opacity-90 z-10 shadow-sm" style={{ transform: `rotate(${Math.random()*4-2}deg)`}} />
          <div className="flex-1 bg-white border border-[#F0ECE5] overflow-hidden flex items-center justify-center p-2 relative shadow-inner">
             <img src={frontImg} alt="Polaroid front" className="w-full h-full object-contain" />
          </div>
          <div className="h-20 flex items-center justify-center">
            <span className="font-caveat text-3xl text-foreground/60 italic">tap me</span>
          </div>
        </div>

        {/* Back */}
        <div 
          className="absolute inset-0 bg-[#FCFAF8] p-8 flex items-center justify-center rounded-sm border border-[#EBE5DE] paper-texture"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
           <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 washi-tape opacity-90 z-10 shadow-sm" style={{ transform: `rotate(${Math.random()*4-2}deg)`}} />
           <p className="font-caveat text-[32px] text-center text-foreground leading-snug tracking-wide">
            {backText}
           </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

const PolaroidsSection = () => {
  const polaroids = [
    {
      img: roseImg,
      text: "Thank you for believing in me. Even on days when I forgot to believe in myself — you never did.",
      rot: -6
    },
    {
      img: tulipImg,
      text: "You've made more of a difference than you probably realize. The little things you do — they matter more than words can say.",
      rot: 4
    },
    {
      img: catImg,
      text: "You've been one of the brightest parts of my days. When I think about what makes life feel lighter — you're always somewhere in that list.",
      rot: -3
    }
  ];

  return (
    <section className="py-32 px-6 bg-[#F3EFE9] paper-texture relative z-10 overflow-hidden min-h-[90vh] flex flex-col justify-center">
      <SectionTitle className="w-full text-center mb-20">
        <h2 className="font-dancing text-5xl md:text-7xl text-foreground drop-shadow-sm">
          Things I want you to know
        </h2>
      </SectionTitle>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-center items-center gap-12 md:gap-8">
        {polaroids.map((p, i) => (
          <PolaroidCard key={i} index={i} frontImg={p.img} backText={p.text} rotation={p.rot} delay={i * 0.15} />
        ))}
      </div>
    </section>
  );
};

// --- SECTION 4: FLOWER GARDEN ---

const Petal = ({ x, y }: { x: number, y: number }) => {
  const angle = Math.random() * Math.PI * 2;
  const distance = Math.random() * 120 + 40;
  const colors = ['#D87A89', '#F0A6B2', '#FDE1E5', '#F4CA6A', '#E8B042'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  
  return (
    <motion.div
      className="absolute w-4 h-4 rounded-full"
      style={{ left: x, top: y, backgroundColor: color }}
      initial={{ opacity: 1, scale: 0, rotate: 0 }}
      animate={{ 
        opacity: [1, 1, 0],
        scale: [0, Math.random() + 0.8, 0],
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance + 50, // slight gravity
        rotate: Math.random() * 360
      }}
      transition={{ duration: 1.5, ease: "easeOut" }}
    />
  );
};

const FlowerGardenSection = () => {
  const [bursts, setBursts] = useState<{id: number, x: number, y: number}[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  const handleFlowerClick = (e: React.MouseEvent, index: number) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newBurst = { id: Date.now(), x, y };
    setBursts(prev => [...prev, newBurst]);
    setTimeout(() => {
      setBursts(prev => prev.filter(b => b.id !== newBurst.id));
    }, 1500);
  };

  const textLines = [
    "You deserve all the little lovely things.",
    "Every single one."
  ];

  return (
    <section ref={sectionRef} className="min-h-screen relative overflow-hidden flex flex-col justify-end bg-gradient-to-b from-[#F3EFE9] to-[#E4E9DC] pt-32 pb-0">
      <div className="absolute top-24 w-full px-6 flex flex-col items-center gap-4 z-20">
        {textLines.map((line, lineIdx) => (
          <div key={lineIdx} className="overflow-hidden flex flex-wrap justify-center max-w-4xl gap-x-3">
            {line.split(' ').map((word, wordIdx) => (
              <motion.span
                key={wordIdx}
                className="font-caveat text-4xl md:text-6xl text-foreground drop-shadow-sm inline-block"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ type: "spring", delay: lineIdx * 0.3 + wordIdx * 0.08 }}
              >
                {word}
              </motion.span>
            ))}
          </div>
        ))}
      </div>

      {/* Drifting Butterfly */}
      <motion.div 
        className="absolute top-1/2 left-0 pointer-events-none z-10"
        animate={{ x: ['-10vw', '110vw'], y: [0, -60, 20, -40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        <img src={butterflyImg} alt="Butterfly" className="w-[120px] drop-shadow-md" />
      </motion.div>

      {/* Flower Bed */}
      <div className="relative w-full z-20 mt-auto pt-40">
        <div className="absolute bottom-0 w-full z-0 h-32">
           <WavyGroundSVG />
        </div>
        
        <div className="flex justify-around items-end w-full max-w-6xl mx-auto px-4 relative z-10 pb-8 h-[400px]">
          {[
            { img: daisyImg, w: "w-[160px] md:w-[200px]" },
            { img: roseImg, w: "w-[180px] md:w-[220px]" },
            { img: tulipImg, w: "w-[160px] md:w-[200px]" },
            { img: babysBreathImg, w: "w-[140px] md:w-[180px]" }
          ].map((flower, i) => (
            <motion.div 
              key={i}
              className="cursor-pointer origin-bottom drop-shadow-2xl hover:drop-shadow-[0_10px_30px_rgba(0,0,0,0.2)] transition-shadow"
              whileHover={{ scale: 1.08, rotate: i%2===0 ? 2 : -2 }} 
              whileTap={{ scale: 0.95 }} 
              onClick={(e) => handleFlowerClick(e, i)}
              data-testid={`flower-${i}`}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", delay: i * 0.15 + 0.5 }}
            >
              <img src={flower.img} alt={`Flower ${i}`} className={`${flower.w} object-contain`} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Particle container */}
      <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
        {bursts.map(burst => (
          <React.Fragment key={burst.id}>
            {[...Array(16)].map((_, i) => (
              <Petal key={i} x={burst.x} y={burst.y} />
            ))}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

// --- SECTION 5: CAT INTERACTIVE ---

const CatSection = () => {
  const [active, setActive] = useState(false);

  const handleClick = () => {
    if (!active) {
      setActive(true);
      setTimeout(() => setActive(false), 4000);
    }
  };

  return (
    <section className="min-h-screen py-32 flex flex-col items-center justify-center relative bg-gradient-to-b from-[#EFECE5] to-[#E8DDD5] overflow-hidden z-10">
      {/* Floating Props */}
      <FloatingElement x="10%" y="70%" duration={8} scrollSpeed={-0.1}>
        <img src={coffeeImg} alt="Coffee" className="w-[100px] md:w-[140px] object-contain drop-shadow-xl opacity-90" />
      </FloatingElement>
      <FloatingElement x="80%" y="60%" duration={9} delay={1} scrollSpeed={-0.2}>
        <img src={bookImg} alt="Book" className="w-[120px] md:w-[160px] object-contain drop-shadow-xl opacity-90" />
      </FloatingElement>
      <FloatingElement x="75%" y="20%" duration={5} scrollSpeed={0.1}>
        <img src={starsClusterImg} alt="Stars" className="w-[100px] object-contain opacity-70" />
      </FloatingElement>

      <SectionTitle className="z-20 mb-16">
        <h2 className="font-dancing text-4xl md:text-6xl text-center text-foreground drop-shadow-sm">
          A cat told me something about you...
        </h2>
      </SectionTitle>

      <div className="relative z-30 flex flex-col items-center">
        <motion.div
          className="relative cursor-pointer select-none"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleClick}
          data-testid="cat-interactive"
          animate={active ? { rotate: [-3, 3, -3, 0] } : { scale: [1, 1.03, 1] }}
          transition={active ? { duration: 0.5 } : { duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <img src={catImg} alt="Interactive Cat" className="w-[300px] md:w-[400px] object-contain drop-shadow-2xl" />
          
          <AnimatePresence>
            {active && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: -20, y: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 10 }}
                transition={{ type: "spring", damping: 15 }}
                className="absolute bottom-[80%] left-[60%] bg-[#FFFDFB] rounded-[2rem] rounded-bl-none p-6 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-[#EBE5DE] w-[280px] md:w-[320px] z-40"
              >
                <p className="font-caveat text-3xl md:text-4xl text-foreground leading-tight">
                  "That you're really, really special. The kind of person who makes other people's days better just by existing."
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {!active && (
          <motion.p 
            className="mt-8 font-caveat text-2xl text-muted-foreground/80 tracking-wide"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            ( tap the cat )
          </motion.p>
        )}
      </div>
    </section>
  );
};

// --- SECTION 6: SCRAPBOOK GRID ---

interface ScrapbookNoteProps {
  text: string;
  x: string | number;
  y: string | number;
  rotate: number;
  delay: number;
  zIndex: number;
}
const ScrapbookNote = ({ text, x, y, rotate, delay, zIndex }: ScrapbookNoteProps) => {
  return (
    <motion.div
      className="md:absolute bg-[#FFFDF5] p-6 md:p-10 shadow-[0_15px_35px_rgba(120,80,60,0.1)] rounded-sm border border-[#F3EFE9] max-w-sm w-full md:w-[400px] mb-8 md:mb-0 paper-texture"
      style={{ left: x, top: y, zIndex }}
      initial={{ opacity: 0, scale: 0.8, rotate: rotate - 10, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, rotate, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay }}
      whileHover={{ scale: 1.05, zIndex: 50 }}
    >
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-6 washi-tape opacity-80 shadow-sm" style={{ transform: `rotate(${Math.random() > 0.5 ? 2 : -2}deg)` }} />
      <p className="font-caveat text-[28px] md:text-[34px] leading-[1.4] text-foreground text-center pt-2">
        {text}
      </p>
    </motion.div>
  );
};

const ScrapbookSection = () => {
  const notes = [
    {
      text: "I hope life gives you every happiness, because you truly deserve it. Not just the big moments — but all the quiet, ordinary ones too.",
      x: "10%", y: "10%", rot: -4, zIndex: 10
    },
    {
      text: "If things ever get difficult, remember you've got someone cheering for you. Loudly. Sincerely. From wherever I am.",
      x: "55%", y: "30%", rot: 3, zIndex: 20
    },
    {
      text: "I can't wait for the day we finally meet. I think it's going to feel like seeing someone you've known your whole life. Because in all the ways that matter — I already do.",
      x: "15%", y: "55%", rot: 5, zIndex: 30
    },
    {
      text: "Until then, keep smiling. The world genuinely looks better when you do.",
      x: "50%", y: "75%", rot: -3, zIndex: 40
    }
  ];

  return (
    <section className="min-h-[160vh] py-32 px-6 bg-[#FAF8F5] paper-texture relative overflow-hidden z-10">
      {/* Decorative Parallax Background Elements */}
      <FloatingElement x="85%" y="15%" duration={7} scrollSpeed={0.3}>
        <img src={envelopeImg} alt="Envelope" className="w-[120px] opacity-70 rotate-12 drop-shadow-md" />
      </FloatingElement>
      <FloatingElement x="5%" y="45%" duration={6} delay={1} scrollSpeed={0.5}>
        <img src={ribbonBowImg} alt="Ribbon" className="w-[150px] opacity-80 -rotate-12 drop-shadow-lg" />
      </FloatingElement>
      <FloatingElement x="80%" y="85%" duration={8} scrollSpeed={0.4}>
        <img src={starsClusterImg} alt="Stars" className="w-[140px] opacity-60" />
      </FloatingElement>

      <div className="max-w-6xl mx-auto h-full relative flex flex-col md:block items-center">
        {notes.map((note, i) => (
          <ScrapbookNote key={i} {...note} delay={i * 0.15} />
        ))}
      </div>
    </section>
  );
};

// --- SECTION 7: STARS ---

const StarsSection = () => {
  const [starClicks, setStarClicks] = useState<number[]>([]);
  const [showSecret, setShowSecret] = useState(false);
  const [sparkles, setSparkles] = useState<{id: number, x: number, y: number}[]>([]);
  
  const handleStarClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const now = Date.now();
    const recent = starClicks.filter(t => now - t < 5000);
    const next = [...recent, now];
    setStarClicks(next);
    
    if (next.length >= 3) {
      setShowSecret(true);
      setStarClicks([]);
    }
  };

  const handleSectionClick = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setSparkles(prev => [...prev, { id: Date.now(), x, y }]);
    setTimeout(() => {
      setSparkles(prev => prev.slice(1));
    }, 1000);
  };

  // Generate fixed random positions for ambient stars
  const ambientStars = Array.from({ length: 50 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 5
  }));

  return (
    <section 
      className="min-h-screen relative bg-[#1E1830] overflow-hidden flex flex-col justify-center items-center px-6 cursor-crosshair z-10"
      onClick={handleSectionClick}
      data-testid="stars-section"
    >
      {/* Ambient Stars */}
      <div className="absolute inset-0 pointer-events-auto">
        {ambientStars.map(star => (
          <motion.div
            key={star.id}
            className="absolute bg-white rounded-full cursor-pointer hover:scale-150 transition-transform"
            style={{ left: star.left, top: star.top, width: star.size, height: star.size }}
            animate={{ opacity: [0.1, 0.9, 0.1] }}
            transition={{ duration: star.duration, repeat: Infinity, delay: star.delay }}
            onClick={handleStarClick}
          />
        ))}
      </div>

      {/* Shooting Star */}
      <motion.div
        className="absolute top-0 left-0 text-white/40 pointer-events-none"
        animate={{ 
          x: ['-20vw', '120vw'],
          y: ['-20vh', '120vh'],
          opacity: [0, 1, 0]
        }}
        transition={{ duration: 3, repeat: Infinity, repeatDelay: 8, ease: "linear" }}
      >
        <ShootingStarSVG className="w-32 h-32" />
      </motion.div>

      {/* Click Sparkles */}
      {sparkles.map(sparkle => (
        <React.Fragment key={sparkle.id}>
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-[#F4CA6A] pointer-events-none"
              style={{ left: sparkle.x, top: sparkle.y }}
              initial={{ scale: 1, opacity: 1, x: 0, y: 0 }}
              animate={{
                scale: 0,
                opacity: 0,
                x: Math.cos(i * 45 * Math.PI / 180) * 80,
                y: Math.sin(i * 45 * Math.PI / 180) * 80
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          ))}
        </React.Fragment>
      ))}

      {/* Content */}
      <div className="z-20 text-center max-w-4xl pointer-events-none">
        <SectionTitle>
          <h2 className="font-caveat text-[clamp(48px,8vw,80px)] text-white leading-tight mb-12 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
            "You're someone<br/>I'm really grateful for."
          </h2>
        </SectionTitle>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <p className="font-playfair italic text-xl md:text-3xl text-white/60 leading-[1.8] max-w-2xl mx-auto">
            "Some people walk into your life and quietly make everything a little better. You're one of those people."
          </p>
        </motion.div>
      </div>

      <motion.p 
        className="absolute bottom-12 font-caveat text-white/40 text-xl pointer-events-none"
        animate={{ opacity: [0.2, 0.8, 0.2] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        tap anywhere ✦
      </motion.p>

      {/* Secret Modal */}
      <AnimatePresence>
        {showSecret && (
          <motion.div
            className="fixed inset-0 bg-[#1E1830]/90 backdrop-blur-sm z-[100] flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => { e.stopPropagation(); setShowSecret(false); }}
          >
            <motion.div
              className="bg-[#2D1F2B] border border-white/10 p-10 md:p-16 rounded-2xl max-w-lg shadow-[0_0_50px_rgba(255,255,255,0.1)] text-center relative"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={e => e.stopPropagation()}
            >
              <button 
                className="absolute top-4 right-6 text-white/40 hover:text-white font-sans text-xl"
                onClick={() => setShowSecret(false)}
              >
                ✕
              </button>
              <h3 className="font-playfair italic text-2xl md:text-3xl text-white mb-8">
                You found the secret ✦
              </h3>
              <p className="font-crimson text-xl md:text-2xl text-white/80 leading-relaxed">
                Gala, this little website barely scratches the surface of how much your friendship means. Thank you for existing.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

// --- SECTION 8: SURPRISE SECTION ---

const SurpriseSection = () => {
  const [revealed, setRevealed] = useState(false);

  return (
    <section className="min-h-screen py-32 px-6 bg-[#2D1F2B] relative flex items-center justify-center overflow-hidden z-10">
      <motion.div
        className="absolute inset-0 z-0"
        onViewportEnter={() => setTimeout(() => setRevealed(true), 500)}
        viewport={{ once: true, amount: 0.5 }}
      >
        {/* Falling petals */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 bg-[#F0A6B2]/40 rounded-full blur-[1px]"
            initial={{ y: -50, x: Math.random() * window.innerWidth, rotate: 0 }}
            animate={{ 
              y: window.innerHeight + 50, 
              x: `calc(${Math.random() * 100}vw + ${Math.sin(i)*100}px)`,
              rotate: 360 
            }}
            transition={{ 
              duration: Math.random() * 5 + 5, 
              repeat: Infinity, 
              delay: Math.random() * 5,
              ease: "linear" 
            }}
          />
        ))}
      </motion.div>

      {/* Decorative assets */}
      <img src={babysBreathImg} alt="Decor" className="absolute left-[-5%] top-[20%] w-[300px] opacity-30 rotate-12 pointer-events-none" />
      <img src={babysBreathImg} alt="Decor" className="absolute right-[-5%] bottom-[20%] w-[300px] opacity-30 -rotate-12 pointer-events-none" />
      
      <motion.div
        className="absolute top-[10%] left-1/2 -translate-x-1/2 pointer-events-none"
        animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <img src={starsClusterImg} alt="Stars" className="w-[120px]" />
      </motion.div>

      <AnimatePresence>
        {!revealed ? (
          <motion.div 
            key="teaser"
            className="absolute inset-0 flex items-center justify-center backdrop-blur-xl bg-[#2D1F2B]/80 z-20"
            exit={{ opacity: 0, filter: "blur(20px)" }}
            transition={{ duration: 1.5 }}
          >
            <p className="font-caveat text-3xl text-white/50 animate-pulse">Wait for it...</p>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            className="relative z-30 max-w-3xl w-full"
            initial={{ scale: 0.6, rotate: -10, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
          >
            <div className="rounded-[2rem] p-[2px] shimmer-border shadow-[0_0_60px_rgba(240,166,178,0.15)]">
              <div className="bg-[#3A2A38]/90 backdrop-blur-2xl rounded-[calc(2rem-2px)] p-8 md:p-16 text-center border border-white/5">
                <p className="font-sans text-xs uppercase tracking-[0.3em] text-[#E8B042] mb-10">
                  ✦ A little something extra ✦
                </p>
                
                <div className="font-playfair text-xl md:text-3xl text-white/90 leading-[2] space-y-8 italic">
                  <p>
                    "Here's what I think about you:<br/>
                    You are the kind of person who makes other people want to be better.<br/>
                    Not by saying anything. Just by being exactly who you are."
                  </p>
                  <p>
                    "There's a real and specific warmth that comes from knowing you.<br/>
                    And I am genuinely, unreservedly glad<br/>
                    that of all the people in the world —<br/>
                    I got to know you."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

// --- SECTION 9: FINALE ---

const EnvelopeSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleOpen = () => {
    if (!isOpen) {
      setIsOpen(true);
      setTimeout(() => setShowConfetti(true), 800);
    }
  };

  return (
    <section className="min-h-screen py-32 px-6 bg-[hsl(36_45%_96%)] paper-texture relative flex flex-col items-center justify-center overflow-hidden z-10">
      {/* Decorative Envelope Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10 blur-sm scale-150">
        <img src={envelopeImg} alt="Bg Envelope" className="w-[800px]" />
      </div>

      <SectionTitle className="z-20 mb-24">
        <h2 className="font-dancing text-5xl md:text-7xl text-foreground text-center drop-shadow-sm">
          "One last thing..."
        </h2>
      </SectionTitle>

      <div className="relative z-30 w-full max-w-lg cursor-pointer" onClick={handleOpen} data-testid="envelope-opener">
        <motion.div
          whileHover={{ y: -8 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="relative w-full aspect-[3/2]"
        >
          {/* Custom Interactive SVG Envelope */}
          <svg viewBox="0 0 300 200" className="w-full h-full drop-shadow-[0_20px_40px_rgba(120,80,60,0.15)] overflow-visible">
            {/* Envelope Back */}
            <rect x="10" y="40" width="280" height="150" fill="#EAE0D4" rx="5" />
            
            {/* Inside Flap */}
            <path d="M 10 40 L 150 130 L 290 40 Z" fill="#D3C4AD" />
            
            {/* Letter slides up */}
            <motion.g
              initial={{ y: 0 }}
              animate={{ y: isOpen ? -100 : 0 }}
              transition={{ type: "spring", stiffness: 80, damping: 15, delay: isOpen ? 0.4 : 0 }}
            >
              <rect x="25" y="45" width="250" height="180" fill="#FFFDF8" rx="4" filter="drop-shadow(0 -2px 10px rgba(0,0,0,0.05))" />
              <foreignObject x="35" y="55" width="230" height="160">
                <div className="p-4 text-center text-foreground font-crimson text-sm leading-relaxed h-full overflow-hidden">
                  <p className="font-playfair italic mb-2">For my friend.<br/>For my twinnnn.</p>
                  <p className="mb-2">You made ordinary days feel like something worth remembering. You made me feel heard, and seen, and lucky.</p>
                  <p className="mb-4">Thank you for being you. Don't ever stop.</p>
                  <p className="font-caveat text-lg text-primary text-right mt-2">— Shourya</p>
                </div>
              </foreignObject>
            </motion.g>

            {/* Envelope Front Left & Right */}
            <path d="M 10 40 L 150 140 L 10 190 Z" fill="#F4EAE0" />
            <path d="M 290 40 L 150 140 L 290 190 Z" fill="#F4EAE0" />
            {/* Envelope Front Bottom */}
            <path d="M 10 190 L 150 125 L 290 190 Z" fill="#FAF5ED" />

            {/* Interactive Flap */}
            <motion.path 
              d="M 10 40 L 150 120 L 290 40 Z" 
              fill="#FAF5ED"
              style={{ originX: '150px', originY: '40px' }}
              initial={{ rotateX: 0 }}
              animate={{ rotateX: isOpen ? -180 : 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
            
            {/* Wax Seal */}
            <motion.g 
              animate={{ opacity: isOpen ? 0 : 1 }} 
              transition={{ duration: 0.3 }}
            >
              <circle cx="150" cy="115" r="22" fill="#A13E4B" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.2))" />
              <circle cx="150" cy="115" r="18" fill="#8B303B" />
              <path d="M 144 115 Q 150 125 156 115" fill="none" stroke="#E2B7A8" strokeWidth="2" strokeLinecap="round" />
              <path d="M 150 108 L 150 122" fill="none" stroke="#E2B7A8" strokeWidth="2" strokeLinecap="round" />
              <text x="150" y="121" fill="#E2B7A8" fontSize="14" fontFamily="serif" textAnchor="middle" opacity="0.8">S</text>
            </motion.g>
          </svg>
        </motion.div>
      </div>

      {/* Confetti Burst */}
      {showConfetti && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50">
          {[...Array(30)].map((_, i) => {
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 200 + 100;
            const colors = ['#D87A89', '#F0A6B2', '#F4CA6A', '#FFF', '#E8B042'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            return (
              <motion.div
                key={i}
                className="absolute w-3 h-3 rounded-sm"
                style={{ backgroundColor: color }}
                initial={{ x: 0, y: 0, scale: 0, rotate: 0 }}
                animate={{ 
                  x: Math.cos(angle) * velocity, 
                  y: Math.sin(angle) * velocity + 200, 
                  scale: [0, 1, 0],
                  rotate: Math.random() * 720
                }}
                transition={{ duration: 2.5, ease: "easeOut" }}
              />
            );
          })}
        </div>
      )}

      {/* Final Sign-off */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute bottom-12 text-center w-full z-20 pointer-events-none"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 2 }}
          >
            <p className="font-caveat text-2xl text-muted-foreground/60">
              made with love, just for you
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

// --- MAIN PAGE COMPONENT ---

export default function ForGala() {
  return (
    <div className="w-full bg-background min-h-screen overflow-x-hidden selection:bg-primary/20 selection:text-primary sparkle-cursor relative">
      <GlobalEffects />
      
      <HeroSection />
      <FirstThingSection />
      <PolaroidsSection />
      <FlowerGardenSection />
      <CatSection />
      <ScrapbookSection />
      <StarsSection />
      <SurpriseSection />
      <EnvelopeSection />
    </div>
  );
}
