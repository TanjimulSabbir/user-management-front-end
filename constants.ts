export const ROLES = {
  ADMIN: "ADMIN",
  USER: "USER",
};

export const TASK_STATUS = {
  PENDING: "PENDING",
  PROCESSING: "PROCESSING",
  DONE: "DONE",
};

export const ACTIONS = {
  // Task actions
  CREATE_TASK: "CREATE_TASK",
  UPDATE_TASK: "UPDATE_TASK",
  DELETE_TASK: "DELETE_TASK",

  // Assignment & status
  ASSIGN_TASK: "ASSIGN_TASK",
  STATUS_CHANGE: "STATUS_CHANGE",

  // Auth actions
  LOGIN: "LOGIN",
  LOGOUT: "LOGOUT",
};
