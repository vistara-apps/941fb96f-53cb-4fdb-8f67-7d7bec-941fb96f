
'use client';

interface NavigationProps {
  currentView: 'book' | 'appointments';
  onViewChange: (view: 'book' | 'appointments') => void;
}

export function Navigation({ currentView, onViewChange }: NavigationProps) {
  return (
    <nav className="bg-white border-b border-border">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex">
          <button
            onClick={() => onViewChange('book')}
            className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${
              currentView === 'book'
                ? 'border-primary text-primary'
                : 'border-transparent text-text-secondary hover:text-text'
            }`}
          >
            Book Appointment
          </button>
          <button
            onClick={() => onViewChange('appointments')}
            className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${
              currentView === 'appointments'
                ? 'border-primary text-primary'
                : 'border-transparent text-text-secondary hover:text-text'
            }`}
          >
            My Appointments
          </button>
        </div>
      </div>
    </nav>
  );
}
