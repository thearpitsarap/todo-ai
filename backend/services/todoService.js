import db from "../db.js";

const findTodo = db.prepare("SELECT * FROM todos WHERE id = ?");

function serialize(todo) {
  return { ...todo, completed: Boolean(todo.completed) };
}

function callCorrectFunction(fcStep) {
  switch (fcStep.name) {
    case "create_todos": {
      let result = createTodo(
        fcStep.arguments.title,
        fcStep.arguments.dueDate || null,
      );
      console.log(`Function execution result: ${JSON.stringify(result)}`);
      return result;
    }

    case "update_todos": {
      const result = updateTodo(
        fcStep.arguments.title,
        fcStep.arguments.completed,
        fcStep.arguments.dueDate,
        fcStep.arguments.id,
      );
      console.log(`Function execution result: ${JSON.stringify(result)}`);
      return result;
    }

    case "bulk_update_todos": {
      const result = bulkUpdateTodos(fcStep.arguments.updates);
      console.log(`Function execution result: ${JSON.stringify(result)}`);
      return result;
    }

    case "delete_todos": {
      let result = deleteTodo(fcStep.arguments.id);
      console.log(`Function execution result: ${JSON.stringify(result)}`);
      return result;
    }

    case "get_todos": {
      let result = getAllTodos();
      console.log(`Function execution result: ${JSON.stringify(result)}`);
      return result;
    }

    case "bulk_delete_todos": {
      let result = bulkDeleteTodos(fcStep.arguments.ids);
      console.log(`Function execution result: ${JSON.stringify(result)}`);
      return result;
    }

    default:
      throw new Error(`Unknown function: ${fcStep.name}`);
  }
}

function createTodo(title, dueDate) {
  if (typeof title !== "string" || !title.trim()) {
    throw new Error("A todo title is required.");
  }
  const result = db
    .prepare("INSERT INTO todos (title, due_date) VALUES (?, ?)")
    .run(title.trim(), dueDate || null);

  return serialize(findTodo.get(result.lastInsertRowid));
}

function getAllTodos() {
  return db
    .prepare("SELECT * FROM todos ORDER BY completed, created_at DESC")
    .all()
    .map(serialize);
}

function updateTodo(title, completed, dueDate, id) {
  const current = findTodo.get(id);

  if (!current) {
    throw new Error("Todo not found.");
  }

  const nextTitle = typeof title === "string" ? title.trim() : current.title;

  if (!nextTitle) {
    throw new Error("A todo title is required.");
  }

  db.prepare(
    `
    UPDATE todos
    SET title = ?, completed = ?, due_date = ?
    WHERE id = ?
  `,
  ).run(
    nextTitle,
    typeof completed === "boolean" ? Number(completed) : current.completed,
    dueDate === undefined ? current.due_date : dueDate || null,
    id,
  );

  return serialize(findTodo.get(id));
}

function deleteTodo(id) {
  const result = db.prepare("DELETE FROM todos WHERE id = ?").run(Number(id));

  return { deleted: result.changes > 0 };
}

function bulkDeleteTodos(ids) {
  const result = db
    .prepare(`DELETE FROM todos WHERE id IN (${ids.map(() => "?").join(",")})`)
    .run(...ids.map(Number));
  return { deleted: result.changes > 0 };
}

function bulkUpdateTodos(updates) {
  const updatedTodos = [];
  for (const update of updates) {
    const updatedTodo = updateTodo(
      update.title,
      update.completed,
      update.dueDate,
      update.id
    );
    updatedTodos.push(updatedTodo);
  }
  return updatedTodos;
}

export const todoService = {
  callCorrectFunction,
  createTodo,
  getAllTodos,
  deleteTodo,
  updateTodo,
  bulkDeleteTodos,
  bulkUpdateTodos,
};
