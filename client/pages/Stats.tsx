import MainLayout from "@/components/MainLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button"; // Asumsi Button tersedia
import { useState, useMemo } from "react";
// Import ikon yang diperlukan
import { Target, Clock, Zap, DollarSign, Trophy, LineChart } from "lucide-react";

// Komponen Pembantu untuk Baris Statistik
const StatRow = ({ icon: Icon, title, value, color = 'text-foreground' }: { icon: any, title: string, value: string, color?: string }) => (
    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
        <div className="flex items-center gap-3">
            <Icon size={18} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{title}</span>
        </div>
        <span className={`font-bold text-base ${color}`}>{value}</span>
    </div>
);

export default function Stats() {
    // --- Data Pet & Statistik Simulasi ---
    const [petStats] = useState({
        totalStudyTime: "45 jam 15 menit",
        petLevel: 6,
        challengesCompleted: 7,
        totalCoins: 520,
        goalsCompleted: 12, // Metrik baru
        // Data streak (misalnya, total jam belajar per hari selama 7 hari terakhir)
        streakData: [2, 4, 3, 5, 4, 6, 7], 
    });

    const [dailyGoal] = useState({
        currentDay: 3,
        totalDays: 5,
        goalName: "Belajar 1 Jam Setiap Hari",
        progressDescription: "Tinggal 2 hari lagi untuk hadiah!",
    });
    // --- End Data Simulasi ---

    // Menghitung nilai maksimum untuk penskalaan grafik
    const maxStreak = useMemo(() => Math.max(...petStats.streakData), [petStats.streakData]);

    // Label hari (untuk 7 hari terakhir)
    const dayLabels = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
    
    // Sesuaikan label hari agar hari terakhir adalah hari ini (Sabtu, jika kita simulasikan)
    const todayIndex = new Date().getDay(); // 0=Min, 6=Sab
    const rotatedLabels = [...dayLabels.slice(todayIndex + 1), ...dayLabels.slice(0, todayIndex + 1)];
    // Karena data simulasinya 7 hari terakhir, kita hanya perlu 7 label, kita bisa menyederhanakannya.
    // Kita asumsikan D1-D7 adalah 7 hari terakhir untuk visualisasi yang lebih mudah.

    return (
        <MainLayout>
            <div className="md:pt-20 min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
                <div className="max-w-4xl mx-auto space-y-8">
                    <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-purple to-brand-pink">
                        Statistik & Progres
                    </h1>

                    {/* Goals Aktif Harian Section (BARU) */}
                    <Card className="p-6 border-2 shadow-lg bg-white">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <Target size={20} className="text-green-600" /> Goals Aktif Harian
                        </h2>
                        <div className="space-y-3">
                            <p className="font-semibold text-xl">{dailyGoal.goalName}</p>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-muted-foreground">Progress:</span>
                                <span className="font-bold text-green-600">
                                    Hari {dailyGoal.currentDay} / {dailyGoal.totalDays}
                                </span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full">
                                <div
                                    className="h-full bg-gradient-to-r from-brand-green to-emerald-400 rounded-full"
                                    style={{ 
                                        width: `${(dailyGoal.currentDay / dailyGoal.totalDays) * 100}%` 
                                    }}
                                ></div>
                            </div>
                            <p className="text-sm text-muted-foreground italic">
                                {dailyGoal.progressDescription}
                            </p>
                        </div>
                    </Card>

                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Grafik Aktivitas (Diperbaiki) */}
                        <Card className="p-6 border-2">
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <LineChart size={20} className="text-brand-purple" /> Grafik Aktivitas
                            </h2>
                            <div className="h-48 bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-end relative">
                                {/* Skala Y-axis (Sederhana) */}
                                <div className="absolute top-0 left-0 bottom-0 w-full p-2 text-xs text-muted-foreground opacity-50">
                                    <div className="absolute top-2 left-2">Max ({maxStreak} jam)</div>
                                    <div className="absolute bottom-2 left-2">0</div>
                                </div>

                                {/* Bar Chart */}
                                <div className="flex h-full w-full justify-between items-end px-4">
                                    {petStats.streakData.map((v, i) => {
                                        const heightPercent = (v / maxStreak) * 90; // Penskalaan
                                        return (
                                            <div key={i} className="flex flex-col items-center h-full justify-end">
                                                <div
                                                    className="bg-gradient-to-t from-brand-purple to-brand-pink rounded-t w-4 md:w-6 transition-all duration-500 hover:opacity-80 relative group cursor-pointer"
                                                    style={{
                                                        height: `${heightPercent}%`,
                                                    }}
                                                >
                                                    {/* Tooltip/Value */}
                                                    <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-bold text-foreground bg-white p-1 rounded shadow-md border opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                                        {v} jam
                                                    </span>
                                                </div>
                                                {/* Day Label (D1 - D7) */}
                                                <span className="text-xs mt-1 text-muted-foreground opacity-70">
                                                    H-{7-i}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                            <p className="text-xs text-center text-muted-foreground mt-2">
                                Data: Jam belajar 7 hari terakhir
                            </p>
                        </Card>

                        {/* Statistik Umum (Diperbarui) */}
                        <Card className="p-6 border-2">
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <Trophy size={20} className="text-orange-500" /> Statistik Umum
                            </h2>
                            <div className="space-y-2">
                                <StatRow icon={Clock} title="Total Waktu Belajar" value={petStats.totalStudyTime} />
                                <StatRow icon={Zap} title="Level Pet" value={`Level ${petStats.petLevel}`} color="text-brand-purple" />
                                <StatRow icon={Trophy} title="Challenge Selesai" value={`${petStats.challengesCompleted}`} />
                                <StatRow icon={Target} title="Goals Selesai" value={`${petStats.goalsCompleted}`} />
                                <StatRow icon={DollarSign} title="Total Koin" value={`${petStats.totalCoins} 🪙`} color="text-brand-yellow" />
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}