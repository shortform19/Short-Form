import {
  WhatsAppIcon,
  MailIcon,
  LinkedInIcon,
  YouTubeIcon,
  FacebookIcon,
} from "./Icons";
import { whatsappLink, WHATSAPP_MAIN } from "../data/templates";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__brand-row">
            <span className="brand__mark brand__mark--footer">SF</span>
            <span className="brand__name brand__name--footer">Short Form</span>
          </div>
          <p className="footer__tagline">
            Templates Profissionais e Sistemas Prontos para Escalar.
          </p>
        </div>

        <nav className="footer__nav">
          <button className="footer__link" onClick={() => scrollTo("#inicio")}>
            Início
          </button>
          <button className="footer__link" onClick={() => scrollTo("#templates")}>
            Templates
          </button>
          <button className="footer__link" onClick={() => scrollTo("#sobre")}>
            Sobre
          </button>
          <button className="footer__link" onClick={() => scrollTo("#contato")}>
            Contato
          </button>
        </nav>

        <div className="footer__socials">
          <a
            className="footer__social"
            href={whatsappLink(WHATSAPP_MAIN, "Olá Short Form!")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <WhatsAppIcon />
          </a>
          <a
            className="footer__social"
            href="mailto:shotform777@gmail.com"
            aria-label="Email"
          >
            <MailIcon />
          </a>
          <a
            className="footer__social"
            href="https://www.linkedin.com/company/short-form"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>
          <a
            className="footer__social"
            href="https://www.facebook.com/shortform"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <FacebookIcon />
          </a>
          <a
            className="footer__social"
            href="https://www.youtube.com/@ShotForm777"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
          >
            <YouTubeIcon />
          </a>
        </div>
      </div>

      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <span>Copyright Short Form {year}.</span>
          <span className="footer__bar-meta">
            Direitos reservados. Luanda, Angola.
          </span>
        </div>
      </div>
    </footer>
  );
}
