import React, { useState, useEffect } from "react";
import { format, addDays, subDays } from "date-fns";
import {
  ChevronLeft,
  ChevronRight,
  Save,
  BookOpen,
  Heart,
  Moon,
  Star,
  Compass,
  Clock,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useOutletContext } from "react-router-dom";
import api from "../api";
import PrayerTimes from "../components/PrayerTimes";
import QiblaFinder from "../components/QiblaFinder";

const Ibadah = () => {
  const { darkMode, ramadanMode, setRamadanMode } = useOutletContext<{
    darkMode: boolean;
    ramadanMode: boolean;
    setRamadanMode: (v: boolean) => void;
  }>();
  const [date, setDate] = useState(new Date());
  const [loading, setLoading] = useState(false);
  const [log, setLog] = useState({
    subuh: false,
    dzuhur: false,
    ashar: false,
    maghrib: false,
    isya: false,
    qobliyah_subuh: false,
    dhuha: false,
    rawatib: false,
    tarawih: false,
    tahajud: false,
    witir: false,
    tilawah: 0,
    sedekah: 0,
  });
  const [activeTab, setActiveTab] = useState<"tracker" | "tools">("tracker");

  const formattedDate = format(date, "yyyy-MM-dd");

  useEffect(() => {
    fetchLog();
  }, [date]);

  const fetchLog = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/ibadah/${formattedDate}`);
      setLog({
        subuh: !!res.data.subuh,
        dzuhur: !!res.data.dzuhur,
        ashar: !!res.data.ashar,
        maghrib: !!res.data.maghrib,
        isya: !!res.data.isya,
        qobliyah_subuh: !!res.data.qobliyah_subuh,
        dhuha: !!res.data.dhuha,
        rawatib: !!res.data.rawatib,
        tarawih: !!res.data.tarawih,
        tahajud: !!res.data.tahajud,
        witir: !!res.data.witir,
        tilawah: res.data.tilawah || 0,
        sedekah: res.data.sedekah || 0,
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      await api.post("/ibadah", { date: formattedDate, ...log });
      // Could add a toast here
    } catch (err) {
      console.error("Error saving");
    }
  };

  const toggle = (field: keyof typeof log) => {
    setLog((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const pagesPerDay = 20;

  return (
    <div className="space-y-6 pb-24">
      {/* Ramadan Mode Toggle */}
      <motion.div
        layout
        className={`flex items-center justify-between p-4 rounded-3xl border transition-all duration-500 ${
          ramadanMode
            ? "bg-emerald-500 border-emerald-400 shadow-lg shadow-emerald-500/30"
            : "bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800"
        }`}
      >
        <div className="flex items-center gap-4">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-500 ${
              ramadanMode
                ? "bg-white/20 text-white"
                : "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600"
            }`}
          >
            <Moon className="w-6 h-6" />
          </div>
          <div>
            <h3
              className={`font-bold text-lg transition-colors duration-500 ${
                ramadanMode
                  ? "text-white"
                  : darkMode
                    ? "text-black"
                    : "text-gray-900"
              }`}
            >
              Mode Ramadan
            </h3>
            <p
              className={`text-xs transition-colors duration-500 ${ramadanMode ? "text-white/80" : "text-gray-500 dark:text-gray-400"}`}
            >
              {ramadanMode ? "Aktif: Tema Emerald" : "Fitur spesial bulan suci"}
            </p>
          </div>
        </div>
        <button
          onClick={() => setRamadanMode(!ramadanMode)}
          className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${ramadanMode ? "bg-white/30" : "bg-gray-200 dark:bg-gray-700"}`}
        >
          <motion.div
            layout
            className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-md"
            animate={{ x: ramadanMode ? 24 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          />
        </button>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-900 rounded-2xl">
        <button
          onClick={() => setActiveTab("tracker")}
          className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${activeTab === "tracker" ? "bg-white dark:bg-gray-800 shadow-sm text-black dark:text-white" : "text-gray-400"}`}
        >
          Tracker
        </button>
        <button
          onClick={() => setActiveTab("tools")}
          className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${activeTab === "tools" ? "bg-white dark:bg-gray-800 shadow-sm text-black dark:text-white" : "text-gray-400"}`}
        >
          Alat
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "tracker" ? (
          <motion.div
            key="tracker"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Date Navigation */}
            <div className="flex items-center justify-between bg-white dark:bg-gray-900 p-2 rounded-full border border-gray-100 dark:border-gray-800 shadow-sm">
              <button
                onClick={() => setDate(subDays(date, 1))}
                className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-600 dark:text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h2 className="text-sm font-bold font-display text-gray-900 dark:text-white uppercase tracking-wider">
                {format(date, "EEE, d MMM")}
              </h2>
              <button
                onClick={() => setDate(addDays(date, 1))}
                className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-600 dark:text-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Fardhu Prayers */}
            <div className="space-y-3">
              {/* Header + Indicator */}
              <div className="flex items-center justify-between px-2">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                  Fardhu
                </h3>

                <div className="flex items-center gap-1 text-[10px] text-gray-400 animate-pulse select-none">
                  <ChevronLeft className="w-3 h-3" />
                  <span>Geser</span>
                  <ChevronRight className="w-3 h-3" />
                </div>
              </div>

              {/* Horizontal Scroll Cards */}
              <div className="flex overflow-x-auto gap-3 pb-4 snap-x snap-mandatory scrollbar-hide">
                {["subuh", "dzuhur", "ashar", "maghrib", "isya"].map(
                  (prayer) => (
                    <motion.div
                      whileTap={{ scale: 0.98 }}
                      key={prayer}
                      onClick={() => toggle(prayer as any)}
                      className={`min-w-[48%] snap-center flex flex-col items-center justify-center p-5 rounded-3xl border transition-all cursor-pointer group relative overflow-hidden ${
                        (log as any)[prayer]
                          ? "bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/30"
                          : "bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 text-gray-900 dark:text-white hover:border-emerald-200 dark:hover:border-emerald-900"
                      }`}
                    >
                      <div className="relative z-10 flex flex-col items-center gap-2">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                            (log as any)[prayer]
                              ? "bg-white/20 text-white"
                              : "bg-gray-100 dark:bg-gray-800 text-gray-400"
                          }`}
                        >
                          <Moon className="w-5 h-5" />
                        </div>

                        <span className="capitalize font-bold text-lg font-display">
                          {prayer}
                        </span>
                      </div>

                      {/* Check Indicator */}
                      <div
                        className={`absolute top-3 right-3 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                          (log as any)[prayer]
                            ? "border-white bg-white/20"
                            : "border-gray-200 dark:border-gray-700 group-hover:border-emerald-300"
                        }`}
                      >
                        {(log as any)[prayer] && (
                          <CheckIcon className="w-3 h-3 text-white" />
                        )}
                      </div>

                      {/* Glow Effect */}
                      {(log as any)[prayer] && (
                        <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
                      )}
                    </motion.div>
                  ),
                )}
              </div>
            </div>

            {/* Sunnah Grid */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-2">
                Sunnah
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "qobliyah_subuh",
                  "dhuha",
                  "rawatib",
                  "tahajud",
                  "tarawih",
                  "witir",
                ].map((prayer) => (
                  <motion.div
                    whileTap={{ scale: 0.95 }}
                    key={prayer}
                    onClick={() => toggle(prayer as any)}
                    className={`p-4 rounded-3xl border transition-all cursor-pointer relative overflow-hidden group ${
                      (log as any)[prayer]
                        ? "bg-purple-600 border-purple-600 text-white shadow-lg shadow-purple-600/30"
                        : "bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 text-gray-900 dark:text-white hover:border-purple-200 dark:hover:border-purple-900"
                    }`}
                  >
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-2">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                            (log as any)[prayer]
                              ? "bg-white/20 text-white"
                              : "bg-gray-100 dark:bg-gray-800 text-gray-400"
                          }`}
                        >
                          <Star className="w-4 h-4" />
                        </div>
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            (log as any)[prayer]
                              ? "border-white bg-white/20"
                              : "border-gray-200 dark:border-gray-700"
                          }`}
                        >
                          {(log as any)[prayer] && (
                            <CheckIcon className="w-3 h-3 text-white" />
                          )}
                        </div>
                      </div>
                      <span className="capitalize font-bold block text-sm">
                        {prayer.replace("_", " ")}
                      </span>
                    </div>
                    {(log as any)[prayer] && (
                      <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quran & Sedekah */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 space-y-8 shadow-sm">
              {/* Tilawah */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <label className="flex items-center gap-3 font-bold text-lg text-gray-900 dark:text-white">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    Tilawah
                  </label>
                  <span className="text-xs bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full font-bold">
                    Target: {pagesPerDay}
                  </span>
                </div>

                <div className="flex items-center gap-6 justify-center">
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() =>
                      setLog((prev) => ({
                        ...prev,
                        tilawah: Math.max(0, prev.tilawah - 1),
                      }))
                    }
                    className="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-2xl font-bold text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  >
                    -
                  </motion.button>
                  <div className="text-center w-20">
                    <span className="text-4xl font-bold font-display text-gray-900 dark:text-white">
                      {log.tilawah}
                    </span>
                    <p className="text-xs text-gray-400 uppercase tracking-wider font-bold mt-1">
                      Halaman
                    </p>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() =>
                      setLog((prev) => ({ ...prev, tilawah: prev.tilawah + 1 }))
                    }
                    className="w-12 h-12 rounded-2xl bg-blue-500 text-white flex items-center justify-center text-2xl font-bold shadow-lg shadow-blue-500/30 hover:bg-blue-600 transition-colors"
                  >
                    +
                  </motion.button>
                </div>

                <div className="mt-6 w-full bg-gray-100 dark:bg-gray-800 h-3 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${Math.min(100, (log.tilawah / pagesPerDay) * 100)}%`,
                    }}
                    className="bg-blue-500 h-full rounded-full"
                  />
                </div>
              </div>

              <div className="w-full h-px bg-gray-100 dark:bg-gray-800"></div>

              {/* Sedekah */}
              <div>
                <label className="flex items-center gap-3 font-bold text-lg text-gray-900 dark:text-white mb-4">
                  <div className="w-8 h-8 rounded-lg bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center text-pink-500">
                    <Heart className="w-4 h-4" />
                  </div>
                  Sedekah (IDR)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-gray-400">
                    Rp
                  </span>
                  <input
                    type="number"
                    value={log.sedekah || ""}
                    placeholder="0"
                    onChange={(e) =>
                      setLog({
                        ...log,
                        sedekah: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl pl-10 pr-4 py-4 text-xl font-bold focus:ring-2 focus:ring-pink-500 text-gray-900 dark:text-white placeholder-gray-300"
                  />
                </div>
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleSave}
              className="w-full bg-black dark:bg-white text-white dark:text-black py-4 rounded-2xl font-bold text-lg shadow-xl"
            >
              Simpan Progres
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="tools"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Prayer Times Card */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-6 rounded-3xl shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-3xl -mr-10 -mt-10"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4 opacity-80">
                  <Clock className="w-5 h-5" />
                  <span className="font-bold text-sm uppercase tracking-wider">
                    Jadwal Sholat
                  </span>
                </div>
                <PrayerTimes darkMode={darkMode} ramadanMode={ramadanMode} />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <QiblaFinder />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const CheckIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M19.916 4.626a.75.75 0 01.208 1.04l-9 13.5a.75.75 0 01-1.154.114l-6-6a.75.75 0 011.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 011.04-.208z"
      clipRule="evenodd"
    />
  </svg>
);

export default Ibadah;
