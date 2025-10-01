import React, { useEffect, useState } from "react";

const API_URL = "http://localhost:5077/api/Todo";

const STATUS_TEXT = ["Open", "In Process", "Resolve"];
const PRIORITY_TEXT = ["Low", "Medium", "High"];

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newStatus, setNewStatus] = useState(0); // default Open
  const [newPriority, setNewPriority] = useState(0); // default Low

  const [editTodoId, setEditTodoId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editStatus, setEditStatus] = useState(0);
  const [editPriority, setEditPriority] = useState(0);

  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  // ---------- FETCH TODOS ----------
  const fetchTodos = async () => {
    try {
      let url = API_URL;
      if (statusFilter !== "all") url = `${API_URL}/status/${statusFilter}`;
      else if (priorityFilter !== "all") url = `${API_URL}/priority/${priorityFilter}`;

      const res = await fetch(url);
      const data = await res.json();
      setTodos(data.data || []);
    } catch (err) {
      console.error("Error fetching todos:", err);
    }
  };

  // ---------- ADD TODO ----------
  const addTodo = async () => {
    if (!newTitle.trim()) return;

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          description: newDescription,
          status: newStatus,
          priority: newPriority
        }),
      });
      const data = await res.json();
      if (data.success) {
        setNewTitle("");
        setNewDescription("");
        setNewStatus(0);
        setNewPriority(0);
        fetchTodos();
      }
    } catch (err) {
      console.error("Error adding todo:", err);
    }
  };

  // ---------- DELETE TODO ----------
  const deleteTodo = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      fetchTodos();
    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };

  // ---------- TOGGLE COMPLETION ----------
  const toggleTodo = async (todo) => {
    try {
      await fetch(`${API_URL}/${todo.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...todo, isCompleted: !todo.isCompleted }),
      });
      fetchTodos();
    } catch (err) {
      console.error("Error updating todo:", err);
    }
  };

  // ---------- EDIT/UPDATE ----------
  const startEdit = (todo) => {
    setEditTodoId(todo.id);
    setEditTitle(todo.title);
    setEditDescription(todo.description);
    setEditStatus(todo.status);
    setEditPriority(todo.priority);
  };

  const cancelEdit = () => {
    setEditTodoId(null);
    setEditTitle("");
    setEditDescription("");
    setEditStatus(0);
    setEditPriority(0);
  };

  const updateTodo = async (id) => {
    if (!editTitle.trim()) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editTitle,
          description: editDescription,
          status: editStatus,
          priority: editPriority
        }),
      });
      const data = await res.json();
      if (data.success) {
        cancelEdit();
        fetchTodos();
      }
    } catch (err) {
      console.error("Error updating todo:", err);
    }
  };

  // ---------- FILTER HANDLERS ----------
  const handleStatusFilter = (val) => {
    setStatusFilter(val);
    setPriorityFilter("all");
  };

  const handlePriorityFilter = (val) => {
    setPriorityFilter(val);
    setStatusFilter("all");
  };

  useEffect(() => {
    fetchTodos();
  }, [statusFilter, priorityFilter]);

  return (
    <div className="max-w-xl mx-auto mt-16 p-6 bg-gray-100 rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold text-center mb-8">Todo App</h1>

      {/* ADD TODO FORM */}
      <div className="flex flex-col space-y-3 mb-6">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Title"
          className="px-4 py-2 rounded-lg border"
        />
        <textarea
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
          placeholder="Description"
          className="px-4 py-2 rounded-lg border"
          rows={3}
        />
        <div className="flex space-x-2">
          <select
            value={newStatus}
            onChange={(e) => setNewStatus(Number(e.target.value))}
            className="px-3 py-2 rounded-lg border flex-1"
          >
            {STATUS_TEXT.map((text, idx) => (
              <option key={idx} value={idx}>{text}</option>
            ))}
          </select>
          <select
            value={newPriority}
            onChange={(e) => setNewPriority(Number(e.target.value))}
            className="px-3 py-2 rounded-lg border flex-1"
          >
            {PRIORITY_TEXT.map((text, idx) => (
              <option key={idx} value={idx}>{text}</option>
            ))}
          </select>
        </div>
        <button
          onClick={addTodo}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Add Todo
        </button>
      </div>

      {/* FILTERS */}
      <div className="flex justify-between mb-6 space-x-2">
        <select
          value={statusFilter}
          onChange={(e) => handleStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border"
        >
          <option value="all">All Status</option>
          {STATUS_TEXT.map((text, idx) => (
            <option key={idx} value={idx}>{text}</option>
          ))}
        </select>
        <select
          value={priorityFilter}
          onChange={(e) => handlePriorityFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border"
        >
          <option value="all">All Priority</option>
          {PRIORITY_TEXT.map((text, idx) => (
            <option key={idx} value={idx}>{text}</option>
          ))}
        </select>
      </div>

      {/* TODO LIST */}
      <div className="space-y-3">
        {todos.length === 0 && (
          <p className="text-center text-gray-500">No todos yet</p>
        )}
        {todos.map((todo) => (
          <div
            key={todo.id}
            className="flex flex-col p-4 bg-white rounded-lg shadow hover:shadow-md cursor-pointer"
          >
            {editTodoId === todo.id ? (
              <div className="flex flex-col space-y-2">
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="px-4 py-2 rounded-lg border"
                />
                <textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="px-4 py-2 rounded-lg border"
                  rows={2}
                />
                <div className="flex space-x-2">
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(Number(e.target.value))}
                    className="px-3 py-2 rounded-lg border flex-1"
                  >
                    {STATUS_TEXT.map((text, idx) => (
                      <option key={idx} value={idx}>{text}</option>
                    ))}
                  </select>
                  <select
                    value={editPriority}
                    onChange={(e) => setEditPriority(Number(e.target.value))}
                    className="px-3 py-2 rounded-lg border flex-1"
                  >
                    {PRIORITY_TEXT.map((text, idx) => (
                      <option key={idx} value={idx}>{text}</option>
                    ))}
                  </select>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => updateTodo(todo.id)}
                    className="px-3 py-1 bg-green-500 text-white rounded-lg"
                  >
                    Save
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="px-3 py-1 bg-gray-400 text-white rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex justify-between items-center">
                <div
                  className={`flex-1 ${todo.isCompleted ? "line-through text-gray-400" : ""}`}
                  onClick={() => toggleTodo(todo)}
                >
                  <h2 className="font-semibold">{todo.title}</h2>
                  <p>{todo.description}</p>
                  <p className="text-sm text-gray-500">
                    Status: {STATUS_TEXT[todo.status]} | Priority: {PRIORITY_TEXT[todo.priority]}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => startEdit(todo)}
                    className="px-3 py-1 bg-yellow-500 text-white rounded-lg"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Todo;
