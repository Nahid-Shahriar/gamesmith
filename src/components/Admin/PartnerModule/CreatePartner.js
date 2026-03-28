import React, { useState } from 'react';
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import useAuth from "../../../hooks/useAuth";

const CreatePartner = () => {
    const { services, users, setPartners, partners} = useAuth();
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedServices, setSelectedServices] = useState([]);
    
    const {
        register,
        handleSubmit,
        setValue, 
        formState: { errors },
        reset,
    } = useForm();

    const handleServiceChange = (serviceName, checked) => {
        setSelectedServices(prev => {
            const newServices = checked 
                ? [...prev, serviceName]
                : prev.filter(s => s !== serviceName);
            setValue("services", newServices); // Set form value
            return newServices;
        });
    };
    
    const filteredServices = services.filter(service => 
        service.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const onSubmit = async (data) => {
        setIsLoading(true);
        const formData = {
            email: data.email,
            name: data.name,
            bio: data.bio,
            location: data.location,
            rate: parseFloat(data.rate),
            services: selectedServices,
            details: data.details,
            image: data.image,
            
        };

        try {
            const response = await fetch("http://localhost:5000/partner", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();
            
            if (result.status) {
                
                setPartners([...partners, result.data]); 
                reset();
                setSelectedServices([]); // Reset selected services
                toast.success('Partner created successfully!');
            } else {
                setError(result.message || "Partner creation failed.");
                toast.error(result.message || "Partner creation failed.");
            }
        } catch (error) {
            console.error("Error:", error);
            setError("An error occurred. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    // Filter users who are not already partners
    const eligibleUsers = users.filter(user => user.role === 'partner');

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {error && (
                <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 mb-6">
                    <p className="text-gray-800 text-sm text-center font-medium">{error}</p>
                </div>
            )}

            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800">
                    Select User
                </label>
                <select
                    {...register("email", { required: "User email is required" })}
                    className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl"
                >
                    <option value="">Select User</option>
                    {eligibleUsers.map((user) => (
                        <option key={user._id} value={user.email}>
                            {user.email} - {user.name}
                        </option>
                    ))}
                </select>
                {errors.email && (
                    <p className="text-red-600 text-sm">{errors.email.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800">
                    Partner Name
                </label>
                <input
                    type="text"
                    {...register("name", { required: "Partner name is required" })}
                    className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl"
                    placeholder="Enter partner name"
                />
                {errors.name && (
                    <p className="text-red-600 text-sm">{errors.name.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800">
                    Bio
                </label>
                <textarea
                    {...register("bio", { 
                        required: "Bio is required",
                        maxLength: {
                            value: 200,
                            message: "Bio cannot exceed 200 characters"
                        }
                    })}
                    rows="2"
                    className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl resize-vertical"
                    placeholder="Enter Bio"
                />
                {errors.bio && (
                    <p className="text-red-600 text-sm">{errors.bio.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800">
                    Location
                </label>
                <textarea
                    {...register("location", { 
                        required: "Location is required" 
                    })}
                    rows="1"
                    className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl resize-vertical"
                    placeholder="Enter Location"
                />
                {errors.location && (
                    <p className="text-red-600 text-sm">{errors.location.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800">
                    Servie Rate
                </label>
                <input
                    type="number"
                    step="0.01"
                    {...register("rate", { required: "Rate is required" })}
                    className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl"
                    placeholder="Enter service rate"
                />
                {errors.rate && (
                    <p className="text-red-600 text-sm">{errors.rate.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800">
                    Details
                </label>
                <textarea
                    {...register("details", { 
                        required: "Details are required",
                        minLength: {
                            value: 50,
                            message: "Details should be at least 50 characters"
                        }
                    })}
                    rows="4"
                    className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl resize-vertical"
                    placeholder="Enter Details"
                />
                {errors.details && (
                    <p className="text-red-600 text-sm">{errors.details.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800">
                    Services
                </label>
                
                {/* Search input */}
                <input
                    type="text"
                    className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl mb-2"
                    placeholder="Search services..."
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                
                {/* Selected services tags */}
                <div className="flex flex-wrap gap-2 mb-2">
                    {selectedServices.map((service) => (
                        <span 
                            key={service} 
                            className="bg-gray-200 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                        >
                            {service}
                            <button
                                type="button"
                                onClick={() => {
                                    setSelectedServices(prev => prev.filter(s => s !== service));
                                    setValue("services", selectedServices.filter(s => s !== service));
                                }}
                                className="hover:text-red-500"
                            >
                                ×
                            </button>
                        </span>
                    ))}
                </div>

                {/* Services checklist */}
                <div className="max-h-48 overflow-y-auto border border-gray-300 rounded-xl p-2">
                    {filteredServices.map((service) => (
                        <label 
                            key={service._id} 
                            className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded cursor-pointer"
                        >
                            <input
                                type="checkbox"
                                className="rounded border-gray-300 text-gray-800 focus:ring-gray-800"
                                checked={selectedServices.includes(service.name)}
                                onChange={(e) => handleServiceChange(service.name, e.target.checked)}
                            />
                            <span className="text-sm">{service.name}</span>
                        </label>
                    ))}
                </div>

                {/* Single hidden input for form validation */}
                <input 
                    type="hidden" 
                    {...register("services", { 
                        required: "Services are required",
                        validate: value => (value && value.length > 0) || "Select at least one service"
                    })}
                />
                
                {errors.services && (
                    <p className="text-red-600 text-sm">{errors.services.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800">
                    Image URL
                </label>
                <input
                    type="text"
                    {...register("image", { required: "Image URL is required" })}
                    className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl"
                    placeholder="Enter image URL"
                />
                {errors.image && (
                    <p className="text-red-600 text-sm">{errors.image.message}</p>
                )}
            </div>

            <div className="flex justify-center w-full mt-6">
                <button
                    type="submit"
                    className={`w-5/6 py-6 bg-gradient-to-r from-gray-800 to-gray-700 text-white p-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl ${
                        isLoading ? "opacity-50 cursor-not-allowed scale-100" : ""
                    }`}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <span className="flex items-center justify-center">
                            <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Creating Partner...
                        </span>
                    ) : (
                        "Create Partner"
                    )}
                </button>
            </div>
        </form>
    );
};

export default CreatePartner;