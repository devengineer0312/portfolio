import { useEffect, useRef, useState } from 'react';
import { projects } from '../data';
import ProjectModal from './ProjectModal';

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

function mediaLabel(p) {
  const imgs = p.images.length;
  const vids = (p.videos || []).length;
  if (!imgs) return `▶ ${plural(vids, 'video')}`;
  return plural(imgs, 'view') + (vids ? ` + ${plural(vids, 'video')}` : '');
}

// Silent looping preview used as a card cover; only plays while on screen.
function CardVideo({ src }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.3 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={`${src}#t=0.1`} muted loop playsInline preload="metadata" aria-hidden="true" />;
}

export default function Work() {
  const [active, setActive] = useState(null);

  return (
    <section className="section" id="work">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Selected work</p>
          <h2>Machines, products and systems — designed to be built.</h2>
          <p className="section__lead">
            From stainless food-processing equipment to 3D-printed electronics enclosures. Open any project for the full
            gallery and engineering notes.
          </p>
        </div>

        <div className="work-grid">
          {projects.map((p, i) => (
            <button
              key={p.id}
              className="card"
              onClick={() => setActive(i)}
              data-reveal
              style={{ '--delay': `${(i % 2) * 90}ms` }}
            >
              <div className="card__media">
                {p.cover ? (
                  <img src={p.cover} alt={p.title} loading="lazy" />
                ) : (
                  <CardVideo src={p.videos[0]} />
                )}
                <span className="card__count">{mediaLabel(p)}</span>
              </div>
              <div className="card__body">
                <p className="card__meta">
                  <span>{String(i + 1).padStart(2, '0')}</span> {p.category}
                </p>
                <h3>{p.title}</h3>
                <p className="card__sub">{p.subtitle}</p>
                <ul className="tags">
                  {p.tags.slice(0, 3).map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <span className="card__cta">
                  Open project
                  <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3 8h10M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <ProjectModal
          project={projects[active]}
          index={active}
          total={projects.length}
          onClose={() => setActive(null)}
          onNav={(d) => setActive((a) => (a + d + projects.length) % projects.length)}
        />
      )}
    </section>
  );
}
