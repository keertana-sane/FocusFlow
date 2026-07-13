import {
  Play,
  Square,
  Trash2,
} from "lucide-react";

export default function TaskCard({ task }) {

  const badge = {
    Study: "bg-blue-500",
    Fitness: "bg-green-500",
    Research: "bg-purple-500",
    Work: "bg-orange-500",
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-blue-500 transition">

      <div className="flex justify-between">

        <div>

          <h2 className="text-2xl font-semibold">
            {task.name}
          </h2>

          <span
            className={`${badge[task.category]} px-3 py-1 rounded-full text-sm mt-2 inline-block`}
          >
            {task.category}
          </span>

        </div>

        <button className="text-red-400 hover:text-red-300">
          <Trash2 />
        </button>

      </div>

      <div className="text-center my-8">

        <h1 className="text-5xl font-bold tracking-wider text-blue-400">
          {task.time}
        </h1>

      </div>

      <div className="flex justify-center gap-4">

        {!task.running ? (

          <button className="flex items-center gap-2 bg-green-600 hover:bg-green-500 px-6 py-3 rounded-xl">

            <Play size={18}/>

            Start

          </button>

        ) : (

          <button className="flex items-center gap-2 bg-red-600 hover:bg-red-500 px-6 py-3 rounded-xl">

            <Square size={18}/>

            Stop

          </button>

        )}

      </div>

    </div>
  );
}