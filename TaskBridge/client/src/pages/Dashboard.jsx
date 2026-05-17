import { Plus, LayoutDashboard, Briefcase, Users2, Target, PlusCircle } from "lucide-react";
import { useState } from "react";
import StatsGrid from "../components/StatsGrid";
import ProjectOverview from "../components/ProjectOverview";
import RecentActivity from "../components/RecentActivity";
import TasksSummary from "../components/TasksSummary";
import CreateProjectDialog from "../components/CreateProjectDialog";
import CreateWorkspaceDialog from "../components/CreateWorkspaceDialog";
import { useSelector } from "react-redux";

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const { currentWorkspace } = useSelector((state) => state.workspace);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isWorkspaceDialogOpen, setIsWorkspaceDialogOpen] = useState(false);

  if (!currentWorkspace) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-8 text-center px-4">
        <div className="p-8 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-3xl shadow-xl">
          <LayoutDashboard className="size-20 text-indigo-600 dark:text-indigo-400" />
        </div>
        <div className="max-w-lg space-y-3">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 bg-clip-text text-transparent">
            Welcome, {user?.name}!
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed">
            You are not part of any workspace yet. Create your own workspace or wait for an invitation from an administrator.
          </p>
        </div>
        <button
          onClick={() => setIsWorkspaceDialogOpen(true)}
          className="flex items-center gap-3 px-10 py-4 text-lg font-bold rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 active:scale-95 transition-all shadow-2xl shadow-indigo-500/30 hover:shadow-indigo-500/40 transform hover:-translate-y-1"
        >
          <PlusCircle size={24} /> Create Your First Workspace
        </button>

        <CreateWorkspaceDialog
          isDialogOpen={isWorkspaceDialogOpen}
          setIsDialogOpen={setIsWorkspaceDialogOpen}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 px-4 py-8">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-8 rounded-3xl shadow-xl">
        <div className="flex items-center gap-5">
          <div className="p-4 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl">
            <LayoutDashboard className="size-7 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              Dashboard Overview
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Welcome back, <span className="font-bold text-indigo-600 dark:text-indigo-400">{user?.name || "User"}</span>. Here's your workspace status.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsDialogOpen(true)}
            className="flex items-center gap-2 px-6 py-3 text-sm font-bold rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 active:scale-95 transition-all shadow-xl shadow-indigo-500/25 transform hover:-translate-y-0.5"
          >
            <Plus size={18} /> New Project
          </button>
        </div>

        <CreateProjectDialog
          isDialogOpen={isDialogOpen}
          setIsDialogOpen={setIsDialogOpen}
        />
      </div>

      {/* Stats Grid - Real-time metrics */}
      <StatsGrid />

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Projects Overview Section */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden">
             <div className="flex items-center gap-3 p-6 border-b border-slate-100 dark:border-slate-700">
                <Briefcase className="size-5 text-indigo-500" />
                <h2 className="font-bold text-xl text-slate-900 dark:text-white">Active Projects</h2>
             </div>
             <div className="p-6">
               <ProjectOverview />
             </div>
          </div>
          
          {/* Activity Section */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden">
             <div className="flex items-center gap-3 p-6 border-b border-slate-100 dark:border-slate-700">
                <Target className="size-5 text-indigo-500" />
                <h2 className="font-bold text-xl text-slate-900 dark:text-white">Recent Activity</h2>
             </div>
             <div className="p-6">
               <RecentActivity />
             </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Tasks Summary Sidebar */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden">
             <div className="flex items-center gap-3 p-6 border-b border-slate-100 dark:border-slate-700">
                <Users2 className="size-5 text-indigo-500" />
                <h2 className="font-bold text-xl text-slate-900 dark:text-white">Team Tasks</h2>
             </div>
             <div className="p-6">
                <TasksSummary />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
