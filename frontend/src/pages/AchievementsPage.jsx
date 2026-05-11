import { useState, useEffect } from 'react';
import { Lock, Star } from 'lucide-react';
import { api } from '../lib/api';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorState from '../components/ui/ErrorState';
import EmptyState from '../components/ui/EmptyState';

function AchievementCard({ achievement }) {
  const unlocked = !!achievement.unlockedAt;

  return (
    <div
      className={`card card-body flex flex-col items-center text-center gap-3 transition-all duration-200 ${
        unlocked
          ? 'bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200 hover:shadow-md'
          : 'opacity-60 grayscale'
      }`}
    >
      <div
        className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl ${
          unlocked ? 'bg-amber-100 shadow-sm' : 'bg-gray-100'
        }`}
      >
        {unlocked ? achievement.iconEmoji : <Lock className="w-8 h-8 text-gray-400" />}
      </div>
      <div>
        <h3
          className={`font-bold text-base ${
            unlocked ? 'text-gray-900' : 'text-gray-500'
          }`}
        >
          {achievement.name}
        </h3>
        <p className="text-xs text-gray-500 mt-1">{achievement.description}</p>
      </div>
      {unlocked ? (
        <div className="mt-auto">
          <span className="badge badge-warning">
            Unlocked {new Date(achievement.unlockedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        </div>
      ) : (
        <div className="mt-auto">
          <span className="badge bg-gray-100 text-gray-400">Locked</span>
        </div>
      )}
    </div>
  );
}

export default function AchievementsPage() {
  const [achievements, setAchievements] = useState([]);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([api.get('/achievements'), api.get('/progress')])
      .then(([achRes, progRes]) => {
        setAchievements(achRes.data);
        setProgress(progRes.data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner message="Loading achievements..." />;
  if (error) return <ErrorState message={error} onRetry={() => window.location.reload()} />;

  const unlocked = achievements.filter((a) => a.unlockedAt);
  const locked = achievements.filter((a) => !a.unlockedAt);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Achievements</h1>
        <p className="text-gray-500 mt-1">Earn trophies by completing workouts and building streaks!</p>
      </div>

      {/* Stats */}
      {progress && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Badges Earned', value: unlocked.length, emoji: '🏅' },
            { label: 'Total Workouts', value: progress.totalWorkouts, emoji: '🏃' },
            { label: 'Total Points', value: progress.totalPoints, emoji: '⭐' },
            { label: 'Day Streak', value: progress.currentStreak, emoji: '🔥' },
          ].map(({ label, value, emoji }) => (
            <div key={label} className="card card-body text-center py-4">
              <span className="text-2xl">{emoji}</span>
              <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
              <p className="text-xs text-gray-500">{label}</p>
            </div>
          ))}
        </div>
      )}

      {achievements.length === 0 ? (
        <EmptyState
          emoji="🏆"
          title="No achievements yet"
          message="Complete workouts to unlock badges!"
        />
      ) : (
        <div className="space-y-6">
          {unlocked.length > 0 && (
            <div>
              <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900 mb-4">
                <Star className="w-5 h-5 text-amber-500" />
                Earned ({unlocked.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {unlocked.map((a) => (
                  <AchievementCard key={a.id} achievement={a} />
                ))}
              </div>
            </div>
          )}

          {locked.length > 0 && (
            <div>
              <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-500 mb-4">
                <Lock className="w-5 h-5" />
                Still to Unlock ({locked.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {locked.map((a) => (
                  <AchievementCard key={a.id} achievement={a} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
