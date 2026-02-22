import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Check, Zap, Trophy } from 'lucide-react';
import api from '../api';
import { motion, AnimatePresence } from 'framer-motion';

const Productivity = () => {
  const [habits, setHabits] = useState<any[]>([]);
  const [newHabit, setNewHabit] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchHabits();
  }, []);

  const fetchHabits = async () => {
    try {
      const res = await api.get('/productivity/habits');
      setHabits(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addHabit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabit) return;
    try {
      await api.post('/productivity/habits', { name: newHabit });
      setNewHabit('');
      fetchHabits();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error creating habit');
    }
  };

  const deleteHabit = async (id: number) => {
    if (!confirm('Hapus kebiasaan ini?')) return;
    try {
      await api.delete(`/productivity/habits/${id}`);
      setHabits(habits.filter(h => h.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const toggleHabit = async (id: number, currentValue: number) => {
    const newValue = currentValue ? 0 : 1;
    const date = new Date().toISOString().split('T')[0];
    
    // Optimistic update
    setHabits(habits.map(h => h.id === id ? { ...h, todayValue: newValue } : h));

    try {
      await api.post(`/productivity/habits/${id}/log`, { date, value: newValue });
    } catch (err) {
      console.error(err);
      // Revert on error
      setHabits(habits.map(h => h.id === id ? { ...h, todayValue: currentValue } : h));
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-24">
      
      {/* Header Card */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-1">
            <Trophy className="w-5 h-5 text-yellow-300" />
            <h2 className="text-3xl font-bold font-display">Level Up</h2>
          </div>
          <p className="opacity-80 text-sm font-medium">Bangun konsistensi, satu hari demi satu hari.</p>
        </div>
        <Zap className="absolute -right-4 -bottom-4 w-32 h-32 text-white opacity-10 rotate-12" />
        <div className="absolute top-0 right-0 w-20 h-20 bg-white opacity-10 rounded-full blur-2xl"></div>
      </motion.div>

      {/* Add Habit Form */}
      <motion.form 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        onSubmit={addHabit} 
        className="relative group"
      >
        <input
          type="text"
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
          placeholder="Kebiasaan baru..."
          className="w-full bg-white dark:bg-gray-900 border-none rounded-3xl pl-6 pr-16 py-5 shadow-sm dark:text-white focus:ring-2 focus:ring-blue-500 placeholder-gray-400 font-medium transition-shadow group-hover:shadow-md"
        />
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          type="submit" 
          className="absolute right-2 top-2 bottom-2 w-12 bg-blue-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30"
        >
          <Plus className="w-6 h-6" />
        </motion.button>
      </motion.form>

      {/* Habits List */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {habits.map((habit, index) => (
              <motion.div 
                key={habit.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                className={`p-4 rounded-3xl border transition-all group relative overflow-hidden ${
                  habit.todayValue 
                    ? 'bg-white dark:bg-gray-900 border-blue-200 dark:border-blue-900/50 shadow-lg shadow-blue-500/5' 
                    : 'bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-900/50'
                }`}
              >
                <div className="relative z-10 flex items-center gap-4">
                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => toggleHabit(habit.id, habit.todayValue)}
                    className={`w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center transition-all duration-500 ${
                      habit.todayValue 
                        ? 'bg-gradient-to-tr from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/30 rotate-3' 
                        : 'bg-gray-50 dark:bg-gray-800 text-gray-300 dark:text-gray-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-400'
                    }`}
                  >
                    <Check className={`w-6 h-6 transition-all duration-300 ${habit.todayValue ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`} strokeWidth={3} />
                  </motion.button>
                  
                  <div className="flex-1 min-w-0 cursor-pointer" onClick={() => toggleHabit(habit.id, habit.todayValue)}>
                    <h3 className={`font-bold text-lg truncate transition-all duration-300 ${habit.todayValue ? 'text-gray-400 line-through decoration-2 decoration-blue-500/30' : 'text-gray-900 dark:text-white'}`}>
                      {habit.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${habit.todayValue ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'}`}>
                        {habit.todayValue ? 'Selesai' : 'Belum Selesai'}
                      </span>
                    </div>
                  </div>

                  <motion.button 
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => deleteHabit(habit.id)} 
                    className="w-8 h-8 rounded-full bg-red-50 dark:bg-red-900/10 text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-3 h-3" />
                  </motion.button>
                </div>
                
                {habit.todayValue && (
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-2xl -mr-8 -mt-8 pointer-events-none"></div>
                )}
              </motion.div>
          ))}
        </AnimatePresence>
        
        {habits.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="text-center py-16 text-gray-400"
          >
            <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-10 h-10 opacity-20" />
            </div>
            <p className="font-medium">Belum ada kebiasaan.</p>
            <p className="text-sm opacity-60">Mulai dari yang kecil!</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Productivity;
