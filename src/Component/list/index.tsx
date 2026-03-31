import Item from "../item";
import styles from "./styles.module.css";

type Props = {
  tasks: { task: {
      text: string;done: boolean; deleted: boolean;};
    index: number;}[];
  handleDelete: (index: number) => void;
  handleEdit: (index: number) => void;
  handleComplete: (index: number) => void;
};

function List({
  tasks,
  handleDelete,
  handleEdit,
  handleComplete,
}: Props) {
  return (
    <div className={styles.list}>
      {tasks.map(({ task, index }) => (
        <Item
          key={index}
          task={task}
          index={index}
          handleComplete={handleComplete}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      ))}
    </div>
  );
}

export default List;