import { useEffect, useRef, useState } from "react";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { ScrollTrigger } from "../motion";
import { SOCIALS } from "../content";

const LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
const ICONS = { GitHub: Github, LinkedIn: Linkedin };

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const bar = useRef(null);

  useEffect(() => {
    const progress = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => (bar.current.style.transform = `scaleX(${self.progress})`),
    });
    const spies = LINKS.map(({ id }) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => setActive((now) => (self.isActive ? id : now === id ? "" : now)),
      })
    );
    return () => [progress, ...spies].forEach((trigger) => trigger.kill());
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b border-line/80 ${open ? "bg-white" : "bg-white/80 backdrop-blur-xl"}`}>
      <span ref={bar} className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-sky to-blue" aria-hidden="true" />
      <nav className="wrap grid h-[4.25rem] grid-cols-[1fr_auto] items-center md:grid-cols-[1fr_auto_1fr]" aria-label="Main">
        <a href="/#home" className="justify-self-start text-lg font-semibold tracking-tight">Parthiv Majumdar</a>
        <div className="hidden gap-5 md:flex lg:gap-8">
          {LINKS.map(({ id, label }) => (
            <a
              key={id}
              href={`/#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={`relative py-2 text-[0.95rem] transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:rounded-full after:bg-blue after:transition-transform after:duration-300 hover:text-ink ${
                active === id ? "text-ink" : "text-soft after:scale-x-0 hover:after:scale-x-100"
              }`}
            >
              {label}
            </a>
          ))}
        </div>
        <div className="hidden items-center gap-1 justify-self-end md:flex">
          {SOCIALS.filter(({ name }) => ICONS[name]).map(({ name, url }) => {
            const Icon = ICONS[name];
            return (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} className="grid h-11 w-11 place-items-center rounded-full text-soft transition-colors hover:bg-ice hover:text-blue">
                <Icon size={18} />
              </a>
            );
          })}
          <a href="/#contact" className="ml-2 inline-flex min-h-[2.6rem] whitespace-nowrap items-center rounded-full bg-ink px-5 text-[0.95rem] font-medium text-white transition hover:bg-blue active:scale-[0.97]">
            Get in touch
          </a>
        </div>
        <button
          type="button"
          className="-mr-2 grid h-11 w-11 place-items-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="wrap flex h-[calc(100dvh-4.25rem)] flex-col gap-2 pt-6 md:hidden">
          {LINKS.map(({ id, label }) => (
            <a key={id} href={`/#${id}`} onClick={() => setOpen(false)} className="py-2 text-4xl font-semibold tracking-tight">
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
