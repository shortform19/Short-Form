import ProductCard from "./ProductCard";
import { templates } from "../data/templates";

export default function Services() {
  return (
    <section id="templates" className="section services">
      <div className="container">
        <div className="section__head">
          <span className="section__eyebrow">Serviços & Produtos</span>
          <h2 className="section__title">Nossos Templates</h2>
          <p className="section__lead">
            Cada template é entregue pronto a usar, com demonstração incluída e
            depoimentos reais de quem já trabalhou connosco.
          </p>
        </div>

        <div className="services__grid">
          {templates.map((t) => (
            <ProductCard key={t.id} template={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
