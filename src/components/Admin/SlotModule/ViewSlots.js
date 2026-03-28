import { toast } from 'react-toastify';
import useAuth from '../../../hooks/useAuth';

const ViewSlots = () => {
    const {slots, setSlots} = useAuth();

    const handleDelete = async (id) => {
        try {
            const response = await fetch(`http://localhost:5000/slot/${id}`, {
                method: "DELETE",
            });
            const result = await response.json();
            if (result.status) {
                toast.success('Slot deleted successfully!', {
                    position: "top-right",
                    autoClose: 3000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
                setSlots(slots.filter(slot => slot._id !== id));
            } else {
                toast.error('Failed to delete slot.', {
                    position: "top-right",
                    autoClose: 3000,
                });
            }
        } catch (error) {
            console.error("Error deleting slot:", error);
            toast.error('An error occurred while deleting the slot.', {
                position: "top-right",
                autoClose: 3000,
            });
        }
    };

    const formatTime = (timeString) => {
        const [hours, minutes] = timeString.split(':');
        const period = hours >= 12 ? 'PM' : 'AM';
        const formattedHours = hours % 12 || 12;
        return `${formattedHours}:${minutes} ${period}`;
    };

    return (
        <div className="overflow-auto my-5 max-h-96 p-2">
            <table className="min-w-full border relative">
                <thead className="bg-purple-800 text-white">
                    <tr>
                        <th className="px-6 py-3 text-left">#</th>
                        <th className="px-6 py-3 text-left">Label</th>
                        <th className="px-6 py-3 text-left">Start Time</th>
                        <th className="px-6 py-3 text-left">End Time</th>
                        <th className="px-6 py-3 text-left">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {slots.map((slot, index) => (
                        <tr key={slot._id} className="border-b hover:bg-gray-50">
                            <td className="px-6 py-4">{index + 1}</td>
                            <td className="px-6 py-4">{slot.label}</td>
                            <td className="px-6 py-4">{formatTime(slot.startTime)}</td>
                            <td className="px-6 py-4">{formatTime(slot.endTime)}</td>
                            <td className="px-6 py-4 capitalize">
                                <svg 
                                    onClick={() => handleDelete(slot._id)}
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

export default ViewSlots;