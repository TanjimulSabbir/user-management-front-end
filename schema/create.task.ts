import z from "zod";

export const taskSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  assignee: z.string().min(1, "Please select an assignee"),
  status: z.enum(["Todo", "In Progress", "Done"]).default("Todo"),
  avatar: z.string().url().default("https://i.pravatar.cc/150?u=default"),
});

export type TaskFormValues = z.infer<typeof taskSchema>;
