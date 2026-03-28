import React from "react";
import useAuth from "../../../hooks/useAuth";
import { toast } from 'react-toastify';

const ViewUsers = () => {

    const {users, setUsers} = useAuth();
    const handleDelete = async (id) => {
        try {
            const response = await fetch(`http://localhost:5000/user/${id}`, {
                method: "DELETE",
            });
            const result = await response.json();
            if (result.status) {
                toast.success('User deleted successfully!', {
                    position: "top-right",
                    autoClose: 3000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
                setUsers(users.filter(user => user._id !== id));
            } else {
                toast.error('Failed to delete user.', {
                    position: "top-right",
                    autoClose: 3000,
                });
            }
        } catch (error) {
            console.error("Error deleting user:", error);
            toast.error('An error occurred while deleting the user.', {
                position: "top-right",
                autoClose: 3000,
            });
        }
    }
    
  
  return (
    <div className="overflow-auto my-5 max-h-96 p-2">
      <table className="min-w-full border relative">
        <thead className="bg-purple-800 text-white">
          <tr>
            <th className="px-6 py-3 text-left">#</th>
            <th className="px-6 py-3 text-left">Name</th>
            <th className="px-6 py-3 text-left">Email</th>
            <th className="px-6 py-3 text-left">Role</th>
            <th className="px-6 py-3 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={user._id} className="border-b hover:bg-gray-50">
              <td className="px-6 py-4">{index + 1}</td>
              <td className="px-6 py-4">{user.name}</td>
              <td className="px-6 py-4">{user.email}</td>
              <td className="px-6 py-4 capitalize">{user.role}</td>
              <td className="px-6 py-4 capitalize"><svg onClick={()=> handleDelete(user._id)}
                                                        width="44" height="24" viewBox="0 0 256 256" 
                                                        className="cursor-pointer hover:opacity-80">
                                                        <g transform="translate(1.407 1.407) scale(2.81 2.81)">
                                                        <circle 
                                                            cx="69.253" 
                                                            cy="75.333" 
                                                            r="10.973" 
                                                            fill="#ffffff" v
                                                        />
                                                        <path 
                                                            d="M38.877 40.375c-9.415 0-17.118-7.703-17.118-17.118v-6.139C21.759 7.703 29.462 0 38.877 0c9.415 0 17.118 7.703 17.118 17.118v6.139c0 9.415-7.703 17.118-17.118 17.118z" 
                                                            fill="#6eb1e1" 
                                                        />
                                                        <path 
                                                            d="M50.103 75.603c0-10.209 7.969-18.535 18.022-19.154a24.525 24.525 0 00-19.609-13.722 24.435 24.435 0 01-9.639 2.363c-3.47 0-6.743-.863-9.639-2.363C16.296 44.659 6.286 55.889 6.286 69.347v17.707C6.286 88.674 7.612 90 9.232 90h47.391a14.397 14.397 0 01-6.52-14.397z" 
                                                            fill="#6eb1e1" 
                                                        />
                                                        <path 
                                                            d="M69.317 61.206c-7.951 0-14.397 6.446-14.397 14.397 0 7.951 6.446 14.397 14.397 14.397 7.951 0 14.397-6.446 14.397-14.397 0-7.951-6.446-14.397-14.397-14.397zm8.034 16.169c0 .57-.462 1.032-1.032 1.032H62.474a1.032 1.032 0 01-1.032-1.032v-3.756c0-.57.462-1.032 1.032-1.032h13.844c.57 0 1.032.462 1.032 1.032v3.756z" 
                                                            fill="#f0582f" 
                                                        />
                                                        </g>
                                                    </svg></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewUsers;