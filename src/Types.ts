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
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  addTask: (task: Task) => void;
  deleteTask: (taskId: string) => void;
}