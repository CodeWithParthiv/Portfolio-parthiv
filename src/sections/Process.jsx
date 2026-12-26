/* eslint-disable react/prop-types */
import { Check, FileCode2, FlaskConical, Package } from "lucide-react";
import { gsap, useMotion } from "../motion";

const Row = ({ children }) => (
  <li className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3">
    <Check size={16} strokeWidth={3} className="shrink-0 text-blue" />
    {children}
  </li>
);

const Brief = () => (
  <ul className="grid gap-2.5"><Row>The problem, in one sentence</Row><Row>What a good answer looks like</Row><Row>What the AI must never do</Row></ul>
);
const Prototype = () => (
  <div className="grid gap-3">
    <p className="ml-auto rounded-2xl rounded-br-md bg-blue px-4 py-2.5 text-white">Summarise this contract</p>
    <p className="mr-8 rounded-2xl rounded-bl-md border border-line bg-white px-4 py-2.5">12-month term, 30 days&apos; notice. Two clauses need a lawyer.</p>
  </div>
);
const Measure = () => (
  <div className="rounded-2xl border border-line bg-white p-5">
    <p className="font-medium">VisionVoice, wrong descriptions</p>
    {[["Before", "18.1%", "100%", "bg-coral"], ["After", "6.7%", "37%", "bg-blue"]].map(([name, value, width, tone]) => (
      <div key={name} className="mt-4 grid grid-cols-2 gap-y-1.5">
        <span className="text-soft">{name}</span>
        <span className="order-last col-span-2 h-3 rounded-full bg-mist"><span data-grow className={`block h-full origin-left rounded-full ${tone}`} style={{ width }} /></span>
        <span className="text-right font-semibold">{value}</span>
      </div>
    ))}
  </div>
);
const Ship = () => (
  <ul className="grid grid-cols-3 gap-3 text-center">
    {[[FileCode2, "Source code"], [FlaskConical, "Test results"], [Package, "Docker image"]].map(([Icon, label]) => (
      <li key={label} className="rounded-2xl border border-line bg-white px-2 py-5 text-sm font-medium leading-snug">
        <Icon size={24} strokeWidth={1.7} className="mx-auto mb-3 text-blue" />
        {label}
      </li>
    ))}
  </ul>
);

const STEPS = [
  { title: "Understand", text: "We agree on the problem, the limits and how success will be measured.", Art: Brief },
  { title: "Prototype", text: "You try a small working version early, with your own data.", Art: Prototype },
  { title: "Measure", text: "I test it on cases it has never seen and show you the numbers, good or bad.", Art: Measure },
  { title: "Ship", text: "It goes live with tests, documentation and code that belongs to you.", Art: Ship },
];

const animate = (root) => {
  gsap.fromTo("[data-line]", { scaleY: 0 }, {
    scaleY: 1, ease: "none",
    scrollTrigger: { trigger: "[data-steps]", start: "top 60%", end: "bottom 60%", scrub: true },
  });
  root.querySelectorAll("[data-node]").forEach((node) => {
    gsap.fromTo(node, { backgroundColor: "#FFFFFF", color: "#0A62F0" }, {
      backgroundColor: "#0A62F0", color: "#FFFFFF", duration: 0.3,
      scrollTrigger: { trigger: node, start: "center 60%", toggleActions: "play none none reverse" },
    });
  });
  gsap.from("[data-grow]", {
    scaleX: 0, duration: 1.1, ease: "power3.out", stagger: 0.15,
    scrollTrigger: { trigger: "[data-grow]", start: "top 80%" },
  });
};

const Process = () => {
  const root = useMotion(animate);
  return (
    <section id="process" ref={root} className="wash section">
      <div className="wrap">
        <h2 data-reveal className="title mx-auto max-w-[14ch] text-center">From idea to launch in four steps</h2>
        <ol data-steps className="relative mt-14 grid gap-14 md:mt-20 md:gap-20">
          <li aria-hidden="true" className="absolute bottom-0 left-[23px] top-0 w-0.5 bg-line md:left-1/2 md:-translate-x-1/2">
            <span data-line className="block h-full w-full origin-top bg-blue" />
          </li>
          {STEPS.map(({ title, text, Art }, i) => (
            <li key={title} className="relative grid items-center gap-6 pl-[4.5rem] md:grid-cols-2 md:gap-32 md:pl-0">
              <span data-node className="absolute left-0 top-0 grid h-12 w-12 place-items-center rounded-full border-2 border-blue bg-blue text-lg font-semibold text-white md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
                {i + 1}
              </span>
              <div data-reveal className={i % 2 ? "" : "md:order-2"}>
                <h3 className={`text-3xl md:text-4xl ${i % 2 ? "md:text-right" : ""}`}>{title}</h3>
                <p className={`mt-3 max-w-sm text-lg text-soft ${i % 2 ? "md:ml-auto md:text-right" : ""}`}>{text}</p>
              </div>
              <div data-reveal className="card bg-gradient-to-br from-ice via-mist to-peach/50 p-5 md:p-8"><Art /></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Process;
