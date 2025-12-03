import React, { useState } from 'react';
import { Truck, Map, User, Menu, X, MessageSquare } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  toggleChat: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, toggleChat }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: null },
    { id: 'book', label: 'Book a Truck', icon: <Truck className="w-5 h-5" /> },
    { id: 'track', label: 'Track Cargo', icon: <Map className="w-5 h-5" /> },
    { id: 'driver', label: 'Driver Portal', icon: <User className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col">
      {/* Navigation */}
      <nav className="bg-brand-900 text-white sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div 
              className="flex items-center space-x-2 cursor-pointer" 
              onClick={() => setActiveTab('home')}
            >
              <div className="bg-accent-500 p-2 rounded-lg">
                <Truck className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">Dispatch<span className="text-accent-500">Kenya</span></span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 text-sm font-medium transition-colors hover:text-accent-500 ${
                    activeTab === item.id ? 'text-accent-500' : 'text-slate-300'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-brand-800 border-t border-brand-700">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left ${
                    activeTab === item.id ? 'bg-brand-900 text-accent-500' : 'text-slate-300 hover:text-white hover:bg-brand-700'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8">
        <div className="container mx-auto px-4 text-center md:text-left grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Dispatch Kenya</h3>
            <p className="text-sm">Revolutionizing logistics in East Africa. Reliable, transparent, and fast.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>Port Clearance</li>
              <li>Long Haul Transport</li>
              <li>Last Mile Delivery</li>
              <li>Cold Chain</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
              <li>Cargo Insurance</li>
            </ul>
          </div>
          <div>
             <h4 className="text-white font-semibold mb-4">Contact</h4>
             <p className="text-sm">support@dispatch.co.ke</p>
             <p className="text-sm">+254 700 000 000</p>
             <p className="text-sm">Mombasa Road, Nairobi</p>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-8 pt-8 border-t border-slate-800 text-center text-xs">
          © {new Date().getFullYear()} Dispatch Kenya Ltd. All rights reserved.
        </div>
      </footer>

      {/* Floating Chat Button */}
      <button 
        onClick={toggleChat}
        className="fixed bottom-6 right-6 bg-accent-600 hover:bg-accent-500 text-white p-4 rounded-full shadow-2xl z-50 transition-transform hover:scale-105 flex items-center justify-center"
      >
        <MessageSquare className="w-6 h-6" />
      </button>
    </div>
  );
};

export default Layout;