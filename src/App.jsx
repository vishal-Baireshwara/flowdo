import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import BottomNav from "./components/BottomNav";
import QuickAddSheet from "./components/QuickAddSheet";
import TaskDetailSheet from "./components/TaskDetailSheet";
import FocusMode from "./components/FocusMode";
import Today from "./screens/Today";
import Inbox from "./screens/Inbox";
import CalendarScreen from "./screens/CalendarScreen";
import Projects from "./screens/Projects";
import Settings from "./screens/Settings";
import { useLocalStorage } from "./utils/storage";
import { defaultProjects, defaultTasks } from "./data/seed";

export default function App() {
  const [screen, setScreen] = useState("today");
  const [tasks, setTasks] = useLocalStorage("flowdo:tasks", defaultTasks);
  const [projects, setProjects] = useLocalStorage("flowdo:projects", defaultProjects);
  const [darkMode, setDarkMode] = useLocalStorage("flowdo:darkMode", false);
  const [userName, setUserName] = useLocalStorage("flowdo:userName", "Vishal");

  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [activeTask, setActiveTask] = useState(null);
  const [focusTask, setFocusTask] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  function addTask(partial) {
    const newTask = {
      id: crypto.randomUUID(),
      title: "",
      notes: "",
      dueDate: null,
      dueTime: null,
      priority: "medium",
      project: null,
      tags: [],
      subtasks: [],
      duration: null,
      completed: false,
      completedAt: null,
      createdAt: Date.now(),
      inInbox: false,
      ...partial,
    };
    setTasks((prev) => [newTask, ...prev]);
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed, completedAt: !t.completed ? Date.now() : null } : t
      )
    );
  }

  function updateTask(id, patch) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
    setActiveTask((prev) => (prev && prev.id === id ? { ...prev, ...patch } : prev));
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function addProject(project) {
    setProjects((prev) => [...prev, project]);
  }

  function startFocus(task) {
    setActiveTask(null);
    setFocusTask(task);
  }

  function completeFocusTask(id) {
    toggleTask(id);
    setFocusTask(null);
  }

  const inboxCount = tasks.filter((t) => t.inInbox && !t.completed).length;

  const screenProps = {
    tasks,
    projects,
    onToggle: toggleTask,
    onOpen: setActiveTask,
    onStartFocus: startFocus,
  };

  return (
    <div className="flex h-screen bg-bg text-text">
      <Sidebar
        screen={screen}
        setScreen={setScreen}
        onQuickAdd={() => setQuickAddOpen(true)}
        inboxCount={inboxCount}
      />

      <main className="flex-1 overflow-y-auto">
        {screen === "today" && <Today {...screenProps} userName={userName} />}
        {screen === "inbox" && <Inbox {...screenProps} />}
        {screen === "calendar" && <CalendarScreen {...screenProps} />}
        {screen === "projects" && <Projects {...screenProps} onAddProject={addProject} />}
        {screen === "settings" && (
          <Settings
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            userName={userName}
            setUserName={setUserName}
            tasks={tasks}
          />
        )}
      </main>

      <BottomNav
        screen={screen}
        setScreen={setScreen}
        onQuickAdd={() => setQuickAddOpen(true)}
        inboxCount={inboxCount}
      />

      <QuickAddSheet
        open={quickAddOpen}
        onClose={() => setQuickAddOpen(false)}
        onAdd={addTask}
        projects={projects}
      />

      <TaskDetailSheet
        task={activeTask}
        projects={projects}
        onClose={() => setActiveTask(null)}
        onUpdate={updateTask}
        onDelete={deleteTask}
        onStartFocus={startFocus}
      />

      <FocusMode task={focusTask} onClose={() => setFocusTask(null)} onComplete={completeFocusTask} />
    </div>
  );
}
