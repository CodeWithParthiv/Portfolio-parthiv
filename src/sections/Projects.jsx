import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import ProjectIcon from "../components/ProjectIcon";
import { PROJECTS } from "../content";

const followCursor = (e) => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
};

const Projects = () => (
  <section id="projects" className="wash section [--wx:80%]">
    <div className="wrap">
      <div className="grid gap-4 md:grid-cols-[1.4fr_1fr] md:items-end">
        <h2 data-reveal className="title">Built, tested and open to read</h2>
        <p data-reveal className="max-w-md text-lg text-soft md:justify-self-end">Open either project for the story, the stack and the code.</p>
      </div>
      <ul className="mt-12 grid gap-4 lg:grid-cols-2">
        {PROJECTS.map((project) => (
          <li key={project.id} data-reveal>
            <Link
              to={`/project/${encodeURIComponent(project.id)}`}
              preventScrollReset
              onPointerMove={followCursor}
              className="spot group card relative flex h-full items-center gap-4 overflow-hidden p-5 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-sky hover:shadow-lift active:translate-y-0 active:scale-[0.99] md:gap-6 md:p-9"
            >
              <ProjectIcon name={project.icon} className="relative group-hover:bg-blue group-hover:text-white" />
              <span className="relative min-w-0 grow">
                <span className="block text-sm font-medium text-blue">{project.kind}</span>
                <span className="mt-0.5 block text-2xl font-semibold leading-tight tracking-tight">{project.title}</span>
                <span className="mt-1.5 block text-[0.95rem] leading-snug text-soft">{project.summary}</span>
              </span>
              <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-white text-blue transition duration-300 group-hover:rotate-90 group-hover:border-blue group-hover:bg-blue group-hover:text-white">
                <Plus size={18} aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Projects;
