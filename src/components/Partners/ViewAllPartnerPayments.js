import React from 'react';
import useAuth from '../../hooks/useAuth';

const ViewAllPartnerPayments = () => {
  const { allBookings, user } = useAuth();
  const bookings = Array.isArray(allBookings) ? allBookings : [];
  
  const partnerBookings = bookings.filter(booking => 
    booking.partner?.email === user?.email || booking.partner?.name === user?.name
  );

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'BDT' }).format(amount);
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
                <th className="text-sm font-semibold text-left p-4 border-b border-white/20">Trx ID</th>
                <th className="text-sm font-semibold text-left p-4 border-b border-white/20">Customer</th>
                <th className="text-sm font-semibold text-left p-4 border-b border-white/20">Service</th>
                <th className="text-sm font-semibold text-left p-4 border-b border-white/20">Amount</th>
                <th className="text-sm font-semibold text-left p-4 border-b border-white/20">Status</th>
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
                    <td className="text-sm text-purple-100 p-4 font-mono">{booking.trx_id || 'N/A'}</td>
                    <td className="text-sm text-white p-4 font-semibold">{booking.name || booking.email}</td>
                    <td className="text-sm text-purple-100 p-4">{booking.service?.name || 'N/A'}</td>
                    <td className="text-sm text-green-400 p-4 font-bold">{formatCurrency(booking.partner?.rate || 0)}</td>
                    <td className="p-4">
                      <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                        booking.status === 'success' 
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                          : booking.status === 'pending'
                          ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                          : 'bg-red-500/20 text-red-400 border border-red-500/30'
                      }`}>
                        {booking.status || 'N/A'}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center p-8 text-purple-300">
                    <div className="flex flex-col items-center">
                      <span className="text-4xl mb-2">💸</span>
                      <span>No payments received yet</span>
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

export default ViewAllPartnerPayments;
