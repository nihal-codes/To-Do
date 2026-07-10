import { Children } from "react"
import logo from "../assets/github.png"

export default function Header (children) {
  return (
    <>
        <div className="flex lg:flex-col justify-between lg:justify-normal p-10 gap-10 w-full lg:w-50 font-VG lg:sticky lg:left-0 bg-green-300 border-t-2 border-x-2 lg:border-y-2 lg:border-l-2 lg:border-r-0">
          <div className="flex items-center mb-6 select-none border-none lg:border-b-2">
            <i className="ri-todo-line text-3xl"></i>
            <p className="hidden lg:block text-2xl ">To-Do</p>
          </div>

          <div className="flex lg:flex-col gap-6 text-lg ">
            <div className="flex gap-2">
              <i className="ri-home-9-fill"></i>
              <a href="#" className="hidden lg:block border-b-2 transition-all duration-150 hover:scale-104">Home</a>
            </div>

            <div className="flex gap-2">
              <i className="ri-user-fill"></i>
              <a href="#" className="hidden lg:block border-b-2 transition-all duration-150 hover:scale-104">Profile</a>
            </div>

            <div className="flex gap-2">
              <i className="ri-info-card-fill"></i>
              <a href="#" className="hidden lg:block border-b-2 transition-all duration-150 hover:scale-104">About Us</a>
            </div>

            <div className="flex gap-2">
              <i className="ri-settings-fill"></i>
              <a href="#" className="hidden lg:block border-b-2 transition-all duration-150 hover:scale-104">Settings</a>
            </div>
          </div>
        </div>
        
    </>
  )
}