import React, {useState} from 'react';
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useAuth from "../../../hooks/useAuth";

const CreateService = () => {
    const {setServices, categories} = useAuth();
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm();

    const onSubmit = async (data) => {
        setIsLoading(true);
        const formData = {
            name: data.name,
            category: data.category,
            details: data.details,
            image: data.image
        };

        try {
            const response = await fetch("http://localhost:5000/service", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();
            
            if (result.status) {
                reset();
                toast.success('Service created successfully!', {
                    position: "top-right",
                    autoClose: 3000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
                
                // Fetch updated services
                const fetchServices = async () => {
                    try {
                        const response = await fetch("http://localhost:5000/services");
                        const result = await response.json();
                        if (result.status) {
                            setServices(result.services);
                        }
                    } catch (err) {
                        console.error("Error fetching services:", err);
                    }
                };
                fetchServices();
            } else {
                setError(result.message || "Service creation failed.");
                toast.error(result.message || "Service creation failed.");
            }
        } catch (error) {
            console.error("Error:", error);
            setError("An error occurred. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {error && (
                <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 mb-6">
                    <p className="text-gray-800 text-sm text-center font-medium">{error}</p>
                </div>
            )}

            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800">
                    Service Name
                </label>
                <input
                    type="text"
                    {...register("name", { required: "Service name is required" })}
                    className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl"
                    placeholder="Enter service name"
                />
                {errors.name && (
                    <p className="text-red-600 text-sm">{errors.name.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800">
                    Category
                </label>
                <select
                    {...register("category", { required: "Category is required" })}
                    className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl"
                >
                    <option value="">Select Category</option>
                    {categories.map((category) => (
                        <option key={category._id} value={category._id}>
                            {category.name}
                        </option>
                    ))}
                </select>
                {errors.category && (
                    <p className="text-red-600 text-sm">{errors.category.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800">
                    Details
                </label>
                <textarea
                    {...register("details", { required: "Details are required" })}
                    rows="4"
                    className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl resize-vertical"
                    placeholder="Enter service details"
                />
                {errors.details && (
                    <p className="text-red-600 text-sm">{errors.details.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800">
                    Image url
                </label>
                <input
                    type="text"
                    {...register("image", { required: "Image name is required" })}
                    className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl"
                    placeholder="Enter image url"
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
                            Creating Service...
                        </span>
                    ) : (
                        "Create Service"
                    )}
                </button>
            </div>
        </form>
    );
};

export default CreateService;