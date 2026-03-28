import React from "react";
import useAuth from "../../hooks/useAuth";

const PartnersAbout = ({ partner }) => {

  const { slots, categories, services } = useAuth();

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    const formattedHours = (hours % 12 || 12);
    const period = hours >= 12 ? 'PM' : 'AM';
    return `${formattedHours}:${minutes} ${period}`;
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Column - Description, Categories, Services */}
          <div className="space-y-6">
            {/* Description */}
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200/50 overflow-hidden">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                  <svg 
                    className="w-6 h-6 mr-2 text-orange-600" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/>
                    <polyline points="14,2 14,8 20,8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                    <polyline points="10,9 9,9 8,9"/>
                  </svg>
                  Description
                </h2>
                <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                  {partner.details}
                </p>
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200/50 overflow-hidden">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                  <svg 
                    className="w-6 h-6 mr-2 text-orange-600" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
                  </svg>
                  Categories
                </h2>
                <div className="flex flex-wrap gap-3 mt-4">
                {categories.filter(category => 
                      services.filter(service => partner.services.includes(service.name)).some(service => service.category === category._id)
                    ).map((category) => (
                      <span
                        key={category._id}
                        className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-full bg-orange-100 text-orange-800 border border-orange-200 transition-all duration-200 hover:bg-orange-200 hover:shadow-sm"
                      >
                        {category.name}
                      </span>
                    ))}
                </div>
              </div>
            </div>

            {/* Services */}
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200/50 overflow-hidden">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                  <svg 
                    className="w-6 h-6 mr-2 text-teal-600" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
                  </svg>
                  My Expertises
                </h2>
                <div className="flex flex-wrap gap-3 mt-4">
                  {partner.services.map((service) => (
                    <span
                      key={service}
                      className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-full bg-teal-100 text-teal-800 border border-teal-200 transition-all duration-200 hover:bg-teal-200 hover:shadow-sm"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Policies and Slots */}
          <div className="space-y-6">
            {/* Policies Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200/50 overflow-hidden">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-6 h-6 text-emerald-600 mr-3"
                >
                  <path d="M11.25 5.337c0-.355-.186-.676-.401-.959a1.647 1.647 0 01-.349-1.003c0-1.036 1.007-1.875 2.25-1.875S15 2.34 15 3.375c0 .369-.128.713-.349 1.003-.215.283-.401.604-.401.959 0 .332.278.598.61.578 1.91-.114 3.79-.342 5.632-.676a.75.75 0 01.878.645 49.17 49.17 0 01.376 5.452.657.657 0 01-.66.664c-.354 0-.675-.186-.958-.401a1.647 1.647 0 00-1.003-.349c-1.035 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401.332 0 .598.278.578.61-.114 1.91-.342 3.79-.676 5.632a.75.75 0 01-.645.878 48.394 48.394 0 01-5.452.376c-.323.019-.588-.222-.617-.543C15.022 18.716 12.5 16.195 12.5 13c0-3.195 2.522-5.716 5.725-5.716.297-.4.54-.849.725-1.337V5.25a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v13.5c0 .414.336.75.75.75h4.5c.414 0 .75-.336.75-.75V5.337z"/>
                  <path d="M7.5 15a.75.75 0 01.75-.75h.75a.75.75 0 01.75.75v.75a.75.75 0 01-.75.75h-.75a.75.75 0 01-.75-.75V15zM7.5 12a.75.75 0 01.75-.75h.75a.75.75 0 01.75.75v.75a.75.75 0 01-.75.75h-.75a.75.75 0 01-.75-.75V12zM7.5 9a.75.75 0 01.75-.75h.75a.75.75 0 01.75.75v.75a.75.75 0 01-.75.75h-.75a.75.75 0 01-.75-.75V9z"/>
                </svg>
                  Essential Information
                </h2>
                
                <div className="space-y-6">
                  {/* Location */}
                  <div className="flex items-start p-4 bg-slate-50 rounded-xl transition-all duration-200 hover:shadow-md">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-5 h-5 text-blue-600"
                      >
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-slate-500">From</p>
                      <p className="text-sm font-semibold text-slate-700 mt-1">{partner?.location || "Unknown"}</p>
                    </div>
                  </div>


                  <div className="flex items-start p-4 bg-slate-50 rounded-xl transition-all duration-200 hover:shadow-md">
                    <div className="p-2 bg-blue-100 rounded-lg">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-5 h-5 text-blue-600"
                    >
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-slate-500">Contact Me</p>
                      <p className="text-sm font-semibold text-slate-700 mt-1">{partner?.email || "Unknown"}</p>
                    </div>
                  </div>
                  
                  {/* Service Fees */}
                  <div className="flex items-start p-4 bg-slate-50 rounded-xl transition-all duration-200 hover:shadow-md">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="#000000"
                        className="w-5 h-5 text-green-600"
                      >
                        <path
                          d="M18.67,12.16a3.9,3.9,0,0,0-2.32-2.11,1,1,0,0,0-.63,1.9,1.87,1.87,0,0,1,1.12,2.53l-1.75,3.94A2.66,2.66,0,0,1,10,17.34V12h2a1,1,0,0,0,0-2H10V6A4,4,0,0,0,6,2,1,1,0,0,0,6,4,2,2,0,0,1,8,6v4H6a1,1,0,0,0,0,2H8v5.34a4.66,4.66,0,0,0,8.92,1.89l1.75-3.93A3.9,3.9,0,0,0,18.67,12.16Z"
                          style={{ fill: "rgb(0, 0, 0)" }}
                        />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-slate-500">Service Fees</p>
                      <p className="text-sm font-semibold text-slate-700 mt-1">BDT {partner?.rate || "Unknown"}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Available Slots Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200/50 overflow-hidden">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                  <svg 
                    className="w-6 h-6 mr-2 text-purple-600" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                  </svg>
                  Work Hours
                </h2>
                
                <div className="divide-y divide-slate-100">
                  {slots.map(slot => (
                    <div 
                      key={slot._id} 
                      className="grid grid-cols-2 items-center py-4 transition-all duration-200 hover:bg-slate-50 rounded-lg px-2"
                    >
                      <div className="text-sm font-medium text-slate-700">
                        {slot.label}
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                          {formatTime(slot.startTime)} - {formatTime(slot.endTime)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnersAbout;