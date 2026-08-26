const createTodoDeclaration = {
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

const updateTodoDeclaration = {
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

const deleteTodoDeclaration = {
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

const bulkDeleteTodosDeclaration = {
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

const bulkUpdateTodosDeclaration = {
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

const getAllTodos = {
  type: "function",
  name: "get_todos",
  description: "Retrieve the complete, raw list of all todo items. Use this only when the user explicitly asks to view/list all todos.",
};

const search_todos_by_meaning = {
  type: "function",
  name: "search_todos_by_meaning",
  description: "Find and filter todos relevant to a specific topic, category, question, or concept (e.g., 'food', 'work', 'vehicle chores', 'urgent items'). Always use this tool when the user asks a specific question about their tasks.",
  parameters: {
    type: "object",
    properties: {
      query: {
        type: "string",
        description: "The topic or concept to search for (e.g., 'breakfast items', 'car tasks').",
      },
      limit: {
        type: "number",
        description: "Max results to return (default 3).",
      },
    },
    required: ["query"],
  },
};

export const exportedDeclarations = {
  createTodoDeclaration,
  updateTodoDeclaration,
  deleteTodoDeclaration,
  bulkDeleteTodosDeclaration,
  bulkUpdateTodosDeclaration,
  getAllTodos,
  search_todos_by_meaning
};