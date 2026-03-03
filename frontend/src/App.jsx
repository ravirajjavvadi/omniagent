import { useState } from 'react'

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, name: 'Static Code Analysis', status: 'Completed', module: 'Coding' },
    { id: 2, name: 'SQL Injection Proofing', status: 'Running', module: 'Cyber' },
  ])

  return (
    <div className="flex h-screen w-screen bg-slate-900 text-slate-100 overflow-hidden font-sans">
      {/* Sidebar for Module Registry (Hrushikesh's Work) */}
      <aside className="w-64 bg-slate-800 border-r border-slate-700 flex flex-col p-4">
        <h1 className="text-xl font-bold mb-8 text-sky-400">OmniAgent OS</h1>
        <nav className="flex-1 space-y-2">
          {['Dashboard', 'Coding Engine', 'Cyber Intelligence', 'Resume Analysis', 'Business Insight'].map((item) => (
            <button key={item} className="w-full text-left p-3 rounded-lg hover:bg-slate-700 transition-colors">
              {item}
            </button>
          ))}
        </nav>
        <div className="mt-auto pt-4 border-t border-slate-700 text-xs text-slate-400">
          v1.0.0-offline
        </div>
      </aside>

      {/* Main Content Area (Dashoard & Reasoning Panel) */}
      <main className="flex-1 flex flex-col p-6 overflow-y-auto">
        <header className="mb-8 flex justify-between items-center">
          <h2 className="text-2xl font-semibold">Intelligence Dashboard</h2>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-sm font-medium">Core Active</span>
          </div>
        </header>

        {/* Intelligence Stats / Skill Growth Charts */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {['Tasks Processed', 'Active Modules', 'Uptime'].map((stat) => (
            <div key={stat} className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
              <h3 className="text-slate-400 text-sm font-medium">{stat}</h3>
              <p className="text-3xl font-bold mt-2">--</p>
            </div>
          ))}
        </section>

        {/* Reasoning and Logs Panel */}
        <section className="bg-slate-800 rounded-xl border border-slate-700 p-6 shadow-xl flex-1">
          <h3 className="text-lg font-medium mb-4">Activity Logs</h3>
          <div className="space-y-4 font-mono text-sm">
            {tasks.map(task => (
              <div key={task.id} className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-slate-700">
                <span>{task.name}</span>
                <span className={`px-2 py-1 rounded text-xs ${task.status === 'Completed' ? 'bg-green-500/10 text-green-400' : 'bg-sky-500/10 text-sky-400'}`}>
                  {task.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
