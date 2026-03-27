import { create } from "zustand";

export interface Project {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  projectId: string;
  date: string;
}

interface Store {
  projects: Project[];
  tasks: Task[];

  addProject: (project: Project) => void;
  addTask: (task: Task) => void;
  toggleTask: (id: string) => void;
}

export const useStore = create<Store>((set) => ({
  projects: [],
  tasks: [],

  addProject: (project: Project) =>
    set((state) => ({
      projects: [...state.projects, project],
    })),

  addTask: (task: Task) =>
    set((state) => ({
      tasks: [...state.tasks, task],
    })),

  toggleTask: (id: string) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t,
      ),
    })),
}));
