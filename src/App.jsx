import { useState } from "react";
import Header from "./components/Header";
import Task from "./components/Task"

const App = () => { 
  return (
    <>
      <div className="flex p-10 bg-gray-100 min-h-screen">
        <Header />
        <Task />
      </div>
    </>
  )
}

export default App;