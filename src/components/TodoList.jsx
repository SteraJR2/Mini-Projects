import { useState } from "react";

const TodoList = () => {
  const [task, setTask] = useState([]);
  const [taskInput, setTaskInput] = useState("");

  function handleTaskAdd() {
    setTask((prev) => {
      if (prev.includes(taskInput) || taskInput === "") {
        setTaskInput("");
        return prev;
      } else {
        const newTasks = [...prev, taskInput];
        setTaskInput("");
        return newTasks;
      }
    });
  }
  function handleRemoveTask(index) {
    return setTask((prev) =>
      prev.filter((_, filteredIndex) => filteredIndex !== index),
    );
  }
  function handleSwapUp(index) {
    return setTask((prev) => {
      if (index > 0) {
        let copy = [...prev];
        let temp = copy[index];
        copy[index] = copy[index - 1];
        copy[index - 1] = temp;
        return copy;
      }
      return prev;
    });
  }
  function handleSwapDown(index) {
    return setTask((prev) => {
      if (index < prev.length - 1) {
        let copy = [...prev];
        let temp = copy[index];
        copy[index] = copy[index + 1];
        copy[index + 1] = temp;
        return copy;
      }
      return prev;
    });
  }

  return (
    <>
      <h1>Todo List</h1>
      <input
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            handleTaskAdd();
          }
        }}
        className="inputTask"
        type="text"
        value={taskInput}
        onChange={(task) => setTaskInput(task.target.value)}
      />
      <button className="addTaskBtn" onClick={handleTaskAdd}>
        Add
      </button>
      <ul
        style={{
          listStyleType: "none",
          textAlign: "start",
          padding: 0,  
          marginLeft: 10,
        }}
      >
        {task.map((item, index) => {
          return (
            <div className="container">
              <li
                style={{
                  margin: 10,
                  fontSize: "1.5rem",
                }}
                key={index}
              >
                {item}
              </li>
              <button
                className="removeBtn"
                onClick={() => handleRemoveTask(index)}
              >
                Remove
              </button>
              <button className="taskBtn" onClick={() => handleSwapUp(index)}>
                ⬆️
              </button>
              <button className="taskBtn" onClick={() => handleSwapDown(index)}>
                ⬇️
              </button>
            </div>
          );
        })}
      </ul>
    </>
  );
};

export default TodoList;