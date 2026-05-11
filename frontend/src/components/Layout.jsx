import { NavLink } from 'react-router-dom';
import { Home, Dumbbell, Trophy } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Dashboard', icon: Home, end: true },
  { to: '/activities', label: 'Activities', icon: Dumbbell },
  { to: '/achievements', label: 'Achievements', icon: Trophy },
];

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏃</span>
              <span className="text-lg font-bold text-gray-900">FitKids</span>
              <span className="hidden sm:inline-block badge badge-primary ml-1">with Jak</span>
            </div>
            <div className="flex items-center gap-1">
              {navLinks.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'bg-primary-50 text-primary-700'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{label}</span>
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </nav>
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>
      <footer className="bg-white border-t border-gray-200 py-4">
        <p className="text-center text-xs text-gray-400">
          FitKids — Keep moving, keep growing! 🌟
        </p>
      </footer>
    </div>
  );
}
