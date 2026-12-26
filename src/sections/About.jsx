import { CV_URL, REASONS } from "../content";

const About = () => (
  <section id="about" className="section">
    <div className="wrap">
      <div data-reveal className="grid gap-8 rounded-[2rem] bg-mist p-4 md:p-6 lg:grid-cols-[5fr_7fr] lg:gap-14">
        <div className="relative min-h-[30rem] overflow-hidden rounded-3xl bg-ink">
          <img
            src="/portrait.jpg"
            alt="Parthiv Majumdar in clear-framed glasses and a black T-shirt, lit by a warm circle of light"
            width="1200"
            height="1600"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[52%_62%]"
          />
        </div>
        <div className="px-2 pb-4 lg:py-8 lg:pr-8">
          <h2 className="title">AI engineer. Freelancer. Ready for the next team.</h2>
          <div className="mt-6 grid max-w-[40rem] gap-4 text-lg text-soft">
            <p>
              I am Parthiv, an AI engineer in Chennai. As a freelancer I build AI agents and AI-powered websites for businesses, and I stay with them until they are live.
            </p>
            <p>
              Now I am looking for a full-time role as an AI, ML or GenAI engineer, where I can build language and vision systems that people rely on. I bring the full path: preparing data, training and fine-tuning models, connecting them to tools, and putting them into production.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn-dark">Work with me</a>
            <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="btn-light">View CV</a>
          </div>
        </div>
      </div>
      <h3 data-reveal className="mt-20 text-3xl md:text-4xl">Why choose me</h3>
      <ul className="mt-8 grid gap-x-14 sm:grid-cols-2">
        {REASONS.map(({ title, text }) => (
          <li key={title} data-reveal className="border-t border-line py-7">
            <h4 className="text-xl font-semibold tracking-tight">{title}</h4>
            <p className="mt-2 max-w-[34rem] text-soft">{text}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default About;
