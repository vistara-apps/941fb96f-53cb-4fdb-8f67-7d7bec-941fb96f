
'use client';

import { type Appointment } from '../page';

interface AppointmentListProps {
  appointments: Appointment[];
  onCancelAppointment: (appointmentId: string) => void;
}

export function AppointmentList({ appointments, onCancelAppointment }: AppointmentListProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-success text-white';
      case 'pending':
        return 'bg-warning text-white';
      case 'cancelled':
        return 'bg-error text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const sortedAppointments = [...appointments].sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time}`);
    const dateB = new Date(`${b.date}T${b.time}`);
    return dateA.getTime() - dateB.getTime();
  });

  const upcomingAppointments = sortedAppointments.filter(apt => {
    const aptDate = new Date(`${apt.date}T${apt.time}`);
    return aptDate >= new Date() && apt.status !== 'cancelled';
  });

  const pastAppointments = sortedAppointments.filter(apt => {
    const aptDate = new Date(`${apt.date}T${apt.time}`);
    return aptDate < new Date() || apt.status === 'cancelled';
  });

  if (appointments.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 card-shadow text-center">
        <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">📅</span>
        </div>
        <h3 className="text-lg font-semibold text-text mb-2">No Appointments Yet</h3>
        <p className="text-text-secondary">
          Your scheduled appointments will appear here. Book your first appointment to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Upcoming Appointments */}
      {upcomingAppointments.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-text mb-4">Upcoming Appointments</h3>
          <div className="space-y-3">
            {upcomingAppointments.map(appointment => (
              <div key={appointment.id} className="bg-white rounded-xl p-6 card-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-text">{appointment.service}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                          {appointment.status}
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <span className="text-text-secondary">📅</span>
                        <span className="text-text">{formatDate(appointment.date)} at {appointment.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-text-secondary">👤</span>
                        <span className="text-text">{appointment.clientName}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-text-secondary">✉️</span>
                        <span className="text-text">{appointment.clientEmail}</span>
                      </div>
                      {appointment.notes && (
                        <div className="flex items-start space-x-2">
                          <span className="text-text-secondary">📝</span>
                          <span className="text-text-secondary">{appointment.notes}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {appointment.status !== 'cancelled' && (
                    <button
                      onClick={() => onCancelAppointment(appointment.id)}
                      className="text-error hover:bg-red-50 px-3 py-1 rounded-lg text-sm font-medium transition-colors"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Past Appointments */}
      {pastAppointments.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-text mb-4">Past Appointments</h3>
          <div className="space-y-3">
            {pastAppointments.map(appointment => (
              <div key={appointment.id} className="bg-white rounded-xl p-6 card-shadow opacity-75">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <span className="font-semibold text-text">{appointment.service}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                        {appointment.status}
                      </span>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <span className="text-text-secondary">📅</span>
                        <span className="text-text-secondary">{formatDate(appointment.date)} at {appointment.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-text-secondary">👤</span>
                        <span className="text-text-secondary">{appointment.clientName}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
