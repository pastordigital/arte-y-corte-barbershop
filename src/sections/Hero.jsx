import { useEffect, useState } from 'react';
import SplitText from '../components/rb/SplitText';
import ShinyText from '../components/rb/ShinyText';
import StarBorder from '../components/rb/StarBorder';
import Magnet from '../components/rb/Magnet';
import Icon, { Pole } from '../Icons';
import { BRAND, contactLink, img, srcSet } from '../data';
import { useOpenStatus } from '../useOpen';
import GoldDust from '../components/GoldDust';
import { scrollToTarget } from '../smooth';

function useCompact() {
  const [compact, setCompact] = useState(() => typeof window !== 'undefined' && window.innerWidth < 720);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 719px)');
    const on = () => setCompact(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return compact;
}

// Texto en círculo que gira alrededor de la foto.
function Seal() {
  return (
    <svg className="seal" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <path id="sealPath" d="M100 100m-82 0a82 82 0 1 1 164 0a82 82 0 1 1 -164 0" />
      </defs>
      <text>
        <textPath href="#sealPath" textLength="505" lengthAdjust="spacing">BRAGA BARBERSHOP · NATÁ · FADE & NAVAJA ·</textPath>
      </text>
    </svg>
  );
}

function HeroVisual({ status }) {
  return (
    <div className="hero-visual">
      <div className="hero-visual__halo" />
      <div className="hero-visual__arch">
        <img
          src={img('hero', 800)}
          srcSet={srcSet('hero', [480, 640, 800, 1000])}
          sizes="(max-width: 720px) 74vw, 380px"
          width="380"
          height="520"
          alt="Barbero perfilando un fade con la máquina"
          fetchpriority="high"
        />
        <div className="hero-visual__shade" />
        <div className="hero-visual__sheen" />
        <span className={`status-pill${status.open ? ' is-open' : ''}`}>
          <span className="status-pill__dot" />
          {status.label}
        </span>
      </div>
      <Seal />
      <Pole size="lg" className="hero-visual__pole" />
      <a href="#servicios" className="hero-visual__ticket">
        <span className="hero-visual__ticket-tag">El combo</span>
        <strong>Corte + barba</strong>
        <span>Navaja y toalla caliente incluidas</span>
      </a>
    </div>
  );
}

export default function Hero() {
  const compact = useCompact();
  const status = useOpenStatus();
  const go = id => e => {
    e.preventDefault();
    scrollToTarget(id);
  };

  return (
    <section className="hero" id="inicio">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__spot" />
        <div className="hero__beams">
          <span />
          <span />
          <span />
        </div>
        <div className="hero__word" data-slide="-1">
          BRAGA
        </div>
        <div className="hero__stripes" />
        <GoldDust density={compact ? 45 : 80} maxSize={2.2} color="232, 120, 70" speed={0.9} />
        <div className="hero__grain" />
      </div>

      <div className="hero__frame">
        <div className="hero__content">
          <div className="hero__eyebrow">
            <Icon name="razor" size={18} strokeWidth={1.5} />
            <ShinyText text={BRAND.tagline} color="#c9a25a" shineColor="#fff3d6" speed={3.4} softness={0.9} />
          </div>

          <h1 className="hero__title">
            <SplitText
              tag="span"
              text="El fade de"
              className="hero__line"
              splitType="chars"
              effect="rise"
              mask
              delay={45}
              duration={1.1}
              textAlign="left"
              trigger="load"
            />
            <SplitText
              tag="span"
              text="los Caballeros."
              className="hero__line hero__line--script"
              splitType="words"
              effect="rise"
              mask
              delay={140}
              duration={1.3}
              textAlign="left"
              trigger="load"
            />
          </h1>

          <p className="hero__lead reveal-soft">
            <strong>Tu barbería en Natá, Coclé.</strong> Fades que no se ven escalonados, barbas perfiladas a navaja y toalla caliente
            para cerrar. Reserva tu turno por WhatsApp y llega directo al sillón.
          </p>

          <div className="hero__ctas reveal-soft">
            <Magnet padding={60} magnetStrength={6}>
              <StarBorder
                as="a"
                href={contactLink('¡Hola, Braga Barbershop! Quisiera reservar un turno.')}
                theme="dark"
                color="#ffd2b8"
                trailColor="#ffffff"
                radius={999}
                duration={5}
                backgroundColor="#c8321e"
                textColor="#fff6ec"
                borderColor="rgba(255, 210, 184, 0.7)"
                className="btn-star"
              >
                <Icon name={BRAND.whatsapp ? 'whatsapp' : 'phone'} size={18} strokeWidth={1.6} />
                Reservar · {BRAND.phone}
              </StarBorder>
            </Magnet>
            <a href="#cortes" onClick={go('#cortes')} className="btn btn--line">
              Ver cortes
              <Icon name="arrow" size={18} strokeWidth={1.6} />
            </a>
          </div>

          <ul className="hero__facts reveal-soft">
            <li>
              <strong>Fade</strong>
              <span>low, mid y taper</span>
            </li>
            <li>
              <strong>
                <Icon name="razor" size={24} strokeWidth={1.4} />
              </strong>
              <span>contornos a navaja</span>
            </li>
            <li>
              <strong>1522</strong>
              <span>Natá, pueblo con historia</span>
            </li>
          </ul>
        </div>

        <div className="hero__aside reveal-soft">
          <HeroVisual status={status} />
        </div>
      </div>

      <a href="#cortes" onClick={go('#cortes')} className="hero__scroll" aria-label="Ver los cortes">
        <span />
      </a>
    </section>
  );
}
