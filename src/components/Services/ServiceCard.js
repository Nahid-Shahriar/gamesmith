import React from "react";
import { Link } from "react-router-dom";

const ServiceCard = ({ service }) => (
  <Link 
    to={`/service-details/${service._id}`} 
    className="bg-slate-800/70 backdrop-blur-sm border border-purple-400/30 rounded-lg shadow-lg p-6 flex flex-col items-center transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:bg-slate-700/80 hover:border-purple-300/50 cursor-pointer group"
  >
    <img
      src={service.image}
      alt={service.name}
      className="w-32 h-32 object-cover mb-4 rounded-lg shadow-md transition-transform duration-300 group-hover:scale-110"
    />
    <h3 className="text-xl font-semibold mb-2 text-white text-center group-hover:text-purple-200 transition-colors duration-300">
      {service.name}
    </h3>
    <p className="text-slate-300 text-center text-sm leading-relaxed group-hover:text-slate-200 transition-colors duration-300">
      {service.details}
    </p>
  </Link>
);

export default ServiceCard;