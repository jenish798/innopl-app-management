import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {useGetTodosQuery,useAddTodoMutation,useDeleteTodoMutation,  useUpdateTodoMutation,useToggleTodoMutation} from './todosSlice';
import './TodoList.css';

const TodoList = () => {
  const { data: todos = [] } = useGetTodosQuery();
  const [task, setTask] = useState('');
  console.log("todos", todos)

  const [editingId, setEditingId] = useState<number | null>(null);
    const [addTodo] = useAddTodoMutation()
    const [deleteTodo] = useDeleteTodoMutation()
    const [toggleTodo] = useToggleTodoMutation()
    const [updateTodo] = useUpdateTodoMutation()


  const handleAdd = () => {
    if (task.trim()) {
      addTodo({ taskname: task });
      setTask('');
    }
  };

  const handleToggle = (id: number) => {
    toggleTodo({ id, completed: !todos.find(t => t.id === id)?.completed });
  };

  const handleDelete = (id: number) => {
    deleteTodo(id);
  };

  const handleEdit = (id: number) => {
    const task = todos.find(t => t.id === id);
    setEditingId(id);
    setTask(task ? task.taskname : '');
  };

  const handleupdate = () =>{
    if (editingId !== null && task.trim()) {
      updateTodo({ id: editingId, taskname: task });
      setTask('');
      setEditingId(null);
    }
  }

  const handleCancel = () => {
    setEditingId(null);
    setTask('');
  }

  return (
    <motion.div
      className="todo-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="todo-card"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 100 }}
      >
        <motion.h2
          className="todo-title"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          My Tasks ✅
        </motion.h2>

        <motion.div
          className="todo-input-area"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <input
            type="text"
            placeholder="Enter a new task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />

          {editingId === null && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleAdd}
          >
            Add
          </motion.button>
          )}
{editingId && (
  <>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleupdate}
          >
            update
          </motion.button>
          
                    <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleCancel}
          >
            Cancel
          </motion.button>
          </>
)}

        </motion.div>

        <ul className="todo-list">
          <AnimatePresence>
            {todos.length === 0 ? (
              <motion.p
                className="no-task"
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                No tasks yet. Add one!
              </motion.p>
            ) : (
              todos.map((todo) => (
                <motion.li
                  key={todo.id}
                  className={`todo-item ${todo.completed ? 'completed' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  layout
                  transition={{ type: 'spring', stiffness: 120, damping: 12 }}
                >
                  <motion.span
                    className="todo-text"
                    onClick={() => handleToggle(todo.id)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {todo.taskname}
                  </motion.span>

                        <motion.button
                    className="edit-btn"
                    onClick={() => handleEdit(todo.id)}
                    whileHover={{
                      scale: 1.1,
                      rotate: 8,
                    }}
                    whileTap={{ scale: 0.9 }}
                  >
                    edit
                  </motion.button>

                  <motion.button
                    className="delete-btn"
                    onClick={() => handleDelete(todo.id)}
                    whileHover={{
                      scale: 1.1,
                      rotate: 8,
                      backgroundColor: '#ff6b6b',
                    }}
                    whileTap={{ scale: 0.9 }}
                  >
                    ✕
                  </motion.button>
                </motion.li>
              ))
            )}
          </AnimatePresence>
        </ul>
      </motion.div>
    </motion.div>
  );
};

export default TodoList;
