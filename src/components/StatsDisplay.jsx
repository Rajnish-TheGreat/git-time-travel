import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const COLORS = ['#8b5cf6', '#ec4899', '#3b82f6', '#10b981', '#f59e0b'];

export const StatsCards = ({ repo, stats, growth }) => {
  const cards = [
    { label: 'Total Commits', value: stats.totalCommits, emoji: '💻', color: 'from-purple-500 to-purple-700' },
    { label: 'Contributors', value: stats.totalContributors, emoji: '👥', color: 'from-pink-500 to-pink-700' },
    { label: 'Days Old', value: stats.daysOld, emoji: '📅', color: 'from-blue-500 to-blue-700' },
    { label: 'Stars', value: repo.stars, emoji: '⭐', color: 'from-yellow-500 to-yellow-700' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {cards.map((card, index) => (
        <motion.div
          key={card.label}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: index * 0.1, type: 'spring' }}
          className={`bg-gradient-to-br ${card.color} rounded-2xl p-6 text-white shadow-lg`}
        >
          <div className="text-4xl mb-2">{card.emoji}</div>
          <div className="text-3xl font-bold mb-1">{card.value.toLocaleString()}</div>
          <div className="text-sm opacity-90">{card.label}</div>
        </motion.div>
      ))}
    </div>
  );
};

export const LanguageBreakdown = ({ languages }) => {
  const data = languages.map((lang, index) => ({
    ...lang,
    fill: COLORS[index % COLORS.length],
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
    >
      <h3 className="text-2xl font-bold text-white mb-6">🔤 Languages</h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percentage }) => `${name} ${percentage}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="percentage"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                background: 'rgba(0,0,0,0.8)', 
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px',
                color: 'white'
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="space-y-3">
          {data.map((lang, index) => (
            <motion.div
              key={lang.name}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: lang.fill }}
                />
                <span className="text-white font-medium">{lang.name}</span>
              </div>
              <span className="text-white/80">{lang.percentage}%</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export const ContributorsList = ({ contributors }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
    >
      <h3 className="text-2xl font-bold text-white mb-6">👨‍💻 Top Contributors</h3>
      
      <div className="space-y-4">
        {contributors.map((contributor, index) => (
          <motion.div
            key={contributor.name}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 + index * 0.05 }}
            className="flex items-center gap-4 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all"
          >
            <img
              src={contributor.avatar}
              alt={contributor.name}
              className="w-12 h-12 rounded-full border-2 border-white/30"
            />
            <div className="flex-1">
              <div className="text-white font-medium">{contributor.name}</div>
              <div className="text-white/60 text-sm">{contributor.contributions} commits</div>
            </div>
            <div className="text-2xl font-bold text-white">#{index + 1}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export const HotFilesList = ({ hotFiles }) => {
  if (!hotFiles || hotFiles.length === 0) {
    return null;
  }

  const maxChanges = Math.max(...hotFiles.map(f => f.changes));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
    >
      <h3 className="text-2xl font-bold text-white mb-6">🔥 Hot Files</h3>
      
      <div className="space-y-3">
        {hotFiles.map((file, index) => (
          <motion.div
            key={file.file}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 + index * 0.05 }}
          >
            <div className="flex justify-between text-white/80 mb-2 text-sm">
              <span className="font-mono truncate">{file.file}</span>
              <span>{file.changes} changes</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(file.changes / maxChanges) * 100}%` }}
                transition={{ delay: 0.6 + index * 0.05, duration: 0.5 }}
                className="bg-gradient-to-r from-orange-500 to-red-500 h-full rounded-full"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
