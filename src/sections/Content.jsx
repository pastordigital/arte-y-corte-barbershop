import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CurvedLoop from '../components/rb/CurvedLoop';
import AnimatedContent from '../components/rb/AnimatedContent';
import SpotlightCard from '../components/rb/SpotlightCard';
import AccordionGallery from '../components/rb/AccordionGallery';
import Counter from '../components/rb/Counter';
import SplitText from '../components/rb/SplitText';
import Icon, { Pole } from '../Icons';
import { BRAND, BOARD, CUTS, DATOS, GALLERY, img, MARQUEE, RITUAL, srcSet, WHY } from '../data';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Head({ kicker, title, em, lead, light = false, center = false }) {
  return (
    <AnimatedContent distance={30} blur={6} className={`head${center ? ' head--center' : ''}${light ? ' head--light' : ''}`}>
      <span className="kicker">
        <span className="kicker__bar" />
        {kicker}
      </span>
      <h2 className="head__title">
        {title} {em && <em>{em}</em>}
      </h2>
      {lead && <p className="head__lead">{lead}</p>}
    </AnimatedContent>
  );
}

export function Marquee() {
  return (
    <section className="marquee" aria-label="Lo que hacemos">
      <CurvedLoop
        marqueeText={MARQUEE}
        speed={0.8}
        curveAmount={60}
        fontSize={74}
        fontWeight={400}
        color="#ece4d6"
        edgeFade={0.1}
        interactive
        className="marquee__text"
      />
    </section>
  );
}

// Catálogo de cortes: en escritorio la fila se desplaza de lado mientras haces scroll.
export function Cuts({ onPick }) {
  const section = useRef(null);
  const track = useRef(null);

  useEffect(() => {
    if (reduceMotion()) return undefined;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const el = track.current;
      const dist = () => Math.max(0, el.scrollWidth - window.innerWidth + 80);
      const tween = gsap.to(el, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: st => section.current?.style.setProperty('--cuts-p', st.progress.toFixed(4))
        }
      });
      return () => tween.scrollTrigger?.kill();
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    return () => {
      window.removeEventListener('load', refresh);
      mm.revert();
    };
  }, []);

  return (
    <section className="cuts deco" id="cortes" ref={section}>
      <div className="cuts__word" aria-hidden="true">
        CORTES
      </div>
      <div className="wrap cuts__head">
        <Head kicker="Elige tu corte" title="Dinos el estilo," em="nosotros ponemos el pulso." lead="Toca cualquier corte y te lo dejamos listo en la reserva. ¿No lo ves aquí? Trae la foto." light />
        <div className="cuts__meter" aria-hidden="true">
          <span />
        </div>
      </div>
      <div className="cuts__viewport">
        <ol className="cuts__track" ref={track}>
          {CUTS.map((c, i) => (
            <li key={c.name} className="cut">
              <button type="button" className="cut__btn" onClick={() => onPick(c.name)} aria-label={`Reservar ${c.name}`}>
                <span className="cut__photo">
                  <img src={img(c.photo, 640)} srcSet={srcSet(c.photo, [420, 640, 860])} sizes="(max-width: 900px) 78vw, 340px" width="340" height="440" alt={`Corte ${c.name}`} loading="lazy" decoding="async" />
                </span>
                <span className="cut__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="cut__tag">{c.tag}</span>
                <span className="cut__name">{c.name}</span>
                <span className="cut__text">{c.text}</span>
                <span className="cut__cta">
                  Reservar este corte
                  <Icon name="arrow" size={16} strokeWidth={1.8} />
                </span>
              </button>
            </li>
          ))}
          <li className="cut cut--end">
            <div className="cut__endcard">
              <Pole size="md" />
              <p>¿Tienes una foto de referencia?</p>
              <a href="#reservar" className="btn btn--red">
                {BRAND.whatsapp ? 'Mándala por WhatsApp' : 'Tráela a tu turno'}
                <Icon name={BRAND.whatsapp ? 'whatsapp' : 'calendar'} size={17} strokeWidth={1.6} />
              </a>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}

// "La pizarra": menú de servicios estilo tablero de barbería.
export function Board({ onPick }) {
  return (
    <section className="board deco" id="servicios">
      <div className="board__stripes" aria-hidden="true" data-speed="0.15" />
      <div className="wrap">
        <Head kicker="La pizarra" title="Servicios" em="de la casa." lead="Duración aproximada de cada servicio. Pregunta por precios y combos al 6228-2338." center />
        <div className="board__grid">
          {BOARD.map((g, gi) => (
            <AnimatedContent key={g.group} distance={40} delay={gi * 0.08} blur={6} className="board__col">
              <h3 className="board__group">
                <span>{String(gi + 1).padStart(2, '0')}</span>
                {g.group}
              </h3>
              <ul>
                {g.items.map(it => (
                  <li key={it.name} className={it.star ? 'is-star' : ''}>
                    <button type="button" onClick={() => onPick(it.name)}>
                      <span className="board__name">
                        {it.name}
                        {it.star && <em>favorito</em>}
                      </span>
                      <span className="board__dots" aria-hidden="true" />
                      <span className="board__time">{it.time}</span>
                      <span className="board__note">{it.note}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}

// El ritual: el poste se llena según avanzas y la foto cambia con cada paso.
export function Ritual() {
  const root = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current.querySelector('.ritual__steps'),
        start: 'top 60%',
        end: 'bottom 60%',
        onUpdate: st => root.current?.style.setProperty('--rp', st.progress.toFixed(4))
      });
      gsap.utils.toArray('.ritual__step').forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 62%',
          end: 'bottom 62%',
          onToggle: st => st.isActive && setActive(i)
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="ritual deco" id="ritual" ref={root}>
      <div className="ritual__word" aria-hidden="true" data-slide="1">
        RITUAL
      </div>
      <div className="wrap ritual__grid">
        <div className="ritual__sticky">
          <div className="ritual__frame">
            {RITUAL.map((s, i) => (
              <img
                key={s.n}
                src={img(s.photo, 720)}
                srcSet={srcSet(s.photo, [480, 720, 960])}
                sizes="(max-width: 900px) 90vw, 440px"
                width="440"
                height="560"
                alt={s.title}
                loading="lazy"
                decoding="async"
                className={i === active ? 'is-on' : ''}
              />
            ))}
            <span className="ritual__big" aria-hidden="true">
              {RITUAL[active].n}
            </span>
          </div>
          <div className="ritual__meter" aria-hidden="true">
            <Pole size="sm" />
            <span className="ritual__bar">
              <span />
            </span>
          </div>
        </div>

        <div className="ritual__text">
          <Head kicker="El ritual Arte & Corte" title="Cuatro pasos," em="cero prisa." light />
          <ol className="ritual__steps">
            {RITUAL.map((s, i) => (
              <li key={s.n} className={`ritual__step${i === active ? ' is-active' : ''}`}>
                <span className="ritual__n">{s.n}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Works() {
  return (
    <section className="works deco" id="trabajos">
      <div className="wrap">
        <div className="works__top">
          <Head kicker="Trabajos" title="Del sillón" em="a la calle." lead="Pasa el mouse (o toca) cada foto. Pronto: los cortes reales de la barbería." />
          <AnimatedContent distance={30} delay={0.1} blur={4} className="works__quote">
            <SplitText
              tag="p"
              text="“Un buen corte no se nota… se nota cuando no lo tienes.”"
              splitType="words"
              effect="rise"
              delay={40}
              duration={0.9}
              textAlign="left"
            />
          </AnimatedContent>
        </div>
        <AnimatedContent distance={50} blur={8} className="works__gallery">
          <AccordionGallery
            items={GALLERY}
            defaultIndex={2}
            accentColor="#e0472f"
            overlayColor="#0f0e0d"
            height={440}
            gap={10}
            radius={18}
            expandRatio={0.46}
            grayscale
            tilt={4}
          />
        </AnimatedContent>
        <div className="why">
          {WHY.map(({ icon, title, text }, i) => (
            <AnimatedContent key={title} distance={40} delay={i * 0.07} blur={6}>
              <SpotlightCard theme="dark" spotlightColor="rgba(224, 71, 47, 0.22)" intensity={0.9} spotlightSize={260} borderGlow={0.7} className="why-card">
                <span className="why-card__icon">
                  <Icon name={icon} size={24} strokeWidth={1.4} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Datos() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="datos deco" id="datos" ref={ref}>
      <div className="datos__pole" aria-hidden="true" data-speed="0.25">
        <Pole size="xl" />
      </div>
      <div className="wrap">
        <Head kicker="Datos de barbería" title="Lo que pasa" em="entre corte y corte." center />
        <div className="datos__grid">
          {DATOS.map((d, i) => (
            <AnimatedContent key={d.label} distance={40} delay={i * 0.08} blur={6} className="dato">
              <div className="dato__num">
                <Counter
                  value={seen ? d.value : 0}
                  fontSize={64}
                  fontWeight={400}
                  locale="es-PA"
                  format={d.plain ? { useGrouping: false } : undefined}
                  duration={1.8}
                  bounce={0.1}
                  textColor="#ece4d6"
                  suffix={d.suffix}
                  intro={false}
                />
              </div>
              <p>{d.label}</p>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
