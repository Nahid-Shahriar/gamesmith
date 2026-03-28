import React, { useState } from 'react';
import useAuth from '../../../hooks/useAuth';
import { toast } from 'react-toastify';

const ViewPartners = () => {
    const { partners, setPartners } = useAuth();
    const [isLoading, setIsLoading] = useState(false);

    const handleDelete = async (id) => {
        try {
            setIsLoading(true);
            const response = await fetch(`http://localhost:5000/partner/${id}`, {
                method: "DELETE",
            });
            const result = await response.json();
            if (result.status) {
                toast.success('Partner deleted successfully!');
                setPartners(partners.filter(partner => partner._id !== id));
            } else {
                toast.error('Failed to delete partner.');
            }
        } catch (error) {
            console.error("Error:", error);
            toast.error('An error occurred while deleting.');
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return <div className="text-center py-4">Loading...</div>;
    }

    if (!partners || partners.length === 0) {
        return <div className="text-center py-4">No partners found</div>;
    }

    return (
        <div className="overflow-auto my-3 max-h-[calc(100vh-200px)] p-1">
            <table className="min-w-full border relative text-sm">
                <thead className="bg-purple-800 text-white">
                    <tr>
                        <th className="px-3 py-2 text-left">#</th>
                        <th className="px-3 py-2 text-left">Image</th>
                        <th className="px-3 py-2 text-left">Name</th>
                        <th className="px-3 py-2 text-left">Email</th>
                        <th className="px-3 py-2 text-left">Service Rate</th>
                        <th className="px-3 py-2 text-left">Services</th>
                        <th className="px-3 py-2 text-left">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {partners.map((partner, index) => partner && (
                        <tr key={partner._id} className="border-b hover:bg-gray-50">
                            <td className="px-3 py-2">{index + 1}</td>
                            <td className="px-3 py-2">
                                <div className="w-12 h-12 relative">
                                    <img 
                                        src={partner.image || 'https://via.placeholder.com/48?text=No+Image'}
                                        alt={partner.name || 'Partner'}
                                        className="w-full h-full object-cover rounded-lg shadow-sm"
                                        onError={(e) => {
                                            e.target.src = 'https://via.placeholder.com/48?text=No+Image';
                                        }}
                                    />
                                </div>
                            </td>
                            <td className="px-3 py-2">{partner.name || 'N/A'}</td>
                            <td className="px-3 py-2">{partner.email || 'N/A'}</td>
                            <td className="px-3 py-2">BDT {partner.rate || 0}</td>
                            <td className="px-3 py-2">
                                <div className="flex flex-wrap gap-0.5">
                                    {partner.services?.map((service, idx) => (
                                        <span 
                                            key={idx}
                                            className="bg-gray-100 px-1.5 py-0.5 rounded-full text-xs"
                                        >
                                            {service}
                                        </span>
                                    ))}
                                </div>
                            </td>
                            <td className="px-3 py-2">
                                <button
                                    disabled={isLoading}
                                    onClick={() => handleDelete(partner._id)}
                                    className="transition-colors duration-300 hover:text-red-500 disabled:opacity-50"
                                >
                                    <svg 
                                        xmlns="http://www.w3.org/2000/svg" 
                                        width="44" 
                                        height="16" 
                                        fill="currentColor" 
                                        className="bi bi-trash" 
                                        viewBox="0 0 16 16"
                                    >
                                        <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
                                        <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
                                    </svg>
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ViewPartners;