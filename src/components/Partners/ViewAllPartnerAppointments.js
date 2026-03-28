import React from 'react';
import useAuth from '../../hooks/useAuth';

const ViewAllPartnerAppointments = () => {
  const { allBookings, user } = useAuth();
  const bookings = Array.isArray(allBookings) ? allBookings : [];
  
  // Filter bookings for this partner
  const partnerBookings = bookings.filter(booking => 
    booking.partner?.email === user?.email || booking.partner?.name === user?.name
  );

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

  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <div className="max-h-80 overflow-y-auto">
          <table className="min-w-full">
          <thead className="sticky top-0 bg-gradient-to-r from-purple-600 to-blue-600 text-white z-10">
              <tr>
                <th className="text-sm font-semibold text-left p-4 border-b border-white/20">Date</th>
                <th className="text-sm font-semibold text-left p-4 border-b border-white/20">Customer</th>
                <th className="text-sm font-semibold text-left p-4 border-b border-white/20">Email</th>
                <th className="text-sm font-semibold text-left p-4 border-b border-white/20">Service</th>
                <th className="text-sm font-semibold text-left p-4 border-b border-white/20">Slot</th>
                <th className="text-sm font-semibold text-left p-4 border-b border-white/20">Time</th>
              </tr>
            </thead>
            <tbody className="bg-white/5">
              {partnerBookings.length > 0 ? (
                partnerBookings.map((booking, index) => (
                  <tr 
                    key={booking._id} 
                    className={`border-b border-white/10 hover:bg-white/10 transition-all duration-200 ${
                      index % 2 === 0 ? 'bg-white/5' : 'bg-white/2'
                    }`}
                  >
                    <td className="text-sm text-purple-100 p-4">{formatDate(booking.date)}</td>
                    <td className="text-sm text-white p-4 font-semibold">{booking.name || 'N/A'}</td>
                    <td className="text-sm text-purple-100 p-4">{booking.email || 'N/A'}</td>
                    <td className="text-sm text-purple-100 p-4">{booking.service?.name || 'N/A'}</td>
                    <td className="text-sm text-blue-400 p-4 font-medium">{booking.slot?.label || 'N/A'}</td>
                    <td className="text-sm text-purple-200 p-4">
                      <span className="bg-white/10 px-2 py-1 rounded-lg border border-white/20">
                        {booking.slot?.startTime && booking.slot?.endTime 
                          ? `${formatTime(booking.slot.startTime)} - ${formatTime(booking.slot.endTime)}`
                          : 'N/A'
                        }
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center p-8 text-purple-300">
                    <div className="flex flex-col items-center">
                      <span className="text-4xl mb-2">📅</span>
                      <span>No appointments scheduled yet</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ViewAllPartnerAppointments;
