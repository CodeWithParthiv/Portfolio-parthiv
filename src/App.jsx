import { useEffect } from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";
import { gsap, ScrollTrigger, useMotion } from "./motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProjectDialog from "./components/ProjectDialog";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import AgentFilm from "./sections/AgentFilm";
import Process from "./sections/Process";
import Projects from "./sections/Projects";
import About from "./sections/About";
import Background from "./sections/Background";
import Faq from "./sections/Faq";
import Contact from "./sections/Contact";

const reveal = (root) => {
  const items = root.querySelectorAll("[data-reveal]");
  // opacity only: hidden visibility would keep links out of keyboard reach
  gsap.set(items, { opacity: 0, y: 28 });
  ScrollTrigger.batch(items, {
    start: "top 88%",
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }),
  });
};

const LandingPage = () => {
  const root = useMotion(reveal);

  // A shared link lands on its section, or on the projects behind an open dialog
  useEffect(() => {
    const id = window.location.pathname.startsWith("/project/") ? "projects" : window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div ref={root}>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <AgentFilm />
        <Process />
        <Projects />
        <About />
        <Background />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Outlet />
    </div>
  );
};

function App() {
  // Fonts and images change the page height after triggers are measured
  useEffect(() => {
    let timer;
    const refresh = () => {
      // refresh() would cut a running smooth scroll short, so wait for it to finish
      if (ScrollTrigger.isScrolling()) timer = setTimeout(refresh, 150);
      else ScrollTrigger.refresh();
    };
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(refresh, 150);
    });
    observer.observe(document.body);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />}>
          <Route path="project/:id" element={<ProjectDialog />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
