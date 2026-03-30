import React, { useState,useEffect } from "react";
import styles from "./style.module.css";


function Todo() {
  const [inputValue, setInputValue] = useState("");
  const[filter,setFilter]=useState("all");
  const [tasks, setTasks] = useState<{ text: string; done: boolean;deleted:boolean }[]>(() => {
  const saved = localStorage.getItem("tasks");
  return saved ? JSON.parse(saved) : [];
});
  useEffect(()=>{
    localStorage.setItem("tasks",JSON.stringify(tasks));
  },[tasks]);



  const [editId, setEditId] = useState<number | null>(null);
  const handleSubmit = (e: any) => {e.preventDefault();

    if (!inputValue.trim()) return;

    if (editId !== null) {
      const updated = [...tasks];
      updated[editId].text = inputValue;
      setTasks(updated);
      setEditId(null);
    } 
    else 
    {
      setTasks([...tasks, { text: inputValue, done: false,deleted:false }]);
    }
    setInputValue("");
  };

const handleDelete = (index: number) => {
const updated =[...tasks];
updated[index].deleted=true;
setTasks(updated);
};

const filteredTasks = tasks
  .map((task, index) => ({ task, index })) // original index save
  .filter(({ task }) => {
    if (filter === "completed") return task.done && !task.deleted;
    if (filter === "deleted") return task.deleted;
    return !task.deleted;
  });

  const handleComplete = (index: number) => {
    const updated = [...tasks];
    updated[index].done = !updated[index].done;
    setTasks(updated);
  };

  const handleEdit = (index: number) => {
    setInputValue(tasks[index].text);
    setEditId(index);
  };

  return (
    
    <section className={styles.container}>
      <h2>Todo App</h2>
<select
  value={filter}
  onChange={(e) => setFilter(e.target.value)}
  className={styles.dropdown}
>
  <option value="all">All</option>
  <option value="completed">Completed</option>
  <option value="deleted">Deleted</option>
</select>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input type="text"className={styles.todoInput}autoComplete="off"value={inputValue}onChange={(e) => setInputValue(e.target.value)} />

        <button type="submit"className={`${styles.todoBtn} ${ inputValue ? styles.active : "" }`}disabled={!inputValue}>{editId !== null ? "Update" : "Add "} </button>
      </form>
      <div className={styles.list}>
        {filteredTasks.map(({task, index}) => (
          <div key={index} className={styles.item}>
            <span className={task.done ? styles.done : ""}>
              {task.text} </span>

            <div className={styles.actions}>
            <button
                className={styles.completeBtn}onClick={() => handleComplete(index)}disabled={task.done}>Complete
            </button>

            <button className={styles.editBtn}onClick={() => handleEdit(index)}   disabled={task.done}>Edit</button>
            <button className={styles.deleteBtn}onClick={() => handleDelete(index)}> Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Todo;