import React, { useState } from "react";
import styles from "./style.module.css";

function Todo() {
    const [text, setText] = useState("");
    const [items, setItems] = useState<{ value: string; done: boolean }[]>([]);
    const [editIndex, setEditIndex] = useState<number | null>(null);

    
    function handleClick() {
        if (text.trim() === "") return;
        if (editIndex !== null) {const temp = [...items];
            temp[editIndex].value = text;setItems(temp);setEditIndex(null);}
             else {
            setItems([...items, { value: text, done: false }]);} setText("");}

    function handleDelete(index: number) {
        const temp = [...items];
        temp.splice(index, 1); setItems(temp);

        if (editIndex === index) {
            setEditIndex(null);setText("");
        }
    }

    function handleComplete(index: number) {
        const temp = [...items];
        temp[index].done = !temp[index].done;
        setItems(temp);
    }

    function handleEdit(index: number) 
    {setText(items[index].value);setEditIndex(index);}

    return (
        <div className={styles.box}>
            <h3>Todo List</h3>

            <div className={styles.row}>
                <input value={text}onChange={(e) => setText(e.target.value)}placeholder="type here"/>

               <button className={styles.addBtn} onClick={handleClick}>{editIndex !== null ? "Update" : "Add"}</button>
            </div>

            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {items.map((item, index) => (
                        <tr key={index}>
                            <td className={item.done ? styles.done : ""}> {item.value} </td>
                            <td>
                                <button className={styles.completeBtn}onClick={() => handleComplete(index)} disabled={item.done}>Complete</button>
                                <button className={styles.deleteBtn}onClick={() => handleDelete(index)}>Delete</button>
                                 <button className={styles.editBtn}onClick={() => handleEdit(index)}disabled={item.done}>Edit</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Todo;