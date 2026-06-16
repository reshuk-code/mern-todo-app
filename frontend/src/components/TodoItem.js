import React, { useState } from 'react';

function TodoItem({ todo, updateTodo, deleteTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(todo.title);
  const [newDescription, setNewDescription] = useState(todo.description);

  const handleUpdate = () => {
    updateTodo(todo._id, { title: newTitle, description: newDescription });
    setIsEditing(false);
  };

  return (
    <div className="todo-item">
      {isEditing ? (
        <div className="edit-form">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <input
            type="text"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
          />
          <button onClick={handleUpdate}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </div>
      ) : (
        <div className="view-mode">
          <h3 style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
            {todo.title}
          </h3>
          <p style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
            {todo.description}
          </p>
          <button onClick={() => updateTodo(todo._id, { completed: !todo.completed })}>
            {todo.completed ? 'Mark as Incomplete' : 'Mark as Complete'}
          </button>
          <button onClick={() => setIsEditing(true)}>Edit</button>
          <button onClick={() => deleteTodo(todo._id)}>Delete</button>
        </div>
      )}
    </div>
  );
}

export default TodoItem;
