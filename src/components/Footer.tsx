import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    { icon: '𝕏', url: '#', label: 'Twitter' },
    { icon: '𝕗', url: '#', label: 'Facebook' },
    { icon: '𝕝', url: '#', label: 'LinkedIn' },
    { icon: '𝕚', url: '#', label: 'Instagram' }
  ];
  
  const quickLinks = [
    { name: 'Accueil', url: '#' },
    { name: 'Fonctionnalités', url: '#' },
    { name: 'Tarification', url: '#' },
    { name: 'Blog', url: '#' },
    { name: 'Contact', url: '#' }
  ];
  
  const legalLinks = [
    { name: 'Confidentialité', url: '#' },
    { name: 'CGU', url: '#' },
    { name: 'Mentions légales', url: '#' },
    { name: 'Cookies', url: '#' }
  ];

  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="container mx-auto py-6 px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <div className="flex items-center">
            <motion.div 
              className="text-xl font-bold text-blue-600 flex items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-2xl mr-2">⚡</span>
              <span>AffiliPay IA</span>
            </motion.div>
          </div>
          
          <div className="flex space-x-1">
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.url}
                aria-label={link.label}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-blue-100 hover:text-blue-600 transition-colors"
                whileHover={{ scale: 1.1, backgroundColor: "#EBF5FF" }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-6">
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-4">À propos</h4>
            <p className="text-sm text-gray-600">
              AffiliPay IA est une plateforme SaaS intégrant des fonctionnalités d'intelligence artificielle 
              pour automatiser les paiements et gérer les affiliations.
            </p>
            <div className="mt-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="text-sm bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors"
              >
                Nous contacter
              </motion.button>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-4">Liens rapides</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index }}
                >
                  <a 
                    href={link.url} 
                    className="text-sm text-gray-600 hover:text-blue-600 hover:underline transition-colors flex items-center"
                  >
                    <svg className="w-3 h-3 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-4">Newsletter</h4>
            <p className="text-sm text-gray-600 mb-3">
              Recevez nos actualités et nos meilleures recommandations.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Votre email"
                className="text-sm flex-1 px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="bg-blue-500 text-white px-4 py-2 rounded-r-md hover:bg-blue-600 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </motion.button>
            </div>
          </div>
        </div>
        
        <div className="pt-4 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center">
          <div className="text-xs text-gray-500">
            &copy; {currentYear} AffiliPay IA. Tous droits réservés.
          </div>
          
          <div className="flex flex-wrap justify-center space-x-4 mt-2 md:mt-0">
            {legalLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.url}
                className="text-xs text-gray-500 hover:text-blue-600 hover:underline transition-colors"
                whileHover={{ y: -1 }}
              >
                {link.name}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
