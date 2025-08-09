
'use client';

import { useState } from 'react';
import { type TimeSlot } from '../page';

interface BookingModalProps {
  date: Date;
  timeSlot: TimeSlot;
  onConfirm: (data: {
    clientName: string;
    clientEmail: string;
    service: string;
    notes?: string;
  }) => void;
  onCancel: () => void;
}

export function BookingModal({ date, timeSlot, onConfirm, onCancel }: BookingModalProps) {
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    service: '',
    notes: '',
  });

  const services = [
    'Consultation (30 min)',
    'Strategy Session (60 min)',
    'Design Review (45 min)',
    'Technical Interview (90 min)',
    'Project Kickoff (60 min)',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.clientName && formData.clientEmail && formData.service) {
      onConfirm(formData);
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-text">Book Appointment</h2>
            <button
              onClick={onCancel}
              className="text-text-secondary hover:text-text p-1"
            >
              ✕
            </button>
          </div>

          <div className="bg-surface rounded-lg p-4 mb-6">
            <div className="text-sm text-text-secondary mb-1">Date & Time</div>
            <div className="font-semibold text-text">
              {formatDate(date)} at {timeSlot.time}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={formData.clientName}
                onChange={(e) => setFormData(prev => ({ ...prev, clientName: e.target.value }))}
                className="input-field"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={formData.clientEmail}
                onChange={(e) => setFormData(prev => ({ ...prev, clientEmail: e.target.value }))}
                className="input-field"
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Service *
              </label>
              <select
                required
                value={formData.service}
                onChange={(e) => setFormData(prev => ({ ...prev, service: e.target.value }))}
                className="input-field"
              >
                <option value="">Select a service</option>
                {services.map(service => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Additional Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                className="input-field resize-none"
                rows={3}
                placeholder="Any specific requirements or questions..."
              />
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onCancel}
                className="button-secondary flex-1"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="button-primary flex-1"
                disabled={!formData.clientName || !formData.clientEmail || !formData.service}
              >
                Book Appointment
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
