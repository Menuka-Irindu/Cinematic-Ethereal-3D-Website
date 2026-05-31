import React, { useState, useEffect, useRef } from 'react';

// ==========================================
// IMAGE ASSETS
// ==========================================
const PORTAL_BG = "/portal_bg.png";
const CURTAIN_LEFT = "/curtain_left.png";
const CURTAIN_RIGHT = "/curtain_right.png";
const WORLD_BG = "/media__1780210996279.jpg";
const BOTTOM_CLOUDS = "https://res.cloudinary.com/dy5er7kv5/image/upload/q_auto/f_auto/v1779706555/bottom_clouds_xskut6.png";

const CARD_IMAGES = [
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_202601469-484f-af25-59168ad9a233.png&w=1280&q=85",
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260a101-4ded-a332-7d37707dbdd1.png&w=1280&q=85",
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_202600dfb-4ac9-a4ef-e74f301c329c.png&w=1280&q=85"
];

// ==========================================
// SCENE 2 CARD DATA
// ==========================================
interface Card {
  title: string;
  desc: string;
  color: string;
}

const SCENE2_CARDS: Card[] = [
  { title: 'Hidden Realms', desc: 'Luminous sanctuaries unseen by wandering eyes', color: '#f3cdd6' },
  { title: 'Wild Solitudes', desc: 'Dissolve into untamed horizons and deep calm', color: '#dcedc2' },
  { title: 'Silent Havens', desc: 'Remote escapes far beyond ordinary reach', color: '#c3e3f4' },
  { title: 'Bespoke Quests', desc: 'Journeys shaped around your vision and soul', color: '#f0e4c0' },
  { title: 'Vivid Drifts', desc: 'Surreal passages through breathtaking terrain', color: '#dcd2f2' },
  { title: 'Mystic Crests', desc: 'Timeless ridgelines wrapped in cloud and myth', color: '#f3cdd6' },
  { title: 'Deep Currents', desc: 'Glowing depths alive with uncharted wonder', color: '#c3e3f4' },
  { title: 'Gilded Dusk', desc: 'Amber horizons that stretch past all reason', color: '#f0e4c0' },
  { title: 'Glassy Tides', desc: 'Calm waters holding skies of pure stillness', color: '#dcedc2' }
];

// ==========================================
// MATHEMATICAL HELPERS
// ==========================================
const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
const clamp = (val: number, min: number, max: number): number => Math.max(min, Math.min(max, val));

// ==========================================
// RESPONSIVE DETECTION HOOK
// ==========================================
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');
    const listener = () => setIsMobile(media.matches);
    setIsMobile(media.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  return isMobile;
}

// ==========================================
// SCENE 1 CARD SUBCOMPONENT
// ==========================================
interface Scene1CardProps {
  bgImage: string;
  size: number;
  borderRadius: number;
  type: 'play' | 'number';
  numberValue?: string;
  label?: string;
}

function Scene1Card({ bgImage, size, borderRadius, type, numberValue, label }: Scene1CardProps) {
  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: `${borderRadius}px`,
        position: 'relative',
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
        overflow: 'hidden',
      }}
    >
      {/* Bottom gradient overlay (60% height) */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '60%',
          background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)',
          zIndex: 1,
        }}
      />

      {/* Backdrop blur layer (44% height, masked glassmorphic style) */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '44%',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.15) 100%)',
          zIndex: 2,
        }}
      />

      {/* Card contents */}
      <div
        style={{
          position: 'absolute',
          bottom: size === 158 ? '12px' : '8px',
          left: size === 158 ? '12px' : '8px',
          right: size === 158 ? '12px' : '8px',
          zIndex: 3,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        {type === 'play' ? (
          <>
            {/* Play circle */}
            <div
              style={{
                width: size === 158 ? '30px' : '26px',
                height: size === 158 ? '30px' : '26px',
                borderRadius: '50%',
                backgroundColor: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
              }}
            >
              <svg width="8" height="10" viewBox="0 0 8 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.5 1.5L7 5L1.5 8.5V1.5Z" fill="#3b1a0a" />
              </svg>
            </div>
            {/* Play text */}
            <span
              style={{
                color: '#ffffff',
                fontSize: '11px',
                fontWeight: 'normal',
                fontFamily: "'Imprima', sans-serif",
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              View Reel
            </span>
          </>
        ) : (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                fontFamily: "'Viaoda Libre', serif",
                fontSize: size === 158 ? '36px' : '28px',
                color: '#ffffff',
                lineHeight: '1',
                marginBottom: '2px',
              }}
            >
              {numberValue}
            </span>
            <span
              style={{
                color: 'rgba(255,255,255,0.7)',
                fontSize: '9px',
                fontFamily: "'Imprima', sans-serif",
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                lineHeight: '1.1',
              }}
            >
              {label}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// ARC CARD SLIDER SUBCOMPONENT
// ==========================================
interface ArcCardSliderProps {
  cards: Card[];
  scrollProgress: number;
  isMobile: boolean;
}

function ArcCardSlider({ cards, scrollProgress, isMobile }: ArcCardSliderProps) {
  // Math constants
  const cardSpacingDeg = isMobile ? 12 : 9;
  const centerIndex = Math.floor(cards.length / 2);
  const arcRadius = isMobile ? 700 : 1100;
  const cardW = isMobile ? 160 : 220;
  const cardH = isMobile ? 175 : 230;
  const sliderH = isMobile ? 260 : 360;
  const halfW = cardW / 2;

  // rotationOffset driven by scroll progress in Scene 2
  const arcSweepDeg = (cards.length - 1) * 10;
  const rotationOffset = lerp(0, arcSweepDeg, clamp((scrollProgress - 0.70) / 0.30, 0, 1));

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: `${sliderH}px`,
        overflow: 'visible',
      }}
    >
      {cards.map((card, i) => {
        // Calculate angle (deg) and radian offset
        const baseDeg = (i - centerIndex) * cardSpacingDeg;
        const deg = baseDeg - rotationOffset + (centerIndex * cardSpacingDeg);
        const rad = (deg * Math.PI) / 180;

        // Position coordinates along the circumference
        const x = Math.sin(rad) * arcRadius;
        const y = arcRadius - Math.cos(rad) * arcRadius;

        const bottomOffset = -y + (isMobile ? 140 : 200);
        const paddedIndex = String(i + 1).padStart(2, '0');

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              bottom: `${bottomOffset}px`,
              left: `calc(50% + ${x}px - ${halfW}px)`,
              width: `${cardW}px`,
              height: `${cardH}px`,
              transform: `rotate(${deg}deg)`,
              transformOrigin: `${halfW}px ${arcRadius}px`,
              borderRadius: isMobile ? '18px' : '26px',
              backgroundColor: card.color,
              boxShadow: '0 8px 40px rgba(80, 40, 60, 0.18)',
              padding: isMobile ? '16px' : '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              pointerEvents: 'auto',
            }}
          >
            {/* Top-right number circle */}
            <div
              style={{
                alignSelf: 'flex-end',
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                border: '1.5px solid rgba(80, 50, 60, 0.3)',
                color: 'rgba(80, 50, 60, 0.6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '10px',
                fontFamily: "'Imprima', sans-serif",
                fontWeight: 'bold',
              }}
            >
              {paddedIndex}
            </div>

            {/* Bottom heading and desc */}
            <div>
              <h4
                style={{
                  fontFamily: "'Viaoda Libre', serif",
                  fontSize: isMobile ? '22px' : '30px',
                  color: '#3a2530',
                  lineHeight: '1.2',
                  marginBottom: '4px',
                }}
              >
                {card.title}
              </h4>
              <p
                style={{
                  fontFamily: "'Imprima', sans-serif",
                  fontSize: isMobile ? '12px' : '15px',
                  color: 'rgba(58, 37, 48, 0.65)',
                  lineHeight: '1.3',
                }}
              >
                {card.desc}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ==========================================
// STAR LOGO SUBCOMPONENT
// ==========================================
function StarLogo() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 2l2.09 6.42H23l-5.45 3.96 2.09 6.42L14 14.84l-5.64 4.06 2.09-6.42L4.96 8.42h6.95L14 2z" fill="white" opacity="0.9" />
      <circle cx="14" cy="24" r="1.5" fill="white" opacity="0.6" />
      <circle cx="6" cy="6" r="1" fill="white" opacity="0.4" />
      <circle cx="22" cy="6" r="1" fill="white" opacity="0.4" />
    </svg>
  );
}

// ==========================================
// MAIN LANDING PAGE COMPONENT
// ==========================================
export default function App() {
  // Navigation styles
  const NAV_STYLE: React.CSSProperties = {
    fontFamily: "'Imprima', sans-serif",
    fontSize: '12px',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: '#ffffff',
    opacity: 0.9,
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'opacity 0.25s ease',
  };

  // State flags for transitions and scroll progress
  const [scrollProgress, setScrollProgress] = useState(0);
  const [curtainsOpen, setCurtainsOpen] = useState(false);
  const [uiVisible, setUiVisible] = useState(false);
  const [entranceDone, setEntranceDone] = useState(false);

  // Hook for mobile screen query
  const isMobile = useIsMobile();

  // Scroll Container Ref
  const containerRef = useRef<HTMLDivElement>(null);
  
  // High accuracy tracking values using refs (to avoid RAF closure stale state)
  const scrollProgressRef = useRef(0);
  const entranceDoneRef = useRef(false);

  // Mouse coordinate interpolation refs
  const mouseTargetX = useRef(0);
  const mouseTargetY = useRef(0);
  const mouseX = useRef(0);
  const mouseY = useRef(0);

  // Parallax layer references
  const worldRef = useRef<HTMLDivElement>(null);
  const cloudsRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const curtainLRef = useRef<HTMLImageElement>(null);
  const curtainRRef = useRef<HTMLImageElement>(null);

  // ==========================================
  // TIMING / ENTRANCE SEQUENCE
  // ==========================================
  useEffect(() => {
    // t = 100ms: Curtains slide open
    const t1 = setTimeout(() => {
      setCurtainsOpen(true);
    }, 100);

    // t = 600ms: All Scene 1 UI components fade in
    const t2 = setTimeout(() => {
      setUiVisible(true);
    }, 600);

    // t = 2200ms: Entrance is done, curtain CSS transition disabled for responsive mouse/scroll parallax
    const t3 = setTimeout(() => {
      setEntranceDone(true);
      entranceDoneRef.current = true;
    }, 2200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  // ==========================================
  // SCROLL EVENT LISTENER
  // ==========================================
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const scrollY = window.scrollY;
      const maxScroll = containerRef.current.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;

      const progress = clamp(scrollY / maxScroll, 0, 1);
      scrollProgressRef.current = progress;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ==========================================
  // MOUSE MOVEMENT LISTENER
  // ==========================================
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalise coordinates from -1.0 to 1.0 (relative to window center)
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      mouseTargetX.current = x * 2;
      mouseTargetY.current = y * 2;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // ==========================================
  // ANIMATION LOOP (Mouse lag & scroll smoothing)
  // ==========================================
  useEffect(() => {
    let animId: number;

    const tick = () => {
      // 0.07 interpolation speed for smooth mouse movement response
      mouseX.current = lerp(mouseX.current, mouseTargetX.current, 0.07);
      mouseY.current = lerp(mouseY.current, mouseTargetY.current, 0.07);

      const ep = scrollProgressRef.current;
      const mx = mouseX.current;
      const my = mouseY.current;

      // Layer 1: World Background (z-index: 0)
      if (worldRef.current) {
        const scale = lerp(1, 1.18, ep);
        const tx = -mx * 6;
        const ty = -my * 6;
        worldRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
      }

      // Layer 2: Bottom Clouds (z-index: 10)
      if (cloudsRef.current) {
        const scale = lerp(1, 1.4, ep);
        const tx = -mx * 9;
        const ty = -my * 9 * 0.4;
        const opacity = lerp(0.7, 1.0, clamp(ep / 0.05, 0, 1));
        cloudsRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
        cloudsRef.current.style.opacity = `${opacity}`;
      }

      // Layer 3: Portal Frame (z-index: 15)
      if (portalRef.current) {
        const scale = lerp(1, 7.5, ep);
        const tx = -mx * 7;
        const ty = -my * 7;
        const opacity = clamp(1 - (ep - 0.65) / 0.20, 0, 1);
        portalRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
        portalRef.current.style.opacity = `${opacity}`;
      }

      // Layer 4L & 4R: Curtains (z-index: 16)
      if (entranceDoneRef.current) {
        const scale = lerp(1, 1.3, ep);

        if (curtainLRef.current) {
          const tx = -mx * 14;
          const ty = -my * 14 * 0.3; // dampened Y
          const scrollTx = lerp(0, 150, ep);
          curtainLRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) translateX(calc(-8% - ${scrollTx}%)) scale(${scale})`;
        }

        if (curtainRRef.current) {
          const tx = -mx * 14;
          const ty = -my * 14 * 0.3; // dampened Y
          const scrollTx = lerp(0, 150, ep);
          curtainRRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) translateX(calc(15% + ${scrollTx}%)) scale(${scale})`;
        }
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  // ==========================================
  // OPACITY CALCS DRIVEN BY SCROLL
  // ==========================================
  const scene1Opacity = clamp(1 - scrollProgress / 0.22, 0, 1);
  const scene2Opacity = clamp((scrollProgress - 0.68) / 0.16, 0, 1);

  // ==========================================
  // CURTAINS DYNAMIC INLINE STYLES (during entrance)
  // ==========================================
  const curtainLStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    zIndex: 16,
    transformOrigin: 'left center',
    objectFit: 'cover',
    objectPosition: 'left center',
    pointerEvents: 'none',
    transition: entranceDone ? 'none' : 'transform 1.8s cubic-bezier(0.16, 1, 0.3, 1)',
    ...(!entranceDone ? { transform: `translateX(${curtainsOpen ? -8 : 0}%)` } : {}),
  };

  const curtainRStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    zIndex: 16,
    transformOrigin: 'right center',
    objectFit: 'cover',
    objectPosition: 'right center',
    pointerEvents: 'none',
    transition: entranceDone ? 'none' : 'transform 1.8s cubic-bezier(0.16, 1, 0.3, 1)',
    ...(!entranceDone ? { transform: `translateX(${curtainsOpen ? 15 : 7}%)` } : {}),
  };

  // ==========================================
  // DESKTOP UNIQUE HEADING STYLES
  // ==========================================
  const desktopHeadingStyle: React.CSSProperties = {
    position: 'absolute',
    top: '46%',
    left: '60px',
    maxWidth: '440px',
    transform: uiVisible ? 'translate(0, -50%)' : 'translate(0, calc(-50% + 15px))',
    opacity: uiVisible ? 0.95 : 0,
    transition: 'opacity 0.9s ease, transform 0.9s ease',
    transitionDelay: '0.3s',
  };

  const desktopCardsStyle: React.CSSProperties = {
    position: 'absolute',
    right: '40px',
    top: '50%',
    transform: uiVisible ? 'translate(0, -50%)' : 'translate(0, calc(-50% + 15px))',
    opacity: uiVisible ? 1 : 0,
    transition: 'opacity 0.9s ease, transform 0.9s ease',
    transitionDelay: '0.55s',
  };

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '480vh',
      }}
    >
      {/* STICKY STAGE */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          backgroundColor: '#0a0608',
        }}
      >
        {/* Layer 1: World Background (z-index: 0) */}
        <div
          ref={worldRef}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            transformOrigin: '50% 50%',
          }}
        >
          <img
            src={WORLD_BG}
            alt="World BG"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>

        {/* Layer 2: Bottom Clouds (z-index: 10) */}
        <div
          ref={cloudsRef}
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 10,
            transformOrigin: '50% 100%',
          }}
        >
          <img
            src={BOTTOM_CLOUDS}
            alt="Bottom Clouds"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
            }}
          />
        </div>

        {/* Layer 2.5: Arc Card Slider (z-index: 9) */}
        <div
          style={{
            position: 'absolute',
            bottom: isMobile ? '60px' : '80px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '100%',
            zIndex: 9,
            opacity: scene2Opacity,
            pointerEvents: scene2Opacity > 0.1 ? 'auto' : 'none',
            transition: 'opacity 0.2s ease',
          }}
        >
          <ArcCardSlider
            cards={SCENE2_CARDS}
            scrollProgress={scrollProgress}
            isMobile={isMobile}
          />
        </div>

        {/* Layer 3: Portal Frame (z-index: 15) */}
        <div
          ref={portalRef}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 15,
            transformOrigin: '52% 38%',
          }}
        >
          <img
            src={PORTAL_BG}
            alt="Portal Frame"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>

        {/* Layer 3.5: Bottom Fade (z-index: 16) */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '40%',
            background: 'linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 100%)',
            pointerEvents: 'none',
            zIndex: 16,
          }}
        />

        {/* Layer 4L: Curtain Left (z-index: 16) */}
        <img
          ref={curtainLRef}
          src={CURTAIN_LEFT}
          alt="Curtain Left"
          style={curtainLStyle}
        />

        {/* Layer 4R: Curtain Right (z-index: 16) */}
        <img
          ref={curtainRRef}
          src={CURTAIN_RIGHT}
          alt="Curtain Right"
          style={curtainRStyle}
        />

        {/* Top Fade Gradient (z-index: 45) */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '42vh',
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, transparent 100%)',
            pointerEvents: 'none',
            zIndex: 45,
          }}
        />

        {/* NAVIGATION SYSTEM (z-index: 50) */}
        <nav
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            zIndex: 50,
          }}
        >
          {/* Mobile Navigation */}
          <div
            className="flex md:hidden justify-between items-center w-full"
            style={{ padding: '18px 20px' }}
          >
            <a href="#" style={{ ...NAV_STYLE, fontSize: '11px' }}>Explore</a>
            <StarLogo />
            <a href="#" style={{ ...NAV_STYLE, fontSize: '11px' }}>Connect</a>
          </div>

          {/* Desktop Navigation */}
          <div
            className="hidden md:flex justify-between items-center w-full"
            style={{ padding: '22px 48px' }}
          >
            <div style={{ display: 'flex', gap: '36px' }}>
              <a href="#" style={NAV_STYLE} onMouseEnter={e => e.currentTarget.style.opacity = '1'} onMouseLeave={e => e.currentTarget.style.opacity = '0.9'}>Worlds</a>
              <a href="#" style={NAV_STYLE} onMouseEnter={e => e.currentTarget.style.opacity = '1'} onMouseLeave={e => e.currentTarget.style.opacity = '0.9'}>Atelier</a>
              <a href="#" style={NAV_STYLE} onMouseEnter={e => e.currentTarget.style.opacity = '1'} onMouseLeave={e => e.currentTarget.style.opacity = '0.9'}>Immersions</a>
            </div>

            <StarLogo />

            <div style={{ display: 'flex', gap: '36px' }}>
              <a href="#" style={NAV_STYLE} onMouseEnter={e => e.currentTarget.style.opacity = '1'} onMouseLeave={e => e.currentTarget.style.opacity = '0.9'}>Craft</a>
              <a href="#" style={NAV_STYLE} onMouseEnter={e => e.currentTarget.style.opacity = '1'} onMouseLeave={e => e.currentTarget.style.opacity = '0.9'}>Codex</a>
              <a href="#" style={NAV_STYLE} onMouseEnter={e => e.currentTarget.style.opacity = '1'} onMouseLeave={e => e.currentTarget.style.opacity = '0.9'}>Connect</a>
            </div>
          </div>
        </nav>

        {/* SCENE 1 UI STAGE (z-index: 20) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 20,
            opacity: scene1Opacity,
            pointerEvents: scene1Opacity > 0.1 ? 'auto' : 'none',
            transition: 'opacity 0.2s ease',
          }}
        >
          {/* 1. Mobile layout (md:hidden) */}
          <div
            className="flex md:hidden flex-col items-center justify-between w-full h-full text-center"
            style={{
              padding: '80px 24px 100px',
              opacity: uiVisible ? 0.9 : 0,
              transform: uiVisible ? 'translateY(0)' : 'translateY(15px)',
              transition: 'opacity 0.9s ease, transform 0.9s ease',
              transitionDelay: '0.3s',
            }}
          >
            <div className="flex flex-col items-center gap-4 mt-6">
              <h1 style={{ fontFamily: "'Viaoda Libre', serif", color: '#3b1a0a' }}>
                <span style={{
                  display: 'block',
                  fontSize: 'clamp(26px, 7vw, 42px)',
                  letterSpacing: '0.15em',
                  fontWeight: 'normal',
                  lineHeight: '1.2'
                }}>
                  FALL <span style={{ color: '#6b2e0e', fontSize: '0.8em', margin: '0 0.2em' }}>›</span> <span style={{ fontStyle: 'italic' }}>INTO</span>
                </span>
                <span style={{
                  display: 'block',
                  fontSize: 'clamp(52px, 16vw, 80px)',
                  letterSpacing: '-0.02em',
                  fontWeight: 'normal',
                  lineHeight: '0.9',
                  marginTop: '4px'
                }}>
                  REVERIE
                </span>
              </h1>
              <p
                style={{
                  fontFamily: "'Imprima', sans-serif",
                  fontSize: '15px',
                  lineHeight: '1.5',
                  color: '#5c2d0e',
                  maxWidth: '280px',
                }}
              >
                Crafting boundless digital worlds where the edge between AI, vision, and living myth dissolves.
              </p>
            </div>

            <div style={{ marginTop: '24px' }}>
              <Scene1Card
                bgImage={CARD_IMAGES[0]}
                size={140}
                borderRadius={22}
                type="play"
              />
            </div>
          </div>

          {/* 2. Tablet layout (hidden md:flex xl:hidden) */}
          <div
            className="hidden md:flex xl:hidden flex-col items-center justify-between w-full h-full text-center"
            style={{
              padding: '80px 32px 96px',
              opacity: uiVisible ? 0.9 : 0,
              transform: uiVisible ? 'translateY(0)' : 'translateY(15px)',
              transition: 'opacity 0.9s ease, transform 0.9s ease',
              transitionDelay: '0.3s',
            }}
          >
            <div className="flex flex-col items-center gap-5 mt-6">
              <h1 style={{ fontFamily: "'Viaoda Libre', serif", color: '#3b1a0a' }}>
                <span style={{
                  display: 'block',
                  fontSize: 'clamp(28px, 5vw, 44px)',
                  letterSpacing: '0.15em',
                  fontWeight: 'normal',
                  lineHeight: '1.2'
                }}>
                  FALL <span style={{ color: '#6b2e0e', fontSize: '0.8em', margin: '0 0.2em' }}>›</span> <span style={{ fontStyle: 'italic' }}>INTO</span>
                </span>
                <span style={{
                  display: 'block',
                  fontSize: 'clamp(60px, 12vw, 86px)',
                  letterSpacing: '-0.02em',
                  fontWeight: 'normal',
                  lineHeight: '0.9',
                  marginTop: '4px'
                }}>
                  REVERIE
                </span>
              </h1>
              <p
                style={{
                  fontFamily: "'Imprima', sans-serif",
                  fontSize: '16px',
                  lineHeight: '1.5',
                  color: '#5c2d0e',
                  maxWidth: '400px',
                }}
              >
                Crafting boundless digital worlds where the edge between AI, vision, and living myth dissolves.
              </p>
            </div>

            <div className="flex gap-[14px]" style={{ marginTop: '24px' }}>
              <Scene1Card bgImage={CARD_IMAGES[0]} size={140} borderRadius={22} type="play" />
              <Scene1Card bgImage={CARD_IMAGES[1]} size={140} borderRadius={22} type="number" numberValue="32" label="World Patrons" />
              <Scene1Card bgImage={CARD_IMAGES[2]} size={140} borderRadius={22} type="play" />
            </div>
          </div>

          {/* 3. Desktop layout (hidden xl:block) */}
          <div className="hidden xl:block w-full h-full relative">
            <div style={desktopHeadingStyle}>
              <h1 style={{
                fontFamily: "'Viaoda Libre', serif",
                color: '#ffffff',
                textShadow: '0 2px 24px rgba(0,0,0,0.7), 0 1px 4px rgba(0,0,0,0.9)'
              }}>
                <span style={{
                  display: 'block',
                  fontSize: 'clamp(32px, 4.5vw, 54px)',
                  letterSpacing: '0.04em',
                  fontWeight: 'normal',
                  lineHeight: '1.1'
                }}>
                  FALL <span style={{ color: 'rgba(255,220,180,0.7)', margin: '0 0.15em' }}>›</span> <span style={{ fontStyle: 'italic' }}>INTO</span>
                </span>
                <span style={{
                  display: 'block',
                  fontSize: 'clamp(50px, 7.5vw, 88px)',
                  letterSpacing: '-0.02em',
                  fontWeight: 'normal',
                  lineHeight: '0.9',
                  marginTop: '6px'
                }}>
                  REVERIE
                </span>
              </h1>
              <p
                style={{
                  fontFamily: "'Imprima', sans-serif",
                  fontSize: '18px',
                  lineHeight: '1.7',
                  color: 'rgba(255,245,235,0.88)',
                  maxWidth: '300px',
                  marginTop: '24px',
                  textShadow: '0 1px 12px rgba(0,0,0,0.8)',
                }}
              >
                Crafting boundless digital worlds where the edge between AI, vision, and living myth dissolves.
              </p>
            </div>

            <div style={desktopCardsStyle}>
              <Scene1Card bgImage={CARD_IMAGES[0]} size={158} borderRadius={28} type="play" />
              <Scene1Card bgImage={CARD_IMAGES[1]} size={158} borderRadius={28} type="number" numberValue="32" label="World Patrons" />
              <Scene1Card bgImage={CARD_IMAGES[2]} size={158} borderRadius={28} type="play" />
            </div>
          </div>
        </div>

        {/* SLIDER DOTS */}
        <div
          className="absolute bottom-[28px] left-1/2 -translate-x-1/2 md:left-[60px] md:bottom-[40px] md:translate-x-0 flex gap-2"
          style={{
            opacity: uiVisible ? scene1Opacity : 0,
            transition: 'opacity 0.8s ease',
            transitionDelay: '0.8s',
            zIndex: 30,
            pointerEvents: 'none',
          }}
        >
          {[0, 1, 2, 3].map((dot) => (
            <div
              key={dot}
              style={{
                width: dot === 0 ? '28px' : '14px',
                height: '4px',
                borderRadius: '2px',
                backgroundColor: dot === 0 ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.35)',
              }}
            />
          ))}
        </div>

        {/* SCROLL CUE (Desktop only) */}
        <div
          className="hidden xl:flex flex-col items-center gap-2 absolute bottom-[36px] left-1/2 -translate-x-1/2"
          style={{
            opacity: uiVisible ? scene1Opacity : 0,
            transition: 'opacity 0.8s ease',
            transitionDelay: '0.9s',
            zIndex: 30,
            pointerEvents: scene1Opacity > 0.1 ? 'auto' : 'none',
          }}
        >
          <span
            style={{
              fontSize: '10px',
              letterSpacing: '0.22em',
              color: 'rgba(255,255,255,0.6)',
              fontFamily: "'Imprima', sans-serif",
              textTransform: 'uppercase',
            }}
          >
            DESCEND
          </span>
          <div
            className="animate-bob"
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              border: '1.5px solid rgba(255,255,255,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
            onClick={() => {
              window.scrollTo({
                top: window.innerHeight * 1.5,
                behavior: 'smooth',
              });
            }}
          >
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L5 5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* SCENE 2 UI STAGE (z-index: 46) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 46,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-start',
            pointerEvents: scene2Opacity > 0.1 ? 'auto' : 'none',
            opacity: scene2Opacity,
            transition: 'opacity 0.2s ease',
            textAlign: 'center',
            paddingTop: isMobile ? '80px' : '100px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h2
              style={{
                fontFamily: "'Viaoda Libre', serif",
                fontSize: isMobile ? 'clamp(28px, 8vw, 44px)' : 'clamp(38px, 6.5vw, 78px)',
                color: '#ffffff',
                letterSpacing: '0.03em',
                lineHeight: '1.05',
                textShadow: '0 2px 20px rgba(0,0,0,0.4)',
                fontWeight: 'normal',
              }}
            >
              FORGE BEYOND THE REAL
            </h2>
            <p
              style={{
                fontFamily: "'Imprima', sans-serif",
                fontSize: isMobile ? '14px' : '20px',
                lineHeight: '1.6',
                letterSpacing: '-0.01em',
                maxWidth: isMobile ? '260px' : '480px',
                color: 'rgba(255,255,255,0.82)',
                marginTop: isMobile ? '8vh' : '12vh',
              }}
            >
              Singular voyages to astonishing destinations, shaped for those who seek beauty beyond the ordinary and the known.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
