import React, { useState, useEffect } from "react";
import {
  Plus,
  Trash2,
  DollarSign,
  Wallet,
  PieChart,
  ArrowDownLeft,
  TrendingUp,
  Utensils,
  Car,
  Zap,
  ShoppingBag,
  Heart,
  MoreHorizontal,
  X,
} from "lucide-react";
import api from "../api";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { motion, AnimatePresence } from "framer-motion";
import ZakatCalculator from "../components/ZakatCalculator";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { useOutletContext } from "react-router-dom";

ChartJS.register(ArcElement, Tooltip, Legend);

const Finance = () => {
  const { darkMode } = useOutletContext<{ darkMode: boolean }>();
  const [expenses, setExpenses] = useState<any[]>([]);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Makanan");
  const [note, setNote] = useState("");
  const [activeTab, setActiveTab] = useState<"expenses" | "zakat">("expenses");
  const [filterCategory, setFilterCategory] = useState("Semua");
  const [dateFilter, setDateFilter] = useState<
    "today" | "week" | "month" | "custom"
  >("month");
  const [customStartDate, setCustomStartDate] = useState("");
  const [customEndDate, setCustomEndDate] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await api.get("/finance");
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/finance", {
        date: new Date().toISOString().split("T")[0],
        amount: parseFloat(amount),
        category,
        note,
      });
      setAmount("");
      setNote("");
      setIsAddModalOpen(false);
      fetchExpenses();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteExpense = async (id: number) => {
    if (!confirm("Hapus pengeluaran ini?")) return;
    try {
      await api.delete(`/finance/${id}`);
      setExpenses(expenses.filter((e) => e.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const filteredExpenses = expenses.filter((e) => {
    // Category Filter
    if (filterCategory !== "Semua" && e.category !== filterCategory)
      return false;

    // Date Filter
    const expenseDate = new Date(e.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (dateFilter === "today") {
      return expenseDate.getTime() === today.getTime();
    }

    if (dateFilter === "week") {
      const startOfWeek = new Date(today);
      startOfWeek.setDate(today.getDate() - today.getDay()); // Sunday
      const endOfWeek = new Date(today);
      endOfWeek.setDate(today.getDate() + (6 - today.getDay())); // Saturday
      return expenseDate >= startOfWeek && expenseDate <= endOfWeek;
    }

    if (dateFilter === "month") {
      return (
        expenseDate.getMonth() === today.getMonth() &&
        expenseDate.getFullYear() === today.getFullYear()
      );
    }

    if (dateFilter === "custom") {
      if (!customStartDate || !customEndDate) return true;
      const start = new Date(customStartDate);
      const end = new Date(customEndDate);
      return expenseDate >= start && expenseDate <= end;
    }

    return true;
  });

  const totalExpenses = filteredExpenses.reduce(
    (acc, curr) => acc + curr.amount,
    0,
  );

  // Calculate Monthly Trends
  const monthlySpending = expenses.reduce((acc: any, curr: any) => {
    const month = curr.date.substring(0, 7); // YYYY-MM
    acc[month] = (acc[month] || 0) + curr.amount;
    return acc;
  }, {});

  const sortedMonths = Object.keys(monthlySpending)
    .sort()
    .reverse()
    .slice(0, 3);

  // Prepare Chart Data
  const categories = [
    "Makanan",
    "Transportasi",
    "Tagihan",
    "Belanja",
    "Sedekah",
    "Lainnya",
  ];
  const categoryData = categories.map((cat) =>
    filteredExpenses
      .filter((e) => e.category === cat)
      .reduce((acc, curr) => acc + curr.amount, 0),
  );

  const chartData = {
    labels: categories,
    datasets: [
      {
        data: categoryData,
        backgroundColor: [
          "#10B981", // Emerald (Food)
          "#3B82F6", // Blue (Transport)
          "#F59E0B", // Amber (Utilities)
          "#EC4899", // Pink (Shopping)
          "#8B5CF6", // Violet (Charity)
          "#6B7280", // Gray (Other)
        ],
        borderWidth: 0,
        hoverOffset: 15,
      },
    ],
  };

  const chartOptions = {
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          color: darkMode ? "#e5e7eb" : "#374151",
          font: {
            size: 11,
            family: "'Outfit', sans-serif",
            weight: "bold" as const,
          },
          usePointStyle: true,
          padding: 20,
          pointStyle: "circle" as const,
        },
      },
      tooltip: {
        backgroundColor: darkMode ? "#1f2937" : "#ffffff",
        titleColor: darkMode ? "#ffffff" : "#000000",
        bodyColor: darkMode ? "#d1d5db" : "#4b5563",
        borderColor: darkMode ? "#374151" : "#e5e7eb",
        borderWidth: 1,
        padding: 12,
        cornerRadius: 16,
        displayColors: true,
        usePointStyle: true,
      },
    },
    cutout: "75%",
    responsive: true,
    maintainAspectRatio: false,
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
      {/* Tabs */}
      <div className="flex gap-2 p-1.5 bg-gray-100 dark:bg-gray-900/80 rounded-2xl backdrop-blur-sm border border-gray-200 dark:border-white/10">
        <button
          onClick={() => setActiveTab("expenses")}
          className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${activeTab === "expenses" ? "bg-white dark:bg-gray-800 shadow-md text-black dark:text-white scale-[1.02]" : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"}`}
        >
          Pengeluaran
        </button>
        <button
          onClick={() => setActiveTab("zakat")}
          className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${activeTab === "zakat" ? "bg-white dark:bg-gray-800 shadow-md text-black dark:text-white scale-[1.02]" : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"}`}
        >
          Zakat
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "expenses" ? (
          <motion.div
            key="expenses"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Total Card */}
            <motion.div
              variants={itemVariants}
              className="bg-black dark:bg-gray-800 text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group border border-transparent dark:border-white/10"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-600 to-blue-600 opacity-30 blur-[80px] rounded-full -mr-20 -mt-20 group-hover:opacity-40 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-neon-lime opacity-10 blur-[60px] rounded-full -ml-10 -mb-10 group-hover:opacity-20 transition-opacity duration-500"></div>

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/10">
                    <Wallet className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/10">
                    <TrendingUp className="w-3 h-3 text-neon-lime" />
                    <span>Bulan Ini</span>
                  </div>
                </div>

                <div>
                  <p className="opacity-60 text-sm mb-2 font-medium uppercase tracking-wider">
                    Total Pengeluaran
                  </p>
                  <h2 className="text-5xl font-bold font-display tracking-tight">
                    <span className="text-2xl align-top opacity-60 mr-1">
                      Rp
                    </span>
                    {totalExpenses.toLocaleString("id-ID")}
                  </h2>
                </div>

                {/* Add Expense Button */}
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsAddModalOpen(true)}
                  className="absolute bottom-6 right-6 w-14 h-14 bg-neon-lime text-black rounded-full flex items-center justify-center shadow-lg shadow-neon-lime/30 hover:scale-110 transition-transform"
                >
                  <Plus className="w-6 h-6" />
                </motion.button>
              </div>
            </motion.div>

            {/* Chart Section */}
            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-gray-900 p-6 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                    <PieChart className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                  </div>
                  <h3 className="font-bold text-lg text-black">Analisis</h3>
                </div>
              </div>

              <div className="relative h-64 w-full flex items-center justify-center mb-6">
                {totalExpenses > 0 ? (
                  <div className="w-full h-full">
                    <Doughnut data={chartData} options={chartOptions} />
                  </div>
                ) : (
                  <div className="text-center text-gray-400 dark:text-gray-500 flex flex-col items-center justify-center h-full">
                    <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mb-3">
                      <PieChart className="w-8 h-8 opacity-30" />
                    </div>
                    <p className="text-sm font-medium">Belum ada data</p>
                  </div>
                )}
              </div>

              {/* Monthly Trends Summary */}
              <div className="border-t border-gray-100 dark:border-gray-800 pt-4">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                  Tren Bulanan (3 Bulan Terakhir)
                </h4>
                <div className="space-y-3">
                  {sortedMonths.length > 0 ? (
                    sortedMonths.map((month) => (
                      <div
                        key={month}
                        className="flex justify-between items-center text-sm"
                      >
                        <span className="font-medium text-gray-600 dark:text-gray-300">
                          {format(new Date(`${month}-01`), "MMMM yyyy", {
                            locale: id,
                          })}
                        </span>
                        <span className="font-bold dark:text-white">
                          Rp {monthlySpending[month].toLocaleString("id-ID")}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-gray-400 italic">
                      Belum ada data historis.
                    </p>
                  )}
                </div>
              </div>
            </motion.div>

            {/* List */}
            <div className="space-y-4">
              <div className="flex flex-col px-2 gap-4">
                {/* Header Row */}
                <div className="flex justify-between items-start sm:items-center">
                  {/* Title */}
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-2 whitespace-nowrap">
                    Riwayat Transaksi
                  </h3>

                  {/* Date Filter (pojok kanan atas) */}
                  <div className="relative w-40">
                    <select
                      value={dateFilter}
                      onChange={(e) => setDateFilter(e.target.value as any)}
                      className="w-full bg-white dark:bg-gray-800 
                   border border-gray-200 dark:border-gray-700 
                   rounded-xl px-3 py-1.5 text-xs font-bold 
                   text-gray-900 dark:text-white 
                   focus:ring-2 focus:ring-purple-500 
                   outline-none appearance-none pr-8 cursor-pointer
                   transition-all duration-200 hover:border-purple-400"
                    >
                      <option value="today">Hari Ini</option>
                      <option value="week">Minggu Ini</option>
                      <option value="month">Bulan Ini</option>
                      <option value="custom">Kustom</option>
                    </select>

                    <ArrowDownLeft className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 rotate-[-45deg] pointer-events-none" />
                  </div>
                </div>

                {/* Category Filter (di bawah date, rata kanan) */}
                <div className="flex justify-end">
                  <div className="relative w-40">
                    <select
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                      className="w-full bg-white dark:bg-gray-800 
                   border border-gray-200 dark:border-gray-700 
                   rounded-xl px-3 py-1.5 text-xs font-bold 
                   text-gray-900 dark:text-white 
                   focus:ring-2 focus:ring-purple-500 
                   outline-none appearance-none pr-8 cursor-pointer
                   transition-all duration-200 hover:border-purple-400"
                    >
                      <option value="Semua">Semua Kategori</option>
                      {categories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>

                    <ArrowDownLeft className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 rotate-[-45deg] pointer-events-none" />
                  </div>
                </div>
              </div>

              {dateFilter === "custom" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  className="flex gap-2 px-2"
                >
                  <input
                    type="date"
                    value={customStartDate}
                    onChange={(e) => setCustomStartDate(e.target.value)}
                    className="flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 text-xs font-bold dark:text-white"
                  />
                  <input
                    type="date"
                    value={customEndDate}
                    onChange={(e) => setCustomEndDate(e.target.value)}
                    className="flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 text-xs font-bold dark:text-white"
                  />
                </motion.div>
              )}

              <AnimatePresence mode="popLayout">
                {filteredExpenses.map((expense, index) => (
                  <motion.div
                    key={expense.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white dark:bg-gray-900 p-4 rounded-3xl border border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between hover:shadow-lg hover:border-gray-200 dark:hover:border-gray-700 transition-all group gap-4 sm:gap-3"
                  >
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <div
                        className={`w-12 h-12 rounded-2xl flex-shrink-0 flex items-center justify-center text-xl shadow-sm ${
                          expense.category === "Makanan"
                            ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
                            : expense.category === "Transportasi"
                              ? "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                              : expense.category === "Tagihan"
                                ? "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
                                : expense.category === "Belanja"
                                  ? "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400"
                                  : expense.category === "Sedekah"
                                    ? "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"
                                    : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                        }`}
                      >
                        {expense.category === "Makanan" && (
                          <Utensils className="w-6 h-6" />
                        )}
                        {expense.category === "Transportasi" && (
                          <Car className="w-6 h-6" />
                        )}
                        {expense.category === "Tagihan" && (
                          <Zap className="w-6 h-6" />
                        )}
                        {expense.category === "Belanja" && (
                          <ShoppingBag className="w-6 h-6" />
                        )}
                        {expense.category === "Sedekah" && (
                          <Heart className="w-6 h-6" />
                        )}
                        {expense.category === "Lainnya" && (
                          <MoreHorizontal className="w-6 h-6" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-bold text-base text-gray-900 dark:text-white truncate">
                          {expense.category}
                        </h4>
                        <p className="text-xs text-gray-400 font-medium mt-0.5 flex items-center gap-1 truncate">
                          <span className="flex-shrink-0">
                            {format(new Date(expense.date), "d MMM", {
                              locale: id,
                            })}
                          </span>
                          {expense.note && (
                            <>
                              <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600 flex-shrink-0"></span>
                              <span className="truncate">{expense.note}</span>
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:block sm:text-right pl-[4rem] sm:pl-0">
                      <p className="font-bold text-base sm:text-lg text-gray-900 dark:text-white whitespace-nowrap">
                        -Rp {expense.amount.toLocaleString("id-ID")}
                      </p>
                      <button
                        onClick={() => deleteExpense(expense.id)}
                        className="text-xs text-red-400 hover:text-red-600 font-bold opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity flex items-center sm:justify-end gap-1 sm:ml-auto mt-0 sm:mt-1"
                      >
                        <Trash2 className="w-3 h-3" />{" "}
                        <span className="sm:hidden">Hapus</span>{" "}
                        <span className="hidden sm:inline">Hapus</span>
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {filteredExpenses.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-16 text-gray-400"
                >
                  <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Wallet className="w-10 h-10 opacity-20" />
                  </div>
                  <p className="font-medium">Belum ada transaksi</p>
                  <p className="text-sm opacity-60">
                    Mulai catat pengeluaranmu hari ini!
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="zakat"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -10 }}
          >
            <ZakatCalculator />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Expense Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsAddModalOpen(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white dark:bg-gray-900 w-full max-w-md rounded-[2.5rem] p-6 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-black">
                  Tambah Pengeluaran
                </h3>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  <X className="w-5 h-5 text-black" />
                </button>
              </div>

              <form onSubmit={addExpense} className="space-y-5">
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase ml-4 mb-2 block tracking-wider">
                    Jumlah
                  </label>
                  <div className="relative group">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xl group-focus-within:text-purple-500 transition-colors">
                      Rp
                    </span>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-purple-500/30 rounded-2xl pl-14 pr-5 py-5 font-bold text-2xl text-gray-900 dark:text-white focus:ring-0 focus:bg-white dark:focus:bg-gray-800 transition-all outline-none placeholder-gray-300 dark:placeholder-gray-600"
                      placeholder="0"
                      required
                      autoFocus
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase ml-4 mb-2 block tracking-wider">
                      Kategori
                    </label>
                    <div className="relative">
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl px-5 py-4 font-bold text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 appearance-none cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        {categories.map((c) => (
                          <option key={c} className="dark:bg-gray-800">
                            {c}
                          </option>
                        ))}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                        <ArrowDownLeft className="w-4 h-4 text-gray-400 rotate-[-45deg]" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase ml-4 mb-2 block tracking-wider">
                      Catatan
                    </label>
                    <input
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl px-5 py-4 font-bold text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 placeholder-gray-400 dark:placeholder-gray-600"
                      placeholder="Opsional..."
                    />
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-black dark:bg-white text-white dark:text-black py-5 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl hover:shadow-purple-500/20 dark:hover:shadow-white/20 transition-all flex items-center justify-center gap-2 group"
                >
                  <div className="w-6 h-6 rounded-full bg-white/20 dark:bg-black/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Plus className="w-4 h-4" />
                  </div>
                  Simpan
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Finance;
