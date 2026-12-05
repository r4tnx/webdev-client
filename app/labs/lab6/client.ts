import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const STATUS_API = `${HTTP_SERVER}/lab6/status`;
const TODOS_API = `${HTTP_SERVER}/lab6/todos`;

export const fetchStatus = async () => {
  const { data } = await axios.get(STATUS_API);
  return data;
};

export const fetchTodos = async () => {
  const { data } = await axios.get(TODOS_API);
  return data;
};

export const fetchTodosByCompleted = async (completed: boolean) => {
  const { data } = await axios.get(`${TODOS_API}?completed=${completed}`);
  return data;
};

export const createTodo = async (todo: { title: string; completed?: boolean }) => {
  const { data } = await axios.post(TODOS_API, todo);
  return data;
};

export const updateTodo = async (todo: { _id: string; title?: string; completed?: boolean }) => {
  const { data } = await axios.put(`${TODOS_API}/${todo._id}`, todo);
  return data;
};

export const deleteTodo = async (todoId: string) => {
  const { data } = await axios.delete(`${TODOS_API}/${todoId}`);
  return data;
};
