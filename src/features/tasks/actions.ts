import * as z from "zod";
import { taskFormSchema } from "./schema";
import type { Task, TaskFormState } from "./types";

export const initialTaskFormState: TaskFormState = { tasks: [] };

export function addTaskAction(
  prevState: TaskFormState,
  formData: FormData,
): TaskFormState {
  const title = formData.get("title")?.toString() ?? "";
  const validationResult = taskFormSchema.safeParse({ title });

  if (!validationResult.success) {
    return {
      tasks: prevState.tasks,
      errors: z.flattenError(validationResult.error).fieldErrors,
      values: { title },
    };
  }

  const newTask: Task = {
    id: crypto.randomUUID(),
    title: validationResult.data.title,
    done: false,
  };

  return {
    tasks: [...prevState.tasks, newTask],
  };
}
