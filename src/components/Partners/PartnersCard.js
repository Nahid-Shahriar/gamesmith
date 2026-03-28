import React from "react";
import { useNavigate } from "react-router-dom";

const PartnersCard = ({ partner }) => {
  const navigate = useNavigate();
  
  if (!partner) return null;

  const {
    _id,
    name = 'Unknown Partner',
    bio = 'No bio available',
    location = 'Location not specified',
    rate = '0',
    details = 'No details available',
    services = [],
    image = 'default-image-url.jpg'
  } = partner;

  return (
    <div className="bg-slate-900/80 backdrop-blur-xl border border-purple-500/20 rounded-2xl overflow-hidden hover:bg-slate-800/80 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl shadow-xl">
      <div className="relative p-6 flex flex-col items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-t-2xl"></div>
        <img
          src={image}
          className="relative w-28 h-28 rounded-full object-cover border-2 border-purple-400/50 shadow-lg"
          alt={name}
        />
        <div className="relative mt-4 text-center">
          <h2 className="text-2xl font-bold text-white">
            {name}
          </h2>
          <p className="text-purple-200/90 mt-1">{bio}</p>
          <p className="text-purple-200/80 text-sm mt-1">{location}</p>
          <p className="text-lg font-bold text-purple-300 mt-2">
            ৳{Number(rate).toLocaleString()}
          </p>
        </div>
      </div>

      <div className="px-6 py-4">
        <p className="text-purple-200/70 text-sm">
          {details?.length > 100 ? `${details.substring(0, 100)}...` : details}
        </p>
      </div>

      <div className="px-6 py-4 border-t border-white/5">
        <h3 className="text-purple-300 font-semibold mb-2 text-sm">Services:</h3>
        <div className="space-y-1">
          {services?.slice(0, 2).map((service, index) => (
            <p key={index} className="text-purple-200/60 text-sm">{service}</p>
          ))}
          {services?.length > 2 && (
            <p className="text-purple-300/40 text-sm">+ {services.length - 2} more</p>
          )}
        </div>
      </div>

      <div className="p-6 pt-2">
        <button
          onClick={() => navigate(`/partner-details/${_id}`)}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
        >
          View Profile
        </button>
      </div>
    </div>
  );
};

export default PartnersCard;