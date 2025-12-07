"use client";

export default function Dashboard() {
  // Mock Data
  const recentProjects = [
    { name: "Alpha-Gen1", device: "NMOS-28nm", idlin: "1.2mA", idsat: "3.5mA", vgs: "0.8V", vds: "1.1V", measureFiles: 5, modelFiles: 2, status: "Complete" },
    { name: "Beta-FinFET", device: "PMOS-14nm", idlin: "0.9mA", idsat: "2.8mA", vgs: "0.7V", vds: "0.9V", measureFiles: 12, modelFiles: 3, status: "Processing" },
    { name: "Gamma-HV", device: "LDMOS-50V", idlin: "5.0mA", idsat: "12.0mA", vgs: "2.5V", vds: "5.0V", measureFiles: 8, modelFiles: 1, status: "Pending" },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans p-8">
      {/* Background */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-black bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>

      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Dashboard</h1>
        <p className="text-zinc-500 dark:text-zinc-400 mt-2">Overview of recent parameter extractions and model generations.</p>
      </header>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {[
          { label: "Active Projects", value: "12", color: "text-indigo-500" },
          { label: "Total Files Uploaded", value: "1,284", color: "text-purple-500" },
          { label: "Models Generated", value: "856", color: "text-pink-500" },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl shadow-sm">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{stat.label}</p>
            <p className={`text-4xl font-bold mt-2 ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Projects Table */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex justify-between items-center">
          <h2 className="text-lg font-semibold">Recent Activity</h2>
          <button className="text-sm font-medium text-indigo-500 hover:text-indigo-400">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 dark:text-zinc-400 font-medium">
              <tr>
                <th className="px-6 py-4">Project</th>
                <th className="px-6 py-4">Device</th>
                <th className="px-6 py-4">Parameters (Idlin / Idsat)</th>
                <th className="px-6 py-4">Bias (Vgs / Vds)</th>
                <th className="px-6 py-4">Files</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {recentProjects.map((project, idx) => (
                <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors">
                  <td className="px-6 py-4 font-medium">{project.name}</td>
                  <td className="px-6 py-4 text-zinc-500">{project.device}</td>
                  <td className="px-6 py-4 font-mono text-zinc-600 dark:text-zinc-300">
                    {project.idlin} / {project.idsat}
                  </td>
                  <td className="px-6 py-4 font-mono text-zinc-600 dark:text-zinc-300">
                    {project.vgs} / {project.vds}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2 text-xs">
                      <span className="px-2 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
                        Meas: {project.measureFiles}
                      </span>
                      <span className="px-2 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
                        Model: {project.modelFiles}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border
                                    ${project.status === 'Complete' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20' : ''}
                                    ${project.status === 'Processing' ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20' : ''}
                                    ${project.status === 'Pending' ? 'bg-zinc-100 text-zinc-700 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:border-zinc-700' : ''}
                                `}>
                      <span className={`w-1.5 h-1.5 rounded-full ${project.status === 'Complete' ? 'bg-emerald-500' :
                          project.status === 'Processing' ? 'bg-amber-500' : 'bg-zinc-400'
                        }`}></span>
                      {project.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
