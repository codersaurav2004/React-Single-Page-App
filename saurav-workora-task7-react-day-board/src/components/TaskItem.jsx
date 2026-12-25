export default function TaskItem({ task, onToggle, onDelete }) {
  const inputId = `task-${task.id}`;
  return (
    <li className={task.done ? 'task done' : 'task'}>
      <input
        type="checkbox"
        id={inputId}
        checked={task.done}
        onChange={() => onToggle(task.id)}
      />
      <label htmlFor={inputId}>{task.text}</label>
      <button
        type="button"
        className="delete"
        aria-label={`Delete: ${task.text}`}
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>
    </li>
  );
}
