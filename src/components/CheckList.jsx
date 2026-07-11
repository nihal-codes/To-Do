import Card from "./Card";

export default function Checklist({
  tasks,
  completeTask,
  getDaysLeft,
}) {

  const getTaskStyle = (task) => {
    const isExpired = getDaysLeft(task.dueDate) < 0;

    if (task.completed || isExpired) {
      return `
        bg-gray-300
        text-gray-600
        line-through
        border-3
        border-black
        rounded-lg
        w-full
        lg:w-[75%]
        p-3
        shadow-[4px_4px_0px_0px_black]
      `;
    }

    return `
      bg-white
      text-black
      border-3
      w-full
      lg:w-[75%]
      border-black
      rounded-lg
      p-3
      shadow-[4px_4px_0px_0px_black]
    `;
  };

  return (
    <div className="mt-5">
      <ol className="space-y-3">

        {tasks.map((task) => (

          <li key={task.id}>

            <Card className={getTaskStyle(task)}>

              <div className="flex justify-between items-center">

                <div className="flex items-center gap-4">

                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => completeTask(task.id)}
                    className="
                      w-5
                      h-5
                      accent-green-600
                      cursor-pointer
                    "
                  />

                  <div>

                    <p className="font-VG text-lg">
                      {task.text}
                    </p>

                    <p className="text-sm opacity-70">
                      Due : {task.dueDate}
                    </p>

                  </div>

                </div>

              </div>

            </Card>

          </li>

        ))}

      </ol>
    </div>
  );
}