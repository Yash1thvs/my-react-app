import { useState } from "react"

function TodoList() {
    const [todos, setTodos] = useState([]);
    const [newTodos, setNewTodos] = useState("");

    const addTodos = () => {
        setTodos([...todos, newTodos]);
        setNewTodos("");
    }

    const deleteTodo = (item) => {
        const updateTodoList = todos.filter(todo => item !== todo);
        setTodos(updateTodoList);
    }

    return (
        <>
            <input 
                type="text" 
                value={newTodos}
                onChange={(e) => {setNewTodos(e.target.value)}}
            />
            <button onClick={addTodos}>Add Task</button>
            <ul>
                {todos.map((item, index) => (
                    <li key={index}>
                        {item}
                        <button onClick={() => deleteTodo(item)}>Delete</button>
                    </li>
                ))}
            </ul>
        </>
    )
}

export default TodoList