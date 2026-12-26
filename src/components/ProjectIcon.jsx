/* eslint-disable react/prop-types */
import { AudioLines, Bug } from "lucide-react";

const ICONS = { voice: AudioLines, bug: Bug };

const ProjectIcon = ({ name, className = "" }) => {
  const Icon = ICONS[name];
  return (
    <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ice text-blue transition-colors duration-300 ${className}`}>
      <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
    </span>
  );
};

export default ProjectIcon;
