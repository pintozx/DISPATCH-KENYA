import React, { useState } from 'react';
import { generateSmartQuote } from '../services/geminiService';
import { LOCATIONS, CARGO_OPTIONS } from '../constants';
import { CargoType, AIQuoteResponse, TransportOption } from '../types';
import { MapPin, Box, Scale, ArrowRight, Loader2, AlertTriangle, CheckCircle, Info, Map, Star, ShieldCheck, Clock, Truck, ArrowLeft, CreditCard, Smartphone, Lock } from 'lucide-react';

interface BookingProps {
  onBack: () => void;
  onNavigate: (tab: string) => void;
}

const Booking: React.FC<BookingProps> = ({ onBack, onNavigate }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    origin: LOCATIONS[0].name,
    destination: LOCATIONS[1].name,
    cargoType: CargoType.CONTAINER_40FT,
    weight: 20
  });
  const [quote, setQuote] = useState<AIQuoteResponse | null>(null);
  const [selectedOption, setSelectedOption] = useState<TransportOption | null>(null);

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<'mpesa' | 'card'>('mpesa');
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success'>('idle');
  const [mpesaPhone, setMpesaPhone] = useState('');
  const [bookingRef, setBookingRef] = useState('');

  const handleQuoteRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await generateSmartQuote(formData);
      setQuote(result);
      setStep(2);
      setSelectedOption(null); // Reset selection
    } catch (err) {
      console.error(err);
      alert("Failed to generate quote. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (option: TransportOption) => {
      setSelectedOption(option);
  };

  const proceedToPayment = () => {
    if (selectedOption) {
      setStep(3);
    }
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentStatus('processing');

    // Simulate API call
    setTimeout(() => {
      setPaymentStatus('success');
      setBookingRef(`DK-${Math.floor(10000 + Math.random() * 90000)}`);
    }, 3000);
  };

  const resetForm = () => {
    setStep(1);
    setQuote(null);
    setSelectedOption(null);
    setPaymentStatus('idle');
    setBookingRef('');
  };

  const calculateRatePerMile = (price: number, km: number) => {
    const miles = km * 0.621371;
    if (miles <= 0) return "0.00";
    return (price / miles).toFixed(2);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        <button 
          onClick={step === 1 ? onBack : () => setStep(prev => (prev - 1) as any)}
          className="inline-flex items-center px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:text-brand-600 hover:border-brand-300 hover:bg-slate-50 transition-all shadow-sm font-medium mb-6 group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>

        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-brand-900">
            {step === 1 && "Book a Truck"}
            {step === 2 && "Select Transport"}
            {step === 3 && "Secure Payment"}
          </h2>
          <p className="text-slate-600 mt-2">
            {step === 1 && "Get instant AI-powered quotes from top transporters."}
            {step === 2 && "Choose the best rate and vehicle for your cargo."}
            {step === 3 && "Complete your booking safely and securely."}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
          {/* Progress Bar */}
          <div className="flex w-full bg-slate-100 h-2">
            <div 
              className="h-full bg-accent-500 transition-all duration-500"
              style={{ width: step === 1 ? '33%' : step === 2 ? '66%' : '100%' }}
            ></div>
          </div>

          {step === 1 && (
            <div className="p-8 md:p-12">
              <form onSubmit={handleQuoteRequest} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">Pick-up Location</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <select 
                        className="block w-full pl-10 pr-4 py-3 border-slate-200 rounded-lg focus:ring-brand-500 focus:border-brand-500 bg-slate-50"
                        value={formData.origin}
                        onChange={(e) => setFormData({...formData, origin: e.target.value})}
                      >
                        {LOCATIONS.map(loc => (
                          <option key={loc.name} value={loc.name}>{loc.name} ({loc.country})</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">Drop-off Destination</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <select 
                        className="block w-full pl-10 pr-4 py-3 border-slate-200 rounded-lg focus:ring-brand-500 focus:border-brand-500 bg-slate-50"
                        value={formData.destination}
                        onChange={(e) => setFormData({...formData, destination: e.target.value})}
                      >
                        {LOCATIONS.map(loc => (
                          <option key={loc.name} value={loc.name}>{loc.name} ({loc.country})</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">Cargo Type</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Box className="h-5 w-5" />
                      </div>
                      <select 
                        className="block w-full pl-10 pr-4 py-3 border-slate-200 rounded-lg focus:ring-brand-500 focus:border-brand-500 bg-slate-50"
                        value={formData.cargoType}
                        onChange={(e) => setFormData({...formData, cargoType: e.target.value as CargoType})}
                      >
                        {CARGO_OPTIONS.map(opt => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">Estimated Weight (Tonnes)</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Scale className="h-5 w-5" />
                      </div>
                      <input 
                        type="number"
                        min="1"
                        max="60"
                        className="block w-full pl-10 pr-4 py-3 border-slate-200 rounded-lg focus:ring-brand-500 focus:border-brand-500 bg-slate-50"
                        value={formData.weight}
                        onChange={(e) => setFormData({...formData, weight: parseInt(e.target.value) || 0})}
                      />
                    </div>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 rounded-lg shadow-lg flex items-center justify-center space-x-2 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin w-5 h-5" />
                      <span>Finding Trucks...</span>
                    </>
                  ) : (
                    <>
                      <span>Get Quotes</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
                <div className="flex items-start space-x-2 text-slate-500 text-xs bg-blue-50 p-4 rounded-lg">
                    <Info className="w-4 h-4 flex-shrink-0 mt-0.5 text-blue-500" />
                    <p>Our AI analyzes current fuel prices, road traffic data, and border wait times to give you the most accurate market rate available.</p>
                </div>
              </form>
            </div>
          )}

          {step === 2 && quote && (
            <div className="p-6 md:p-10 animate-fade-in bg-slate-50">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-brand-900">Choose Your Transporter</h3>
                  <p className="text-slate-600 text-sm mt-1">Found {quote.options.length} verified trucks for your route ({quote.distanceKm} km).</p>
                </div>
                <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm text-sm">
                   <Map className="w-4 h-4 text-brand-500" />
                   <span className="text-slate-700 font-medium">{quote.routeAdvice.substring(0, 60)}...</span>
                </div>
              </div>

              <div className="grid gap-6 mb-8">
                 {quote.options.map((option: TransportOption) => (
                    <div 
                      key={option.id}
                      onClick={() => handleSelectOption(option)}
                      className={`relative bg-white rounded-xl p-6 border-2 transition-all cursor-pointer hover:shadow-md ${
                        selectedOption?.id === option.id 
                        ? 'border-brand-500 shadow-lg ring-1 ring-brand-500' 
                        : 'border-transparent hover:border-slate-200 shadow-sm'
                      }`}
                    >
                      {selectedOption?.id === option.id && (
                        <div className="absolute top-0 right-0 bg-brand-500 text-white p-1 rounded-bl-xl rounded-tr-lg">
                           <CheckCircle className="w-5 h-5" />
                        </div>
                      )}

                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                         {/* Provider Info */}
                         <div className="flex-grow">
                            <div className="flex items-center space-x-3 mb-2">
                               <h4 className="font-bold text-lg text-slate-800">{option.provider}</h4>
                               <div className="flex items-center bg-yellow-100 px-2 py-0.5 rounded text-xs text-yellow-800 font-bold">
                                  <Star className="w-3 h-3 fill-yellow-500 text-yellow-500 mr-1" />
                                  {option.rating}
                               </div>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-sm text-slate-500">
                               <div className="flex items-center">
                                  <Truck className="w-4 h-4 mr-1.5 text-slate-400" />
                                  {option.vehicleType}
                               </div>
                               <div className="flex items-center">
                                  <Clock className="w-4 h-4 mr-1.5 text-slate-400" />
                                  {option.estimatedDays} Days Transit
                               </div>
                               <div className="flex items-center text-green-600">
                                  <ShieldCheck className="w-4 h-4 mr-1.5" />
                                  Verified & Insured
                               </div>
                            </div>
                         </div>

                         {/* Price Info */}
                         <div className="text-right flex-shrink-0 min-w-[150px] flex flex-col items-end">
                            <div className="text-3xl font-extrabold text-brand-900">
                               <span className="text-sm font-normal text-slate-400 mr-1">{option.currency}</span>
                               {option.price.toLocaleString()}
                            </div>
                            <div 
                              className="text-xs text-brand-600 mt-2 mb-3 font-bold bg-brand-50 inline-block px-2 py-1 rounded border border-brand-200"
                              title={`Based on ${quote.distanceKm} km`}
                            >
                               {option.currency} {calculateRatePerMile(option.price, quote.distanceKm)} / mile
                            </div>
                            <button 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleSelectOption(option);
                                    setTimeout(() => setStep(3), 100);
                                }}
                                className="bg-accent-600 hover:bg-accent-700 text-white font-bold py-2 px-6 rounded-lg shadow-md hover:shadow-lg transition-all text-sm"
                            >
                                Book Now
                            </button>
                         </div>
                      </div>
                    </div>
                 ))}
              </div>

              {quote.riskFactors.length > 0 && (
                <div className="bg-orange-50 rounded-xl p-4 border border-orange-100 mb-8 flex items-start space-x-3">
                     <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                     <div>
                       <h5 className="font-semibold text-orange-900 text-sm">Potential Route Risks</h5>
                       <p className="text-orange-800 text-sm">{quote.riskFactors.join('. ')}</p>
                     </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-slate-200">
                <button 
                  onClick={resetForm}
                  className="flex-1 bg-white hover:bg-slate-50 text-slate-700 font-semibold py-4 rounded-lg border border-slate-300 transition-all"
                >
                  Back to Search
                </button>
                <button 
                  disabled={!selectedOption}
                  className="flex-1 bg-brand-800 hover:bg-brand-900 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-4 rounded-lg shadow-lg flex items-center justify-center space-x-2 transition-all"
                  onClick={proceedToPayment}
                >
                  <span>Proceed to Payment</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

            </div>
          )}

          {step === 3 && selectedOption && (
             <div className="p-6 md:p-10 animate-fade-in bg-slate-50">
               {paymentStatus === 'success' ? (
                  <div className="text-center py-12">
                     <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-10 h-10 text-green-600" />
                     </div>
                     <h3 className="text-3xl font-bold text-slate-900 mb-2">Payment Successful!</h3>
                     <p className="text-slate-600 mb-8">Your booking has been confirmed.</p>
                     
                     <div className="bg-white p-6 rounded-xl border border-slate-200 max-w-md mx-auto mb-8 text-left">
                        <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-100">
                           <span className="text-slate-500 text-sm">Booking Reference</span>
                           <span className="font-mono font-bold text-slate-900">{bookingRef}</span>
                        </div>
                        <div className="flex justify-between items-center mb-2">
                           <span className="text-slate-500 text-sm">Amount Paid</span>
                           <span className="font-bold text-brand-600">{selectedOption.currency} {selectedOption.price.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                           <span className="text-slate-500 text-sm">Transporter</span>
                           <span className="font-medium text-slate-800">{selectedOption.provider}</span>
                        </div>
                     </div>

                     <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button 
                           onClick={() => onNavigate('track')}
                           className="bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-all"
                        >
                           Track Shipment
                        </button>
                        <button 
                           onClick={() => onNavigate('home')}
                           className="bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 font-bold py-3 px-8 rounded-lg transition-all"
                        >
                           Return Home
                        </button>
                     </div>
                  </div>
               ) : (
                  <div className="grid md:grid-cols-2 gap-10">
                     {/* Order Summary */}
                     <div className="space-y-6">
                        <h3 className="font-bold text-xl text-slate-800">Order Summary</h3>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-4">
                           <div className="flex items-start space-x-3 pb-4 border-b border-slate-100">
                              <Truck className="w-5 h-5 text-brand-500 mt-1" />
                              <div>
                                 <div className="font-bold text-slate-900">{selectedOption.provider}</div>
                                 <div className="text-sm text-slate-500">{selectedOption.vehicleType}</div>
                              </div>
                           </div>
                           <div className="space-y-3">
                              <div className="flex justify-between text-sm">
                                 <span className="text-slate-500">From</span>
                                 <span className="font-medium text-slate-800 text-right">{formData.origin}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                 <span className="text-slate-500">To</span>
                                 <span className="font-medium text-slate-800 text-right">{formData.destination}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                 <span className="text-slate-500">Cargo</span>
                                 <span className="font-medium text-slate-800 text-right">{formData.weight}T {formData.cargoType}</span>
                              </div>
                           </div>
                           <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                              <span className="font-bold text-slate-900">Total</span>
                              <span className="font-extrabold text-2xl text-brand-600">{selectedOption.currency} {selectedOption.price.toLocaleString()}</span>
                           </div>
                        </div>
                        <div className="bg-blue-50 p-4 rounded-lg flex items-start space-x-3">
                           <ShieldCheck className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                           <p className="text-sm text-blue-800">Your payment is held in escrow until the driver picks up the cargo. 100% money-back guarantee.</p>
                        </div>
                     </div>

                     {/* Payment Form */}
                     <div>
                        <h3 className="font-bold text-xl text-slate-800 mb-6">Payment Method</h3>
                        
                        <div className="flex space-x-4 mb-8">
                           <button 
                              onClick={() => setPaymentMethod('mpesa')}
                              className={`flex-1 py-4 px-4 rounded-xl border-2 flex flex-col items-center space-y-2 transition-all ${
                                 paymentMethod === 'mpesa' 
                                 ? 'border-green-500 bg-green-50 text-green-700' 
                                 : 'border-slate-200 hover:border-slate-300 text-slate-500'
                              }`}
                           >
                              <Smartphone className="w-6 h-6" />
                              <span className="font-bold">M-Pesa</span>
                           </button>
                           <button 
                              onClick={() => setPaymentMethod('card')}
                              className={`flex-1 py-4 px-4 rounded-xl border-2 flex flex-col items-center space-y-2 transition-all ${
                                 paymentMethod === 'card' 
                                 ? 'border-brand-500 bg-brand-50 text-brand-700' 
                                 : 'border-slate-200 hover:border-slate-300 text-slate-500'
                              }`}
                           >
                              <CreditCard className="w-6 h-6" />
                              <span className="font-bold">Card</span>
                           </button>
                        </div>

                        <form onSubmit={handlePayment}>
                           {paymentMethod === 'mpesa' ? (
                              <div className="space-y-4 animate-fade-in">
                                 <div className="space-y-2">
                                    <label className="block text-sm font-medium text-slate-700">M-Pesa Phone Number</label>
                                    <div className="relative">
                                       <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 font-medium">+254</span>
                                       <input 
                                          type="tel" 
                                          placeholder="712 345 678"
                                          className="block w-full pl-14 pr-4 py-3 border-slate-200 rounded-lg focus:ring-green-500 focus:border-green-500"
                                          value={mpesaPhone}
                                          onChange={(e) => setMpesaPhone(e.target.value)}
                                          required
                                       />
                                    </div>
                                    <p className="text-xs text-slate-500">You will receive an STK prompt on this number.</p>
                                 </div>
                                 <button 
                                    type="submit"
                                    disabled={paymentStatus === 'processing'}
                                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg shadow-lg flex items-center justify-center space-x-2 transition-all mt-6 disabled:opacity-70"
                                 >
                                    {paymentStatus === 'processing' ? (
                                       <>
                                          <Loader2 className="animate-spin w-5 h-5" />
                                          <span>Check your phone...</span>
                                       </>
                                    ) : (
                                       <>
                                          <span>Pay with M-Pesa</span>
                                          <ArrowRight className="w-5 h-5" />
                                       </>
                                    )}
                                 </button>
                              </div>
                           ) : (
                              <div className="space-y-4 animate-fade-in">
                                 <div className="space-y-2">
                                    <label className="block text-sm font-medium text-slate-700">Card Number</label>
                                    <div className="relative">
                                       <CreditCard className="absolute inset-y-0 left-0 pl-3 w-8 h-full text-slate-400" />
                                       <input 
                                          type="text" 
                                          placeholder="0000 0000 0000 0000"
                                          className="block w-full pl-10 pr-4 py-3 border-slate-200 rounded-lg focus:ring-brand-500 focus:border-brand-500"
                                          required
                                       />
                                    </div>
                                 </div>
                                 <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                       <label className="block text-sm font-medium text-slate-700">Expiry</label>
                                       <input 
                                          type="text" 
                                          placeholder="MM/YY"
                                          className="block w-full px-4 py-3 border-slate-200 rounded-lg focus:ring-brand-500 focus:border-brand-500"
                                          required
                                       />
                                    </div>
                                    <div className="space-y-2">
                                       <label className="block text-sm font-medium text-slate-700">CVC</label>
                                       <div className="relative">
                                          <Lock className="absolute inset-y-0 left-0 pl-3 w-7 h-full text-slate-400" />
                                          <input 
                                             type="text" 
                                             placeholder="123"
                                             className="block w-full pl-10 pr-4 py-3 border-slate-200 rounded-lg focus:ring-brand-500 focus:border-brand-500"
                                             required
                                          />
                                       </div>
                                    </div>
                                 </div>
                                 <button 
                                    type="submit"
                                    disabled={paymentStatus === 'processing'}
                                    className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 rounded-lg shadow-lg flex items-center justify-center space-x-2 transition-all mt-6 disabled:opacity-70"
                                 >
                                    {paymentStatus === 'processing' ? (
                                       <>
                                          <Loader2 className="animate-spin w-5 h-5" />
                                          <span>Processing...</span>
                                       </>
                                    ) : (
                                       <>
                                          <span>Pay Now</span>
                                          <ArrowRight className="w-5 h-5" />
                                       </>
                                    )}
                                 </button>
                              </div>
                           )}
                           <div className="mt-4 flex items-center justify-center space-x-2 text-slate-400 text-xs">
                              <Lock className="w-3 h-3" />
                              <span>Encrypted and Secure Payment</span>
                           </div>
                        </form>
                     </div>
                  </div>
               )}
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Booking;