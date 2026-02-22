import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, NavLink } from 'react-router-dom';
import { LayoutDashboard, Moon, CheckCircle, DollarSign, User, Sun, Menu, X, Bell, BellOff, HelpCircle, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';
import RamadanBackground from './RamadanBackground';

const Layout = () => {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
             (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });
  
  const [ramadanMode, setRamadanMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('ramadanMode') === 'true';
    }
    return false;
  });

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFaqOpen, setIsFaqOpen] = useState(false);
  const { user, logout } = useAuth();
  const { settings, toggleSetting, requestPermission, permissionGranted } = useNotifications();
  const location = useLocation();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('ramadanMode', String(ramadanMode));
  }, [ramadanMode]);

  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Beranda' },
    { to: '/ibadah', icon: Moon, label: 'Ibadah' },
    { to: '/productivity', icon: CheckCircle, label: 'Kebiasaan' },
    { to: '/finance', icon: DollarSign, label: 'Keuangan' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black transition-colors duration-500 font-sans selection:bg-neon-lime selection:text-black">
      <div className={`mobile-container flex flex-col h-screen relative overflow-hidden transition-colors duration-1000 ${
        darkMode 
          ? 'bg-gradient-to-b from-[#0f172a] via-[#1e1b4b] to-[#312e81]' 
          : 'bg-gradient-to-b from-[#bae6fd] via-[#e0f2fe] to-[#f0f9ff]'
      }`}>
        
        {/* Ramadan Background Animation */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <RamadanBackground darkMode={darkMode} ramadanMode={ramadanMode} />
        </div>

        {/* Header */}
        <header className="px-6 py-3 flex justify-between items-center bg-white/80 dark:bg-black/80 backdrop-blur-xl sticky top-0 z-40 border-b border-gray-100 dark:border-white/5 relative mb-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-neon-lime to-emerald-500 flex items-center justify-center text-black font-bold text-sm shadow-lg shadow-neon-lime/20">
              {user?.name?.charAt(0).toUpperCase() || 'M'}
            </div>
            <div>
              <h1 className="text-sm font-bold dark:text-white">Hai, {user?.name?.split(' ')[0]}</h1>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">Ramadan Hari ke-5</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setIsFaqOpen(true)}
              className="w-8 h-8 rounded-full bg-gray-50 dark:bg-white/5 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="w-8 h-8 rounded-full bg-gray-50 dark:bg-white/5 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="w-8 h-8 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto px-6 pb-28 scrollbar-hide relative z-10">
          <Outlet context={{ darkMode, ramadanMode, setRamadanMode }} />
        </main>

        {/* Floating Bottom Nav */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-[440px] z-50">
          <div className="bg-white/80 dark:bg-black/80 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-3xl p-2 flex justify-between items-center shadow-2xl shadow-black/10">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  clsx(
                    'flex flex-col items-center justify-center w-16 h-14 rounded-2xl transition-all duration-300 relative',
                    isActive 
                      ? 'text-black dark:text-white' 
                      : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.div 
                        layoutId="nav-bg"
                        className="absolute inset-0 bg-gray-100 dark:bg-white/10 rounded-2xl"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="relative z-10">
                      <item.icon className={`w-6 h-6 mb-1 transition-transform ${isActive ? 'scale-110' : ''}`} />
                    </span>
                    {isActive && (
                      <motion.div 
                        layoutId="nav-indicator"
                        className="absolute -bottom-1 w-1 h-1 bg-neon-lime rounded-full"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Full Screen Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-0 z-[60] bg-white dark:bg-black mobile-container overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-3xl font-bold font-display dark:text-white">Menu</h2>
                  <button onClick={() => setIsMenuOpen(false)} className="p-3 bg-gray-50 dark:bg-white/5 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                    <X className="w-6 h-6 dark:text-white" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="p-6 bg-white dark:bg-white/5 rounded-[2rem] flex flex-col items-center gap-4 border border-gray-100 dark:border-white/5 shadow-lg relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    <div className="relative z-10 w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-neon-lime to-emerald-500 shadow-xl shadow-emerald-500/20">
                      <div className="w-full h-full rounded-full bg-white dark:bg-gray-900 flex items-center justify-center text-4xl font-bold text-emerald-600 dark:text-emerald-400">
                        {user?.name?.charAt(0).toUpperCase()}
                      </div>
                    </div>
                    
                    <div className="text-center relative z-10">
                      <h3 className="font-bold text-2xl dark:text-white mb-1">{user?.name}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 font-medium bg-gray-100 dark:bg-white/10 px-3 py-1 rounded-full inline-block">
                        {user?.email}
                      </p>
                    </div>

                    <div className="flex gap-3 w-full mt-2 relative z-10">
                      <button className="flex-1 py-3 rounded-xl bg-black dark:bg-white text-white dark:text-black font-bold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg">
                        Edit Profil
                      </button>
                      <button onClick={logout} className="flex-1 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-500 font-bold text-sm border border-red-100 dark:border-red-500/20 hover:bg-red-100 dark:hover:bg-red-900/30 transition-all">
                        Keluar
                      </button>
                    </div>
                  </div>

                  {/* Notification Settings */}
                  <div className="p-5 bg-gray-50 dark:bg-white/5 rounded-3xl border border-gray-100 dark:border-white/5">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold dark:text-white flex items-center gap-2 text-lg">
                        <Bell className="w-5 h-5" /> Notifikasi
                      </h3>
                      {!permissionGranted && (
                        <button onClick={requestPermission} className="text-xs bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-full font-bold hover:scale-105 transition-transform">
                          Aktifkan
                        </button>
                      )}
                    </div>
                    <div className="space-y-2">
                      {Object.keys(settings).map((key) => (
                        <button
                          key={key}
                          onClick={() => toggleSetting(key as any)}
                          className={`w-full flex items-center justify-between p-4 rounded-2xl text-sm font-bold transition-all ${
                            settings[key as keyof typeof settings]
                              ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                              : 'bg-white dark:bg-black/20 text-gray-400 border border-gray-100 dark:border-white/5'
                          }`}
                        >
                          <span className="capitalize">{key}</span>
                          {settings[key as keyof typeof settings] ? <CheckCircle className="w-5 h-5" /> : <BellOff className="w-5 h-5 opacity-50" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  <NavLink to="/reports" onClick={() => setIsMenuOpen(false)} className="block p-5 bg-gray-50 dark:bg-white/5 rounded-3xl font-bold text-lg dark:text-white border border-gray-100 dark:border-white/5 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                    Laporan Bulanan
                  </NavLink>
                </div>
                
                <div className="mt-12 text-center">
                  <p className="text-sm font-bold dark:text-white">MyLifeOS v1.0</p>
                  <p className="text-xs text-gray-400 mt-1">Edisi Ramadan</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FAQ Overlay */}
        <AnimatePresence>
          {isFaqOpen && (
            <motion.div 
              initial={{ opacity: 0, y: '100%' }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-0 z-[60] bg-white dark:bg-black mobile-container overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-3xl font-bold font-display dark:text-white">FAQ</h2>
                  <button onClick={() => setIsFaqOpen(false)} className="p-3 bg-gray-50 dark:bg-white/5 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                    <X className="w-6 h-6 dark:text-white" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-6 rounded-3xl text-white shadow-lg shadow-emerald-500/20">
                    <h3 className="font-bold text-xl mb-2">Selamat Datang! 🌙</h3>
                    <p className="text-sm opacity-90 leading-relaxed">
                      Aplikasi ini dirancang untuk membantu kamu menjalani Ramadan yang lebih produktif dan bermakna.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <FaqItem 
                      question="Cara catat ibadah?" 
                      answer="Masuk ke halaman 'Ibadah' > 'Tracker'. Centang sholat 5 waktu, sunnah, dan catat tilawah. Klik 'Simpan Progres'!" 
                    />
                    <FaqItem 
                      question="Apa itu Mode Ramadan?" 
                      answer="Fitur spesial yang mengubah tampilan menjadi tema Emerald dan menampilkan jadwal Imsak/Iftar serta target Khatam." 
                    />
                    <FaqItem 
                      question="Hitung Zakat?" 
                      answer="Halaman 'Keuangan' > 'Zakat'. Masukkan total harta, aplikasi hitung 2.5% otomatis." 
                    />
                    <FaqItem 
                      question="Atur Notifikasi?" 
                      answer="Menu utama > 'Notifikasi'. Aktifkan pengingat untuk setiap waktu sholat." 
                    />
                    <FaqItem 
                      question="Arah Kiblat?" 
                      answer="Halaman 'Ibadah' > 'Alat'. Izinkan akses lokasi untuk hasil akurat." 
                    />
                  </div>

                  <div className="text-center pt-8 pb-4">
                    <p className="text-xs text-gray-400">Dibuat dengan ❤️ untuk Ramadan yang lebih baik.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

const FaqItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div 
      layout
      onClick={() => setIsOpen(!isOpen)}
      className={`p-5 rounded-3xl border transition-all cursor-pointer ${
        isOpen 
          ? 'bg-gray-50 dark:bg-white/5 border-gray-200 dark:border-white/10' 
          : 'bg-white dark:bg-black border-gray-100 dark:border-white/5 hover:border-gray-200 dark:hover:border-white/10'
      }`}
    >
      <div className="flex justify-between items-center">
        <h4 className="font-bold text-sm dark:text-white">{question}</h4>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronDown className="w-5 h-5 text-gray-400" />
        </motion.div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: 'auto', opacity: 1, marginTop: 12 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            className="overflow-hidden"
          >
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Layout;
