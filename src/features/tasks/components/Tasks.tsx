import { useActionState } from "react";
import { addTaskAction, initialTaskFormState } from "../actions";

const [taskFormState, formAction, isPending] = useActionState(
  initialTaskFormState,
  addTaskAction,
);
