import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQ } from "../content";

const Faq = () => {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="wash section [--wx:80%]">
      <div className="wrap grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <h2 data-reveal className="title lg:sticky lg:top-28 lg:self-start">Questions people ask first</h2>
        <ul className="grid gap-3">
          {FAQ.map(({ q, a }, i) => (
            <li key={q} data-reveal className="card overflow-hidden rounded-2xl">
              <h3 className="text-lg leading-snug tracking-tight">
                <button
                  type="button"
                  aria-expanded={open === i}
                  aria-controls={`answer-${i}`}
                  onClick={() => setOpen(open === i ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold transition-colors hover:text-blue focus-visible:-outline-offset-4 md:px-6"
                >
                  {q}
                  <Plus size={20} aria-hidden="true" className={`shrink-0 text-blue transition-transform duration-300 ${open === i ? "rotate-45" : ""}`} />
                </button>
              </h3>
              <div id={`answer-${i}`} className={`grid transition-[grid-template-rows,visibility] duration-300 ${open === i ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
                <p className="overflow-hidden px-5 text-soft md:px-6"><span className="block pb-6">{a}</span></p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Faq;
