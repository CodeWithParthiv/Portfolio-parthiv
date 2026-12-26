import { useState } from "react";
import { Check, Pause, Play } from "lucide-react";
import { gsap, useMotion } from "../motion";
import Bot from "../components/Bot";
import { STATS, TOOLS } from "../content";

const STEPS = ["Read the sign-up data", "Compare it with the release notes", "Check the answer against the source"];

// One agent run: the question arrives, each step completes, the checked answer appears
const animate = (root) => {
  gsap.from("[data-intro]", { autoAlpha: 0, y: 26, duration: 0.9, ease: "power3.out", stagger: 0.09 });
  gsap.from("[data-window]", { autoAlpha: 0, y: 50, rotateX: 14, duration: 1.2, ease: "power3.out", delay: 0.25 });

  const run = gsap.timeline({ repeat: -1, repeatDelay: 3.5, delay: 1, defaults: { ease: "power3.out", duration: 0.55 } });
  run.from("[data-ask]", { autoAlpha: 0, x: 24 });
  gsap.utils.toArray("[data-step]").forEach((step) => {
    run
      .from(step, { autoAlpha: 0, x: -14 }, "+=0.15")
      .fromTo(step.querySelector("[data-bar]"), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power1.inOut" }, "<0.1")
      .from(step.querySelector("[data-tick]"), { scale: 0, duration: 0.35, ease: "back.out(2.5)" });
  });
  run
    .from("[data-answer]", { autoAlpha: 0, y: 18 }, "+=0.1")
    .from("[data-verified]", { autoAlpha: 0, scale: 0.8, ease: "back.out(1.8)" }, "-=0.15");
  root.run = run;
};

const AgentWindow = () => (
  <div className="relative mx-auto w-full max-w-[34rem] pb-10 pt-16 [perspective:1200px]" aria-hidden="true">
    <div data-window className="card relative rounded-[1.75rem] p-5 shadow-lift sm:p-7">
      <div className="flex items-center gap-4 border-b border-line pb-4 text-sm">
        <span className="font-semibold">Agent run</span>
        <span className="flex items-center gap-2 text-leaf"><i className="h-2 w-2 rounded-full bg-leaf" />Working</span>
      </div>
      <p data-ask className="ml-auto mt-5 w-fit max-w-[85%] rounded-2xl rounded-br-md bg-blue px-4 py-2.5 text-[0.95rem] leading-snug text-white">
        Why did sign-ups drop last week?
      </p>
      <ul className="mt-5 grid gap-2.5">
        {STEPS.map((step) => (
          <li key={step} data-step className="relative flex items-center gap-3 overflow-hidden rounded-xl bg-mist px-4 py-3 text-[0.95rem] leading-snug">
            <span data-bar className="absolute inset-0 origin-left bg-ice" />
            <span className="relative grow">{step}</span>
            <span data-tick className="relative grid h-6 w-6 place-items-center rounded-full bg-blue text-white"><Check size={14} strokeWidth={3} /></span>
          </li>
        ))}
      </ul>
      <p data-answer className="mt-5 rounded-2xl rounded-bl-md border border-line px-4 py-3 text-[0.95rem] leading-snug">
        The new form hides the button on small phones. Sign-ups fell on mobile only.
      </p>
    </div>
    <svg viewBox="-90 -105 180 215" className="absolute -right-1 -top-4 w-28 sm:-right-12 sm:-top-6 sm:w-36"><Bot id="hero-bot" /></svg>
    <div data-verified className="absolute bottom-3 left-4 flex items-center gap-2.5 rounded-2xl bg-ink px-4 py-3 text-sm font-medium text-white shadow-lift sm:-left-8">
      <Check size={16} strokeWidth={3} className="text-sky" />
      Answer checked
    </div>
  </div>
);

const Hero = () => {
  const root = useMotion(animate);
  const [paused, setPaused] = useState(false);

  const onToggle = () => {
    root.current.run?.paused(!paused);
    setPaused(!paused);
  };

  return (
    <section id="home" ref={root} className={`wash overflow-x-clip pt-[4.25rem] ${paused ? "paused" : ""}`}>
      <div className="wrap grid items-center gap-8 py-12 lg:min-h-[calc(100svh-10rem)] lg:grid-cols-[1.08fr_1fr] lg:gap-16 lg:py-6">
        <div>
          <p data-intro className="text-lg font-medium text-blue">Hello, I&apos;m Parthiv</p>
          <h1 data-intro className="mt-4 text-[clamp(2.75rem,6vw,5rem)] leading-[1.02] tracking-[-0.045em]">
            I build AI that checks its own work.
          </h1>
          <p data-intro className="mt-6 max-w-[33rem] text-lg text-soft md:text-xl">
            AI engineer and freelancer. I design agents, language tools and vision systems, then test them until the numbers hold up.
          </p>
          <div data-intro className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-dark">See my projects</a>
            <a href="#contact" className="btn-light">Hire me</a>
          </div>
          <dl data-intro className="mt-10 grid max-w-[34rem] grid-cols-2 gap-y-6 sm:grid-cols-4">
            {STATS.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse justify-end border-l border-line pl-4 first:border-0 first:pl-0 max-sm:odd:border-0 max-sm:odd:pl-0">
                <dt className="text-sm leading-snug text-soft">{label}</dt>
                <dd className="text-3xl font-semibold tracking-tight">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <AgentWindow />
      </div>
      <div className="flex items-center border-y border-line bg-white/60">
        <div className="grow overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <ul className="ticker flex w-max">
            {[...TOOLS, ...TOOLS].map((tool, i) => (
              <li key={i} aria-hidden={i >= TOOLS.length} className="px-7 py-4 text-soft">{tool}</li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          onClick={onToggle}
          aria-label={paused ? "Play animations" : "Pause animations"}
          className="mx-3 grid h-11 w-11 shrink-0 place-items-center rounded-full text-soft transition-colors hover:bg-ice hover:text-blue motion-reduce:hidden"
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
    </section>
  );
};

export default Hero;
