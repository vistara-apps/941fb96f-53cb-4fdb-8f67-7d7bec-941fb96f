
'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
  useNotification,
} from '@coinbase/onchainkit/minikit';
import { CalendarView } from './components/CalendarView';
import { BookingModal } from './components/BookingModal';
import { AppointmentList } from './components/AppointmentList';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';

export type TimeSlot = {
  id: string;
  time: string;
  available: boolean;
  booked?: boolean;
};

export type Appointment = {
  id: string;
  date: string;
  time: string;
  clientName: string;
  clientEmail: string;
  service: string;
  notes?: string;
  status: 'confirmed' | 'pending' | 'cancelled';
};

export default function BooklyLite() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();
  const sendNotification = useNotification();

  const [currentView, setCurrentView] = useState<'book' | 'appointments'>('book');
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<TimeSlot | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  // Initialize frame
  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  // Handle adding frame
  const handleAddFrame = useCallback(async () => {
    const result = await addFrame();
    if (result) {
      await sendNotification({
        title: 'Bookly Lite Added!',
        body: 'Start scheduling appointments with ease',
      });
    }
  }, [addFrame, sendNotification]);

  // Save frame button
  const saveFrameButton = useMemo(() => {
    if (context && !context.client.added) {
      return (
        <button
          onClick={handleAddFrame}
          className="text-sm font-medium text-primary hover:text-blue-600 transition-colors"
        >
          + Save App
        </button>
      );
    }
    return null;
  }, [context, handleAddFrame]);

  // Generate available time slots for a date
  const getTimeSlots = useCallback((date: Date): TimeSlot[] => {
    const slots: TimeSlot[] = [];
    const bookedSlots = appointments
      .filter(apt => {
        const aptDate = new Date(apt.date);
        return aptDate.toDateString() === date.toDateString() && apt.status !== 'cancelled';
      })
      .map(apt => apt.time);

    // Generate slots from 9 AM to 5 PM
    for (let hour = 9; hour < 17; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const isBooked = bookedSlots.includes(time);
        
        slots.push({
          id: `${date.toISOString().split('T')[0]}-${time}`,
          time,
          available: !isBooked,
          booked: isBooked,
        });
      }
    }

    return slots;
  }, [appointments]);

  // Handle time slot selection
  const handleTimeSlotSelect = useCallback((slot: TimeSlot) => {
    if (slot.available && !slot.booked) {
      setSelectedTimeSlot(slot);
      setShowBookingModal(true);
    }
  }, []);

  // Handle booking confirmation
  const handleBookingConfirm = useCallback(async (bookingData: {
    clientName: string;
    clientEmail: string;
    service: string;
    notes?: string;
  }) => {
    if (!selectedTimeSlot) return;

    const newAppointment: Appointment = {
      id: Date.now().toString(),
      date: selectedDate.toISOString().split('T')[0],
      time: selectedTimeSlot.time,
      clientName: bookingData.clientName,
      clientEmail: bookingData.clientEmail,
      service: bookingData.service,
      notes: bookingData.notes,
      status: 'confirmed',
    };

    setAppointments(prev => [...prev, newAppointment]);
    setShowBookingModal(false);
    setSelectedTimeSlot(null);

    // Send notification
    await sendNotification({
      title: 'Appointment Booked!',
      body: `${bookingData.service} scheduled for ${selectedDate.toLocaleDateString()} at ${selectedTimeSlot.time}`,
    });
  }, [selectedTimeSlot, selectedDate, sendNotification]);

  // Cancel appointment
  const handleCancelAppointment = useCallback(async (appointmentId: string) => {
    setAppointments(prev =>
      prev.map(apt =>
        apt.id === appointmentId ? { ...apt, status: 'cancelled' as const } : apt
      )
    );

    await sendNotification({
      title: 'Appointment Cancelled',
      body: 'Your appointment has been cancelled successfully',
    });
  }, [sendNotification]);

  return (
    <div className="min-h-screen bg-surface">
      <Header 
        saveFrameButton={saveFrameButton}
        openUrl={openUrl}
      />
      
      <Navigation 
        currentView={currentView}
        onViewChange={setCurrentView}
      />

      <main className="container mx-auto px-4 py-6 max-w-4xl">
        {currentView === 'book' ? (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-text mb-2">Book an Appointment</h2>
              <p className="text-text-secondary">Select a date and time that works for you</p>
            </div>

            <CalendarView
              selectedDate={selectedDate}
              onDateSelect={setSelectedDate}
              timeSlots={getTimeSlots(selectedDate)}
              onTimeSlotSelect={handleTimeSlotSelect}
              selectedTimeSlot={selectedTimeSlot}
            />
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-text mb-2">Your Appointments</h2>
              <p className="text-text-secondary">Manage your scheduled appointments</p>
            </div>

            <AppointmentList
              appointments={appointments}
              onCancelAppointment={handleCancelAppointment}
            />
          </div>
        )}
      </main>

      {showBookingModal && selectedTimeSlot && (
        <BookingModal
          date={selectedDate}
          timeSlot={selectedTimeSlot}
          onConfirm={handleBookingConfirm}
          onCancel={() => {
            setShowBookingModal(false);
            setSelectedTimeSlot(null);
          }}
        />
      )}
    </div>
  );
}
