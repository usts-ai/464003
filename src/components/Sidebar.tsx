import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface SidebarProps {
  isMobile: boolean;
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isMobile, isOpen, toggleSidebar }) => {
  const menuItems = [
    { id: 1, label: 'Tableau de bord', icon: '📊' },
    { id: 2, label: 'Affiliations', icon: '🔗' },
    { id: 3, label: 'Paiements', icon: '💰' },
    { id: 4, label: 'Recommandations IA', icon: '🤖' },
    { id: 5, label: 'Rapports', icon: '📈' },
    { id: 6, label: 'Paramètres', icon: '⚙️' }
  ];

  const [activeItem, setActiveItem] = useState(1);

  return (
    <>
      {isMobile && isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20" 
          onClick={toggleSidebar}
        />
      )}
      
      <motion.div
        className={`fixed h-full z-30 bg-[#007BFF] text-white ${isMobile ? 'w-64' : 'w-64 md:w-64'}`}
        initial={{ x: isMobile ? (isOpen ? 0 : '-100%') : 0 }}
        animate={{ x: isMobile ? (isOpen ? 0 : '-100%') : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <div className="flex justify-between items-center p-4 border-b border-blue-600">
          <motion.div 
            className="text-xl font-bold flex items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-2xl mr-2">⚡</span>
            <span>AffiliPay IA</span>
          </motion.div>
          {isMobile && (
            <button onClick={toggleSidebar} className="text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        
        <div className="mt-6 px-2">
          {menuItems.map((item) => (
            <motion.div
              key={item.id}
              className={`flex items-center p-3 mb-2 rounded-lg cursor-pointer transition-all duration-200 ${
                activeItem === item.id 
                  ? 'bg-blue-800 text-white' 
                  : 'text-blue-100 hover:bg-blue-700'
              }`}
              onClick={() => setActiveItem(item.id)}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="mr-3 text-xl">{item.icon}</span>
              <span>{item.label}</span>
              {activeItem === item.id && (
                <motion.div
                  className="ml-auto h-2 w-2 rounded-full bg-white"
                  layoutId="activeIndicator"
                />
              )}
            </motion.div>
          ))}
        </div>
        
        <div className="absolute bottom-4 left-0 right-0 p-4">
          <div className="bg-blue-800 p-3 rounded-lg">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-lg">
                👤
              </div>
              <div className="ml-3">
                <div className="font-medium">Thomas Durand</div>
                <div className="text-xs text-blue-200">Administrateur</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Sidebar;
