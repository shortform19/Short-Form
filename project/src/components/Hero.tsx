import { ArrowRightIcon } from "./Icons";

interface HeroProps {
  onSeeTemplates: () => void;
}

export default function Hero({ onSeeTemplates }: HeroProps) {
  return (
    <section id="inicio" className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          Engenharia de Software • Angola
        </div>
        <h1 className="hero__title">
          Short <span className="hero__title-accent">Form</span>
        </h1>
        <p className="hero__subtitle">
          Templates Profissionais e Sistemas Prontos para Escalar
        </p>
        <p className="hero__description">
          Especializados na venda de Templates de Landing Pages, Dashboards
          Admin, E-commerce, Sistemas CRUD, Portfólios e Bot WhatsApp que
          Responde e agenda cliente.
        </p>
        <div className="hero__actions">
          <button className="btn btn--primary btn--lg" onClick={onSeeTemplates}>
            Ver Templates <ArrowRightIcon className="btn__icon" />
          </button>
          <a
            className="btn btn--ghost btn--lg"
            href="#sobre"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#sobre")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Conhecer a Short Form
          </a>
        </div>

        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-num">777+</span>
            <span className="hero__stat-label">Assinantes</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-num">6</span>
            <span className="hero__stat-label">Categorias de Templates</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-num">24/7</span>
            <span className="hero__stat-label">Resposta e Agendamento</span>
          </div>
        </div>
      </div>
    </section>
  );
}
