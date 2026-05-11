import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Play, Pause, ChevronRight, ChevronLeft, Home, Trophy } from 'lucide-react';
import { api } from '../lib/api';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorState from '../components/ui/ErrorState';
import { useToast } from '../context/ToastContext';

const DIFFICULTY_POINTS = { Easy: 50, Medium: 100, Hard: 150 };

function TimerRing({ timeLeft, totalTime }) {
  const pct = totalTime > 0 ? (timeLeft / totalTime) * 100 : 0;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className="relative w-36 h-36 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="#E5E7EB" strokeWidth="10" />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="#2563EB"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold text-gray-900">{timeLeft}</span>
        <span className="text-xs text-gray-400">sec</span>
      </div>
    </div>
  );
}

function CompletionScreen({ activity, pointsEarned, newAchievements }) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-12 gap-6 text-center">
      <div className="space-y-2">
        <div className="text-8xl animate-bounce">🎉</div>
        <h2 className="text-3xl font-bold text-gray-900">Amazing Work!</h2>
        <p className="text-gray-500">You completed {activity.name}</p>
      </div>

      <div className="card card-body bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200 w-full max-w-xs">
        <p className="text-sm text-amber-700 font-medium">Points Earned</p>
        <p className="text-5xl font-bold text-amber-600 mt-1">+{pointsEarned}</p>
      </div>

      {newAchievements.length > 0 && (
        <div className="w-full max-w-sm space-y-3">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 justify-center">
            <Trophy className="w-5 h-5 text-amber-500" />
            New Achievements!
          </h3>
          {newAchievements.map((a) => (
            <div
              key={a.id}
              className="card card-body flex flex-row items-center gap-3 bg-gradient-to-r from-amber-50 to-yellow-50 border-amber-200"
            >
              <span className="text-3xl">{a.iconEmoji}</span>
              <div className="text-left">
                <p className="font-semibold text-gray-900 text-sm">{a.name}</p>
                <p className="text-xs text-gray-500">{a.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-3 justify-center">
        <Link to="/" className="btn-secondary flex items-center gap-2">
          <Home className="w-4 h-4" />
          Dashboard
        </Link>
        <Link to="/activities" className="btn-primary">
          More Workouts
        </Link>
      </div>
    </div>
  );
}

export default function WorkoutPlayerPage() {
  const { id } = useParams();
  const { addToast } = useToast();

  const [activity, setActivity] = useState(null);
  const [steps, setSteps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [completionData, setCompletionData] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    Promise.all([api.get(`/activities/${id}`), api.get(`/activities/${id}/steps`)])
      .then(([actRes, stepsRes]) => {
        setActivity(actRes.data);
        setSteps(stepsRes.data);
        if (stepsRes.data.length > 0) {
          setTimeLeft(stepsRes.data[0].durationSeconds);
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const completeWorkout = useCallback(async () => {
    if (submitting) return;
    setSubmitting(true);
    setIsComplete(true);
    try {
      const res = await api.post('/progress/complete', { activityId: Number(id) });
      setCompletionData(res.data);
      if (res.data.newAchievements.length > 0) {
        res.data.newAchievements.forEach((a) =>
          addToast(`🏆 Achievement unlocked: ${a.name}!`, 'success')
        );
      }
    } catch {
      addToast('Could not save progress. Keep going anyway!', 'error');
      setCompletionData({ pointsEarned: DIFFICULTY_POINTS[activity?.difficulty] || 50, newAchievements: [] });
    } finally {
      setSubmitting(false);
    }
  }, [id, submitting, activity, addToast]);

  const handleNextStep = useCallback(() => {
    setCurrentStepIndex((prev) => {
      const next = prev + 1;
      if (next >= steps.length) {
        completeWorkout();
        return prev;
      }
      setTimeLeft(steps[next].durationSeconds);
      setIsRunning(true);
      return next;
    });
  }, [steps, completeWorkout]);

  const handlePrevStep = useCallback(() => {
    setCurrentStepIndex((prev) => {
      const next = Math.max(0, prev - 1);
      setTimeLeft(steps[next].durationSeconds);
      setIsRunning(false);
      return next;
    });
  }, [steps]);

  // Timer tick
  useEffect(() => {
    if (!isRunning || timeLeft === null || timeLeft <= 0) return;
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [isRunning, timeLeft]);

  // Auto-advance when timer hits 0
  useEffect(() => {
    if (isRunning && timeLeft === 0) {
      handleNextStep();
    }
  }, [timeLeft, isRunning, handleNextStep]);

  if (loading) return <LoadingSpinner message="Loading workout..." />;
  if (error) return <ErrorState message={error} onRetry={() => window.location.reload()} />;
  if (!activity || steps.length === 0)
    return <ErrorState message="Workout steps not found." />;

  if (isComplete && completionData) {
    return (
      <CompletionScreen
        activity={activity}
        pointsEarned={completionData.pointsEarned}
        newAchievements={completionData.newAchievements}
      />
    );
  }

  const currentStep = steps[currentStepIndex];
  const progress = ((currentStepIndex) / steps.length) * 100;

  return (
    <div className="max-w-xl mx-auto space-y-6">
      {/* Back link */}
      <Link
        to="/activities"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to Activities
      </Link>

      {/* Activity header */}
      <div className="flex items-center gap-3">
        <span className="text-4xl">{activity.coverEmoji}</span>
        <div>
          <h1 className="text-xl font-bold text-gray-900">{activity.name}</h1>
          <p className="text-sm text-gray-500">{activity.category} · {activity.difficulty}</p>
        </div>
      </div>

      {/* Progress bar */}
      <div>
        <div className="flex justify-between text-xs text-gray-400 mb-1">
          <span>Step {currentStepIndex + 1} of {steps.length}</span>
          <span>{Math.round(progress)}% complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Step card */}
      <div className="card card-body space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">{currentStep.instruction}</h2>
        </div>

        {/* Timer */}
        <TimerRing
          timeLeft={timeLeft ?? currentStep.durationSeconds}
          totalTime={currentStep.durationSeconds}
        />

        {/* Jak speech bubble */}
        <div className="bg-primary-50 border border-primary-100 rounded-xl p-4 flex items-start gap-3">
          <span className="text-3xl shrink-0 animate-bounce">🦸</span>
          <div>
            <p className="text-xs font-semibold text-primary-600 mb-0.5">Jak says:</p>
            <p className="text-sm text-primary-900">{currentStep.jakMessage}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between gap-3">
          <button
            onClick={handlePrevStep}
            disabled={currentStepIndex === 0}
            className="btn-secondary flex items-center gap-1.5 disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" />
            Prev
          </button>

          <button
            onClick={() => setIsRunning((r) => !r)}
            className={`btn-primary flex items-center gap-2 px-8 ${
              isRunning ? 'bg-amber-500 hover:bg-amber-600 focus:ring-amber-500' : ''
            }`}
          >
            {isRunning ? (
              <>
                <Pause className="w-4 h-4" /> Pause
              </>
            ) : (
              <>
                <Play className="w-4 h-4" /> {timeLeft === currentStep.durationSeconds ? 'Start' : 'Resume'}
              </>
            )}
          </button>

          <button
            onClick={handleNextStep}
            className="btn-secondary flex items-center gap-1.5"
          >
            {currentStepIndex === steps.length - 1 ? 'Finish' : 'Next'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Upcoming steps */}
      {currentStepIndex < steps.length - 1 && (
        <div className="card card-body">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
            Up Next
          </h3>
          <div className="space-y-2">
            {steps.slice(currentStepIndex + 1, currentStepIndex + 3).map((step, i) => (
              <div key={step.id} className="flex items-center gap-3 text-sm">
                <span className="w-5 h-5 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center text-xs shrink-0">
                  {currentStepIndex + i + 2}
                </span>
                <span className="text-gray-700 flex-1">{step.instruction}</span>
                <span className="text-xs text-gray-400 shrink-0">{step.durationSeconds}s</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
