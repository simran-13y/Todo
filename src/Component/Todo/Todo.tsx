import { useState, useEffect } from "react";
import Item from "../../Component/item";
import List from "../../Component/list";
import Input from "../../Component/input";
import styles from "./style.module.css";

function Todo() {
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState("all");

  const [tasks, setTasks] = useState<
    { text: string; done: boolean; deleted: boolean }[]
  >(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [editId, setEditId] = useState<number | null>(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (!inputValue.trim()) return;

    if (editId !== null) {
      const updated = [...tasks];
      updated[editId].text = inputValue;
      setTasks(updated);
      setEditId(null);
    } else {
      setTasks([
        ...tasks,
        { text: inputValue, done: false, deleted: false },
      ]);
    }

    setInputValue("");
  };

  const handleDelete = (index: number) => {
    const updated = [...tasks];
    updated[index].deleted = true;
    setTasks(updated);
  };

  const handleComplete = (index: number) => {
    const updated = [...tasks];
    updated[index].done = !updated[index].done;
    setTasks(updated);
  };

  const handleEdit = (index: number) => {
    setInputValue(tasks[index].text);
    setEditId(index);
  };

  const filteredTasks = tasks
    .map((task, index) => ({ task, index }))
    .filter(({ task }) => {
      if (filter === "completed") return task.done && !task.deleted;
      if (filter === "deleted") return task.deleted;
      return !task.deleted;
    });

  return (
    <section className={styles.container}>
      <h2>Todo App</h2>

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="all">All</option>
        <option value="completed">Completed</option>
        <option value="deleted">Deleted</option>
      </select>

      <Input
        inputValue={inputValue}
        setInputValue={setInputValue}
        handleSubmit={handleSubmit}
        editId={editId}/>

      <List
        tasks={filteredTasks}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
        handleComplete={handleComplete}
      />
    </section>
  );
}

export default Todo;