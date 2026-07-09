import { Children } from "react"
import logo from "../assets/github.png"

export default function Header (children) {
  return (
    <>
        <div className="flex flex-col p-10 gap-10 w-50  font-VG sticky left-0 bg-green-300 border-y-2 border-l-2 ">
          <div className="flex items-center mb-6 select-none border-b-2">
            <i className="ri-todo-line text-3xl"></i>
            <p className="text-2xl ">To-Do</p>
          </div>

          <div className="flex flex-col gap-6 text-lg ">
            <a href="#" className="flex gap-3 border-b-2 transition-all duration-150 hover:scale-104"><i className="ri-home-9-fill"></i> Home</a>
            <a href="#" className="flex gap-3 border-b-2 transition-all duration-150 hover:scale-104"><i className="ri-user-fill"></i> Profile</a>
            <a href="#" className="flex gap-3 border-b-2 transition-all duration-150 hover:scale-104"><i className="ri-info-card-fill"></i> About Us</a>
            <a href="#" className="flex gap-3 border-b-2 transition-all duration-150 hover:scale-104"><i className="ri-settings-fill"></i> Settings</a>
          </div>
        </div>
        
    </>
  )
}