import { Router } from "express";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

import { todoService } from "../services/todoService.js";
import {
  createTodoDeclaration,
  updateTodoDeclaration,
  getAllTodos,
  deleteTodoDeclaration,
  bulkDeleteTodosDeclaration,
  bulkUpdateTodosDeclaration,
} from "../tools/tools.js";

dotenv.config({path:'C:\\Users\\HP\\Documents\\ChatGPT\\todo-ai\\backend\\.env'});

const router = Router();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

router.get("/", (_request, response) => {
  const todos = todoService.getAllTodos();

  response.status(200).json(todos);
});

router.post("/", (request, response) => {
  const { title, dueDate = null } = request.body;
  if (typeof title !== "string" || !title.trim()) {
    return response.status(400).json({ error: "A todo title is required." });
  }

  const todo = todoService.createTodo(title, dueDate);
  response.status(201).json(todo);
});

router.patch("/:id", (request, response) => {
  try {
    const id = Number(request.params.id);

    const { title, completed, dueDate } = request.body;

    const updatedTodo = todoService.updateTodo(
      title,
      completed,
      dueDate,
      id
    );

    response.status(200).json(updatedTodo);
  } catch (error) {
    if (error.message === "Todo not found.") {
      return response.status(404).json({
        error: error.message,
      });
    }

    if (error.message === "A todo title is required.") {
      return response.status(400).json({
        error: error.message,
      });
    }

    response.status(500).json({
      error: error.message,
    });
  }
});

router.delete("/:id", (request, response) => {
  const result = todoService.deleteTodo(request.params.id);
  if (!result.deleted) {
    return response.status(404).json({ error: "Todo not found." });
  }
  response.status(204).end();
});

router.post("/api/chat", async (request, response) => {
  try {
    let responses = await ai.interactions.create({
      model: "models/gemini-3.6-flash",
      input: request.body.message,
      tools: [
        createTodoDeclaration,
        updateTodoDeclaration,
        deleteTodoDeclaration,
        bulkDeleteTodosDeclaration,
        bulkUpdateTodosDeclaration,
        getAllTodos,
      ],
    });

    while (true) {
      const fcStep = responses.steps.find((s) => s.type === "function_call");

      if (!fcStep) {
        return response.status(200).json({ reply: responses.output_text });
      }

      let result = todoService.callCorrectFunction(fcStep);

      console.log(fcStep);

      responses = await ai.interactions.create({
        model: "models/gemini-3.6-flash",
        input: [
          {
            type: "function_result",
            name: fcStep.name,
            call_id: fcStep.id,
            result: [
              {
                type: "text",
                text: JSON.stringify(result),
              },
            ],
          },
        ],
        tools: [
          createTodoDeclaration,
          updateTodoDeclaration,
          deleteTodoDeclaration,
          bulkDeleteTodosDeclaration,
          bulkUpdateTodosDeclaration,
          getAllTodos,
        ],
        previous_interaction_id: responses.id,
      });

      const reply = responses.output_text;
      console.log(JSON.stringify(reply));
    }

  } catch (error) {
    console.error("Error generating AI content:", error);
    return response
      .status(500)
      .json({ error: "Failed to generate AI content." });
  }
});

export default router;
