import { useEffect, useMemo, useRef, useState } from 'react';
import AnimatedContent from '../components/rb/AnimatedContent';
import StarBorder from '../components/rb/StarBorder';
import Icon, { Badge, Logo } from '../Icons';
import { BRAND, contactLink, HOURS, SERVICE_OPTIONS } from '../data';
import { useOpenStatus } from '../useOpen';
import GoldDust from '../components/GoldDust';

const ctaIcon = BRAND.whatsapp ? 'whatsapp' : 'phone';
const HELLO = '¡Hola, Arte & Corte! Quisiera reservar un turno.';
const TIMES = ['8:00 a.m.', '9:00 a.m.', '10:00 a.m.', '11:00 a.m.', '12:00 p.m.', '1:00 p.m.', '2:00 p.m.', '3:00 p.m.', '4:00 p.m.', '5:00 p.m.', '6:00 p.m.', '7:00 p.m.'];

export function Booking({ service, onService }) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [copied, setCopied] = useState(false);

  const options = useMemo(
    () => (service && !SERVICE_OPTIONS.includes(service) ? [service, ...SERVICE_OPTIONS] : SERVICE_OPTIONS),
    [service]
  );

  const picked = date ? new Date(`${date}T12:00:00`) : null;
  const niceDate = picked ? picked.toLocaleDateString('es-PA', { weekday: 'long', day: 'numeric', month: 'long' }) : '';

  const message = [
    '¡Hola, Arte & Corte!',
    name ? `Soy ${name}.` : '',
    `Quisiera un turno para ${service || 'un corte'}`,
    niceDate ? `el ${niceDate}` : '',
    time ? `a las ${time}.` : '.',
    '¿Tienen espacio?'
  ]
    .filter(Boolean)
    .join(' ')
    .replace(' .', '.');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="booking deco" id="reservar">
      <div className="booking__word" aria-hidden="true" data-speed="0.2">
        TURNO
      </div>
      <div className="wrap booking__grid">
        <AnimatedContent distance={30} blur={6} className="booking__text">
          <span className="kicker">
            <span className="kicker__bar" />
            Reserva tu turno
          </span>
          <h2 className="head__title">
            Tu sillón, <em>apartado en un mensaje.</em>
          </h2>
          <p className="head__lead">{BRAND.whatsapp ? 'Elige el corte, el día y la hora: te armamos el mensaje para WhatsApp. Solo toca enviar y te confirmamos.' : 'Elige el corte, el día y la hora, y llámanos para confirmar tu turno. Te dejamos el pedido listo para que no se te olvide nada.'}</p>
          <div className="booking__ticket" aria-live="polite">
            <span className="booking__ticket-top">
              <Icon name={BRAND.whatsapp ? 'whatsapp' : 'calendar'} size={16} strokeWidth={1.6} />
              {BRAND.whatsapp ? 'Tu mensaje' : 'Tu pedido'}
              <b>Nº {String(new Date().getDate()).padStart(2, '0')}{String(new Date().getMonth() + 1).padStart(2, '0')}</b>
            </span>
            <p>{message}</p>
            <button type="button" onClick={copy} className="booking__copy">
              {copied ? '¡Copiado!' : 'Copiar mensaje'}
            </button>
          </div>
        </AnimatedContent>

        <AnimatedContent distance={40} delay={0.1} blur={6}>
          <form className="booking__form" onSubmit={e => e.preventDefault()}>
            <Badge size={58} className="booking__badge" />
            <label>
              <span>Tu nombre</span>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Ej. Josué" autoComplete="given-name" />
            </label>
            <label>
              <span>Corte o servicio</span>
              <select value={service} onChange={e => onService(e.target.value)}>
                <option value="">Elige un corte o servicio</option>
                {options.map(o => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </label>
            <div className="booking__row">
              <label>
                <span>Día</span>
                <input type="date" value={date} onChange={e => setDate(e.target.value)} />
              </label>
              <label>
                <span>Hora</span>
                <select value={time} onChange={e => setTime(e.target.value)}>
                  <option value="">Hora</option>
                  {TIMES.map(t => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="booking__actions">
              <StarBorder
                as="a"
                href={contactLink(message)}
                theme="dark"
                color="#ffd2b8"
                radius={999}
                backgroundColor="#c8321e"
                textColor="#fff6ec"
                className="btn-star"
              >
                <Icon name={ctaIcon} size={18} strokeWidth={1.6} />
                {BRAND.whatsapp ? 'Enviar por WhatsApp' : `Llamar al ${BRAND.phone}`}
              </StarBorder>
              <a href={`tel:${BRAND.tel}`} className="btn btn--line">
                <Icon name="phone" size={17} strokeWidth={1.6} />
                Llamar
              </a>
            </div>
            <p className="booking__hint">Tel. {BRAND.phone} · Vía Argentina</p>
          </form>
        </AnimatedContent>
      </div>
    </section>
  );
}

export function Visit() {
  const status = useOpenStatus();
  return (
    <section className="visit deco" id="visitanos">
      <div className="wrap visit__grid">
        <AnimatedContent distance={30} blur={6} className="visit__info">
          <span className="kicker">
            <span className="kicker__bar" />
            Visítanos
          </span>
          <h2 className="head__title">
            Te esperamos <em>en Vía Argentina.</em>
          </h2>
          <p className="visit__addr">
            <Icon name="pin" size={18} strokeWidth={1.5} />
            {BRAND.address} · {BRAND.area}
          </p>
          <p className={`visit__status${status.open ? ' is-open' : ''}`}>
            <span className="status-pill__dot" />
            {status.label}
          </p>

          <ul className="hours">
            {HOURS.map(([d, h]) => (
              <li key={d}>
                <span>{d}</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="visit__actions">
            <a href={contactLink(HELLO)} className="btn btn--red">
              <Icon name={ctaIcon} size={18} strokeWidth={1.6} />
              {BRAND.phone}
            </a>
            <a href={BRAND.maps} target="_blank" rel="noreferrer" className="btn btn--line">
              Cómo llegar
              <Icon name="arrowUp" size={16} strokeWidth={1.8} />
            </a>
          </div>
        </AnimatedContent>

        <AnimatedContent distance={40} delay={0.1} blur={6} className="visit__map">
          <iframe title="Mapa de Arte & Corte Barbershop en Vía Argentina" src={BRAND.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <span className="visit__pin">
            <Badge size={34} />
            Arte & Corte
          </span>
        </AnimatedContent>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer deco">
      <div className="footer__dust" aria-hidden="true">
        <GoldDust density={30} maxSize={1.8} speed={0.7} color="232, 120, 70" />
      </div>
      <div className="wrap">
        <div className="footer__big" aria-hidden="true">
          <span>ARTE</span>
          <em>&amp; corte</em>
        </div>
        <div className="footer__grid">
          <div>
            <Logo />
            <p className="footer__tag">Barbería en Vía Argentina, El Cangrejo. Fades, barbas a navaja y toalla caliente.</p>
          </div>
          <div>
            <h3>Contacto</h3>
            <p>
              {BRAND.whatsapp ? 'WhatsApp' : 'Teléfono'} · <a href={contactLink('¡Hola, Arte & Corte!')}>{BRAND.phone}</a>
            </p>
            <p>{BRAND.address}</p>
            <p>Ciudad de Panamá</p>
          </div>
          <div>
            <h3>Horario</h3>
            {HOURS.map(([d, h]) => (
              <p key={d}>
                {d}: {h}
              </p>
            ))}
          </div>
          <div>
            <h3>Encuéntranos</h3>
            {BRAND.instagram && (
              <p>
                <a href={BRAND.instagram} target="_blank" rel="noreferrer">
                  Instagram {BRAND.instagramHandle}
                </a>
              </p>
            )}
            <p>
              <a href={BRAND.maps} target="_blank" rel="noreferrer">
                Google Maps
              </a>
            </p>
            <p>
              <a href="#cortes">Catálogo de cortes</a>
            </p>
          </div>
        </div>
        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} {BRAND.name}
          </span>
          <span>
            Sitio web por <a href="mailto:pastor.digitalpty@gmail.com">Pastor Digital</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

// Barra lateral de redes: fija a la izquierda en pantallas anchas. El poste se llena según el scroll.
export function SocialRail() {
  const fillRef = useRef(null);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        fillRef.current?.style.setProperty('--p', p.toFixed(4));
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, []);

  const links = [
    BRAND.instagram && { name: 'instagram', label: `Instagram ${BRAND.instagramHandle}`, href: BRAND.instagram, ext: true },
    BRAND.whatsapp && { name: 'whatsapp', label: `WhatsApp ${BRAND.phone}`, href: contactLink(HELLO), ext: true },
    { name: 'phone', label: `Llamar al ${BRAND.phone}`, href: `tel:${BRAND.tel}` },
    { name: 'calendar', label: 'Reservar turno', href: '#reservar' },
    { name: 'map', label: 'Cómo llegar', href: BRAND.maps, ext: true }
  ].filter(Boolean);

  return (
    <nav className="social-rail" aria-label="Redes y contacto de Arte & Corte Barbershop">
      <span className="social-rail__handle">{BRAND.instagramHandle || 'Arte & Corte'}</span>
      <span className="social-rail__track" ref={fillRef} aria-hidden="true">
        <span className="social-rail__fill" />
      </span>
      {links.map(l => (
        <a
          key={l.label}
          href={l.href}
          target={l.ext ? '_blank' : undefined}
          rel={l.ext ? 'noreferrer' : undefined}
          aria-label={l.label}
          data-label={l.label}
        >
          <Icon name={l.name} size={19} strokeWidth={1.6} />
        </a>
      ))}
    </nav>
  );
}
