import React, { useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../../components/Navbar";
import PartnersAbout from "../../components/Partners/PartnersAbout";
import PartnerRating from "../../components/Partners/PartnerRating";
import useAuth from "../../hooks/useAuth";

const PartnersDetails = () => {
  const { id } = useParams();
  const { partners, loading } = useAuth();
  const [activeTab, setActiveTab] = useState("about");

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200">
        <Navbar />
        <div className="flex justify-center items-center h-[80vh]">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-700"></div>
        </div>
      </div>
    );
  }

  const partner = partners?.find(partner => partner._id === id);

  if (!partner) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-center text-slate-900">Partner not found</h1>
        </div>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900/80 via-purple-900/80 to-slate-900/80">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        {/* Partner Header */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <img 
              src={partner.image} 
              alt={partner.name}
              className="w-40 h-40 rounded-full object-cover border-4 border-purple-400/30"
            />
            <div className="text-center md:text-left">
              <h1 className="text-4xl font-bold text-white mb-2">{partner.name}</h1>
              <p className="text-xl text-purple-200 mb-4">{partner.bio}</p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <button
                  onClick={() => setActiveTab("about")}
                  className={`px-6 py-2 rounded-xl font-semibold transition-all duration-300 ${
                    activeTab === "about"
                      ? "bg-purple-600 text-white"
                      : "bg-white/10 text-purple-200 hover:bg-white/20"
                  }`}
                >
                  About
                </button>
                <button
                  onClick={() => setActiveTab("reviews")}
                  className={`px-6 py-2 rounded-xl font-semibold transition-all duration-300 ${
                    activeTab === "reviews"
                      ? "bg-purple-600 text-white"
                      : "bg-white/10 text-purple-200 hover:bg-white/20"
                  }`}
                >
                  Reviews
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl ">
          {activeTab === "about" ? (
            <PartnersAbout partner={partner} />
          ) : (
            <PartnerRating partnerId={partner._id} />
          )}
        </div>
      </div>
    </div>
  );
};

export default PartnersDetails;