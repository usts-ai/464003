import React from 'react';
import { motion } from 'framer-motion';

const RecommendationsAI: React.FC = () => {
  const recommendations = [
    {
      id: 1,
      title: "Optimisation des commissions",
      description: "Augmenter les commissions pour les produits technologiques de 2% pourrait améliorer le taux de conversion de 15%.",
      impact: "Élevé",
      impactColor: "bg-green-500",
      confidence: 92
    },
    {
      id: 2,
      title: "Segmentation des affiliés",
      description: "Créer un programme VIP pour les 8% d'affiliés les plus performants pourrait augmenter les ventes de 23%.",
      impact: "Moyen",
      impactColor: "bg-yellow-500",
      confidence: 87
    },
    {
      id: 3,
      title: "Automatisation des paiements",
      description: "Réduire le seuil minimum de paiement pour les nouveaux affiliés pourrait augmenter l'engagement de 34%.",
      impact: "Élevé",
      impactColor: "bg-green-500",
      confidence: 89
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center">
          <span className="text-xl mr-2">🤖</span>
          Recommandations IA
        </h3>
        <button className="text-sm text-blue-500 hover:text-blue-700 flex items-center">
          Voir tout
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <motion.div 
        className="space-y-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {recommendations.map((item) => (
          <motion.div 
            key={item.id} 
            className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors cursor-pointer"
            variants={itemVariants}
            whileHover={{ x: 5 }}
          >
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-medium text-gray-800">{item.title}</h4>
                <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                <div className="mt-3 flex items-center">
                  <span className={`${item.impactColor} w-2 h-2 rounded-full mr-2`}></span>
                  <span className="text-xs font-medium text-gray-700">Impact: {item.impact}</span>
                  <div className="ml-4 bg-gray-200 h-1.5 w-24 rounded-full overflow-hidden">
                    <div 
                      className="bg-blue-500 h-full rounded-full" 
                      style={{ width: `${item.confidence}%` }}
                    ></div>
                  </div>
                  <span className="ml-2 text-xs text-gray-600">Confiance {item.confidence}%</span>
                </div>
              </div>
              <motion.button 
                className="text-blue-500 p-1 rounded-full hover:bg-blue-50"
                whileTap={{ scale: 0.95 }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>
      
      <div className="mt-6 pt-4 border-t border-gray-100">
        <motion.button 
          className="w-full py-3 bg-blue-50 text-blue-600 rounded-lg font-medium flex items-center justify-center hover:bg-blue-100 transition-colors"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <span className="mr-2">✨</span>
          Générer plus de recommandations
        </motion.button>
      </div>
    </motion.div>
  );
};

export default RecommendationsAI;
