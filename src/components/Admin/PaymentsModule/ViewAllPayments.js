import React, { useState } from 'react';
import useAuth from '../../../hooks/useAuth';

const ViewAllPayments = () => {
  const { allBookings } = useAuth();
  const [isLoading] = useState(false);
  const bookings = Array.isArray(allBookings) ? allBookings : [];

  const formatCurrency = (amount) => {
    return `BDT ${amount || 0}`;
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
    return <div className="text-center py-4">No payments found</div>;
  }

  return (
    <div className="overflow-auto my-3 max-h-[calc(100vh-200px)] p-1">
      <table className="min-w-full border relative text-sm">
        <thead className="bg-purple-800 text-white">
          <tr>
            <th className="px-3 py-2 text-left">#</th>
            <th className="px-3 py-2 text-left">Date</th>
            <th className="px-3 py-2 text-left">Trx ID</th>
            <th className="px-3 py-2 text-left">Customer Name</th>
            <th className="px-3 py-2 text-left">Customer Email</th>
            <th className="px-3 py-2 text-left">Partner</th>
            <th className="px-3 py-2 text-left">Service</th>
            <th className="px-3 py-2 text-left">Rate</th>
            <th className="px-3 py-2 text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking, index) => booking && (
            <tr key={booking._id} className="border-b hover:bg-gray-50">
              <td className="px-3 py-2">{index + 1}</td>
              <td className="px-3 py-2">{formatDate(booking.date)}</td>
              <td className="px-3 py-2 font-mono text-xs">{booking.trx_id || 'N/A'}</td>
                <td className="px-3 py-2">{booking.name || 'N/A'}</td>
              <td className="px-3 py-2">{booking.email || 'N/A'}</td>
              <td className="px-3 py-2">{booking.partner?.name || 'N/A'}</td>
              <td className="px-3 py-2">{booking.service?.name || 'N/A'}</td>
              <td className="px-3 py-2 font-semibold text-green-600">{formatCurrency(booking.partner?.rate)}</td>
              <td className="px-3 py-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  booking.status === 'success' 
                    ? 'bg-green-100 text-green-800' 
                    : booking.status === 'pending'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {booking.status || 'N/A'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewAllPayments;
