import { useState } from "react";
import { WhatsAppIcon, CloseIcon } from "./Icons";
import { WHATSAPP_MAIN, whatsappLink } from "../data/templates";

export default function WhatsAppFab() {
  const [open, setOpen] = useState(false);

  return (
    <div className={`whatsapp-fab ${open ? "whatsapp-fab--open" : ""}`}>
      {open && (
        <div className="whatsapp-fab__panel">
          <div className="whatsapp-fab__header">
            <span>Fale Conosco</span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Fechar painel"
              className="whatsapp-fab__close"
            >
              <CloseIcon />
            </button>
          </div>
          <div className="whatsapp-fab__body">
            <p>
              Olá! Temos disponibilidade para esclarecer qualquer dúvida sobre
              os nossos templates e serviços.
            </p>
            <a
              className="whatsapp-fab__cta"
              href={whatsappLink(
                WHATSAPP_MAIN,
                "Olá Short Form, gostaria de mais informações sobre os templates e serviços."
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon /> Iniciar conversa
            </a>
          </div>
        </div>
      )}
      <button
        className="whatsapp-fab__btn"
        onClick={() => setOpen((v) => !v)}
        aria-label="Fale Conosco no WhatsApp"
      >
        <WhatsAppIcon />
        <span className="whatsapp-fab__label">Fale Conosco</span>
      </button>
    </div>
  );
}
