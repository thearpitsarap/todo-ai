import db from "../db.js";
import { vectorMaths } from "../utils/vectorMaths.js";
import { embeddingsService } from "./embedingsService.js";

const findTodo = db.prepare("SELECT * FROM todos WHERE id = ?");

function serialize(todo) {
  return { ...todo, completed: Boolean(todo.completed) };
}

async function callCorrectFunction(fcStep) {
  switch (fcStep.name) {
    case "create_todos": {
      let result = await createTodo(
        fcStep.arguments.title,
        fcStep.arguments.dueDate || null,
      );
      console.log(`Function execution result: ${JSON.stringify(result)}`);
      return result;
    }

    case "update_todos": {
      const result = await updateTodo(
        fcStep.arguments.title,
        fcStep.arguments.completed,
        fcStep.arguments.dueDate,
        fcStep.arguments.id,
      );
      console.log(`Function execution result: ${JSON.stringify(result)}`);
      return result;
    }

    case "bulk_update_todos": {
      const result = await bulkUpdateTodos(fcStep.arguments.updates);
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

    case "search_todos_by_meaning": {
      let result = await semanticSearchTodos(
        fcStep.arguments.query,
      );
      console.log(`Function execution result: ${JSON.stringify(result)}`);
      return result;
    }

    default:
      throw new Error(`Unknown function: ${fcStep.name}`);
  }
}

async function createTodo(title, dueDate) {
  if (typeof title !== "string" || !title.trim()) {
    throw new Error("A todo title is required.");
  }
  const embeddingVector = await embeddingsService.generateEmbedding(title);
  const result = db
    .prepare("INSERT INTO todos (title, due_date,embedding) VALUES (?, ?, ?)")
    .run(title.trim(), dueDate || null, JSON.stringify(embeddingVector));

  return serialize(findTodo.get(result.lastInsertRowid));
}

function getAllTodos() {
  return db
    .prepare("SELECT * FROM todos ORDER BY completed, created_at DESC")
    .all()
    .map(serialize);
}

async function updateTodo(title, completed, dueDate, id) {
  const current = findTodo.get(id);

  if (!current) {
    throw new Error("Todo not found.");
  }

  const nextTitle = typeof title === "string" ? title.trim() : current.title;

  if (!nextTitle) {
    throw new Error("A todo title is required.");
  }

  let embeddingJson = current.embedding;
  if (nextTitle !== current.title || !current.embedding) {
    const embeddingVector =
      await embeddingsService.generateEmbedding(nextTitle);
    embeddingJson = JSON.stringify(embeddingVector);
  }

  db.prepare(
    `
    UPDATE todos
    SET title = ?, completed = ?, due_date = ?, embedding = ?
    WHERE id = ?
  `,
  ).run(
    nextTitle,
    typeof completed === "boolean" ? Number(completed) : current.completed,
    dueDate === undefined ? current.due_date : dueDate || null,
    embeddingJson,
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

async function bulkUpdateTodos(updates) {
  const updatedTodos = [];
  for (const update of updates) {
    const updatedTodo = await updateTodo(
      update.title,
      update.completed,
      update.dueDate,
      update.id,
    );
    updatedTodos.push(updatedTodo);
  }
  return updatedTodos;
}

async function semanticSearchTodos(queryText, threshold = 0.6) {
  let similarity = [];
  let queryTextVector = await embeddingsService.generateEmbedding(queryText);
  let allTodos = getAllTodos();
  for (const todo of allTodos) {
    if (!todo.embedding) continue;
    const todoVector = JSON.parse(todo.embedding);
    const similarityScore = vectorMaths.cosineSimilarity(
      queryTextVector,
      todoVector,
    );

    if (similarityScore >= threshold) {
      similarity.push({
        id: todo.id,
        title: todo.title,
        completed: todo.completed,
        dueDate: todo.due_date,
        _score: similarityScore
      });
    }
  }

  similarity.sort((a, b) => b._score - a._score);

  return similarity.slice(0, 3).map(({ _score, ...cleanTodo }) => cleanTodo);
}

export const todoService = {
  callCorrectFunction,
  createTodo,
  getAllTodos,
  deleteTodo,
  updateTodo,
  bulkDeleteTodos,
  bulkUpdateTodos,
  semanticSearchTodos,
};