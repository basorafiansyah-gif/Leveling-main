// 1. Import hooks yang diperlukan: useState dan useEffect
//    Kita juga perlu mengimpor Trash2 untuk ikon hapus.
import MainLayout from "@/components/MainLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Plus, Target, Trash2 } from "lucide-react"; 
import React, { useState, useEffect } from 'react'; 

// Data awal (akan digunakan HANYA jika Local Storage kosong)
const initialGoals = [
  {
    id: "1",
    name: "Belajar Gitar",
    duration: "30 Hari",
    dailyTarget: "15 menit",
    progress: 8,
    total: 30,
  },
  {
    id: "2",
    name: "Web Development",
    duration: "30 Hari",
    dailyTarget: "30 menit",
    progress: 12,
    total: 30,
  },
  {
    id: "3",
    name: "Digital Drawing",
    duration: "21 Hari",
    dailyTarget: "20 menit",
    progress: 5,
    total: 21,
  },
];

export default function Goals() {
  
  // =======================================================
  // A. LOGIKA PERSISTENSI DATA (MEMUAT DARI LOCAL STORAGE)
  // =======================================================
  const initializeGoals = () => {
    // 1. Cek apakah ada data goals yang tersimpan di Local Storage dengan kunci 'userGoals'
    const savedGoals = localStorage.getItem('userGoals');
    
    if (savedGoals) {
      try {
        // 2. Jika ada, parse (ubah dari string JSON kembali ke Array JavaScript) dan kembalikan
        return JSON.parse(savedGoals);
      } catch (e) {
        // 3. Jika gagal parsing (data rusak), log error dan kembalikan data awal
        console.error("Gagal memuat goals dari Local Storage:", e);
        return initialGoals;
      }
    }
    
    // 4. Jika Local Storage kosong, kembalikan data awal (hardcoded)
    return initialGoals;
  };

  // State untuk mengelola data dan mode penghapusan
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedGoals, setSelectedGoals] = useState([]);
  // Gunakan fungsi di atas untuk inisialisasi goals
  const [goals, setGoals] = useState(initializeGoals); 
  
  // =======================================================
  // B. LOGIKA PERSISTENSI DATA (MENYIMPAN KE LOCAL STORAGE)
  // =======================================================
  useEffect(() => {
    // Hook ini akan dijalankan setiap kali nilai 'goals' berubah.
    // Ini memastikan data goals terbaru selalu disimpan.
    localStorage.setItem('userGoals', JSON.stringify(goals));
  }, [goals]); // Dependency Array: kode dijalankan HANYA ketika 'goals' berubah


  // =======================================================
  // C. LOGIKA PENGHAPUSAN DAN PEMILIHAN
  // =======================================================
  
  // Mengaktifkan/menonaktifkan mode pemilihan
  const toggleDeletionMode = () => {
    setIsDeleting((prev) => !prev);
    setSelectedGoals([]); // Reset pilihan saat keluar mode
  };

  // Menambah atau menghapus ID goal dari array yang dipilih
  const toggleGoalSelection = (goalId) => {
    setSelectedGoals((prevSelected) =>
      prevSelected.includes(goalId)
        ? prevSelected.filter((id) => id !== goalId) // Hapus dari pilihan
        : [...prevSelected, goalId] // Tambahkan ke pilihan
    );
  };

  // Menghapus goal yang terpilih
  const deleteSelectedGoals = () => {
    if (selectedGoals.length === 0) {
      alert("Pilih setidaknya satu Goal untuk dihapus.");
      return;
    }

    const isConfirmed = window.confirm(
      `Yakin mau hapus ${selectedGoals.length} Goal yang terpilih? Aksi ini tidak bisa dibatalkan.`
    );

    if (isConfirmed) {
      // Filter goals: pertahankan goals yang ID-nya TIDAK ada di array selectedGoals
      const newGoals = goals.filter((goal) => !selectedGoals.includes(goal.id));
      setGoals(newGoals); // Update state, yang otomatis memicu useEffect untuk menyimpan
      setSelectedGoals([]);
      setIsDeleting(false); // Keluar dari mode penghapusan
      alert(`${selectedGoals.length} Goal berhasil dihapus!`);
    }
  };

  // Wrapper untuk mengontrol Link (navigasi) vs Div (pemilihan)
  const GoalItemWrapper = ({ goal, children }) => {
    if (isDeleting) {
      // Jika mode hapus aktif, gunakan div agar bisa diklik untuk pemilihan
      return (
        <div
          className="cursor-pointer"
          onClick={() => toggleGoalSelection(goal.id)}
        >
          {children}
        </div>
      );
    }
    // Jika mode normal, gunakan Link untuk navigasi ke halaman detail
    return (
      <Link key={goal.id} to={`/goal-detail/${goal.id}`}>
        {children}
      </Link>
    );
  };


  // =======================================================
  // D. TAMPILAN (RETURN JSX)
  // =======================================================
  return (
    <MainLayout>
      <div className="md:pt-20 min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-foreground">Daftar Goals</h1>
            
            {/* KONTROL TOMBOL DINAMIS (Tambah/Hapus/Selesai) */}
            <div className="flex gap-3">
              {isDeleting ? (
                // Mode Penghapusan Aktif
                <>
                  <Button 
                    onClick={deleteSelectedGoals}
                    // Disable jika tidak ada yang dipilih
                    disabled={selectedGoals.length === 0} 
                    className={`gap-2 ${selectedGoals.length > 0 ? 'bg-red-500 hover:bg-red-600' : 'bg-gray-400 cursor-not-allowed'} text-white`}
                  >
                    <Trash2 size={20} />
                    Hapus Terpilih ({selectedGoals.length})
                  </Button>
                  <Button 
                    onClick={toggleDeletionMode}
                    variant="outline"
                    className="gap-2 border-brand-purple text-brand-purple hover:bg-purple-100"
                  >
                    Selesai
                  </Button>
                </>
              ) : (
                // Mode Normal
                <>
                  {/* Tombol Hapus Goals (mengaktifkan mode pemilihan) */}
                  <Button 
                    onClick={toggleDeletionMode}
                    className="gap-2 bg-red-500 hover:bg-red-600 text-white"
                  >
                    <Trash2 size={20} />
                    Hapus Goals
                  </Button>

                  {/* Tombol Tambah Goal */}
                  <Button 
                    className="gap-2 bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90 text-white"
                  >
                    <Plus size={20} />
                    Tambah Goal
                  </Button>
                </>
              )}
            </div>
            {/* AKHIR KONTROL TOMBOL DINAMIS */}

          </div>

          <div className="space-y-4">
            {goals.length === 0 ? (
                <p className="text-center text-lg text-muted-foreground pt-10">Belum ada Goals yang dibuat. Ayo buat satu!</p>
            ) : (
                goals.map((goal) => (
                    <GoalItemWrapper key={goal.id} goal={goal}>
                        <Card 
                            className={`p-6 border-2 transition-all cursor-pointer ${
                                isDeleting 
                                    ? selectedGoals.includes(goal.id) 
                                        ? "border-red-500 bg-red-50 shadow-lg" // Gaya saat dipilih
                                        : "hover:border-red-300" // Gaya saat mode hapus
                                    : "hover:shadow-lg hover:border-primary" // Gaya saat mode normal
                            }`}
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Target size={18} className="text-brand-purple" />
                                        <h3 className="text-lg font-bold">{goal.name}</h3>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3 mb-3">
                                        <div>
                                            <p className="text-xs text-muted-foreground">Durasi</p>
                                            <p className="text-sm font-medium">{goal.duration}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground">Target Harian</p>
                                            <p className="text-sm font-medium">{goal.dailyTarget}</p>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex items-center justify-between">
                                            <p className="text-xs text-muted-foreground">Progress</p>
                                            <p className="text-xs font-bold">Hari {goal.progress}/{goal.total}</p>
                                        </div>
                                        <div className="bg-gray-100 rounded-full h-2 w-full">
                                            <div
                                                className="h-full bg-gradient-to-r from-brand-purple to-brand-pink rounded-full"
                                                style={{
                                                    width: `${(goal.progress / goal.total) * 100}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                                
                                {isDeleting ? (
                                    // Tampilkan checkbox saat mode hapus aktif
                                    <input 
                                        type="checkbox" 
                                        checked={selectedGoals.includes(goal.id)}
                                        readOnly // Click handler dihandle oleh parent Div
                                        className="w-5 h-5 mt-2 accent-red-500"
                                    />
                                ) : (
                                    // Pertahankan tombol 'Lanjut' saat mode normal
                                    <Button
                                        size="sm"
                                        className="bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90 text-white mt-2"
                                    >
                                        Lanjut
                                    </Button>
                                )}
                            </div>
                        </Card>
                    </GoalItemWrapper>
                ))
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}