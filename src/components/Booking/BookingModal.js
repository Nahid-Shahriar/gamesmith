import React, { useState, useEffect } from "react";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const BookingModal = ({ isOpen, onClose, service, children }) => {
  const { user, slots, partner, slot, setSlot } = useAuth();
  const [bookingError, setBookingError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [buttonText, setButtonText] = useState("Select Slot and Pay Now");
  const navigate = useNavigate();
  
  useEffect(() => {
    if (isOpen) {
      setIsProcessing(false);
      setButtonText("Select Slot and Pay Now");
    }
  }, [slot, isOpen]);

  const bookNow = async () => {
    if (user.email) {
      if (slot.label) {
        setIsProcessing(true);
        setButtonText("Processing payment...");
        
        const trx_id = await generateTransactionId();
        const formData = {
          date: new Date().toISOString().split("T")[0],
          email: user.email,
          name: user.name,
          service,
          partner,
          slot,
          trx_id,
          status: "pending",
        };
        
        try {
          const response = await fetch(`http://localhost:5000/bookings`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
          });
          
          const result = await response.json();
          if (result.status) {
            payNow(partner.rate, trx_id);
          } else {
            setBookingError(result.message);
            setIsProcessing(false);
            setButtonText("Select Slot and Pay Now");
          }
        } catch (err) {
          setBookingError("An error occurred. Please try again.");
          setIsProcessing(false);
          setButtonText("Select Slot and Pay Now");
        }
      }
    } else {
      navigate("/login");
    }
  };
  
  async function generateTransactionId(prefix = "TX") {
    const timeStamp = Date.now();
    const randomNumber = Math.floor(Math.random() * 9000 + 1000);
    const transactionId = `${prefix}-${timeStamp}-${randomNumber}`;
    return transactionId;
  }

  function formatTime(timeString) {
    const [hours, minutes] = timeString.split(":");
    const formattedHours = hours % 12 || 12;
    const period = hours < 12 ? "AM" : "PM";
    return `${formattedHours}:${minutes} ${period}`;
  }
  
  const payNow = (amount, trx_id) => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/pay/${amount}/${trx_id}`
        );
        const result = await response.json();
        if (result.status) {
          window.location.replace(`${result.payment_link}`);
        } else {
          console.log(result);
          setIsProcessing(false);
          setButtonText("Select Slot and Pay Now");
        }
      } catch (err) {
        fetchData();
      }
    };
    fetchData();
  };
  
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-300 ease-in-out ${
        isOpen ? "opacity-100 visible" : "opacity-0 invisible"
      }`}
    >
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      ></div>
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-xl shadow-xl w-11/12 max-w-4xl z-50 max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header and Close Button */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Book Your Appointment</h3>
            <p className="text-gray-600 mt-1">Select a time slot for your {service?.name}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-100 bg-purple-500  hover:bg-purple-700 transition-colors duration-200 rounded-full p-1 focus:outline-none"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        
        {/* Slot selection and error */}
        <div className="p-6 flex-1 overflow-auto">
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Available Time Slots</h4>
            <p className="text-sm text-gray-600">Select a convenient time for your appointment</p>
          </div>
          
          {bookingError && (
            <div className="bg-red-50 text-red-700 p-3 rounded-lg mb-6 flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{bookingError}</span>
            </div>
          )}
          
          {slots.length === 0 ? (
            <div className="text-center py-10">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-gray-600">No available slots at the moment</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
              {slots.map((timeSlot) => (
                <div
                  key={timeSlot._id}
                  onClick={() => {
                    if (!isProcessing) {
                      setSlot(timeSlot);
                      setBookingError("");
                    }
                  }}
                  className={`rounded-lg border-2 p-4 cursor-pointer transition-all duration-200 ${
                    slot?._id === timeSlot._id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-blue-300 hover:bg-blue-50"
                  } ${isProcessing ? "opacity-70 cursor-not-allowed" : ""}`}
                >
                  <div className="text-center">
                    <div className="font-semibold text-gray-900">{timeSlot.label}</div>
                    <div className="text-sm text-gray-600 mt-1">
                      {formatTime(timeSlot.startTime)} - {formatTime(timeSlot.endTime)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-medium text-gray-900">Selected Slot</h4>
                <p className="text-gray-600">
                  {slot?.label ? (
                    <span>{slot.label} ({formatTime(slot.startTime)} - {formatTime(slot.endTime)})</span>
                  ) : (
                    <span className="text-gray-400">No slot selected</span>
                  )}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Total Amount</p>
                <p className="text-lg font-bold text-blue-600">BDT {partner?.rate || 0}</p>
              </div>
            </div>
          </div>
          
          <button
            onClick={bookNow}
            disabled={isProcessing || !slot?.label}
            className={`w-full py-3 px-4 rounded-lg font-medium text-white transition-colors duration-200 ${
              isProcessing || !slot?.label
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-purple-600 hover:bg-purple-700"
            }`}
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;