import { useState } from "react";
import Header from "./components/Header";
import Task from "./components/Task"

const App = () => { 
  return (
    <>
      <div className="flex flex-col lg:flex-row p-3 lg:p-10 bg-gray-100 min-w-screen min-h-screen">
        <Header />
        <Task />
      </div>
    </>
  )
}

export default App;