import TodoItem from "./TodoItem";

const TodoList = () => {
  const todos = [
    { id: 1, text: "Cras justo odio", completed: true },
    { id: 2, text: "Cras justo odio", completed: false },
  ];

  return (
    <ul className="list-group mb-0">
      {todos.map((t) => (
        <TodoItem key={t.id} text={t.text} completed={t.completed} />
      ))}
    </ul>
  );
};

export default TodoList;
