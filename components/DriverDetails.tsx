
import React from 'react';
import { Driver } from '../types';

interface DriverDetailsProps {
  driver: Driver;
}

const DriverDetails: React.FC<DriverDetailsProps> = ({ driver }) => {
  return (
    <div className="flex flex-col h-full">
      {/* Header Info */}
      <div className="flex items-center gap-4 mb-8">
        <div className="relative">
          <img 
            src={driver.photo} 
            alt={driver.name} 
            className="w-16 h-16 rounded-full object-cover border-2 border-orange-100 shadow-sm"
          />
          <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 leading-tight">{driver.name}</h2>
          <div className="flex items-center gap-1.5 mt-0.5">
            <div className="flex items-center text-orange-500">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="font-bold text-sm ml-0.5">{driver.rating}</span>
            </div>
            <span className="text-gray-300">•</span>
            <span className="text-gray-500 text-sm font-medium">352 Deliveries</span>
          </div>
        </div>
      </div>

      {/* Vehicle Card */}
      <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-orange-100 p-2 rounded-lg">
              <svg className="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Vehicle</p>
              <p className="text-sm font-bold text-gray-800">{driver.vehicle}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Plate</p>
            <p className="text-sm font-bold text-gray-800">{driver.plate}</p>
          </div>
        </div>
      </div>

      {/* Progress / Status */}
      <div className="space-y-6 flex-grow">
        <div className="relative pl-8 pb-1 border-l-2 border-orange-500/20 ml-2">
          <div className="absolute -left-2 top-0 w-4 h-4 bg-orange-500 rounded-full border-2 border-white"></div>
          <div>
            <p className="text-xs font-bold text-orange-600 uppercase tracking-wider">On its way</p>
            <p className="text-lg font-bold text-gray-900 mt-1">Estimating arrival...</p>
            <p className="text-sm text-gray-500 mt-1">Driver is heading to your location</p>
          </div>
        </div>
        
        <div className="relative pl-8 ml-2">
          <div className="absolute -left-2 top-0 w-4 h-4 bg-gray-300 rounded-full border-2 border-white"></div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Drop-off</p>
            <p className="text-base font-semibold text-gray-800 mt-1">Your Delivery Address</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-8 pt-6 border-t border-gray-100">
        <button className="flex-1 flex items-center justify-center gap-2 py-4 px-4 bg-blue-50 text-blue-600 rounded-2xl font-bold transition-all hover:bg-blue-100 active:scale-95">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          Chat
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-4 px-4 bg-orange-500 text-white rounded-2xl font-bold shadow-lg shadow-orange-500/20 transition-all hover:bg-orange-600 active:scale-95">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          Call
        </button>
      </div>
    </div>
  );
};

export default DriverDetails;
