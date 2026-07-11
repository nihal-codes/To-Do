import { useEffect, useState } from "react";
import Card from "./Card";
import Button from "./Button";
import Button2 from "./Button2";
import 'remixicon/fonts/remixicon.css';
import Filter from "./Filter";
import CheckList from "./CheckList";
import Card3 from "./Card3";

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
    const basicStyling = "font-VG text-xl border-3 border-black rounded-lg my-2 w-full lg:w-[75%] h-auto flex justify-between items-center pl-4 gap-4 p-2 lg:p-3 shadow-[4px_4px_0px_0px_black] selection:bg-black selection:text-white"

    const daysLeft = getDaysLeft(dueDate);
    if (task.completed) {
      return "bg-green-300  "+basicStyling;
    }
    else if (!task.completed && daysLeft < 0) {
      return "bg-gray-400 " + basicStyling; 
    }
    else if (!task.completed && daysLeft < 1){
      return " bg-red-400 text-black "+basicStyling
    }
    else if (!task.completed && daysLeft < 2){
      return "bg-orange-300 "+basicStyling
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
      return task.completed;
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
 
  const getPriority = (task) => {
  if (task.completed) return 5;

  const daysLeft = getDaysLeft(task.dueDate);

  if (daysLeft < 0) return 4;      // overdue
  if (daysLeft < 1) return 1;      // today
  if (daysLeft < 2) return 2;      // tomorrow

  return 3;                        // future
};

const sortedTasks = [...filteredTasks].sort((a, b) => {
  const priorityDiff = getPriority(a) - getPriority(b);

  if (priorityDiff !== 0) return priorityDiff;

  // Same priority? Sort by due date.
  return new Date(a.dueDate) - new Date(b.dueDate);
});

  const completedTasks = (data.filter(task => task.completed))

  const pendingTasks = (data.filter(task => !task.completed))

  const overdueTasks = (data.filter(task => !task.completed && getDaysLeft(task.dueDate) < 0))

  const allTasks = data.length

  return (
    <>
    <div className=" w-full flex bg-linear-to-b from-(--bg) via-(--bg) to-white items-start ">
      <div className="w-full p-4 lg:p-12  ">
        <div className="flex justify-between rounded gap-4 mb-8">
          <div className="flex flex-col w-full lg:w-[50%] gap-4 border-2 bg-white rounded-lg shadow-[4px_4px_0px_0px_black] p-4 ">
            <input value={input} type="text" placeholder="What needs to be done" autoCapitalize="sentences"
            className="border-3
            border-black
            rounded-lg
            bg-(--bg)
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
              bg-(--btn)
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

          <div className="hidden lg:flex items-center bg-white justify-center border-2 w-[45%] shadow-[4px_4px_0px_0px_black] rounded px-4 py-2 gap-10">
            <Card3 
            bg={"bg-blue-200"} 
            text={"text-blue-900"} 
            icon={"ri-list-check"} 
            value={allTasks} 
            name={"All Tasks"}
            border={"border-r"} p={"pr-8"}
            />
            
            <Card3 
            bg={"bg-orange-200"} 
            text={"text-orange-600"} 
            icon={"ri-time-line"} 
            value={pendingTasks.length} 
            name={"Pending"}
            border={"border-r"} p={"pr-8"}
            />

            <Card3 
            bg={"bg-green-200"} 
            text={"text-green-700"} 
            icon={"ri-checkbox-circle-line"} 
            value={completedTasks.length} 
            name={"Complete"}
            border={"border-r"} p={"pr-8"}
            />
            <Card3 
            bg={"bg-red-200"} 
            text={"text-red-700"} 
            icon={"ri-calendar-close-fill"} 
            value={overdueTasks.length} 
            name={"Overdue"}
            border={"border-none"} p={"pr-0"}
            />
          </div>


        </div>
        <div className="flex gap-10 lg:gap-28 mb-4 lg:mb-10 ">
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
          {view === "cards" ? "Card View" : "CheckList"}
          </Button>
        </div>


        <div>

          { filteredTasks.length > 0 ? 
          <div>
          {view === "cards" ? 
            (
            <ol >

              {sortedTasks.map((task, id) => (
                <li key={task.id} className="flex ">

                <Card className={updateColor(task, task.dueDate)}>
                  <p>{task.text}</p>
                  
                  <div className="flex gap-4">
                    <Button2 onClick={() => {completeTask(task.id)}}>{task.completed ? <i className="ri-check-line "></i> : <i className="ri-close-line "></i>}</Button2>
                    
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
        
        <div className="flex fixed bottom-4 right-4 left-4 lg:hidden items-center bg-white mt-8 justify-center border-2 shadow-[4px_4px_0px_0px_black] rounded-lg py-2 gap-6">
            <Card3 
            bg={"bg-blue-200"} 
            text={"text-blue-900"} 
            icon={"ri-list-check"} 
            value={allTasks} 
            name={"All Tasks"}
            border={"border-r"} p={"pr-4"}
            />
            
            <Card3 
            bg={"bg-orange-200"} 
            text={"text-orange-600"} 
            icon={"ri-time-line"} 
            value={pendingTasks.length} 
            name={"Pending"}
            border={"border-r"} p={"pr-4"}
            />

            <Card3 
            bg={"bg-green-200"} 
            text={"text-green-700"} 
            icon={"ri-checkbox-circle-line"} 
            value={completedTasks.length} 
            name={"Complete"}
            border={"border-r"} p={"pr-4"}
            />
            <Card3 
            bg={"bg-red-200"} 
            text={"text-red-700"} 
            icon={"ri-calendar-close-fill"} 
            value={overdueTasks.length} 
            name={"Overdue"}
            border={"border-none"} p={"pr-0"}
            />
        </div>

      </div>
    </div>

    </>

  )
}


export default Task;