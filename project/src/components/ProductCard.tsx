import { useEffect, useRef, useState } from "react";
import { PlayIcon, StarIcon, QuoteIcon, CheckIcon } from "./Icons";
import { whatsappLink, WHATSAPP_MAIN, type Template } from "../data/templates";

interface ProductCardProps {
  template: Template;
}

export default function ProductCard({ template }: ProductCardProps) {
  const [activeShot, setActiveShot] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<number | null>(null);

  const DEMO_DURATION = 7000;

  const stopDemo = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setPlaying(false);
    setProgress(0);
  };

  const playDemo = () => {
    stopDemo();
    setPlaying(true);
    const start = Date.now();
    timerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, (elapsed / DEMO_DURATION) * 100);
      setProgress(pct);
      const shotIndex = Math.min(
        template.screenshots.length - 1,
        Math.floor((pct / 100) * template.screenshots.length)
      );
      setActiveShot(shotIndex);
      if (pct >= 100) {
        if (timerRef.current) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setPlaying(false);
      }
    }, 50);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  return (
    <article className="card">
      <div className="card__media">
        <div className="card__cover">
          <img
            src={template.screenshots[activeShot] ?? template.cover}
            alt={`Demonstração ${template.name}`}
            loading="lazy"
          />
          <span className="card__tag">{template.tag}</span>

          <button
            className={`card__play ${playing ? "card__play--playing" : ""}`}
            onClick={playing ? stopDemo : playDemo}
            aria-label={playing ? "Parar demonstração" : "Ver demonstração de 7 segundos"}
          >
            <PlayIcon />
            <span>{playing ? "A reproduzir…" : "Ver demo (7s)"}</span>
          </button>

          {playing && (
            <div className="card__progress">
              <div className="card__progress-bar" style={{ width: `${progress}%` }} />
            </div>
          )}
        </div>

        <div className="card__gallery">
          {template.screenshots.map((shot, i) => (
            <button
              key={shot}
              className={`card__thumb ${i === activeShot ? "card__thumb--active" : ""}`}
              onClick={() => {
                stopDemo();
                setActiveShot(i);
              }}
              aria-label={`Ver imagem ${i + 1}`}
            >
              <img src={shot} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      <div className="card__body">
        <h3 className="card__title">{template.name}</h3>
        <p className="card__desc">{template.description}</p>

        <div className="card__price">
          <span className="card__price-label">Preço</span>
          <span className="card__price-value">{template.price}</span>
        </div>

        <a
          className="btn btn--primary card__cta"
          href={whatsappLink(
            WHATSAPP_MAIN,
            `Olá Short Form! Tenho interesse no template "${template.name}". Pode enviar mais informações?`
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          <CheckIcon /> Solicitar este template
        </a>

        <div className="testimonial">
          <QuoteIcon className="testimonial__quote" />
          <div className="testimonial__stars">
            {[0, 1, 2, 3, 4].map((i) => (
              <StarIcon key={i} />
            ))}
          </div>
          <p className="testimonial__text">{template.testimonial.quote}</p>
          <div className="testimonial__author">
            <span className="testimonial__name">{template.testimonial.author}</span>
            <span className="testimonial__role">{template.testimonial.role}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
