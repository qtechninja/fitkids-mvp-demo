import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Dumbbell, Star, ChevronRight } from 'lucide-react';
import { api } from '../lib/api';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorState from '../components/ui/ErrorState';

const JAK_MESSAGES = [
  "Hey superstar! Ready to crush it today? 💪",
  "Every workout makes you stronger! Let's go! 🚀",
  "You showed up — that's already a WIN! 🌟",
  "Move your body, feel amazing! Let's do this! 🎉",
  "Champions train every day. You're a champion! 🏆",
];

const CATEGORY_COLORS = {
  Dance: 'bg-pink-50 text-pink-700 border-pink-200',
  Yoga: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Strength: 'bg-purple-50 text-purple-700 border-purple-200',
};

const DIFFICULTY_COLORS = {
  Easy: 'badge-success',
  Medium: 'badge-warning',
  Hard: 'badge-danger',
};

function StatCard({ icon, label, value, color }) {
  return (
    <div className="card card-body flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
    </div>
  );
}

function WeekCalendar({ weeklyActivity }) {
  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const sorted = [...weeklyActivity].reverse();

  return (
    <div className="flex gap-2 justify-center flex-wrap">
      {sorted.map(({ date, active }) => {
        const d = new Date(date + 'T12:00:00');
        const dayLabel = dayLabels[d.getDay()];
        const dayNum = d.getDate();
        return (
          <div key={date} className="flex flex-col items-center gap-1">
            <span className="text-xs text-gray-400">{dayLabel}</span>
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                active
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-400'
              }`}
            >
              {active ? '✓' : dayNum}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function HomePage() {
  const [summary, setSummary] = useState(null);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [jakMsg] = useState(() => JAK_MESSAGES[Math.floor(Math.random() * JAK_MESSAGES.length)]);

  useEffect(() => {
    Promise.all([api.get('/progress'), api.get('/activities')])
      .then(([prog, acts]) => {
        setSummary(prog.data);
        setActivities(acts.data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner message="Loading your dashboard..." />;
  if (error) return <ErrorState message={error} onRetry={() => window.location.reload()} />;

  const suggested = activities.find((a) => a.difficulty === 'Easy') || activities[0];

  return (
    <div className="space-y-8">
      {/* Jak Hero Banner */}
      <div className="card overflow-hidden">
        <div className="bg-gradient-to-br from-primary-600 to-primary-800 p-8 text-white">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative">
              <span className="text-8xl animate-bounce inline-block">🦸</span>
              <span className="absolute -top-1 -right-1 text-2xl animate-pulse">✨</span>
            </div>
            <div className="text-center sm:text-left">
              <h1 className="text-3xl font-bold mb-1">Hey there, Athlete!</h1>
              <p className="text-primary-200 text-lg mb-4">{jakMsg}</p>
              <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
                <Link to="/activities" className="btn-secondary">
                  Browse Workouts
                </Link>
                {suggested && (
                  <Link
                    to={`/workout/${suggested.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white/20 text-white font-medium text-sm rounded-lg hover:bg-white/30 transition-colors duration-150"
                  >
                    Quick Start <ChevronRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          icon={<Flame className="w-6 h-6 text-orange-600" />}
          label="Day Streak"
          value={summary.currentStreak}
          color="bg-orange-50"
        />
        <StatCard
          icon={<Dumbbell className="w-6 h-6 text-primary-600" />}
          label="Workouts Done"
          value={summary.totalWorkouts}
          color="bg-primary-50"
        />
        <StatCard
          icon={<Star className="w-6 h-6 text-amber-600" />}
          label="Total Points"
          value={summary.totalPoints}
          color="bg-amber-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Calendar */}
        <div className="card card-body">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">This Week</h2>
          <WeekCalendar weeklyActivity={summary.weeklyActivity} />
          <p className="text-xs text-gray-400 text-center mt-4">
            {summary.currentStreak > 0
              ? `🔥 ${summary.currentStreak}-day streak! Keep it going!`
              : 'Start your streak today!'}
          </p>
        </div>

        {/* Today's Suggestion */}
        {suggested && (
          <div className="card card-body">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Today's Pick</h2>
            <div className="flex items-start gap-4">
              <span className="text-5xl">{suggested.coverEmoji}</span>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 truncate">{suggested.name}</h3>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">{suggested.description}</p>
                <div className="flex items-center gap-2 mt-3 flex-wrap">
                  <span className={`badge border ${CATEGORY_COLORS[suggested.category]}`}>
                    {suggested.category}
                  </span>
                  <span className={`badge ${DIFFICULTY_COLORS[suggested.difficulty]}`}>
                    {suggested.difficulty}
                  </span>
                  <span className="text-xs text-gray-400">
                    {Math.round(suggested.durationSeconds / 60)} min
                  </span>
                </div>
                <Link
                  to={`/workout/${suggested.id}`}
                  className="btn-primary mt-4 w-full sm:w-auto"
                >
                  Start Workout
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Recent Activity */}
      {summary.records.length > 0 && (
        <div className="card card-body">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {summary.records.slice(0, 5).map((record) => (
              <div
                key={record.id}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
              >
                <span className="text-2xl">{record.coverEmoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 text-sm truncate">
                    {record.activityName}
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(record.completedAt).toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <span className="badge badge-success">+{record.pointsEarned} pts</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
