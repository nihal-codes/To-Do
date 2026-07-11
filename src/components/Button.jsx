export default function Button ({children, onClick}) {
  return (
    <>
        <button onClick={onClick} 
        className="border-3
        border-black 
        bg-purple-300
        shrink-0 
        rounded-lg 
        text-md
        font-VG
        font-bold
        shadow-[4px_4px_0px_0px_black]
        px-2
        py-1
        transition-all duration-150
        active:translate-x-1
        active:translate-y-1
        active:shadow-none
        cursor-pointer
        
        ">
          {children}
        </button>
      
    </>
  )
}