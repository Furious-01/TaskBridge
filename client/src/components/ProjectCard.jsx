import { Link } from "react-router-dom";

const statusColors = {
  PLANNING: "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200",
  ACTIVE: "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300",
  ON_HOLD: "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300",
  COMPLETED: "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300",
  CANCELLED: "bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300",
};

const ProjectCard = ({ project }) => {
  return (
    <Link
      to={`/projectsDetail?id=${project.id}&tab=tasks`}
      className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 transition-all duration-300 group hover:shadow-xl hover:shadow-slate-200 dark:hover:shadow-slate-900/50 hover:-translate-y-1"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-slate-900 dark:text-white mb-2 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {project.name}
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-2">
            {project.description || "No description"}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-5">
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            statusColors[project.status]
          }`}
        >
          {project.status.replace("_", " ")}
        </span>
        <span className="text-xs text-slate-500 dark:text-slate-400 font-medium capitalize">
          {project.priority} priority
        </span>
      </div>

      {/* Progress */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-600 dark:text-slate-400 font-medium">Progress</span>
          <span className="text-slate-700 dark:text-slate-300 font-bold">
            {project.progress || 0}%
          </span>
        </div>
        <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
            style={{ width: `${project.progress || 0}%` }}
          />
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;
