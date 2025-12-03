import React, { useState } from 'react';
import { MOCK_SHIPMENTS } from '../constants';
import { Search, MapPin, Truck, CheckCircle, Circle, Package, ArrowLeft } from 'lucide-react';
import { Shipment, TripStatus } from '../types';

interface TrackingProps {
  onBack: () => void;
}

const Tracking: React.FC<TrackingProps> = ({ onBack }) => {
  const [searchId, setSearchId] = useState('');
  const [activeShipment, setActiveShipment] = useState<Shipment | null>(null);
  const [error, setError] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = MOCK_SHIPMENTS.find(s => s.id === searchId);
    if (found) {
      setActiveShipment(found);
      setError('');
    } else {
      setActiveShipment(null);
      setError('Shipment ID not found. Please check your Bill of Lading number.');
    }
  };

  const getStatusColor = (status: TripStatus) => {
    switch (status) {
      case TripStatus.DELIVERED: return 'text-green-600 bg-green-100';
      case TripStatus.IN_TRANSIT: return 'text-blue-600 bg-blue-100';
      case TripStatus.AT_BORDER: return 'text-orange-600 bg-orange-100';
      default: return 'text-slate-600 bg-slate-100';
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <button 
          onClick={onBack}
          className="inline-flex items-center px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:text-brand-600 hover:border-brand-300 hover:bg-slate-50 transition-all shadow-sm font-medium mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>

        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-brand-900">Track Your Cargo</h2>
          <p className="text-slate-600 mt-2">Enter your Shipment ID to see real-time status updates.</p>
        </div>

        {/* Search Bar */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 mb-8">
          <form onSubmit={handleSearch} className="flex gap-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search className="h-5 w-5" />
              </div>
              <input
                type="text"
                placeholder="Enter Shipment ID (e.g. DK-89231)"
                className="block w-full pl-10 pr-4 py-3 border-slate-200 rounded-lg focus:ring-brand-500 focus:border-brand-500"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
              />
            </div>
            <button type="submit" className="bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
              Track
            </button>
          </form>
          {error && <p className="text-red-500 text-sm mt-3 ml-1">{error}</p>}
        </div>

        {activeShipment && (
          <div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden animate-fade-in">
             <div className="bg-brand-900 p-6 text-white flex justify-between items-start md:items-center flex-col md:flex-row gap-4">
                <div>
                  <h3 className="text-2xl font-bold">{activeShipment.id}</h3>
                  <div className="flex items-center space-x-2 text-brand-100 text-sm mt-1">
                    <Truck className="w-4 h-4" />
                    <span>{activeShipment.driverName} • {activeShipment.driverPlate}</span>
                  </div>
                </div>
                <div className={`px-4 py-2 rounded-full font-bold text-sm ${getStatusColor(activeShipment.status)} bg-opacity-100`}>
                  {activeShipment.status}
                </div>
             </div>

             <div className="p-8">
                {/* Visual Route Progress */}
                <div className="relative mb-12 mt-4">
                   <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-200 -translate-y-1/2 rounded-full"></div>
                   <div 
                     className="absolute top-1/2 left-0 h-1 bg-brand-500 -translate-y-1/2 rounded-full transition-all duration-1000"
                     style={{ width: `${activeShipment.progress}%` }}
                   ></div>
                   
                   <div className="relative flex justify-between">
                      {/* Origin */}
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 bg-brand-500 rounded-full flex items-center justify-center text-white z-10 ring-4 ring-white">
                           <Package className="w-4 h-4" />
                        </div>
                        <div className="mt-4 text-center">
                          <p className="font-bold text-slate-800 text-sm">{activeShipment.origin}</p>
                          <p className="text-slate-500 text-xs">Origin</p>
                        </div>
                      </div>

                      {/* Moving Truck Icon */}
                      {activeShipment.progress > 0 && activeShipment.progress < 100 && (
                        <div 
                          className="absolute top-1/2 -translate-y-1/2 z-20 transition-all duration-1000"
                          style={{ left: `${activeShipment.progress}%`, transform: `translate(-50%, -50%)` }}
                        >
                           <div className="bg-white p-2 rounded-full shadow-md border border-brand-200">
                             <Truck className="w-6 h-6 text-brand-600" />
                           </div>
                           <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-brand-900 text-white text-xs px-2 py-1 rounded">
                             Current Location
                           </div>
                        </div>
                      )}

                      {/* Destination */}
                      <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white z-10 ring-4 ring-white ${activeShipment.progress === 100 ? 'bg-brand-500' : 'bg-slate-300'}`}>
                           <MapPin className="w-4 h-4" />
                        </div>
                        <div className="mt-4 text-center">
                          <p className="font-bold text-slate-800 text-sm">{activeShipment.destination}</p>
                          <p className="text-slate-500 text-xs">Destination</p>
                        </div>
                      </div>
                   </div>
                </div>

                <div className="border-t border-slate-100 pt-6">
                   <h4 className="font-semibold text-slate-800 mb-4">Latest Updates</h4>
                   <div className="space-y-6 border-l-2 border-slate-200 ml-3 pl-6">
                      <div className="relative">
                         <div className="absolute -left-[29px] top-1 w-5 h-5 bg-green-500 rounded-full border-4 border-white"></div>
                         <p className="text-sm font-semibold text-slate-800">Latest Update</p>
                         <p className="text-sm text-slate-600">{activeShipment.lastUpdate}</p>
                         <p className="text-xs text-slate-400 mt-1">Today, 10:30 AM</p>
                      </div>
                      <div className="relative">
                         <div className="absolute -left-[29px] top-1 w-5 h-5 bg-slate-300 rounded-full border-4 border-white"></div>
                         <p className="text-sm font-semibold text-slate-800">Departure</p>
                         <p className="text-sm text-slate-600">Cargo loaded and truck departed from {activeShipment.origin}.</p>
                         <p className="text-xs text-slate-400 mt-1">Yesterday, 02:00 PM</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        )}

        {/* Available IDs for demo */}
        <div className="mt-8 text-center text-slate-400 text-xs">
          <p>Demo IDs: DK-89231, DK-99120, DK-11204</p>
        </div>
      </div>
    </div>
  );
};

export default Tracking;