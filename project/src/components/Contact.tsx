import { useState, type FormEvent } from "react";
import {
  WhatsAppIcon,
  MailIcon,
  YouTubeIcon,
  ArrowRightIcon,
  CheckIcon,
} from "./Icons";
import { whatsappLink, WHATSAPP_MAIN } from "../data/templates";
import { supabase } from "../lib/supabase";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setStatus("sending");
    const { error } = await supabase.from("contact_requests").insert({
      name: name.trim() || null,
      email: email.trim() || null,
      message: message.trim(),
    });
    if (error) {
      setStatus("error");
      return;
    }
    setStatus("sent");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section id="contato" className="section contact">
      <div className="container">
        <div className="section__head">
          <span className="section__eyebrow">Estamos prontos</span>
          <h2 className="section__title">Fale Conosco</h2>
          <p className="section__lead">
            Tem um pedido especial? Escreva abaixo e a nossa equipa responde
            rapidamente. Prefere conversar direto? Use os contactos ao lado.
          </p>
        </div>

        <div className="contact__grid">
          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__form-head">
              <h3>Meu pedido especial</h3>
              <p>
                Escreva o que precisa. Exemplo: "Quero um site para minha empresa",
                personalização de template, integrações ou orçamento.
              </p>
            </div>

            <label className="field">
              <span className="field__label">Nome</span>
              <input
                className="field__input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="O seu nome"
              />
            </label>

            <label className="field">
              <span className="field__label">Email</span>
              <input
                className="field__input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="o.seu@email.com"
              />
            </label>

            <label className="field">
              <span className="field__label">Pedido</span>
              <textarea
                className="field__input field__input--area"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="diretos reservados"
                rows={5}
                required
              />
            </label>

            <button
              className="btn btn--primary btn--lg"
              type="submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "A enviar…" : "Enviar pedido"}
              {status !== "sending" && <ArrowRightIcon className="btn__icon" />}
            </button>

            {status === "sent" && (
              <p className="contact__feedback contact__feedback--ok">
                <CheckIcon /> Pedido recebido! Entraremos em contato em breve.
              </p>
            )}
            {status === "error" && (
              <p className="contact__feedback contact__feedback--err">
                Ocorreu um erro ao enviar. Tente novamente ou fale connosco pelo
                WhatsApp.
              </p>
            )}
          </form>

          <aside className="contact__info">
            <h3 className="contact__info-title">Contactos da Short Form</h3>

            <a
              className="contact__channel"
              href={whatsappLink(
                WHATSAPP_MAIN,
                "Olá Short Form, gostaria de falar sobre um pedido."
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact__channel-icon contact__channel-icon--wa">
                <WhatsAppIcon />
              </span>
              <span className="contact__channel-body">
                <span className="contact__channel-label">WhatsApp</span>
                <span className="contact__channel-value">951737232</span>
              </span>
            </a>

            <a
              className="contact__channel"
              href="mailto:shotform777@gmail.com"
            >
              <span className="contact__channel-icon">
                <MailIcon />
              </span>
              <span className="contact__channel-body">
                <span className="contact__channel-label">Email</span>
                <span className="contact__channel-value">shotform777@gmail.com</span>
              </span>
            </a>

            <a
              className="contact__channel"
              href="https://www.youtube.com/@ShotForm777"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact__channel-icon contact__channel-icon--yt">
                <YouTubeIcon />
              </span>
              <span className="contact__channel-body">
                <span className="contact__channel-label">YouTube</span>
                <span className="contact__channel-value">Canal ShotForm777</span>
              </span>
            </a>

            <a
              className="btn btn--primary btn--lg contact__signup"
              href={whatsappLink(
                WHATSAPP_MAIN,
                "Olá Short Form! Quero assinar a comunidade agora."
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Assinar Agora <ArrowRightIcon className="btn__icon" />
            </a>
            <p className="contact__signup-note">
              Será direcionado para o WhatsApp da Short Form.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
