export type TaskStatus = "In Progress" | "Todo" | "Done";
export type TaskType = {
  id: number;
  title: string;
  status: TaskStatus;
  assignee: string;
  avatar: string;
  createdAt?: string;
  updatedAt?: string;
};
