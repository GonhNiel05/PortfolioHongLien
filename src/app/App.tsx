import { useEffect } from "react";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  useEffect(() => {
    let rafId = 0;
    let currentX = window.innerWidth * 0.5;
    let currentY = window.innerHeight * 0.3;
    let targetX = currentX;
    let targetY = currentY;

    const root = document.documentElement;
    const setVars = (x: number, y: number) => {
      root.style.setProperty("--page-x", `${x}px`);
      root.style.setProperty("--page-y", `${y}px`);
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      setVars(currentX, currentY);
      rafId = window.requestAnimationFrame(animate);
    };

    const handleMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
    };

    const handleOut = (event: MouseEvent) => {
      if (!event.relatedTarget) {
        targetX = window.innerWidth * 0.5;
        targetY = window.innerHeight * 0.3;
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseout", handleOut);
    animate();

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseout", handleOut);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors page-ambient">
          <Header />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Education />
            <Contact />
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
