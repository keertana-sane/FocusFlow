import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";

function App() {

  const hour = new Date().getHours();

  let greeting = "";

  if (hour >= 5 && hour < 12)
    greeting = "Good Morning ☀️";

  else if (hour >= 12 && hour < 17)
    greeting = "Good Afternoon 🌤️";

  else if (hour >= 17 && hour < 21)
    greeting = "Good Evening 🌇";

  else greeting = "Good Night 🌙";

  return (

    <div className="flex bg-zinc-950 text-white min-h-screen">

      <Sidebar />

      <main className="flex-1 p-10">

        <h1 className="text-5xl font-bold">

          {greeting}, Keertana 👋

        </h1>

        <p className="text-zinc-400 mt-2 text-lg">

          Stay focused. Stay consistent.

        </p>

        <Dashboard />

      </main>

    </div>

  );

}

export default App;