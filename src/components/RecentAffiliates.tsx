import React from 'react';
import { motion } from 'framer-motion';

const RecentAffiliates: React.FC = () => {
  const affiliates = [
    {
      id: 1,
      name: 'Marine Dupont',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80',
      date: 'Il y a 2 heures',
      status: 'Actif',
      statusColor: 'bg-green-500',
      earnings: '240€',
      performance: '+12%'
    },
    {
      id: 2,
      name: 'Lucas Martin',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80',
      date: 'Il y a 5 heures',
      status: 'Actif',
      statusColor: 'bg-green-500',
      earnings: '185€',
      performance: '+8%'
    },
    {
      id: 3,
      name: 'Sophie Bernard',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80',
      date: 'Il y a 8 heures',
      status: 'En attente',
      statusColor: 'bg-yellow-500',
      earnings: '0€',
      performance: '0%'
    },
    {
      id: 4,
      name: 'Thomas Laurent',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80',
      date: 'Il y a 1 jour',
      status: 'Actif',
      statusColor: 'bg-green-500',
      earnings: '310€',
      performance: '+15%'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center">
          <span className="text-xl mr-2">👥</span>
          Affiliés récents
        </h3>
        <button className="text-sm text-blue-500 hover:text-blue-700 flex items-center">
          Voir tout
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-sm text-left text-gray-500 border-b">
              <th className="pb-3 font-medium">Affilié</th>
              <th className="pb-3 font-medium">Statut</th>
              <th className="pb-3 font-medium">Gains</th>
              <th className="pb-3 font-medium">Performance</th>
              <th className="pb-3 font-medium sr-only">Actions</th>
            </tr>
          </thead>
          <tbody>
            {affiliates.map((affiliate, index) => (
              <motion.tr 
                key={affiliate.id} 
                className="text-sm border-b border-gray-100 hover:bg-gray-50"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ backgroundColor: 'rgba(243, 244, 246, 1)' }}
              >
                <td className="py-4">
                  <div className="flex items-center">
                    <img src={affiliate.avatar} alt={affiliate.name} className="w-8 h-8 rounded-full mr-3" />
                    <div>
                      <div className="font-medium text-gray-800">{affiliate.name}</div>
                      <div className="text-xs text-gray-500">{affiliate.date}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4">
                  <div className="flex items-center">
                    <div className={`${affiliate.statusColor} w-2 h-2 rounded-full mr-2`}></div>
                    <span>{affiliate.status}</span>
                  </div>
                </td>
                <td className="py-4 font-medium">{affiliate.earnings}</td>
                <td className="py-4 text-green-600">{affiliate.performance}</td>
                <td className="py-4 text-right">
                  <motion.button 
                    className="text-gray-400 hover:text-blue-500"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                  </motion.button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <motion.button 
        className="w-full mt-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium flex items-center justify-center hover:bg-gray-200 transition-colors"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        Ajouter un affilié
      </motion.button>
    </motion.div>
  );
};

export default RecentAffiliates;
