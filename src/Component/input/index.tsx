import styles from "./styles.module.css";

function Input({ inputValue, setInputValue, handleSubmit, editId }: any) {
  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className={styles.input}
      />

      <button type="submit" disabled={!inputValue}>
        {editId !== null ? "Update" : "Add Task"}
      </button>
    </form>
  );
}

export default Input;