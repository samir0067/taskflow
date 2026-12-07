export type FieldErrors = { title?: string[] };

export type Task = {
  id: string;
  title: string;
  done: boolean;
};

export type TaskFormState = {
  tasks: Task[];
  errors?: FieldErrors;
  values?: { title?: string };
};
