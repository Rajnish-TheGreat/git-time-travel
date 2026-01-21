import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { getFavoriteRepos, removeFavoriteRepo } from '../utils/exportUtils';

export const FavoritesPanel = ({ onSelectRepo, isOpen, onClose }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (isOpen) {
      setFavorites(getFavoriteRepos());
    }
  }, [isOpen]);

  const handleRemove = (repoFullName, e) => {
    e.stopPropagation();
    removeFavoriteRepo(repoFullName);
    setFavorites(getFavoriteRepos());
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-gradient-to-br from-purple-900/95 via-blue-900/95 to-pink-900/95 backdrop-blur-lg rounded-3xl p-8 max-w-3xl w-full max-h-[80vh] overflow-auto border border-white/20"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-white">
              ⭐ Favorite Repositories
            </h2>
            <button
              onClick={onClose}
              className="text-white/60 hover:text-white text-2xl w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-all"
            >
              ×
            </button>
          </div>

          {favorites.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📁</div>
              <p className="text-white/70 text-lg">
                No favorites yet. Save repositories to access them quickly!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {favorites.map((fav, index) => (
                <motion.div
                  key={fav.fullName}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white/10 hover:bg-white/15 rounded-xl p-4 cursor-pointer transition-all group"
                  onClick={() => {
                    onSelectRepo(fav.fullName);
                    onClose();
                  }}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-white font-semibold text-lg mb-1">
                        {fav.name}
                      </h3>
                      <p className="text-white/60 text-sm mb-2 line-clamp-2">
                        {fav.description || 'No description'}
                      </p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-yellow-400">
                          ⭐ {fav.stars?.toLocaleString() || 0}
                        </span>
                        <span className="text-white/50">
                          {new Date(fav.savedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={(e) => handleRemove(fav.fullName, e)}
                      className="text-white/40 hover:text-red-400 transition-all opacity-0 group-hover:opacity-100 ml-4"
                      title="Remove from favorites"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <div className="mt-6 text-center text-sm text-white/50">
            Click on a repository to load it
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
