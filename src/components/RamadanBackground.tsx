import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Star, Sun } from 'lucide-react';

const RamadanBackground = ({ darkMode, ramadanMode }: { darkMode: boolean; ramadanMode?: boolean }) => {
  const [stars, setStars] = useState<{ id: number; top: number; left: number; delay: number; size: number }[]>([]);

  useEffect(() => {
    // Generate more stars for a denser effect, even more if Ramadan Mode is active
    const starCount = ramadanMode ? 120 : 80;
    const newStars = Array.from({ length: starCount }).map((_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      size: Math.random() * 0.5 + 0.5, // Random size between 0.5 and 1
    }));
    setStars(newStars);
  }, [ramadanMode]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Stars */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0.2, 1, 0.2], 
            scale: [0.8, 1.2, 0.8] 
          }}
          transition={{
            duration: 2 + Math.random() * 3,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut"
          }}
          className={`absolute rounded-full ${darkMode ? 'bg-white' : 'bg-yellow-500'}`}
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: `${star.size * 3}px`,
            height: `${star.size * 3}px`,
            boxShadow: darkMode ? `0 0 ${star.size * 6}px rgba(255, 255, 255, 0.8)` : `0 0 ${star.size * 4}px rgba(234, 179, 8, 0.6)`
          }}
        />
      ))}

      {/* Moon/Sun */}
      <motion.div
        initial={{ y: -100, opacity: 0, rotate: -45 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", damping: 20, stiffness: 100, delay: 0.5 }}
        className="absolute top-10 right-6 z-0"
      >
        {darkMode ? (
          <div className="relative">
             {/* Glow effect for moon */}
            <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full scale-150"></div>
            <Moon 
              className="text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]" 
              size={140} 
              strokeWidth={1}
              fill="currentColor"
              fillOpacity={0.1}
            />
            {/* Decorative stars near moon */}
            <motion.div 
              animate={{ opacity: [0.5, 1, 0.5], scale: [0.9, 1.1, 0.9] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -left-4 text-yellow-200"
            >
              <Star size={24} fill="currentColor" />
            </motion.div>
            <motion.div 
              animate={{ opacity: [0.3, 0.8, 0.3], scale: [0.8, 1, 0.8] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              className="absolute bottom-2 -right-6 text-white"
            >
              <Star size={16} fill="currentColor" />
            </motion.div>
          </div>
        ) : (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="relative"
          >
             {/* Glow effect for sun */}
            <div className="absolute inset-0 bg-orange-400/30 blur-3xl rounded-full scale-150"></div>
            <Sun 
              className="text-orange-400 drop-shadow-[0_0_40px_rgba(251,146,60,0.6)]" 
              size={140} 
              strokeWidth={1.5}
            />
          </motion.div>
        )}
      </motion.div>

      {/* Floating Lanterns (Only in Dark Mode) */}
      {darkMode && (
        <>
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [0, 2, -2, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 left-10 opacity-80"
          >
            <div className="w-0.5 h-32 bg-gradient-to-b from-white/0 via-white/20 to-white/50 mx-auto"></div>
            <div className="w-12 h-16 bg-gradient-to-b from-emerald-900/80 to-emerald-800/80 border border-emerald-500/30 rounded-xl flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.2)] backdrop-blur-sm relative overflow-hidden">
               <div className="w-6 h-8 bg-yellow-500/20 rounded-full blur-md animate-pulse"></div>
            </div>
          </motion.div>
          
           <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, -1, 1, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-40 left-28 opacity-60 scale-75"
          >
            <div className="w-0.5 h-24 bg-gradient-to-b from-white/0 via-white/20 to-white/50 mx-auto"></div>
            <div className="w-12 h-16 bg-gradient-to-b from-purple-900/80 to-purple-800/80 border border-purple-500/30 rounded-xl flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.2)] backdrop-blur-sm relative overflow-hidden">
               <div className="w-6 h-8 bg-yellow-500/20 rounded-full blur-md animate-pulse"></div>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
};

export default RamadanBackground;
