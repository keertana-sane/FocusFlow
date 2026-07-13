import {
    LayoutDashboard,
    Calendar,
    BarChart3,
    BrainCircuit,
    Settings,
  } from "lucide-react";
  
  export default function Sidebar() {
    return (
      <aside className="w-64 h-screen bg-zinc-950 border-r border-zinc-800 flex flex-col p-6">
  
        <h1 className="text-3xl font-bold text-blue-400 mb-10">
          FocusFlow
        </h1>
  
        <nav className="space-y-3">
  
          <button className="flex items-center gap-3 w-full bg-blue-600 px-4 py-3 rounded-xl">
            <LayoutDashboard size={20}/>
            Dashboard
          </button>
  
          <button className="flex items-center gap-3 w-full hover:bg-zinc-900 px-4 py-3 rounded-xl transition">
            <Calendar size={20}/>
            Calendar
          </button>
  
          <button className="flex items-center gap-3 w-full hover:bg-zinc-900 px-4 py-3 rounded-xl transition">
            <BarChart3 size={20}/>
            Analytics
          </button>
  
          <button className="flex items-center gap-3 w-full hover:bg-zinc-900 px-4 py-3 rounded-xl transition">
            <BrainCircuit size={20}/>
            AI Coach
          </button>
  
        </nav>
  
        <div className="mt-auto">
  
          <button className="flex items-center gap-3 w-full hover:bg-zinc-900 px-4 py-3 rounded-xl transition">
            <Settings size={20}/>
            Settings
          </button>
  
        </div>
  
      </aside>
    );
  }