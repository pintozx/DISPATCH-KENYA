import React, { useState } from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import Booking from './components/Booking';
import Tracking from './components/Tracking';
import DriverBoard from './components/DriverBoard';
import ChatAssistant from './components/ChatAssistant';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [history, setHistory] = useState<string[]>([]);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleNavigate = (targetTab: string) => {
    if (targetTab === activeTab) return;

    // Smart History Logic:
    // If we are navigating to a tab that is already in our history,
    // we should "rewind" to that point instead of adding to the stack.
    // This prevents infinite loops like Home -> Book -> Home -> Book...
    const existingIndex = history.indexOf(targetTab);
    
    if (existingIndex !== -1) {
      // Cut the history back to just before the target tab
      setHistory(prev => prev.slice(0, existingIndex));
      setActiveTab(targetTab);
    } else {
      // Normal forward navigation
      setHistory(prev => [...prev, activeTab]);
      setActiveTab(targetTab);
    }
  };

  const handleBack = () => {
    if (history.length === 0) {
      // Fallback: If history is empty but we aren't home, go home
      if (activeTab !== 'home') {
        setActiveTab('home');
      }
      return;
    }
    
    // Pop the last element from history
    const newHistory = [...history];
    const prevTab = newHistory.pop();
    
    setHistory(newHistory);
    if (prevTab) {
      setActiveTab(prevTab);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Hero onBookNow={() => handleNavigate('book')} />;
      case 'book':
        return <Booking onBack={handleBack} onNavigate={handleNavigate} />;
      case 'track':
        return <Tracking onBack={handleBack} />;
      case 'driver':
        return <DriverBoard onBack={handleBack} />;
      default:
        return <Hero onBookNow={() => handleNavigate('book')} />;
    }
  };

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={handleNavigate} 
      toggleChat={() => setIsChatOpen(!isChatOpen)}
    >
      {renderContent()}
      <ChatAssistant isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </Layout>
  );
};

export default App;