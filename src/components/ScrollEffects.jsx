import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/**
 * Ultra-smooth 60/120fps scroll progress hairline pinned to the bottom of the navbar.
 * Updates DOM transform directly via rAF (zero React re-renders during scroll).
 */
export function ScrollProgressBar() {
  const barRef = useRef(null);

  useEffect(() => {
    let rafId = null;

    const update = () => {
      rafId = null;
      if (!barRef.current) return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      barRef.current.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2.5px] bg-white/5 overflow-hidden">
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-[#FFE135] via-[#F97316] to-[#E1381F] will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}

/**
 * Choreographed scroll-reveal wrapper using IntersectionObserver.
 * Smoothly lifts, scales, and clarifies elements as they enter the viewport.
 */
export function Reveal({ children, delay = 0, className = '', y = 26 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect reduced motion preference
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-item ${visible ? 'is-visible' : ''} ${className}`}
      style={{
        '--reveal-delay': `${delay}ms`,
        '--reveal-y': `${y}px`,
      }}
    >
      {children}
    </div>
  );
}

/**
 * GPU-accelerated parallax + subtle scroll-zoom image background for sizzling banners & hero.
 */
export function ParallaxImage({ src, alt, className = '', speed = 0.24, zoom = 0.1 }) {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let rafId = null;
    const update = () => {
      rafId = null;
      if (!wrapRef.current || !imgRef.current) return;
      const rect = wrapRef.current.getBoundingClientRect();
      const viewH = window.innerHeight || 800;
      if (rect.bottom < -160 || rect.top > viewH + 160) return;

      // Normalized progress (-1 when below viewport, 0 at center, +1 above viewport)
      const progress = (rect.top + rect.height / 2 - viewH / 2) / viewH;
      const shift = Math.max(-72, Math.min(72, progress * viewH * speed * 0.55));
      const dynamicScale = 1.16 + Math.abs(progress) * zoom;
      imgRef.current.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(${dynamicScale.toFixed(3)})`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [speed, zoom]);

  return (
    <div ref={wrapRef} className="absolute inset-0 overflow-hidden pointer-events-none">
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`w-full h-full object-cover will-change-transform ${className}`}
        style={{ transform: 'translate3d(0, 0, 0) scale(1.16)' }}
      />
    </div>
  );
}

/**
 * Elegant floating Scroll-to-Top button that glides in after scrolling down.
 */
export function ScrollToTopButton({ hasFloatingCart = false }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Retour en haut"
      className={`fixed right-4 sm:right-6 z-30 w-11 h-11 rounded-full bg-[#171310]/90 hover:bg-[#E1381F] text-[#FFE135] hover:text-white border border-white/15 backdrop-blur-md shadow-xl flex items-center justify-center transition-all duration-300 cursor-pointer ${
        hasFloatingCart ? 'bottom-22 sm:bottom-22' : 'bottom-6'
      } ${
        show
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
