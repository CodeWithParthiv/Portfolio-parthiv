import { useCallback, useRef, useState } from "react";
import { Bot, Eye, FileSearch, Globe, Scale } from "lucide-react";
import { ScrollTrigger, useMotion } from "../motion";
import ServiceArt from "../components/ServiceArt";
import { SERVICES } from "../content";

const ICONS = { agents: Bot, evals: Scale, rag: FileSearch, vision: Eye, ship: Globe };

// Wide screens: the section holds still while scrolling opens one card after another.
// Small screens: every card is open in a normal column.
const Services = () => {
  const [active, setActive] = useState(0);
  const bar = useRef(null);
  const trigger = useRef(null);

  const animate = useCallback((root) => {
    trigger.current = ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: "bottom bottom",
      onUpdate: ({ progress }) => {
        setActive(Math.min(SERVICES.length - 1, Math.floor(progress * SERVICES.length)));
        bar.current.style.transform = `scaleX(${progress})`;
      },
    });
  }, []);
  const root = useMotion(animate);

  const open = (i) => {
    const t = trigger.current;
    if (!t) return setActive(i);
    window.scrollTo({ top: t.start + ((i + 0.5) / SERVICES.length) * (t.end - t.start) });
  };

  return (
    <section id="services" ref={root} className="relative lg:h-[400vh] motion-reduce:lg:h-auto">
      <div className="wrap section lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:min-h-[640px] lg:flex-col lg:justify-center lg:pb-6 lg:pt-[5.5rem]">
        <div className="grid gap-4 md:grid-cols-[1.4fr_1fr] md:items-end">
          <h2 data-reveal className="title">What I can build for you</h2>
          <p data-reveal className="max-w-md text-lg text-soft md:justify-self-end">One engineer from the first idea to the live product.</p>
        </div>
        <div className="mt-10 flex flex-col gap-4 lg:min-h-0 lg:max-h-[27rem] lg:grow lg:flex-row lg:[container-type:inline-size]">
          {SERVICES.map(({ id, name, line, text }, i) => {
            const Icon = ICONS[id];
            const on = active === i;
            return (
              <article
                key={id}
                className={`card relative overflow-hidden transition-[flex-grow,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:min-w-0 lg:basis-0 ${on ? "lg:grow-[3.2] lg:border-sky" : "lg:grow"}`}
              >
                {/* open state */}
                <div className={`flex h-full flex-col transition-opacity duration-500 lg:absolute lg:inset-y-0 lg:left-0 lg:w-[calc((100cqw-4rem)*3.2/7.2)] ${on ? "lg:opacity-100 lg:delay-200" : "lg:invisible lg:opacity-0"}`}>
                  <div className="min-h-0 grow bg-gradient-to-br from-ice via-mist to-peach/50 p-4">
                    <ServiceArt id={id} />
                  </div>
                  <div className="p-6">
                    <p className="font-medium text-blue">{name}</p>
                    <h3 className="mt-1 text-2xl">{line}</h3>
                    <p className="mt-2 max-w-[30rem] text-soft">{text}</p>
                  </div>
                </div>
                {/* closed state, wide screens only */}
                <button
                  type="button"
                  onClick={() => open(i)}
                  tabIndex={on ? -1 : 0}
                  aria-label={`Show ${name}`}
                  className={`group absolute inset-0 hidden flex-col items-start justify-between bg-gradient-to-b from-mist to-white p-4 text-left xl:p-5 transition-opacity duration-300 lg:flex ${on ? "invisible opacity-0" : "opacity-100"}`}
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-white text-blue transition-colors duration-300 group-hover:border-blue group-hover:bg-blue group-hover:text-white">
                    <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-lg font-semibold leading-tight tracking-tight">{name}</span>
                    <span className="mt-1.5 block text-[0.95rem] leading-snug text-soft">{line}</span>
                  </span>
                </button>
              </article>
            );
          })}
        </div>
        <div className="mt-6 hidden h-1 overflow-hidden rounded-full bg-line motion-safe:lg:block" aria-hidden="true">
          <span ref={bar} className="block h-full origin-left scale-x-0 rounded-full bg-blue" />
        </div>
      </div>
    </section>
  );
};

export default Services;
