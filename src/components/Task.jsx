import { useEffect, useState } from "react";
import Card from "./Card";
import Button from "./Button";
import Button2 from "./Button2";
import 'remixicon/fonts/remixicon.css';
import Filter from "./Filter";
import CheckList from "./CheckList";

const Task = () => {
  const [data, setData] = useState([]);
  const [input, setInput] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("all");
  const [view, setView] = useState("cards");
  
  useEffect(() => {
    const saved_todo_data = localStorage.getItem("task");

    if (saved_todo_data){
      setData(JSON.parse(saved_todo_data))
    } else {
      localStorage.setItem("task", JSON.stringify([]));
    }
  },[]);

  const addNewTask = () => {
    if (input.trim() === "") return;
    const newTask = {
      "id": Date.now(),
      "text": input, 
      "completed": false,
      "dueDate": dueDate,
    };
    const updatedTodo = [...data, newTask];
    setData(updatedTodo);
    localStorage.setItem("task", JSON.stringify(updatedTodo));
    setInput("");
    setDueDate("");
  };

  const completeTask = (id) => {
    const updatedList = data.map((task) => {
      if (task.id === id){
        return {
          ...task,
          completed: !task.completed
        };
      }
      return task;
    });
    setData(updatedList);
    localStorage.setItem("task", JSON.stringify(updatedList));
  };

  const updateColor = (task, dueDate) => {
    const basicStyling = "font-VG text-xl border-3 border-black rounded-lg my-2 w-138 h-auto flex justify-between items-center pl-4 gap-4 p-3 shadow-[4px_4px_0px_0px_black] selection:bg-black selection:text-white"

    const daysLeft = getDaysLeft(dueDate);
    if (task.completed) {
      return "bg-green-300 "+basicStyling;
    }
    else if (!task.completed && daysLeft < 0) {
      return "bg-gray-500 text-white " + basicStyling; 
    }
    else if (!task.completed && daysLeft < 1){
      return "bg-red-500 text-white "+basicStyling
    }
    else if (!task.completed && daysLeft < 2){
      return "bg-orange-400 "+basicStyling
    }
    else {
      return "bg-white text-black-500 "+basicStyling
    } 
    // return task.completed ? "border-2 bg-green-300 w-100 flex text-gray-400 justify-between gap-4 p-2" 
    // : "border-2 bg-orange-300 w-100 flex justify-between gap-4 p-2";
  };

  const deleteTask = (id) => {
    const updatedData = data.filter((task) => task.id !== id);

    setData(updatedData)
    localStorage.setItem("task", JSON.stringify(updatedData))
  }

  const getDaysLeft = (dueDate) => {
    const today = Date.now();
    const due = new Date(dueDate);

    const difference = due-today;
    const daysLeft = difference / (1000 * 60 * 60 * 24);
    return daysLeft;
  }

  const handleKeyDown = (e) => {
    if (e.key == "Enter") {
      addNewTask();
    }
  }

  const filteredTasks = data.filter((task) => {
    if (filter === "completed"){
      return task.completed ;
    }
    if (filter === "pending"){
      return !task.completed;
    }
    if (filter === "urgent") {
      return (
        !task.completed && getDaysLeft(task.dueDate) < 1 && getDaysLeft(task.dueDate) > 0
      );
    }
    if (filter === "overdue") {
      return (
        !task.completed && getDaysLeft(task.dueDate) < 0
      );
    }
    return true;
  });


  return (
    <>
    <div className="bg-green-300 p-4 lg:p-12 w-full border-x-2 border-b-2 lg:border-y-2 lg:border-r-2 lg:border-l-0 flex  items-start ">
      <div className="bg-(--bg) border-3 w-full p-4 lg:p-8 lg:px-12 ">
        <div className="flex flex-col lg:flex-row gap-4 mb-8">

          <input value={input} type="text" placeholder="Add Task" autoCapitalize="sentences"
          className="border-3
          border-black
          rounded-lg
          bg-white 
          shadow-[4px_4px_0px_0px_black]
          p-2
          focus:outline-none"
          onChange={(e) => (setInput(e.target.value))}
          onKeyDown={handleKeyDown}
          />
          
          <div className="flex gap-4">
            <input type="date" value={dueDate}
            className="
            w-44
            px-3
            py-2
            bg-yellow-300
            border-3
            border-black
            rounded-lg
            font-bold
            shadow-[4px_4px_0px_0px_black]
            transition-all
            duration-150
            active:outline-none
            active:bg-yellow-200
            active:translate-x-1
            active:translate-y-1
            active:shadow-none
            "
            onChange={(e) => setDueDate(e.target.value)}
            />
            
            <Button onClick= {() => {addNewTask()}}>Add Task</Button>
          </div>


        </div>
        <Filter 
          filter={filter}
          setFilter={setFilter}
        />
        <Button
        onClick={() =>
        setView(
            view === "cards"
                ? "checklist"
                : "cards"
        )
        }>
        {view === "cards" ? "Checklist View" : "Card View"}
        </Button>


        <div>

          { filteredTasks.length > 0 ? 
          <div>
          {view === "cards" ? 
            (
            <ol >

              {filteredTasks.map((task, id) => (
                <li key={task.id} className="flex ">

                <Card className={updateColor(task, task.dueDate)}>
                  <p>{task.text}</p>
                  
                  <div className="flex gap-4">
                    <Button2 onClick={() => {completeTask(task.id)}}>{task.completed ? <i class="ri-check-line"></i> : <i class="ri-close-line"></i>}</Button2>
                    
                    <Button2 onClick={() => {deleteTask(task.id)}} ><i class="ri-delete-bin-5-line"></i></Button2>
                  </div>
                </Card>
                </li>
              ))}
            </ol>
            )
            :
          
          (
            <CheckList
            tasks={filteredTasks}
            completeTask={completeTask}
            getDaysLeft={getDaysLeft}
        />
          )
          }

          </div> 
          
          : <p className="opacity-80 mt-2  w-fit text-gray-700 cursor-pointer ">Nothing to see</p> }
          
        </div>
      </div>
    </div>
    </>

  )
}


export default Task;