import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import PartnersOverviewCard from '../../components/Partners/PartnersOverviewCard';
import useAuth from '../../hooks/useAuth';
import BookingModal from '../../components/Booking/BookingModal';

const ServiceDetails = () => {
    const { id } = useParams();
    const { user, services, partners, loading, partner, setPartner } = useAuth();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenModal = (partner) => {
        setPartner(partner);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setPartner(null);
    };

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

    const service = services?.find(service => service._id === id);
    const servicePartners = partners?.filter(partner => 
        partner.services.includes(service?.name)
    );

    if (!service) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200">
                <Navbar />
                <div className="max-w-4xl mx-auto px-4 py-6">
                    <h1 className="text-3xl font-bold text-center text-slate-900">Service not found</h1>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200">
            <Navbar />
            <div className="max-w-4xl mx-auto px-4 py-6 space-y-8">
                {/* Hero */}
                <header className="text-center space-y-2">
                    <h1 className="text-3xl font-extrabold text-slate-900">{service.name}</h1>
                    {service.tagline && (
                        <p className="text-base text-slate-600">{service.tagline}</p>
                    )}
                </header>

                {/* Main Content */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <img 
                        src={service.image} 
                        alt={service.name} 
                        className="w-full h-64 object-cover"
                    />
                    <div className="p-6">
                        <p className="text-slate-700 leading-relaxed">{service.details}</p>
                    </div>
                </div>

                {/* Partners Section */}
                {user?.role === 'user' && (
                    <section className="space-y-6">
                        <h2 className="text-2xl font-bold text-slate-900">Available Experts</h2>
                        <div className="space-y-4">
                            {servicePartners?.map(partner => (
                                <PartnersOverviewCard 
                                    key={partner._id}
                                    partner={partner}
                                    onBookNow={() => handleOpenModal(partner)}
                                />
                            ))}
                        </div>
                    </section>
                )}
                
                {/* Booking Modal */}
                <BookingModal isOpen={isModalOpen} onClose={handleCloseModal} service={service} >
                    <div className="flex items-center justify-between mb-4 md:p-5 border-b rounded-t">
                        <h3 className="text-lg font-semibold text-gray-900">
                            Available Service Slots - {partner?.name}
                        </h3>
                        <button 
                            onClick={handleCloseModal} 
                            className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex justify-center items-center"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
                            </svg>
                        </button>
                    </div>
                </BookingModal>
            </div>
        </div>
    );
};

export default ServiceDetails;