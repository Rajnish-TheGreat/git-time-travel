import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line } from 'recharts';

export const YearlyComparison = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
    >
      <h3 className="text-2xl font-bold text-white mb-6">
        📊 Year-over-Year Comparison
      </h3>
      
      {/* Commits by Year Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <defs>
            <linearGradient id="yearCommitGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.8}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis 
            dataKey="year" 
            stroke="rgba(255,255,255,0.6)"
            tick={{ fill: 'rgba(255,255,255,0.8)' }}
          />
          <YAxis 
            stroke="rgba(255,255,255,0.6)"
            tick={{ fill: 'rgba(255,255,255,0.8)' }}
          />
          <Tooltip 
            contentStyle={{ 
              background: 'rgba(0,0,0,0.8)', 
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '8px',
              color: 'white'
            }}
          />
          <Legend wrapperStyle={{ color: 'white' }} />
          <Bar dataKey="commits" fill="url(#yearCommitGradient)" name="Commits" />
          <Bar dataKey="authors" fill="#10b981" name="Active Contributors" />
        </BarChart>
      </ResponsiveContainer>

      {/* Growth Stats */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {data.slice(-3).map((year, index) => (
          <motion.div
            key={year.year}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/5 rounded-xl p-4"
          >
            <div className="text-white/60 text-sm mb-1">{year.year}</div>
            <div className="text-2xl font-bold text-white mb-2">
              {year.commits.toLocaleString()} commits
            </div>
            <div className="flex items-center gap-2">
              {year.growth !== 0 && (
                <>
                  {year.growth > 0 ? (
                    <span className="text-green-400 text-sm">
                      ↑ +{year.growth}%
                    </span>
                  ) : (
                    <span className="text-red-400 text-sm">
                      ↓ {year.growth}%
                    </span>
                  )}
                </>
              )}
              <span className="text-white/60 text-sm">
                {year.authors} contributors
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export const CodeFrequency = ({ data }) => {
  if (!data || !data.frequency) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
    >
      <h3 className="text-2xl font-bold text-white mb-6">
        ⚡ Code Frequency (Last 52 Weeks)
      </h3>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white/5 rounded-xl p-4">
          <div className="text-white/60 text-sm mb-1">Avg/Week</div>
          <div className="text-2xl font-bold text-white">{data.avgCommitsPerWeek}</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <div className="text-white/60 text-sm mb-1">Peak Week</div>
          <div className="text-2xl font-bold text-green-400">{data.maxCommitsWeek}</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <div className="text-white/60 text-sm mb-1">Slowest Week</div>
          <div className="text-2xl font-bold text-blue-400">{data.minCommitsWeek}</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <div className="text-white/60 text-sm mb-1">Active Weeks</div>
          <div className="text-2xl font-bold text-purple-400">{data.totalWeeks}</div>
        </div>
      </div>

      {/* Frequency Chart */}
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data.frequency}>
          <defs>
            <linearGradient id="frequencyGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis 
            dataKey="week" 
            stroke="rgba(255,255,255,0.6)"
            tick={{ fill: 'rgba(255,255,255,0.8)', fontSize: 10 }}
            interval="preserveStartEnd"
          />
          <YAxis 
            stroke="rgba(255,255,255,0.6)"
            tick={{ fill: 'rgba(255,255,255,0.8)' }}
          />
          <Tooltip 
            contentStyle={{ 
              background: 'rgba(0,0,0,0.8)', 
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '8px',
              color: 'white'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="commits" 
            stroke="#10b981" 
            strokeWidth={2}
            fill="url(#frequencyGradient)"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
};
