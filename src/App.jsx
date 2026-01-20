import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fetchCompleteRepoData } from './services/github';
import { processRepoData } from './utils/dataProcessor';
import { TimelineChart, ActivityHeatmap } from './components/Timeline';
import { StatsCards, LanguageBreakdown, ContributorsList, HotFilesList } from './components/StatsDisplay';

function App() {
  const [repoUrl, setRepoUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!repoUrl.trim()) return;

    setError('');
    setLoading(true);

    try {
      const rawData = await fetchCompleteRepoData(repoUrl);
      const processedData = processRepoData(rawData);
      setData(processedData);
    } catch (err) {
      setError(err.message || 'Failed to fetch repository data. Please check the URL and try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetView = () => {
    setData(null);
    setRepoUrl('');
    setError('');
  };

  if (data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-between items-center mb-8"
          >
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2">
                ⏰ {data.repo.name}
              </h1>
              <p className="text-white/70 text-lg">{data.repo.description || 'No description'}</p>
            </div>
            <button
              onClick={resetView}
              className="px-6 py-3 bg-white/20 backdrop-blur-lg text-white rounded-full font-semibold hover:bg-white/30 transition-all"
            >
              ← New Repo
            </button>
          </motion.div>

          {/* Stats Cards */}
          <StatsCards 
            repo={data.repo} 
            stats={data.stats} 
            growth={data.growth} 
          />

          {/* Timeline Chart */}
          <div className="mb-8">
            <TimelineChart data={data.timeline} />
          </div>

          {/* Activity Heatmaps */}
          <div className="mb-8">
            <ActivityHeatmap 
              dayActivity={data.dayActivity} 
              hourActivity={data.hourActivity} 
            />
          </div>

          {/* Languages and Contributors */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {data.languageData.length > 0 && (
              <LanguageBreakdown languages={data.languageData} />
            )}
            {data.topContributors.length > 0 && (
              <ContributorsList contributors={data.topContributors} />
            )}
          </div>

          {/* Hot Files */}
          {data.hotFiles && data.hotFiles.length > 0 && (
            <div className="mb-8">
              <HotFilesList hotFiles={data.hotFiles} />
            </div>
          )}

          {/* Growth Info */}
          {data.growth && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 text-white"
            >
              <h3 className="text-2xl font-bold mb-4">📊 Growth Metrics</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <div className="text-white/60 text-sm mb-1">First Commit</div>
                  <div className="text-xl font-semibold">{data.growth.firstCommitDate}</div>
                </div>
                <div>
                  <div className="text-white/60 text-sm mb-1">Last Commit</div>
                  <div className="text-xl font-semibold">{data.growth.lastCommitDate}</div>
                </div>
                <div>
                  <div className="text-white/60 text-sm mb-1">Avg. Commits/Day</div>
                  <div className="text-xl font-semibold">{data.growth.avgCommitsPerDay}</div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl w-full border border-white/20"
      >
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-8"
        >
          <h1 className="text-6xl font-extrabold text-white mb-4">
            ⏰ Git Time Travel
          </h1>
          <p className="text-xl text-white/80 mb-2">
            Watch any repository being built in fast-forward
          </p>
          <p className="text-white/60">
            Visualize commits, contributors, and code evolution over time
          </p>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="repoUrl" className="block text-sm font-semibold text-white mb-2">
              GitHub Repository URL or owner/repo
            </label>
            <input
              type="text"
              id="repoUrl"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              placeholder="facebook/react or https://github.com/facebook/react"
              className="w-full px-4 py-4 rounded-xl bg-white/10 border-2 border-white/20 text-white placeholder-white/40 focus:border-purple-400 focus:outline-none transition-colors text-lg"
              required
              disabled={loading}
            />
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-500/20 border-2 border-red-500/50 text-red-200 px-4 py-3 rounded-xl"
            >
              {error}
            </motion.div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-4 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-lg shadow-lg"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Loading Time Machine...
              </span>
            ) : (
              'Start Time Travel 🚀'
            )}
          </button>
        </form>

        <motion.div
          className="mt-8 text-center text-sm text-white/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="mb-2">Try these popular repos:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {['facebook/react', 'microsoft/vscode', 'vercel/next.js'].map(repo => (
              <button
                key={repo}
                onClick={() => setRepoUrl(repo)}
                className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-white/70 hover:text-white transition-all text-xs"
              >
                {repo}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mt-6 text-center text-xs text-white/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p>Made with ❤️ for Hack Club</p>
          <p className="mt-1">Uses GitHub public API • Up to 500 commits analyzed</p>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default App;
