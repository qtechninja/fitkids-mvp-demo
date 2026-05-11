import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ChevronRight } from 'lucide-react';
import { api } from '../lib/api';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorState from '../components/ui/ErrorState';
import EmptyState from '../components/ui/EmptyState';

const CATEGORIES = ['All', 'Dance', 'Yoga', 'Strength'];

const CATEGORY_STYLES = {
  Dance: {
    bg: 'bg-pink-50',
    border: 'border-pink-200',
    badge: 'bg-pink-100 text-pink-700',
    headerBg: 'bg-gradient-to-br from-pink-400 to-pink-600',
  },
  Yoga: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    badge: 'bg-emerald-100 text-emerald-700',
    headerBg: 'bg-gradient-to-br from-emerald-400 to-emerald-600',
  },
  Strength: {
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    badge: 'bg-purple-100 text-purple-700',
    headerBg: 'bg-gradient-to-br from-purple-400 to-purple-600',
  },
};

const DIFFICULTY_BADGE = {
  Easy: 'badge-success',
  Medium: 'badge-warning',
  Hard: 'badge-danger',
};

function ActivityCard({ activity }) {
  const style = CATEGORY_STYLES[activity.category] || {};
  const minutes = Math.round(activity.durationSeconds / 60);

  return (
    <Link
      to={`/workout/${activity.id}`}
      className={`card border ${style.border || 'border-gray-200'} hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 group flex flex-col`}
    >
      <div className={`${style.headerBg || 'bg-gradient-to-br from-gray-400 to-gray-600'} p-6 flex items-center justify-center rounded-t-xl`}>
        <span className="text-6xl">{activity.coverEmoji}</span>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
          {activity.name}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2 flex-1">{activity.description}</p>
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`badge ${style.badge || ''}`}>{activity.category}</span>
            <span className={`badge ${DIFFICULTY_BADGE[activity.difficulty]}`}>
              {activity.difficulty}
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-400 shrink-0">
            <Clock className="w-3.5 h-3.5" />
            <span>{minutes} min</span>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1 text-sm font-medium text-primary-600 group-hover:gap-2 transition-all">
          Start workout <ChevronRight className="w-4 h-4" />
        </div>
      </div>
    </Link>
  );
}

export default function ActivitiesPage() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    api
      .get('/activities')
      .then((res) => setActivities(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner message="Loading activities..." />;
  if (error) return <ErrorState message={error} onRetry={() => window.location.reload()} />;

  const filtered =
    activeCategory === 'All'
      ? activities
      : activities.filter((a) => a.category === activeCategory);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Activities</h1>
        <p className="text-gray-500 mt-1">Choose a workout and get moving with Jak!</p>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-150 ${
              activeCategory === cat
                ? 'bg-primary-600 text-white shadow-sm'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {cat === 'Dance' && '💃 '}
            {cat === 'Yoga' && '🧘 '}
            {cat === 'Strength' && '💪 '}
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          emoji="🔍"
          title="No activities found"
          message="Try selecting a different category"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      )}
    </div>
  );
}
