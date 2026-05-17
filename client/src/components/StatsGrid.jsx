import { FolderOpen, CheckCircle, Clock, AlertTriangle } from "lucide-react";
import { useMemo } from "react";
import { useSelector } from "react-redux";

export default function StatsGrid() {
  const currentWorkspace = useSelector(
    (state) => state?.workspace?.currentWorkspace || null
  );

  const stats = useMemo(() => {
    if (!currentWorkspace) {
      return { totalTasks: 0, completedTasks: 0, pendingTasks: 0, overdueTasks: 0 };
    }
    
    const allTasks = currentWorkspace.projects.flatMap(p => p.tasks);
    const now = new Date();

    return {
      totalTasks: allTasks.length,
      completedTasks: allTasks.filter(t => t.status === "DONE").length,
      pendingTasks: allTasks.filter(t => t.status !== "DONE").length,
      overdueTasks: allTasks.filter(t => 
        t.status !== "DONE" && 
        t.due_date && 
        new Date(t.due_date) < now
      ).length,
    };
  }, [currentWorkspace]);

  const statCards = [
    {
      icon: FolderOpen,
      title: "Total Tasks",
      value: stats.totalTasks,
      subtitle: "In this workspace",
      bgColor: "bg-indigo-100 dark:bg-indigo-900/30",
      textColor: "text-indigo-600 dark:text-indigo-400",
    },
    {
      icon: Clock,
      title: "Pending Tasks",
      value: stats.pendingTasks,
      subtitle: "Tasks in progress",
      bgColor: "bg-purple-100 dark:bg-purple-900/30",
      textColor: "text-purple-600 dark:text-purple-400",
    },
    {
      icon: CheckCircle,
      title: "Completed",
      value: stats.completedTasks,
      subtitle: "Tasks finished",
      bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
      textColor: "text-emerald-600 dark:text-emerald-400",
    },
    {
      icon: AlertTriangle,
      title: "Overdue",
      value: stats.overdueTasks,
      subtitle: "Need immediate attention",
      bgColor: "bg-red-100 dark:bg-red-900/30",
      textColor: "text-red-600 dark:text-red-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statCards.map(
        ({ icon: Icon, title, value, subtitle, bgColor, textColor }, i) => (
          <div
            key={i}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-300 rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
          >
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-1 font-medium">
                    {title}
                  </p>
                  <p className="text-4xl font-extrabold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 bg-clip-text text-transparent">
                    {value}
                  </p>
                  {subtitle && (
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
                      {subtitle}
                    </p>
                  )}
                </div>
                <div className={`p-3 rounded-2xl ${bgColor} shadow-md`}>
                  <Icon size={24} className={textColor} />
                </div>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
}
