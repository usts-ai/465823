import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProcessingStats {
  totalProcessed: number;
  successful: number;
  failed: number;
  pending: number;
}

interface RecentActivity {
  id: string;
  fileName: string;
  status: 'success' | 'error' | 'processing';
  timestamp: string;
  size: string;
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<ProcessingStats>({
    totalProcessed: 1247,
    successful: 1198,
    failed: 37,
    pending: 12
  });

  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([
    { id: '1', fileName: 'facture_001.pdf', status: 'success', timestamp: '14:32', size: '2.4 MB' },
    { id: '2', fileName: 'facture_002.pdf', status: 'processing', timestamp: '14:31', size: '1.8 MB' },
    { id: '3', fileName: 'facture_003.pdf', status: 'success', timestamp: '14:29', size: '3.1 MB' },
    { id: '4', fileName: 'facture_004.pdf', status: 'error', timestamp: '14:25', size: '4.2 MB' },
    { id: '5', fileName: 'facture_005.pdf', status: 'success', timestamp: '14:22', size: '1.9 MB' },
  ]);

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  const chartData = [
    { month: 'Jan', value: 180 },
    { month: 'Fév', value: 220 },
    { month: 'Mar', value: 280 },
    { month: 'Avr', value: 350 },
    { month: 'Mai', value: 420 },
    { month: 'Jui', value: 380 }
  ];

  const maxValue = Math.max(...chartData.map(d => d.value));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <motion.header 
        className="bg-white/80 backdrop-blur-lg border-b border-white/20 sticky top-0 z-50"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <motion.div 
                className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center"
                whileHover={{ scale: 1.05, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-white font-bold text-lg">P</span>
              </motion.div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">PDF to XML Converter</h1>
                <p className="text-sm text-gray-500">Dashboard de gestion PEPPOL</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <motion.div 
                className="text-sm text-gray-600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {currentTime.toLocaleTimeString('fr-FR')}
              </motion.div>
              <motion.button 
                className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                </svg>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <motion.main 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Stats Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          variants={itemVariants}
        >
          <motion.div 
            className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Traités</p>
                <motion.p 
                  className="text-3xl font-bold text-gray-900"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                >
                  {stats.totalProcessed.toLocaleString()}
                </motion.p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Succès</p>
                <motion.p 
                  className="text-3xl font-bold text-green-600"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3, type: "spring" }}
                >
                  {stats.successful.toLocaleString()}
                </motion.p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Échecs</p>
                <motion.p 
                  className="text-3xl font-bold text-red-600"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, type: "spring" }}
                >
                  {stats.failed}
                </motion.p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">En attente</p>
                <motion.p 
                  className="text-3xl font-bold text-orange-600"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                >
                  {stats.pending}
                </motion.p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <motion.svg 
                  className="w-6 h-6 text-white" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </motion.svg>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Charts and Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart */}
          <motion.div 
            className="lg:col-span-2 bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg"
            variants={itemVariants}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Conversions mensuelles</h3>
              <motion.button 
                className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                Voir plus
              </motion.button>
            </div>
            <div className="h-64">
              <div className="flex items-end h-full space-x-4">
                {chartData.map((item, index) => (
                  <motion.div 
                    key={item.month}
                    className="flex-1 flex flex-col items-center"
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <motion.div 
                      className="w-full bg-gradient-to-t from-blue-500 to-purple-500 rounded-t-lg relative overflow-hidden"
                      initial={{ height: 0 }}
                      animate={{ height: `${(item.value / maxValue) * 200}px` }}
                      transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <motion.div 
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        animate={{ x: [-100, 200] }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                      />
                    </motion.div>
                    <span className="text-sm text-gray-600 mt-2">{item.month}</span>
                    <span className="text-xs text-gray-500">{item.value}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div 
            className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg"
            variants={itemVariants}
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Activité récente</h3>
            <div className="space-y-4">
              <AnimatePresence>
                {recentActivity.map((activity, index) => (
                  <motion.div 
                    key={activity.id}
                    className="flex items-center space-x-3 p-3 rounded-xl hover:bg-white/50 transition-colors cursor-pointer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                  >
                    <div className={`w-3 h-3 rounded-full ${
                      activity.status === 'success' ? 'bg-green-500' :
                      activity.status === 'error' ? 'bg-red-500' : 'bg-orange-500 animate-pulse'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {activity.fileName}
                      </p>
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <span>{activity.timestamp}</span>
                        <span>•</span>
                        <span>{activity.size}</span>
                      </div>
                    </div>
                    <div className={`text-xs px-2 py-1 rounded-full ${
                      activity.status === 'success' ? 'bg-green-100 text-green-800' :
                      activity.status === 'error' ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800'
                    }`}>
                      {activity.status === 'success' ? 'Succès' :
                       activity.status === 'error' ? 'Erreur' : 'En cours'}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* System Status */}
        <motion.div 
          className="mt-8 bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg"
          variants={itemVariants}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-6">État du système</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse" />
              <div>
                <p className="text-sm font-medium text-gray-900">Service Email</p>
                <p className="text-xs text-green-600">Opérationnel</p>
              </div>
            </motion.div>
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse" />
              <div>
                <p className="text-sm font-medium text-gray-900">Convertisseur PDF</p>
                <p className="text-xs text-green-600">Opérationnel</p>
              </div>
            </motion.div>
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-4 h-4 bg-orange-500 rounded-full animate-pulse" />
              <div>
                <p className="text-sm font-medium text-gray-900">Stockage Réseau</p>
                <p className="text-xs text-orange-600">Charge élevée</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.main>

      {/* Floating Action Button */}
      <motion.button 
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        whileHover={{ scale: 1.1, rotate: 180 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
      >
        <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </motion.button>
    </div>
  );
};

export default Dashboard;
