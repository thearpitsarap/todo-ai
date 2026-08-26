export const createTodoDeclaration = {
  type: "function",
  name: "create_todos",
  description: "Create a new todo item.",
  parameters: {
    type: "object",
    properties: {
      title: { type: "string" },
      dueDate: { type: "string" },
    },
    required: ["title"],
  },
};

export const updateTodoDeclaration = {
  type: "function",
  name: "update_todos",
  description:
    "Update an existing todo item. Only provide the fields that need to be changed.",
  parameters: {
    type: "object",
    properties: {
      id: {
        type: "number",
        description: "The database ID of the todo to update.",
      },
      title: {
        type: "string",
        description: "The new title for the todo.",
      },
      completed: {
        type: "boolean",
        description: "Whether the todo is completed.",
      },
      dueDate: {
        type: "string",
        description: "The new due date, or null to remove the due date.",
      },
    },
    required: ["id"],
  },
};

export const deleteTodoDeclaration = {
  type: "function",
  name: "delete_todos",
  description: "Delete an existing todo item.",
  parameters: {
    type: "object",
    properties: {
      id: {
        type: "number",
        description: "The database ID of the todo to delete.",
      }
    },
    required: ["id"],
  },
};

export const bulkDeleteTodosDeclaration = {
  type: "function",
  name: "bulk_delete_todos",
  description: "Delete multiple todo items at once.",
  parameters: {
    type: "object",
    properties: {
      ids: {
        type: "array",
        items: {
          type: "number",
        },
        description: "An array of database IDs of the todos to delete.",
      }
    },
    required: ["ids"],
  },
};

export const bulkUpdateTodosDeclaration = {
  type: "function",
  name: "bulk_update_todos",
  description: "Update multiple todo items at once.",
  parameters: {
    type: "object",
    properties: {
      updates: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: {
              type: "number",
              description: "The database ID of the todo to update.",
            },
            title: {
              type: "string",
              description: "The new title for the todo.",
            },
            completed: {
              type: "boolean",
              description: "Whether the todo is completed.",
            },
            dueDate: {
              type: "string",
              description: "The new due date, or null to remove the due date.",
            },
          },
          required: ["id"],
        },
      }
    },
    required: ["updates"],
  },
};

export const getAllTodos = {
  type: "function",
  name: "get_todos",
  description: "Retrieve all existing todo items.",
};
