import React, {useState} from 'react';
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useAuth from "../../../hooks/useAuth";

const CreateSlot = () => {
    
    const {setSlots} = useAuth();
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
            label: data.label,
            startTime: data.startTime,
            endTime: data.endTime,
        };

        try {
            const response = await fetch("http://localhost:5000/slot", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();
            
            if (result.status) {
                reset();
                toast.success('Time slot created successfully!', {
                    position: "top-right",
                    autoClose: 3000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
                
                const fetchSlots = async () => {
                    try {
                        const response = await fetch("http://localhost:5000/slots");
                        const result = await response.json();
                        if (result.status) {
                            setSlots(result.slots);
                        }
                    } catch (err) {
                        console.error("Error fetching slots:", err);
                    }
                };
                fetchSlots();
            } else {
                setError(result.message || "Slot creation failed.");
                toast.error(result.message || "Slot creation failed.", {
                    position: "top-right",
                    autoClose: 3000,
                });
            }
        } catch (error) {
            console.error("Error during slot creation:", error);
            setError("An error occurred. Please try again.");
            toast.error("An error occurred. Please try again.", {
                position: "top-right",
                autoClose: 3000,
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form id="create_slot_form" onSubmit={handleSubmit(onSubmit)} className="space-y-6 p-4">
            {error && (
                <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 mb-6 backdrop-blur-sm">
                    <p className="text-gray-800 text-sm text-center font-medium">{error}</p>
                </div>
            )}

            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800" htmlFor="label">
                    Slot
                </label>
                <input
                    id="label"
                    type="text"
                    placeholder="e.g. Morning, Afternoon, Evening"
                    className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    {...register("label", { required: "Slot label is required" })}
                />
                {errors.label && (
                    <p className="text-red-600 text-sm font-medium">{errors.label.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800" htmlFor="startTime">
                    Start Time
                </label>
                <input
                    id="startTime"
                    type="time"
                    className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    {...register("startTime", { required: "Start time is required" })}
                />
                {errors.startTime && (
                    <p className="text-red-600 text-sm font-medium">{errors.startTime.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800" htmlFor="endTime">
                    End Time
                </label>
                <input
                    id="endTime"
                    type="time"
                    className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    {...register("endTime", { required: "End time is required" })}
                />
                {errors.endTime && (
                    <p className="text-red-600 text-sm font-medium">{errors.endTime.message}</p>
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
                            Creating Slot...
                        </span>
                    ) : (
                        "Create Slot"
                    )}
                </button>
            </div>
        </form>
    );
};

export default CreateSlot;