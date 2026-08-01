import { ThemeProvider } from "./theme/ThemeContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFab from "./components/WhatsAppFab";

export default function App() {
  const scrollToTemplates = () =>
    document.querySelector("#templates")?.scrollIntoView({ behavior: "smooth" });

  return (
    <ThemeProvider>
      <Header />
      <main>
        <Hero onSeeTemplates={scrollToTemplates} />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </ThemeProvider>
  );
}
