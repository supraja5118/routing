import { useEffect, useState } from "react";

const Todos = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then(res => res.json())
      .then(data => setTodos(data.slice(0, 10)));
  }, []);

  return (
    <>
      <h2>Todos</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "15px"
      }}>
        {todos.map(todo => (
          <div key={todo.id} style={{
            border: "1px solid gray",
            padding: "10px",
            borderRadius: "8px"
          }}>
            <h4>{todo.title}</h4>
            <p>Status: {todo.completed ? "Completed" : "Not Completed"}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default Todos;
