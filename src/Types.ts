export interface Form {
  name: string;
  username: string;
  email: string;
  password: string;
  phone: string;
  company: string;
}

export interface LoginForm {
  username: string;
  email: string;
  password: string;
}


export interface Task {
  taskId: string;
  taskName: string;
  description: string;
  dueDate: string;
  priority: string;
  status: string;
}

export interface TaskContextType {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  deleteTask: (taskId: string) => void;
  updateTask: (updatedTask: Task) => void;

  editingTask: Task | null;
  setEditingTask: React.Dispatch<React.SetStateAction<Task | null>>;
}