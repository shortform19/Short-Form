import { useTheme } from "../theme/ThemeContext";
import { SunIcon, MoonIcon, MenuIcon, CloseIcon } from "./Icons";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Templates", href: "#templates" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <div className="header__inner">
        <button
          className="brand"
          onClick={() => handleNav("#inicio")}
          aria-label="Short Form — início"
        >
          <span className="brand__mark">SF</span>
          <span className="brand__name">Short Form</span>
        </button>

        <nav className={`nav ${menuOpen ? "nav--open" : ""}`}>
          {navLinks.map((link) => (
            <button
              key={link.href}
              className="nav__link"
              onClick={() => handleNav(link.href)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="header__actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Mudar para modo ${theme === "light" ? "escuro" : "claro"}`}
            title={theme === "light" ? "Modo escuro" : "Modo claro"}
          >
            {theme === "light" ? <MoonIcon /> : <SunIcon />}
          </button>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-nav">
          {navLinks.map((link) => (
            <button
              key={link.href}
              className="mobile-nav__link"
              onClick={() => handleNav(link.href)}
            >
              {link.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
