import { useState } from "react";
import Header from "./components/Header";
import Task from "./components/Task"

const App = () => { 
  return (
    <>
      <div className="flex p-10">
        <Header />
        <Task />
      </div>
    </>
  )
}

export default App;