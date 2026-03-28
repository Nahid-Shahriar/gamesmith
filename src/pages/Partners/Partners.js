import React from "react";
import Navbar from "../../components/Navbar";
import PartnersCard from "../../components/Partners/PartnersCard";
import useAuth from "../../hooks/useAuth";

const Partners = () => {
  const { partners, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900/80 via-purple-900/80 to-slate-900/80">
        <Navbar />
        <div className="flex justify-center items-center h-[80vh]">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-700"></div>
        </div>
      </div>
    );
  }

  if (!partners || partners.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900/80 via-purple-900/80 to-slate-900/80">
        <Navbar />
        <div className="container mx-auto p-6">
          <h1 className="text-4xl font-bold text-center text-white mb-8">
            No Partners Found
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800/90 via-purple-800/90 to-slate-800/90">
      <Navbar />
      <div className="container mx-auto p-6">
        <h1 className="text-4xl font-bold text-center text-white mb-8">
          Our Partners
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {partners.map((partner) => (
            <PartnersCard key={partner._id} partner={partner} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Partners;