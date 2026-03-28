import React, {useState} from 'react';
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useAuth from "../../../hooks/useAuth";

const CreateCategory = () => {
    
    const {setCategories} = useAuth();
    const [signUpError, setSignUpError] = useState("");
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
            description: data.description || "",
        };

        try {
            const response = await fetch("http://localhost:5000/category", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();
            
            if (result.status) {
                reset();
                toast.success('Category created successfully!', {
                    position: "top-right",
                    autoClose: 3000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
                const fetchData = async () => {
                    try {
                      const response = await fetch("http://localhost:5000/categories");
                      const result = await response.json();
                      if (result.status) {
                        setCategories(result.categories);
                      } else {
                          console.log(result)
                      }
                    } catch (err) {
                          console.log(err)
                    }
                  };
                  fetchData();
            } else {
                setSignUpError(result.message || "Category creation failed.");
                toast.error(result.message || "Category creation failed.", {
                    position: "top-right",
                    autoClose: 3000,
                });
            }
        } catch (error) {
            console.error("Error during category creation:", error);
            setSignUpError("An error occurred. Please try again.");
            toast.error("An error occurred. Please try again.", {
                position: "top-right",
                autoClose: 3000,
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            
                <form id="create_category_form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {signUpError && (
                    <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 mb-6 backdrop-blur-sm">
                        <p className="text-gray-800 text-sm text-center font-medium">{signUpError}</p>
                    </div>
                )}

                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-800" htmlFor="name">
                        Category Name
                    </label>
                    <input
                        id="name"
                        type="text"
                        placeholder="Enter category name"
                        autoComplete="off"
                        className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        {...register("name", { required: "Category name is required" })}
                    />
                    {errors.name && (
                        <p className="text-red-600 text-sm font-medium">{errors.name.message}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-800" htmlFor="description">
                        Description (Optional)
                    </label>
                    <textarea
                        id="description"
                        rows="4"
                        placeholder="Enter category description"
                        className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-vertical"
                        {...register("description")}
                    />
                    {errors.description && (
                        <p className="text-red-600 text-sm font-medium">{errors.description.message}</p>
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
                            Creating Category...
                        </span>
                    ) : (
                        "Create Category"
                    )}
                </button>
            </div>
            </form>
        </>
    );
};

export default CreateCategory;