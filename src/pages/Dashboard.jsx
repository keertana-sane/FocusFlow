import StatsCard from "../components/StatsCard";
import TaskList from "../components/TaskList";

export default function Dashboard() {
  return (
    <>

      <div className="grid md:grid-cols-3 gap-6 mt-10">

        <StatsCard
          title="Today's Focus"
          value="03:25:18"
          color="text-blue-400"
        />

        <StatsCard
          title="Tasks"
          value="3"
          color="text-green-400"
        />

        <StatsCard
          title="Goal"
          value="41%"
          color="text-orange-400"
        />

      </div>

      <TaskList />

    </>
  );
}