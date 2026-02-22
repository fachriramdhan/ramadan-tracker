import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, ArrowRight, RefreshCw, Sparkles } from "lucide-react";

const ZakatCalculator = () => {
  const [assets, setAssets] = useState<string>("");
  const [gold, setGold] = useState<string>("");
  const [debts, setDebts] = useState<string>("");
  const [result, setResult] = useState<number | null>(null);

  const calculateZakat = () => {
    const totalAssets =
      (parseFloat(assets) || 0) +
      (parseFloat(gold) || 0) -
      (parseFloat(debts) || 0);
    const zakatAmount = Math.max(0, totalAssets * 0.025);
    setResult(zakatAmount);
  };

  const reset = () => {
    setAssets("");
    setGold("");
    setDebts("");
    setResult(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white dark:bg-gray-900 rounded-[2rem] p-8 shadow-sm border border-gray-100 dark:border-gray-800 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-neon-lime/5 rounded-full blur-3xl -mr-20 -mt-20"></div>

      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-neon-lime/10 flex items-center justify-center text-emerald-600 dark:text-neon-lime border border-neon-lime/20">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-xl text-black font-display tracking-tight">
              Kalkulator Zakat
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
              Bersihkan hartamu (2.5%)
            </p>
          </div>
        </div>
        <button
          onClick={reset}
          className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-6 relative z-10">
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider ml-1">
            Total Tabungan & Uang Tunai
          </label>
          <div className="relative group">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-lg group-focus-within:text-neon-lime transition-colors">
              Rp
            </span>
            <input
              type="number"
              value={assets}
              onChange={(e) => setAssets(e.target.value)}
              className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-neon-lime/30 rounded-2xl pl-12 pr-5 py-4 font-bold text-lg dark:text-white focus:ring-0 focus:bg-white dark:focus:bg-gray-800 transition-all outline-none placeholder-gray-300 dark:placeholder-gray-600"
              placeholder="0"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider ml-1">
              Emas/Perak
            </label>
            <div className="relative group">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 font-bold group-focus-within:text-neon-lime transition-colors">
                Rp
              </span>
              <input
                type="number"
                value={gold}
                onChange={(e) => setGold(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-neon-lime/30 rounded-2xl pl-12 pr-4 py-4 font-bold dark:text-white focus:ring-0 focus:bg-white dark:focus:bg-gray-800 transition-all outline-none placeholder-gray-300 dark:placeholder-gray-600"
                placeholder="0"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider ml-1">
              Hutang
            </label>
            <div className="relative group">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 font-bold group-focus-within:text-neon-lime transition-colors">
                Rp
              </span>
              <input
                type="number"
                value={debts}
                onChange={(e) => setDebts(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-neon-lime/30 rounded-2xl pl-12 pr-4 py-4 font-bold dark:text-white focus:ring-0 focus:bg-white dark:focus:bg-gray-800 transition-all outline-none placeholder-gray-300 dark:placeholder-gray-600"
                placeholder="0"
              />
            </div>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={calculateZakat}
          className="w-full bg-black dark:bg-white text-white dark:text-black font-bold text-lg py-5 rounded-2xl flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl hover:shadow-neon-lime/20 transition-all group"
        >
          Hitung Zakat{" "}
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </motion.button>

        <AnimatePresence>
          {result !== null && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="mt-6 p-8 bg-gradient-to-br from-emerald-500 to-teal-600 dark:from-emerald-600 dark:to-teal-700 rounded-[2rem] text-center text-white shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl -mr-10 -mt-10"></div>

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full mb-4 backdrop-blur-sm border border-white/10">
                  <Sparkles className="w-3 h-3 text-yellow-300" />
                  <p className="text-[10px] uppercase tracking-widest font-bold">
                    Hasil Perhitungan
                  </p>
                </div>

                <p className="text-4xl font-bold font-display mb-2 tracking-tight">
                  <span className="text-2xl opacity-80 mr-1">Rp</span>
                  {result.toLocaleString("id-ID")}
                </p>
                <p className="text-xs text-white/70 font-medium">
                  Wajib dikeluarkan (2.5% dari aset bersih)
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default ZakatCalculator;
