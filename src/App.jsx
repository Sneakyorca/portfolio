import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Work from "./sections/Work";
import Contact from "./sections/Contact";
import Services from "./sections/Services";
import Outcomes from "./sections/Outcomes";
import Process from "./sections/Process";
import Faq from "./sections/Faq";
import AiLab from "./sections/AiLab";
import WhatsAppFloat from "./components/whatsapp-float";
import CursorBadge from "./components/cursor-badge";
import Footer from "./sections/Footer";
import { useReveal } from "./hooks/useReveal";
function App() {
  const revealRef = useReveal();
  return (
    <>
      <Navbar />
      <main ref={revealRef} className="overflow-x-clip">
        <Hero />
        <Work />
        <AiLab />
        <Services />
        <Outcomes />
        <About />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <CursorBadge />
    </>
  );
}

export default App;
