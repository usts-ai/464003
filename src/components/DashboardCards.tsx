import React from 'react';
import { motion } from 'framer-motion';

const DashboardCards: React.FC = () => {
  const cards = [
    {
      id: 1,
      title: 'Revenu Total',
      value: '14 823 €',
      change: '+12,5%',
      isPositive: true,
      icon: '💰',
      color: 'from-blue-500 to-blue-600',
      shadowColor: 'shadow-blue-200'
    },
    {
      id: 2,
      title: 'Affiliés Actifs',
      value: '273',
      change: '+8,2%',
      isPositive: true,
      icon: '👥',
      color: 'from-purple-500 to-purple-600',
      shadowColor: 'shadow-purple-200'
    },
    {
      id: 3,
      title: 'Taux de Conversion',
      value: '6,8%',
      change: '+1,2%',
      isPositive: true,
      icon: '📈',
      color: 'from-green-500 to-green-600',
      shadowColor: 'shadow-green-200'
    },
    {
      id: 4,
      title: 'Tx. Recommandation',
      value: '92%',
      change: '-0,5%',
      isPositive: false,
      icon: '🤖',
      color: 'from-yellow-500 to-amber-600',
      shadowColor: 'shadow-amber-200'
    }
  ];

  const cardVariants = {
    initial: { y: 20, opacity: 0 },
    animate: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card, index) => (
        <motion.div
          key={card.id}
          custom={index}
          variants={cardVariants}
          initial="initial"
          animate="animate"
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
          className={`bg-gradient-to-br ${card.color} p-6 rounded-2xl text-white ${card.shadowColor} shadow-lg relative overflow-hidden`}
        >
          <div className="flex justify-between items-start">
            <div>
              <div className="text-sm font-medium opacity-80">{card.title}</div>
              <div className="text-2xl font-bold mt-2">{card.value}</div>
              <div className={`text-xs mt-2 flex items-center ${card.isPositive ? 'text-green-100' : 'text-red-100'}`}>
                <span className="mr-1">
                  {card.isPositive ? '▲' : '▼'}
                </span>
                {card.change} <span className="ml-1">ce mois</span>
              </div>
            </div>
            <div className="text-3xl bg-white bg-opacity-20 p-2 rounded-lg">
              {card.icon}
            </div>
          </div>
          <motion.div
            className="absolute -bottom-10 -right-10 w-24 h-24 rounded-full bg-white opacity-10"
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
        </motion.div>
      ))}
    </div>
  );
};

export default DashboardCards;
