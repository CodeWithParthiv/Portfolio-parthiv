import { ArrowUpRight, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PAPER } from "../content";

const Background = () => {
  const [current, ...earlier] = EDUCATION;
  return (
    <>
      <section id="education" className="wash section">
        <div className="wrap">
          <h2 data-reveal className="title">Education</h2>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            <article data-reveal className="relative flex flex-col justify-between gap-10 overflow-hidden rounded-3xl bg-blue p-7 text-white md:flex-row md:items-end md:p-10 lg:col-span-3">
              <GraduationCap size={260} strokeWidth={0.6} className="absolute -right-8 -top-14 text-white/20" aria-hidden="true" />
              <div className="relative">
                <p className="font-medium text-white/85">{current.when}</p>
                <h3 className="mt-3 max-w-[18ch] text-3xl md:text-5xl">{current.course}</h3>
                <p className="mt-4 text-lg text-white/90">{current.school}</p>
              </div>
              <p className="relative md:text-right">
                <span className="block text-6xl font-semibold leading-none tracking-tighter md:text-8xl">{current.grade}</span>
                <span className="mt-2 block text-white/90">{current.unit}</span>
              </p>
            </article>
            {earlier.map(({ course, school, when, grade, unit }) => (
              <article key={course} data-reveal className="card flex flex-col justify-between gap-8 p-7">
                <div>
                  <h3 className="text-2xl leading-tight">{course}</h3>
                  <p className="mt-3 text-soft">{school}</p>
                  {when && <p className="text-soft">{when}</p>}
                </div>
                <p className="text-4xl font-semibold tracking-tight">
                  {grade} {unit && <span className="text-base font-normal tracking-normal text-soft">{unit}</span>}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="section">
        <div className="wrap grid gap-16 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <div>
            <h2 data-reveal className="text-4xl md:text-5xl">Experience</h2>
            <ol className="mt-8">
              {EXPERIENCE.map(({ role, place, when, text }) => (
                <li key={role} data-reveal className="border-t border-line py-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                    <h3 className="text-2xl leading-tight">{role}</h3>
                    <p className="text-soft">{when}</p>
                  </div>
                  <p className="mt-1.5 font-medium text-blue">{place}</p>
                  <p className="mt-3 text-soft">{text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 data-reveal className="text-4xl md:text-5xl">Research</h2>
            <div data-reveal className="mt-8 border-t border-line py-7">
              <h3 className="text-2xl leading-tight">{PAPER.title}</h3>
              <p className="mt-3 text-soft">Co-authored and presented at the {PAPER.venue}</p>
            </div>
            <h2 data-reveal className="mt-8 text-3xl">Certifications</h2>
            <ul className="mt-5">
              {CERTIFICATIONS.map(({ name, issuer, year, url }) => (
                <li key={name} data-reveal className="border-t border-line">
                  <a href={url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-4">
                    <span>
                      <span className="block font-medium leading-snug transition-colors group-hover:text-blue">{name}</span>
                      <span className="text-sm text-soft">{issuer}, {year}</span>
                    </span>
                    <ArrowUpRight size={18} className="shrink-0 text-soft transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default Background;
