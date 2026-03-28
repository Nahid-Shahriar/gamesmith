import React from 'react';
import useAuth from '../../../hooks/useAuth';
import { toast } from 'react-toastify';

const ViewServices = () => {
    const {services, setServices, categories} = useAuth();

    const handleDelete = async (id) => {
        try {
            const response = await fetch(`http://localhost:5000/service/${id}`, {
                method: "DELETE",
            });
            const result = await response.json();
            if (result.status) {
                toast.success('Service deleted successfully!');
                setServices(services.filter(service => service._id !== id));
            } else {
                toast.error('Failed to delete service.');
            }
        } catch (error) {
            console.error("Error:", error);
            toast.error('An error occurred while deleting.');
        }
    };

    const getCategoryName = (categoryId) => {
        const category = categories.find(cat => cat._id === categoryId);
        return category ? category.name : 'Unknown';
    };

    return (
        <div className="overflow-auto my-5 max-h-96 p-2">
            <table className="min-w-full border relative">
                <thead className="bg-purple-800 text-white">
                    <tr>
                        <th className="px-6 py-3 text-left">#</th>
                        <th className="px-6 py-3 text-left">Image</th>
                        <th className="px-6 py-3 text-left">Name</th>
                        <th className="px-6 py-3 text-left">Category</th>
                        <th className="px-6 py-3 text-left">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {services.map((service, index) => (
                        <tr key={service._id} className="border-b hover:bg-gray-50">
                            <td className="px-6 py-4">{index + 1}</td>
                            <td className="px-6 py-4">
                                <div className="w-20 h-20 relative">
                                    <img 
                                        src={service.image}
                                        alt={service.name}
                                        className="w-full h-full object-cover rounded-lg shadow-sm"
                                        onError={(e) => {
                                            e.target.src = 'https://via.placeholder.com/80?text=No+Image';
                                        }}
                                    />
                                </div>
                            </td>
                            <td className="px-6 py-4">{service.name}</td>
                            <td className="px-6 py-4">{getCategoryName(service.category)}</td>
                            <td className="px-6 py-4">
                                <svg 
                                    onClick={() => handleDelete(service._id)}
                                    xmlns="http://www.w3.org/2000/svg" 
                                    width="44" 
                                    height="18" 
                                    fill="currentColor" 
                                    className="bi bi-trash transition-colors duration-300 hover:text-red-500 cursor-pointer" 
                                    viewBox="0 0 16 16"
                                >
                                    <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
                                    <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
                                </svg>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ViewServices;