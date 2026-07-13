export default function StatsCard({
    title,
    value,
    color,
  }) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-blue-500 transition">
  
        <p className="text-zinc-400 text-sm mb-2">
          {title}
        </p>
  
        <h2
          className={`text-4xl font-bold ${color}`}
        >
          {value}
        </h2>
  
      </div>
    );
  }