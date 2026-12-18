import { Component, lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CardNav from './components/rb/CardNav';
import GradualBlur from './components/rb/GradualBlur';
import { Logo } from './Icons';
import Hero from './sections/Hero';
import { NAV_ITEMS } from './data';
import { initSmoothScroll, scrollToTarget } from './smooth';

// Todo lo que está debajo del inicio se descarga aparte, en paralelo, para que el hero pinte antes.
const content = () => import('./sections/Content');
const closing = () => import('./sections/Closing');
const pick = (load, name) => lazy(() => load().then(m => ({ default: m[name] })));
const Marquee = pick(content, 'Marquee');
const Cuts = pick(content, 'Cuts');
const Board = pick(content, 'Board');
const Ritual = pick(content, 'Ritual');
const Works = pick(content, 'Works');
const Datos = pick(content, 'Datos');
const Booking = pick(closing, 'Booking');
const Visit = pick(closing, 'Visit');
const Footer = pick(closing, 'Footer');
const SocialRail = pick(closing, 'SocialRail');

// Si una sección falla, el resto de la página sigue funcionando.
class Safe extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    console.error(error);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

// Parallax de los adornos (palabras gigantes, poste, etc.) cuando las secciones ya están en la página.
function Parallax() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-speed]').forEach(el => {
        const speed = parseFloat(el.dataset.speed) || 0.2;
        gsap.fromTo(
          el,
          { y: () => window.innerHeight * speed * 0.6 },
          {
            y: () => -window.innerHeight * speed * 0.6,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true }
          }
        );
      });
      gsap.utils.toArray('[data-slide]').forEach(el => {
        const dir = parseFloat(el.dataset.slide) || -1;
        gsap.fromTo(
          el,
          { xPercent: 0 },
          {
            xPercent: 18 * dir,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
          }
        );
      });
    });
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, []);
  return null;
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [service, setService] = useState('');

  useEffect(() => {
    initSmoothScroll();

    // Enlaces internos (#seccion) con el scroll suave de Lenis.
    const onClick = e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || e.defaultPrevented) return;
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      e.preventDefault();
      setNavOpen(false);
      scrollToTarget(id);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // Elegir un corte o servicio lo deja listo en el formulario de reserva.
  const choose = useCallback(name => {
    setService(name);
    scrollToTarget('#reservar');
  }, []);

  return (
    <>
      <header className="site-nav">
        <CardNav
          logo={<Logo />}
          logoAlt="Arte & Corte Barbershop"
          logoHref="#inicio"
          items={NAV_ITEMS}
          cta={{ label: 'Reservar turno', href: '#reservar' }}
          theme="dark"
          surface="glass"
          accentColor="#c8321e"
          maxWidth={1080}
          cardHeight={190}
          open={navOpen}
          onOpenChange={setNavOpen}
          style={{
            '--cn-panel': 'rgba(18, 16, 15, 0.78)',
            '--cn-solid': '#141210',
            '--cn-text': '#ece4d6',
            '--cn-muted': 'rgba(236, 228, 214, 0.6)',
            '--cn-edge': 'rgba(236, 228, 214, 0.12)',
            '--cn-tile': 'linear-gradient(180deg, #1d1a18 0%, #141210 100%)',
            '--cn-cta': 'linear-gradient(180deg, #e0472f 0%, #c8321e 55%, #9e2614 100%)',
            '--cn-cta-ink': '#fff6ec'
          }}
        />
      </header>

      <div className="page-grain" aria-hidden="true" />
      <main>
        <Hero />
        <Safe>
          <Suspense fallback={<div className="lazy-fallback" />}>
            <Marquee />
            <Cuts onPick={choose} />
            <Board onPick={choose} />
            <Ritual />
            <Works />
            <Datos />
            <Booking service={service} onService={setService} />
            <Visit />
          </Suspense>
        </Safe>
      </main>
      <Safe>
        <Suspense fallback={null}>
          <Footer />
          <SocialRail />
          <Parallax />
        </Suspense>
      </Safe>
      <GradualBlur target="page" position="bottom" height="2.4rem" strength={0.7} layers={4} curve="bezier" exponential opacity={1} zIndex={40} />
    </>
  );
}
