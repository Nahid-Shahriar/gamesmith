import React from 'react';
import { useNavigate } from "react-router-dom";

const PartnersOverviewCard = ({ partner, onBookNow }) => {
    const navigate = useNavigate();

    return (
        <div className="bg-white p-6 rounded-2xl shadow-xl flex flex-col items-center transition-transform duration-300 hover:scale-105">
            <img
                src={partner.image}
                alt={partner.name}
                className="w-36 h-36 rounded-full mx-auto mb-4 object-cover border-4 border-slate-200 shadow"
            />
            <h1 className="text-xl font-bold text-slate-900 mb-1">{partner.name}</h1>
            <p className="text-sm text-slate-500 mb-1 italic">{partner.bio}</p>
            <p className="text-base text-emerald-700 font-bold mb-2">
                Service Fee: <span className="text-base">BDT {Number(partner.rate).toLocaleString()}</span>
            </p>
            <div className="flex justify-center gap-4 mt-auto">
                <button 
                    onClick={onBookNow} 
                    className="bg-sky-700 hover:bg-sky-800 text-white px-5 py-2 rounded-full font-semibold shadow transition"
                >
                    Book Now
                </button>
                <button 
                    className="bg-gray-800 hover:bg-gray-900 text-white px-5 py-2 rounded-full font-semibold shadow transition" 
                    onClick={() => navigate(`/partner-details/${partner._id}`)}
                >
                    View Profile
                </button>
            </div>
        </div>
    );
};

export default PartnersOverviewCard;