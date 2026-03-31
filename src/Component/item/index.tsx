import styles from "./styles.module.css";

type TaskType = {
  text: string;
  done: boolean;
  deleted: boolean;
};

type ItemProps = {
  task: TaskType;
  index: number;
  handleDelete: (index: number) => void;
  handleEdit: (index: number) => void;
  handleComplete: (index: number) => void;
};

function Item({
  task,
  index,
  handleDelete,
  handleEdit,
  handleComplete,
}: ItemProps) {
  return (
    <div className={styles.item}>
      <span className={`${styles.text} ${task.done ? styles.done : ""}`}>
        {task.text}
      </span>

      <div className={styles.actions}>
        <button
          className={styles.complete}
          onClick={() => handleComplete(index)}
          disabled={task.done}
        >
          Complete
        </button>

        <button
          className={styles.edit}
          onClick={() => handleEdit(index)}
          disabled={task.done}
        >
        Edit
        </button>

        <button
          className={styles.delete}
          onClick={() => handleDelete(index)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default Item;