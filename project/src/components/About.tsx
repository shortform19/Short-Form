import {
  WhatsAppIcon,
  MailIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "./Icons";
import { whatsappLink, WHATSAPP_MAIN } from "../data/templates";

import COLLAB_PHOTO  from "../assets/colaborador.jpeg";


export default function About() {
  return (
    <section id="sobre" className="section about">
      <div className="container">
        <div className="section__head">
          <span className="section__eyebrow">Quem somos</span>
          <h2 className="section__title">Sobre a Short Form</h2>
        </div>

        <div className="about__grid">
          <div className="about__story">
            <div className="about__highlight">
              <span className="about__highlight-num">ANGOTIC</span>
              <span className="about__highlight-label">
                Estreia pública em Angola
              </span>
            </div>
            <p className="about__text">
              A empresa de engenharia de software Short Form teve a sua primeira
              divulgação pública no evento de Tecnologias da Informação e
              Comunicação de Angola — a <strong>ANGOTIC</strong>. Desde aquela
              data contamos com mais de <strong>777 assinantes</strong>, entre
              elas empresas, SaaS e figuras individuais que desejam divulgar a
              sua marca.
            </p>
            <p className="about__text about__text--cta">
              Assine a nossa comunidade.
            </p>
          </div>

          <aside className="collab">
            <header className="collab__head">
              <span className="collab__badge">Colaborador do Mês</span>
            </header>
            <div className="collab__photo">
              <img src={COLLAB_PHOTO} alt="Francisco Simão" />
            </div>
            <div className="collab__info">
              <h3 className="collab__name">Francisco Simão</h3>
              <span className="collab__role">
                Desenvolvedor FULL-STACK + INFRA
              </span>
              <p className="collab__quote">
                "Tem sido uma grande experiência profissional trabalhar com esta equipe eficiente na qual eu tenho"
              </p>
              <div className="collab__contacts">
                <a
                  className="collab__contact"
                  href={whatsappLink(
                    WHATSAPP_MAIN,
                    "Olá Francisco, gostaria de conversar sobre um projeto."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon /> WhatsApp 951737232
                </a>
                <a
                  className="collab__contact"
                  href="https://www.linkedin.com/in/francisco-sim%C3%A3o"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedInIcon /> LinkedIn Francisco Simão
                </a>
                <a
                  className="collab__contact"
                  href="mailto:francisco.a.simao777@gmail.com"
                >
                  <MailIcon /> francisco.a.simao777@gmail.com
                </a>
                <a
                  className="collab__contact"
                  href="https://www.youtube.com/@FranciscoSimao777"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <YouTubeIcon /> YouTube Francisco Simão777
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
