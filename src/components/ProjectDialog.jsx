import { useLayoutEffect, useRef } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { ArrowUpRight, Check, Github, X } from "lucide-react";
import ProjectIcon from "./ProjectIcon";
import { PROJECTS } from "../content";

const ProjectDialog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dialog = useRef(null);
  const project = PROJECTS.find((p) => p.id === id);

  // Layout effect: closing before the element leaves the page returns focus to the card
  useLayoutEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  if (!project) return <Navigate to="/" replace />;

  const close = () => navigate("/", { preventScrollReset: true });

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => e.target === dialog.current && close()}
      className="m-auto max-h-[min(88dvh,54rem)] w-[min(46rem,calc(100vw-2rem))] max-w-none overflow-y-auto overscroll-contain rounded-[1.75rem] border border-line bg-white p-0 text-ink shadow-lift"
    >
      <div className="h-1 bg-gradient-to-r from-sky to-blue" />
      <button
        type="button"
        onClick={close}
        aria-label="Close project"
        className="sticky top-4 z-10 float-right mr-4 mt-4 grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-soft transition hover:border-blue/40 hover:text-blue active:scale-95"
      >
        <X size={20} />
      </button>
      <div className="p-6 pb-8 sm:p-10">
        <div className="flex items-center gap-4">
          <ProjectIcon name={project.icon} />
          <div>
            <p className="text-sm font-medium text-blue">{project.kind}</p>
            <h2 id="project-title" className="mt-1 text-2xl sm:text-3xl">{project.title}</h2>
          </div>
        </div>
        <p className="mt-6 text-lg text-soft">{project.description}</p>
        {project.image && (
          <img src={project.image} alt={`${project.title} running`} className="mt-6 w-full rounded-2xl border border-line" />
        )}
        <h3 className="mt-8 text-lg tracking-tight">Highlights</h3>
        <ul className="mt-3 grid gap-3">
          {project.points.map((point) => (
            <li key={point} className="flex gap-3">
              <Check size={18} className="mt-1.5 shrink-0 text-blue" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
        <h3 className="mt-8 text-lg tracking-tight">Tech stack</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((tech) => <li key={tech} className="chip">{tech}</li>)}
        </ul>
      </div>
      <div className="sticky bottom-0 flex flex-wrap gap-3 border-t border-line bg-white px-6 py-4 sm:px-10">
          {project.demo && (
            <a href={project.demo.url} target="_blank" rel="noopener noreferrer" className="btn-dark">
              {project.demo.label}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
          <a href={project.code} target="_blank" rel="noopener noreferrer" className="btn-light">
            <Github size={18} aria-hidden="true" />
            GitHub repo
          </a>
      </div>
    </dialog>
  );
};

export default ProjectDialog;
