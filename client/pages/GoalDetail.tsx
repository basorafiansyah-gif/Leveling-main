import MainLayout from "@/components/MainLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, Target } from "lucide-react";

const goalData: { [key: string]: any } = {
  "1": {
    name: "Belajar Gitar",
    duration: "30 Hari Upgrade Skill",
    dailyTarget: 15,
    totalTarget: 7.5,
    dailyBreakdown: [
      {
        day: 1,
        title: "Teknik Dasar",
        description: "Pelajari posisi jari dasar",
      },
      { day: 2, title: "Latihan Chord", description: "Praktik chord G, D, A" },
      { day: 3, title: "Rhythm Practice", description: "Latih ritme dasar" },
      { day: 4, title: "Transisi Chord", description: "Transisi chord lancar" },
      {
        day: 5,
        title: "Strumming Pattern",
        description: "Pola strumming dasar",
      },
      { day: 6, title: "Barre Chord", description: "Intro barre chord" },
      { day: 7, title: "Review Minggu 1", description: "Review & konsolidasi" },
      { day: 8, title: "Chord Barré", description: "Praktik barre chord" },
      {
        day: 9,
        title: "Fingerpicking",
        description: "Latih fingerpicking dasar",
      },
      {
        day: 10,
        title: "Fingerpicking Lanjut",
        description: "Pola fingerpicking",
      },
      { day: 11, title: "Lagu Sederhana", description: "Mainkan lagu pendek" },
      {
        day: 12,
        title: "Kompleksitas Lagu",
        description: "Lagu dengan teknik campur",
      },
      {
        day: 13,
        title: "Speed & Accuracy",
        description: "Tingkatkan kecepatan",
      },
      { day: 14, title: "Review Minggu 2", description: "Evaluasi progress" },
      {
        day: 15,
        title: "Teknik Advanced",
        description: "Teknik gitar lanjutan",
      },
      {
        day: 16,
        title: "Hammer On & Pull Off",
        description: "Hammer on & pull off",
      },
      {
        day: 17,
        title: "Slide & Bend",
        description: "Slide dan bend techniques",
      },
      { day: 18, title: "Vibrato", description: "Teknik vibrato" },
      { day: 19, title: "Palm Muting", description: "Palm muting technique" },
      {
        day: 20,
        title: "Harmonics",
        description: "Natural & artificial harmonics",
      },
      {
        day: 21,
        title: "Review Minggu 3",
        description: "Consolidate learning",
      },
      {
        day: 22,
        title: "Lagu Kompleks",
        description: "Lagu dengan banyak teknik",
      },
      { day: 23, title: "Solo Sederhana", description: "Pelajari solo dasar" },
      { day: 24, title: "Improvisasi", description: "Mulai improvisasi" },
      {
        day: 25,
        title: "Genre Berbeda",
        description: "Eksplorasi berbagai genre",
      },
      {
        day: 26,
        title: "Chord Progression",
        description: "Chord progression umum",
      },
      {
        day: 27,
        title: "Musik Berkualitas",
        description: "Analisis & recreate",
      },
      { day: 28, title: "Teknik Campuran", description: "Gabung semua teknik" },
      {
        day: 29,
        title: "Performance Prep",
        description: "Siapkan performance",
      },
      {
        day: 30,
        title: "Final Challenge",
        description: "Showcase your skills",
      },
    ],
  },
};

export default function GoalDetail() {
  const { goalId } = useParams();
  const navigate = useNavigate();
  const goal = goalData[goalId || "1"] || goalData["1"];
  const [completedDays, setCompletedDays] = React.useState<number[]>([1, 2]);

  return (
    <MainLayout>
      <div className="md:pt-20 min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/goals")}
              className="gap-2"
            >
              <ArrowLeft size={18} />
              Kembali
            </Button>
          </div>

          {/* Goal Info */}
          <Card className="p-8 border-2">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {goal.name}
            </h1>
            <p className="text-muted-foreground mb-6">{goal.duration}</p>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="flex items-start gap-3">
                <Clock className="text-brand-purple mt-1" size={20} />
                <div>
                  <p className="text-sm text-muted-foreground">Target Harian</p>
                  <p className="text-2xl font-bold">{goal.dailyTarget} menit</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Target className="text-brand-pink mt-1" size={20} />
                <div>
                  <p className="text-sm text-muted-foreground">Total Target</p>
                  <p className="text-2xl font-bold">{goal.totalTarget} jam</p>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Progress</p>
                <p className="text-sm font-bold">
                  Hari {completedDays.length}/30
                </p>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="h-full bg-gradient-to-r from-brand-purple to-brand-pink rounded-full transition-all"
                  style={{ width: `${(completedDays.length / 30) * 100}%` }}
                />
              </div>
            </div>
          </Card>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 gap-4">
            <Button className="h-12 bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90 text-white font-semibold">
              Mulai Latihan Hari Ini
            </Button>
            <Button variant="outline" className="h-12 border-2">
              Catat Manual
            </Button>
          </div>

          {/* Daily Breakdown */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">
              Kalender Harian (1–30)
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {goal.dailyBreakdown.map((day: any) => (
                <Card
                  key={day.day}
                  className={`p-4 border-2 cursor-pointer transition-all ${
                    completedDays.includes(day.day)
                      ? "bg-gradient-to-br from-brand-purple to-brand-pink text-white border-brand-purple"
                      : "hover:border-primary hover:shadow-lg"
                  }`}
                  onClick={() => {
                    if (completedDays.includes(day.day)) {
                      setCompletedDays(
                        completedDays.filter((d) => d !== day.day),
                      );
                    } else {
                      setCompletedDays([...completedDays, day.day]);
                    }
                  }}
                >
                  <p className="text-sm font-bold mb-2">Hari {day.day}</p>
                  <p
                    className={`text-xs ${completedDays.includes(day.day) ? "text-white/80" : "text-muted-foreground"}`}
                  >
                    {day.title}
                  </p>
                  <p
                    className={`text-xs mt-1 ${completedDays.includes(day.day) ? "text-white/70" : "text-muted-foreground"}`}
                  >
                    {day.description}
                  </p>
                  {completedDays.includes(day.day) && (
                    <p className="text-xs mt-2 font-semibold">✓ Selesai</p>
                  )}
                </Card>
              ))}
            </div>
          </div>

          {/* Daily History */}
          <Card className="p-6 border-2">
            <h2 className="text-lg font-bold text-foreground mb-4">
              Riwayat Per Hari
            </h2>
            <div className="space-y-3">
              {[1, 2].map((day) => (
                <div
                  key={day}
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200"
                >
                  <div>
                    <p className="font-semibold">Hari {day}</p>
                    <p className="text-sm text-muted-foreground">
                      {day === 1 ? "Teknik Dasar" : "Latihan Chord"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">✓ Selesai</p>
                    <p className="text-xs text-muted-foreground">
                      {day === 1 ? "15 menit" : "20 menit (bonus)"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}

import React from "react";
