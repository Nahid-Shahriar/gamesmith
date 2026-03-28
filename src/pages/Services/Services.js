import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../../components/Navbar";
import ServiceCard from "../../components/Services/ServiceCard";
import useAuth from "../../hooks/useAuth";

const Services = () => {
  const { services, categories, loading } = useAuth();
  const [searchParams] = useSearchParams();
  const [filteredServices, setFilteredServices] = useState([]);

  // Get search query from URL params and filter services
  useEffect(() => {
    const searchQuery = searchParams.get('search') || '';
    
    if (!services) return;

    if (!searchQuery.trim()) {
      setFilteredServices(services);
    } else {
      const filtered = services.filter(service =>
        service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.details?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.tagline?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredServices(filtered);
    }
  }, [services, searchParams]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900/80 via-purple-900/80 to-slate-900/80 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!services || !categories) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900/80 via-purple-900/80 to-slate-900/80 flex items-center justify-center">
        <div className="text-white text-xl">No services or categories found</div>
      </div>
    );
  }

  const searchQuery = searchParams.get('search') || '';

  // Group filtered services by category
  const grouped = filteredServices.reduce((acc, service) => {
    const category = categories.find(cat => cat._id === service.category);
    const categoryName = category ? category.name : 'Other';
    
    acc[categoryName] = acc[categoryName] || [];
    acc[categoryName].push(service);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900/80 via-purple-900/80 to-slate-900/80">
      <Navbar />
      <div className="container mx-auto px-4 py-10">
        <h1 className="text-4xl font-extrabold mb-8 text-center text-white drop-shadow-lg">
          Our Offerings
        </h1>

        {/* Search Results Info */}
        {searchQuery && (
          <div className="text-center mb-6">
            <p className="text-purple-200">
              {filteredServices.length > 0 
                ? `Found ${filteredServices.length} service${filteredServices.length !== 1 ? 's' : ''} for "${searchQuery}"`
                : `No services found for "${searchQuery}"`
              }
            </p>
          </div>
        )}

        {/* Services Display */}
        {Object.keys(grouped).length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-white mb-2">No services found</h3>
            <p className="text-purple-200 mb-4">Try adjusting your search terms or browse all services</p>
            <a
              href="/services"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300"
            >
              View All Solutions
            </a>
          </div>
        ) : (
          Object.entries(grouped).map(([categoryName, items]) => (
            <div key={categoryName} className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-purple-200 border-b-2 border-purple-400/60 inline-block pb-2">
                {categoryName} ({items.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {items.map(service => (
                  <ServiceCard key={service._id} service={service} />
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Services;
