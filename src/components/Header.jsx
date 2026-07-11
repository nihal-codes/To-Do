import { Children } from "react"
import logo from "../assets/github.png"

export default function Header (children) {
  return (
    <>
        <div className="flex lg:flex-col bg-(--medium)  justify-between lg:justify-normal p-4 lg:p-10 gap-10 w-full lg:w-50 font-VG lg:sticky lg:left-0 shadow-lg lg:shadow-2xl">
          <div className="flex items-center lg:mb-6 select-none border-none lg:border-b-2">
            <i className="ri-todo-line text-3xl"></i>
            <p className="block text-xl lg:text-2xl ">To-Do</p>
          </div>

          <div className="flex lg:flex-col gap-6 text-lg ">
            <div className="flex gap-2">
              <i class="ri-dashboard-fill"></i>
              <a href="#" className="hidden lg:block transition-all duration-150 hover:scale-104">Overview</a>
            </div>

            <div className="flex gap-2">
              <i class="ri-calendar-todo-fill"></i>
              <a href="#" className="hidden lg:block transition-all duration-150 hover:scale-104">Calendar</a>
            </div>

            <div className="flex gap-2">
              <i class="ri-bar-chart-2-fill"></i>
              <a href="#" className="hidden lg:block transition-all duration-150 hover:scale-104">Statistics</a>
            </div>

            <div className="flex gap-2">
              <i class="ri-user-fill"></i>
              <a href="#" className="hidden lg:block transition-all duration-150 hover:scale-104">Profile</a>
            </div>

            <div className="flex gap-2">
              <i className="ri-settings-fill"></i>
              <a href="#" className="hidden lg:block transition-all duration-150 hover:scale-104">Settings</a>
            </div>
          </div>
        </div>
        
    </>
  )
}