import React from 'react';
import { MOCK_SHIPMENTS } from '../constants';
import { TripStatus } from '../types';
import { MapPin, DollarSign, Calendar, Navigation, ArrowLeft } from 'lucide-react';

interface DriverBoardProps {
  onBack: () => void;
}

const DriverBoard: React.FC<DriverBoardProps> = ({ onBack }) => {
  // Mock available loads (not active shipments)
  // Distances added for rate calculation (approximate)
  const availableLoads = [
    {
      id: 'L-102',
      origin: 'Mombasa Port',
      destination: 'Nairobi Ind. Area',
      cargo: '20ft Container (Electronics)',
      weight: '18 Tonnes',
      price: 'KES 85,000',
      date: 'Ready Now',
      distance: 485
    },
    {
      id: 'L-105',
      origin: 'Nairobi ICD',
      destination: 'Kampala, Uganda',
      cargo: 'Loose Cargo (Construction)',
      weight: '22 Tonnes',
      price: 'USD 1,200',
      date: 'Tomorrow Morning',
      distance: 658
    },
    {
      id: 'L-109',
      origin: 'Mombasa Port',
      destination: 'Kigali, Rwanda',
      cargo: '40ft Container (Medical)',
      weight: '25 Tonnes',
      price: 'USD 2,800',
      date: 'Next Week',
      distance: 1640
    }
  ];

  const calculateRatePerMile = (priceStr: string, distanceKm: number) => {
    // Remove non-numeric characters to parse price
    const price = parseInt(priceStr.replace(/[^0-9]/g, ''));
    // Convert km to miles
    const miles = distanceKm * 0.621371;
    if (miles === 0) return '0.00';
    return (price / miles).toFixed(2);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        <button 
          onClick={onBack}
          className="inline-flex items-center px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:text-brand-600 hover:border-brand-300 hover:bg-slate-50 transition-all shadow-sm font-medium mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>

        <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-10">
          <div>
             <h2 className="text-3xl font-bold text-brand-900">Driver Portal</h2>
             <p className="text-slate-600 mt-2">Find your next load and manage active trips.</p>
          </div>
          <div className="mt-4 md:mt-0 bg-green-100 text-green-800 px-4 py-2 rounded-full font-bold text-sm flex items-center">
             <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
             Status: Verified Driver
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
           {/* Sidebar Stats */}
           <div className="space-y-6 lg:col-span-1">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h3 className="font-bold text-slate-800 mb-4">Earnings (This Month)</h3>
                <div className="text-3xl font-extrabold text-brand-600">KES 320,500</div>
                <div className="text-sm text-green-500 mt-1">↑ 12% from last month</div>
              </div>
              
              <div className="bg-brand-900 p-6 rounded-xl shadow-lg text-white">
                <h3 className="font-bold mb-4">Active Trip</h3>
                {MOCK_SHIPMENTS[0] ? (
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="text-brand-200 text-xs uppercase">From</div>
                        <div className="font-semibold">{MOCK_SHIPMENTS[0].origin}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-brand-200 text-xs uppercase">To</div>
                        <div className="font-semibold">{MOCK_SHIPMENTS[0].destination}</div>
                      </div>
                    </div>
                    <div className="w-full bg-brand-800 h-2 rounded-full mb-4">
                      <div className="bg-accent-500 h-2 rounded-full" style={{width: '65%'}}></div>
                    </div>
                    <button className="w-full bg-accent-600 hover:bg-accent-500 py-2 rounded-lg text-sm font-bold transition-colors">
                      Update Status
                    </button>
                  </div>
                ) : (
                  <p className="text-brand-200">No active trips.</p>
                )}
              </div>
           </div>

           {/* Loads Feed */}
           <div className="lg:col-span-2">
              <h3 className="font-bold text-slate-800 mb-4 text-xl">Available Loads</h3>
              <div className="space-y-4">
                {availableLoads.map((load) => (
                  <div key={load.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
                    <div className="flex justify-between items-start">
                       <div className="space-y-3">
                          <div className="flex items-center space-x-2">
                             <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-bold">{load.id}</span>
                             <span className="text-sm text-slate-500">{load.date}</span>
                          </div>
                          <div className="flex items-center space-x-3 text-slate-800 font-medium">
                             <MapPin className="w-4 h-4 text-brand-500" />
                             <span>{load.origin}</span>
                             <span className="text-slate-300">→</span>
                             <span>{load.destination}</span>
                          </div>
                          <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                             <span className="flex items-center"><Navigation className="w-3 h-3 mr-1"/> {load.weight}</span>
                             <span className="bg-brand-50 text-brand-700 px-2 py-0.5 rounded text-xs">{load.cargo}</span>
                          </div>
                       </div>
                       <div className="text-right">
                          <div className="text-2xl font-bold text-brand-900">{load.price}</div>
                          <div className="text-xs text-slate-500 mt-1 font-medium">
                             ~ {load.price.split(' ')[0]} {calculateRatePerMile(load.price, load.distance)} / mile
                          </div>
                          <button className="mt-4 bg-brand-600 hover:bg-brand-700 text-white px-6 py-2 rounded-lg font-semibold text-sm transition-colors shadow-sm">
                            Accept Load
                          </button>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DriverBoard;