import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import {
  Moon,
  CheckCircle,
  DollarSign,
  TrendingUp,
  Zap,
  Star,
} from "lucide-react";
import { motion } from "framer-motion";
import { useOutletContext } from "react-router-dom";
import api from "../api";
import { differenceInDays, startOfDay } from "date-fns";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

const Dashboard = () => {
  const { darkMode, ramadanMode } = useOutletContext<{
    darkMode: boolean;
    ramadanMode: boolean;
  }>();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Calculate Ramadan Day
  const ramadanStart = new Date("2026-02-19"); // Based on user request
  const today = new Date();
  const daysPassed =
    differenceInDays(startOfDay(today), startOfDay(ramadanStart)) + 1;
  const currentRamadanDay = Math.max(1, Math.min(30, daysPassed)); // Clamp between 1 and 30
  const progressPercentage = (currentRamadanDay / 30) * 100;

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/reports/dashboard");
        setStats(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-neon-lime"></div>
      </div>
    );

  // Calculate scores
  const prayerKeys = ["subuh", "dzuhur", "ashar", "maghrib", "isya"];
  const completedPrayers = stats?.ibadah
    ? prayerKeys.filter((p) => stats.ibadah[p]).length
    : 0;
  const ibadahScore = Math.round((completedPrayers / 5) * 100);

  const chartData = {
    labels: stats?.weeklyTrend?.map((d: any) => d.date.slice(5)) || [],
    datasets: [
      {
        label: "Skor Ibadah",
        data: stats?.weeklyTrend?.map((d: any) => d.score) || [],
        backgroundColor: darkMode ? "#ccff00" : "#10b981",
        borderRadius: 8,
        hoverBackgroundColor: darkMode ? "#b983ff" : "#059669",
        borderSkipped: false,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: darkMode ? "#171717" : "#ffffff",
        titleColor: darkMode ? "#ffffff" : "#000000",
        bodyColor: darkMode ? "#a3a3a3" : "#4b5563",
        borderColor: darkMode ? "#333" : "#e5e7eb",
        borderWidth: 1,
        padding: 10,
        cornerRadius: 12,
        displayColors: false,
        callbacks: {
          label: function (context: any) {
            return `Skor: ${context.parsed.y}%`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: darkMode ? "#a3a3a3" : "#6b7280",
          font: { family: "'Space Grotesk', sans-serif", size: 10 },
        },
      },
      y: {
        display: false,
        max: 100,
      },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 },
    },
  };

  return (
    <motion.div
      className="space-y-6 pb-24"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Hero Card */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden bg-black dark:bg-white text-white dark:text-black p-6 rounded-3xl shadow-2xl group"
      >
        <div className="absolute top-0 right-0 w-40 h-40 bg-neon-lime opacity-20 rounded-full blur-3xl -mr-10 -mt-10 group-hover:opacity-30 transition-opacity duration-500"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-neon-purple opacity-20 rounded-full blur-3xl -ml-10 -mb-10 group-hover:opacity-30 transition-opacity duration-500"></div>

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-sm opacity-70 mb-1 font-display uppercase tracking-wider">
                Ramadan Progress
              </p>
              <h2 className="text-4xl font-bold font-display tracking-tight">
                Puasa ke-
                <span className="text-neon-lime dark:text-emerald-600">
                  {currentRamadanDay}
                </span>
              </h2>
            </div>
            <div className="w-12 h-12 bg-white/10 dark:bg-black/5 rounded-full flex items-center justify-center backdrop-blur-md border border-white/10 dark:border-black/5">
              <Zap className="w-6 h-6 text-neon-lime dark:text-emerald-600" />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between text-xs font-bold opacity-80">
              <span>Perjalanan Bulan Suci</span>
              <span>{Math.round(progressPercentage)}%</span>
            </div>
            <div className="w-full bg-white/20 dark:bg-black/10 h-2 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className="bg-neon-lime dark:bg-emerald-500 h-full rounded-full shadow-[0_0_10px_rgba(204,255,0,0.5)] dark:shadow-none"
              ></motion.div>
            </div>
            <p className="text-xs opacity-60 italic mt-2">
              {currentRamadanDay < 10
                ? "Awal yang penuh rahmat..."
                : currentRamadanDay < 20
                  ? "Pertengahan penuh ampunan..."
                  : "Akhir penuh pembebasan..."}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-white dark:bg-gray-900 p-5 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-all"
        >
          <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-3">
            <Moon className="w-5 h-5" />
          </div>
          <h3 className="text-3xl font-bold font-display text-gray-900 dark:text-white">
            {ibadahScore}%
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
            Skor Ibadah
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-white dark:bg-gray-900 p-5 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-all"
        >
          <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-3">
            <CheckCircle className="w-5 h-5" />
          </div>
          <h3 className="text-3xl font-bold font-display text-gray-900 dark:text-white">
            {stats?.habits?.completed || 0}
            <span className="text-sm text-gray-400 font-sans opacity-60">
              /{stats?.habits?.total || 0}
            </span>
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
            Kebiasaan Selesai
          </p>
        </motion.div>
      </div>

      {/* Target Khatam Widget */}
      <motion.div
        variants={itemVariants}
        className={`rounded-3xl p-6 text-white shadow-lg relative overflow-hidden ${ramadanMode ? "bg-gradient-to-br from-emerald-600 to-teal-600" : "bg-gradient-to-br from-orange-400 to-pink-500"}`}
      >
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4 opacity-80">
            <Star className="w-5 h-5" />
            <span className="font-bold text-sm uppercase tracking-wider">
              Target Khatam
            </span>
          </div>

          <div className="flex justify-between items-end mb-2">
            <span className="text-5xl font-display font-bold">1.2</span>
            <span className="text-sm font-medium mb-3 opacity-80">
              Juz / Hari
            </span>
          </div>

          <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm mt-4 border border-white/10">
            <div className="flex justify-between text-xs mb-2 font-bold">
              <span>Progres Saat Ini</span>
              <span>Juz 2</span>
            </div>
            <div className="w-full bg-black/20 h-2 rounded-full overflow-hidden">
              <div className="bg-white h-full w-[15%] rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Chart */}
      <motion.div
        variants={itemVariants}
        className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-xl">
              <TrendingUp className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </div>
            <h3 className="font-bold font-display text-gray-900 dark:text-white">
              Konsistensi
            </h3>
          </div>
        </div>
        <div className="h-48">
          <Bar options={chartOptions} data={chartData} />
        </div>
      </motion.div>

      {/* Expenses Mini */}
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -2 }}
        className="bg-gradient-to-r from-gray-900 to-gray-800 dark:from-gray-800 dark:to-gray-700 text-white p-6 rounded-3xl flex items-center justify-between shadow-lg relative overflow-hidden"
      >
        <div className="absolute right-0 top-0 w-24 h-24 bg-white opacity-5 rounded-full blur-2xl -mr-5 -mt-5"></div>
        <div>
          <p className="text-xs opacity-60 mb-1 font-medium uppercase tracking-wider">
            Total Pengeluaran
          </p>
          <h3 className="text-2xl font-bold font-display">
            Rp {stats?.expenses?.toLocaleString("id-ID") || 0}
          </h3>
        </div>
        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/10 backdrop-blur-sm">
          <DollarSign className="w-6 h-6" />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
