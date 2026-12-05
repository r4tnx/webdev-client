"use client";

import { useEffect, useState } from "react";
import { FaPlusCircle, FaTrash } from "react-icons/fa";
import * as client from "./client";

type Todo = { _id: string; title: string; completed: boolean };

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("Learn Mongo");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchTodos = async () => {
    try {
      setTodos(await client.fetchTodos());
    } catch {
      setErrorMessage("Could not load todos.");
    }
  };
  useEffect(() => {
    fetchTodos();
  }, []);

  const findCompleted = async () => {
    setTodos(await client.fetchTodosByCompleted(true));
  };

  const createTodo = async () => {
    if (title.trim() === "") return;
    const created = await client.createTodo({ title, completed: false });
    setTodos([...todos, created]);
    setTitle("");
  };

  const toggleCompleted = async (todo: Todo) => {
    const saved = await client.updateTodo({ ...todo, completed: !todo.completed });
    setTodos(todos.map((t) => (t._id === todo._id ? saved : t)));
  };

  const removeTodo = async (todo: Todo) => {
    try {
      await client.deleteTodo(todo._id);
      setTodos(todos.filter((t) => t._id !== todo._id));
    } catch {
      setErrorMessage(`Unable to delete todo ${todo._id}`);
    }
  };

  return (
    <div id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      {errorMessage && (
        <p id="wd-todo-error" className="rounded bg-red-100 px-3 py-2 text-red-800">
          {errorMessage}
        </p>
      )}
      <div className="mb-2 flex flex-wrap gap-2">
        <input
          id="wd-lab6-todo-title"
          className="rounded border border-neutral-300 px-3 py-1.5"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          type="button"
          onClick={createTodo}
          id="wd-lab6-create-todo"
          className="inline-flex items-center gap-1 rounded bg-green-600 px-3 py-1.5 text-sm font-medium text-white"
        >
          <FaPlusCircle /> Create
        </button>
        <button
          type="button"
          onClick={fetchTodos}
          id="wd-lab6-find-all"
          className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
        >
          Find all
        </button>
        <button
          type="button"
          onClick={findCompleted}
          id="wd-lab6-find-completed"
          className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
        >
          Find completed
        </button>
      </div>
      <ul className="m-0 max-w-lg list-none p-0">
        {todos.map((todo) => (
          <li
            key={todo._id}
            className="mb-1 flex items-center gap-2 rounded border border-neutral-200 px-3 py-1"
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleCompleted(todo)}
            />
            <span className={`flex-1 ${todo.completed ? "line-through" : ""}`}>
              {todo.title}
            </span>
            <FaTrash
              onClick={() => removeTodo(todo)}
              className="cursor-pointer text-red-600"
              title="Delete todo"
            />
          </li>
        ))}
      </ul>
      <hr />
    </div>
  );
}
