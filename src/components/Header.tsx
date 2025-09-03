import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const notifications = [
    { id: 1, text: 'Nouvelle affiliation enregistrée', time: 'Il y a 5 min' },
    { id: 2, text: 'Paiement reçu: 350€', time: 'Il y a 2h' },
    { id: 3, text: 'Recommandation IA disponible', time: 'Il y a 3h' },
  ];

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
    if (showProfile) setShowProfile(false);
  };

  const toggleProfile = () => {
    setShowProfile(!showProfile);
    if (showNotifications) setShowNotifications(false);
  };

  const searchVariants = {
    initial: { width: '180px' },
    expanded: { width: '300px' },
  };

  return (
    <div className="bg-white shadow-md p-4 flex justify-between items-center z-10 relative">
      <div className="flex items-center">
        <button
          onClick={toggleSidebar}
          className="mr-4 text-gray-600 block md:hidden"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        
        <motion.div 
          className="flex items-center bg-gray-100 rounded-full overflow-hidden px-3 py-1"
          initial="initial"
          whileHover="expanded"
          variants={searchVariants}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input 
            type="text" 
            className="ml-2 bg-transparent border-none outline-none text-sm w-full text-gray-700" 
            placeholder="Rechercher..." 
          />
        </motion.div>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="relative">
          <motion.button 
            onClick={toggleNotifications}
            whileTap={{ scale: 0.95 }}
            className="relative p-2 text-gray-600 rounded-full hover:bg-gray-100"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </motion.button>
          
          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg z-50"
              >
                <div className="p-3 border-b">
                  <div className="flex justify-between items-center">
                    <h3 className="font-medium">Notifications</h3>
                    <span className="text-xs text-blue-500 cursor-pointer">Marquer tout comme lu</span>
                  </div>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((notification) => (
                    <motion.div 
                      key={notification.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: notification.id * 0.1 }}
                      className="p-3 border-b hover:bg-gray-50 cursor-pointer"
                    >
                      <div className="text-sm">{notification.text}</div>
                      <div className="text-xs text-gray-500 mt-1">{notification.time}</div>
                    </motion.div>
                  ))}
                </div>
                <div className="p-2 text-center">
                  <button className="text-sm text-blue-500 hover:underline">
                    Voir toutes les notifications
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <div className="relative">
          <motion.button 
            onClick={toggleProfile}
            whileTap={{ scale: 0.95 }}
            className="flex items-center text-gray-700"
          >
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
              TD
            </div>
          </motion.button>
          
          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg z-50"
              >
                <div className="p-3 border-b">
                  <div className="font-medium">Thomas Durand</div>
                  <div className="text-xs text-gray-500">admin@affilipay.fr</div>
                </div>
                <div>
                  {['Mon profil', 'Paramètres', 'Aide', 'Déconnexion'].map((item, index) => (
                    <motion.div 
                      key={index}
                      className="p-2 hover:bg-gray-50 cursor-pointer text-sm"
                      whileHover={{ x: 5 }}
                    >
                      {item}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Header;
