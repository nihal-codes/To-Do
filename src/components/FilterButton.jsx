export default function FilterButton ({children, onClick}) {
  return (
    <>
        <button onClick={onClick} 
        className="border-2
        border-black 
        rounded-lg 
        text-md
        font-bold
        bg-white
        text-black
        shadow-[2px_2px_0px_0px_black]
        px-2
        py-1 
        transition-all duration-150
        active:translate-x-0.5
        active:translate-y-0.5
        active:shadow-none
        focus:bg-cyan-300
        cursor-pointer
        
        ">
          {children}
        </button>
      
    </>
  )
}