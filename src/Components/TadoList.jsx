import { useState } from "react";

function TadoList() {
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState("");

    const addTodo = () => {
        if (!input.trim()) return;
        setTodos([...todos, { id: Date.now(), text: input }]);
        setInput('');
    };

    const removeTodo = (id) => {
        setTodos(todos.filter(t => t.id !== id));
    };

    return (
        <div>
            <input 
                value={input} 
                onChange={e => setInput(e.target.value)} 
                placeholder="Vazifani kiriting..." 
            />
            <button onClick={addTodo}>Qo'shish</button>
            <ul>
                {todos.map(todo => (
                    <li key={todo.id}>
                        {todo.text}
                        <button onClick={() => removeTodo(todo.id)}>O'chirish</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TadoList;