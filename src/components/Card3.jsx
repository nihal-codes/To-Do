export default function Card3 ({bg, text, icon, value, name, border, p}) {
  return (
    <>
      <div className={`flex flex-col justify-center items-center ${border} border-gray-300 ${p}`}>
        <i className={`hidden lg:block ${icon} ${bg} ${text} p-2 text-2xl text-center h-12 w-12 rounded-full `}></i>
        <p className={`text-2xl font-bold ${text}`}>{value}</p>
        <p className="font-semibold text-sm" >{name}</p>
      </div>
    </>
  )
}