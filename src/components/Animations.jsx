import { useEffect, useRef, useState } from 'react';
import { animations } from '../data';

// One reel: plays muted on loop while on screen, pauses when scrolled away.
function Reel({ item, index }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const fullscreen = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    (v.requestFullscreen || v.webkitEnterFullscreen || v.webkitRequestFullscreen)?.call(v);
  };

  return (
    <figure className="reel" data-reveal style={{ '--delay': `${(index % 2) * 90}ms` }}>
      <div className="reel__media">
        <video
          ref={ref}
          src={`${item.src}#t=0.1`}
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onClick={toggle}
        />
        <div className="reel__controls">
          <button onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
            {playing ? (
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M3 2h3v10H3zM8 2h3v10H8z" fill="currentColor" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M3.5 1.5v11l9-5.5z" fill="currentColor" />
              </svg>
            )}
          </button>
          <button onClick={fullscreen} aria-label="Watch full screen with sound">
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M1.5 5V1.5H5M9 1.5h3.5V5M12.5 9v3.5H9M5 12.5H1.5V9" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
        <span className="reel__tag">{playing ? '● Playing' : 'Paused'}</span>
      </div>
      <figcaption>
        <span className="reel__num">{String(index + 1).padStart(2, '0')}</span>
        <div>
          <strong>{item.title}</strong>
          <span>{item.caption}</span>
        </div>
      </figcaption>
    </figure>
  );
}

export default function Animations() {
  if (!animations.length) return null;
  return (
    <section className="section section--alt" id="animation">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Animation</p>
          <h2>Mechanisms in motion.</h2>
          <p className="section__lead">
            Animated 3D models that show how assemblies move, fit and work, before anything is manufactured.
          </p>
        </div>
        <div className="reels">
          {animations.map((a, i) => (
            <Reel key={a.src} item={a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
