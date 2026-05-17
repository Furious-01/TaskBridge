import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import MyTasksSidebar from "./MyTasksSidebar";
import ProjectSidebar from "./ProjectsSidebar";
import WorkspaceDropdown from "./WorkspaceDropdown";
import {
  FolderOpen,
  LayoutDashboard,
  Settings,
  Users,
  KanbanSquare,
} from "lucide-react";

const Sidebar = ({ isSidebarOpen, setIsSidebarOpen }) => {

  const menuItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Projects", href: "/projects", icon: FolderOpen },
    { name: "Team", href: "/team", icon: Users },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  const sidebarRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsSidebarOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setIsSidebarOpen]);

  return (
    <div
      ref={sidebarRef}
      className={`z-10 bg-white dark:bg-slate-800 min-w-68 flex flex-col h-screen border-r border-slate-200 dark:border-slate-700 max-sm:absolute transition-all ${
        isSidebarOpen ? "left-0" : "-left-full"
      } `}
    >
      {/* App Logo & Name */}
      <div className="px-6 py-6 flex items-center gap-3 border-b border-slate-100 dark:border-slate-700">
        <div className="p-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg shadow-indigo-500/25">
          <KanbanSquare className="size-5 text-white" />
        </div>
        <span className="text-xl font-extrabold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 bg-clip-text text-transparent">
          TaskBridge
        </span>
      </div>

      <WorkspaceDropdown />
      <div className="flex-1 overflow-y-scroll no-scrollbar flex flex-col">
        <div>
          <div className="p-4 space-y-1">
            {menuItems.map((item) => (
              <NavLink
                to={item.href}
                key={item.name}
                className={({ isActive }) =>
                  `flex items-center gap-3 py-2.5 px-4 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 text-indigo-700 dark:text-indigo-300 font-semibold shadow-sm"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50"
                  }`
                }
              >
                <item.icon size={18} />
                <p className="text-sm">{item.name}</p>
              </NavLink>
            ))}
          </div>
          <MyTasksSidebar />
          <ProjectSidebar />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
