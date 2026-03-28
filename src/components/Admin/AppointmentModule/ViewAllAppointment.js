import React, { useState } from 'react';
import useAuth from '../../../hooks/useAuth';

const ViewAllAppointment = () => {
  const { allBookings } = useAuth();
  const [isLoading] = useState(false);
  const bookings = Array.isArray(allBookings) ? allBookings : [];

  const formatTime = (timeString) => {
    if (!timeString) return 'N/A';
    const [hours, minutes] = timeString.split(":");
    const formattedHours = hours % 12 || 12;
    const period = hours < 12 ? "AM" : "PM";
    return `${formattedHours}:${minutes} ${period}`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (isLoading) {
    return <div className="text-center py-4">Loading...</div>;
  }

  if (!bookings || bookings.length === 0) {
    return <div className="text-center py-4">No appointments found</div>;
  }

  return (
    <div className="overflow-auto my-3 max-h-[calc(100vh-200px)] p-1">
      <table className="min-w-full border relative text-sm">
        <thead className="bg-purple-800 text-white">
          <tr>
            <th className="px-3 py-2 text-left">#</th>
            <th className="px-3 py-2 text-left">Date</th>
            <th className="px-3 py-2 text-left">Customer Name</th>
            <th className="px-3 py-2 text-left">Customer Email</th>
            <th className="px-3 py-2 text-left">Partner</th>
            <th className="px-3 py-2 text-left">Service</th>
            <th className="px-3 py-2 text-left">Time</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking, index) => booking && (
            <tr key={booking._id} className="border-b hover:bg-gray-50">
              <td className="px-3 py-2">{index + 1}</td>
              <td className="px-3 py-2">{formatDate(booking.date)}</td>
              <td className="px-3 py-2">{booking.name || 'N/A'}</td>
              <td className="px-3 py-2">{booking.email || 'N/A'}</td>
              <td className="px-3 py-2">{booking.partner?.name || 'N/A'}</td>
              <td className="px-3 py-2">{booking.service?.name || 'N/A'}</td>
              <td className="text-sm text-gray-800 p-4">
                      <span className="bg-green-300 px-2 py-1 rounded-lg border border-white/20">
                        {formatTime(booking.slot.startTime)} - {formatTime(booking.slot.endTime)}
                      </span>
                    </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewAllAppointment;
