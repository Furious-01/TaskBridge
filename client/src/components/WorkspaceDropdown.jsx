import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, Plus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setCurrentWorkspace } from "../features/workspaceSlice";
import { useNavigate } from "react-router-dom";
import CreateWorkspaceDialog from "./CreateWorkspaceDialog";

function WorkspaceDropdown() {
  const { workspaces, currentWorkspace } = useSelector((state) => state.workspace);
  const [isOpen, setIsOpen] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const dropdownRef = useRef(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSelectWorkspace = (workspace) => {
    dispatch(setCurrentWorkspace(workspace));
    setIsOpen(false);
    navigate("/");
  };

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative m-4" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center justify-between p-3 h-auto text-left rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-all"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-md">
            {currentWorkspace?.name?.charAt(0) || "W"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-bold text-slate-800 dark:text-white text-sm truncate">
              {currentWorkspace?.name || "No Workspace"}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
              {workspaces.length} workspace{workspaces.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
        <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400 flex-shrink-0 transition-transform duration-200" />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-64 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl top-full left-0 mt-2">
          <div className="p-3">
            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3 px-2 font-semibold">
              Workspaces
            </p>
            {workspaces.map((ws) => (
              <div
                key={ws.id}
                onClick={() => onSelectWorkspace(ws)}
                className="flex items-center gap-3 p-3 cursor-pointer rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-all"
              >
                <div className="w-7 h-7 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                  {ws.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 dark:text-white truncate">
                    {ws.name}
                  </p>
                </div>
                {currentWorkspace?.id === ws.id && (
                  <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                )}
              </div>
            ))}
            <button
              onClick={() => {
                setIsOpen(false);
                setIsCreateDialogOpen(true);
              }}
              className="w-full flex items-center gap-2 p-3 mt-3 text-sm text-indigo-600 dark:text-indigo-400 font-semibold hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-xl transition-all"
            >
              <Plus size={16} />
              Create Workspace
            </button>
          </div>
        </div>
      )}

      <CreateWorkspaceDialog
        isDialogOpen={isCreateDialogOpen}
        setIsDialogOpen={setIsCreateDialogOpen}
      />
    </div>
  );
}

export default WorkspaceDropdown;
