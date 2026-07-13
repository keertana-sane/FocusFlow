import TaskCard from "./TaskCard";

const demoTasks = [
  {
    id: 1,
    name: "DSA Practice",
    category: "Study",
    time: "01:42:18",
    running: true,
  },
  {
    id: 2,
    name: "Gym",
    category: "Fitness",
    time: "00:48:25",
    running: false,
  },
  {
    id: 3,
    name: "Read Research Paper",
    category: "Research",
    time: "00:30:15",
    running: false,
  },
];

export default function TaskList() {
  return (
    <div className="mt-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Today's Tasks</h2>

        <button className="bg-blue-600 hover:bg-blue-500 px-5 py-3 rounded-xl font-semibold transition">
          + New Task
        </button>
      </div>

      <div className="space-y-5">
        {demoTasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}