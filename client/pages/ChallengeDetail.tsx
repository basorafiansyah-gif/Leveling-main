import MainLayout from "@/components/MainLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Trophy, Zap, Clock } from "lucide-react";
import { useState } from "react";

const challengeData: { [key: string]: any } = {
  "1": {
    name: "7-Day Super Streak",
    description: "Latihan 30 menit setiap hari selama 7 hari berturut-turut",
    reward: "+50 koin",
    xp: "+100 XP",
    difficulty: "Medium",
    duration: "7 hari",
    requirements: [
      "Latihan minimum 30 menit setiap hari",
      "Streak tidak boleh terputus",
      "Harus konsisten selama 7 hari",
    ],
    tips: [
      "Tetapkan waktu latihan yang sama setiap hari",
      "Buat reminder agar tidak lupa",
      "Mulai dengan target yang realistis",
    ],
    daysProgress: [
      { day: 1, completed: true, minutes: 35 },
      { day: 2, completed: true, minutes: 30 },
      { day: 3, completed: false, minutes: 0 },
      { day: 4, completed: false, minutes: 0 },
      { day: 5, completed: false, minutes: 0 },
      { day: 6, completed: false, minutes: 0 },
      { day: 7, completed: false, minutes: 0 },
    ],
  },
  "2": {
    name: "Focus Boost",
    description: "Tambah 10 menit ekstra latihan hari ini",
    reward: "+5 koin",
    xp: "+15 XP",
    difficulty: "Easy",
    duration: "1 hari",
    requirements: [
      "Latihan minimum 10 menit ekstra hari ini",
      "Harus diselesaikan dalam 24 jam",
    ],
    tips: [
      "Carikan waktu luang untuk tambahan 10 menit",
      "Fokus pada skill yang ingin dikuasai",
    ],
    daysProgress: [{ day: 1, completed: false, minutes: 0 }],
  },
  "3": {
    name: "Weekend Power-up",
    description: "Latihan 45 menit di Sabtu & Minggu",
    reward: "+30 koin",
    xp: "+75 XP",
    difficulty: "Hard",
    duration: "2 hari",
    requirements: [
      "Latihan 45 menit di hari Sabtu",
      "Latihan 45 menit di hari Minggu",
    ],
    tips: [
      "Gunakan weekend untuk focused learning",
      "Buat schedule yang terstruktur",
      "Nikmati proses belajarmu",
    ],
    daysProgress: [
      { day: 1, completed: false, minutes: 0 },
      { day: 2, completed: false, minutes: 0 },
    ],
  },
};

export default function ChallengeDetail() {
  const { challengeId } = useParams();
  const navigate = useNavigate();
  const challenge = challengeData[challengeId || "1"] || challengeData["1"];
  const [isAccepted, setIsAccepted] = useState(false);

  const completedCount = challenge.daysProgress.filter(
    (d: any) => d.completed,
  ).length;
  const totalDays = challenge.daysProgress.length;

  return (
    <MainLayout>
      <div className="md:pt-20 min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/challenges")}
              className="gap-2"
            >
              <ArrowLeft size={18} />
              Kembali
            </Button>
          </div>

          {/* Challenge Info */}
          <Card className="p-8 border-2 bg-gradient-to-br from-brand-purple/5 to-brand-pink/5">
            <div className="flex items-start justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <Trophy className="text-brand-orange" size={28} />
                  <span className="text-sm font-semibold px-3 py-1 bg-brand-orange/20 text-brand-orange rounded-full">
                    {challenge.difficulty}
                  </span>
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  {challenge.name}
                </h1>
                <p className="text-muted-foreground text-lg mb-6">
                  {challenge.description}
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <Zap className="text-brand-yellow" size={20} />
                    <div>
                      <p className="text-xs text-muted-foreground">Reward</p>
                      <p className="font-bold">{challenge.reward}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="text-brand-blue" size={20} />
                    <div>
                      <p className="text-xs text-muted-foreground">Durasi</p>
                      <p className="font-bold">{challenge.duration}</p>
                    </div>
                  </div>
                </div>
              </div>

              {!isAccepted ? (
                <Button
                  onClick={() => setIsAccepted(true)}
                  className="h-12 bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90 text-white font-semibold whitespace-nowrap"
                >
                  Ambil Challenge
                </Button>
              ) : (
                <div className="text-center">
                  <p className="text-sm text-brand-green font-semibold mb-2">
                    ✓ Challenge Diterima
                  </p>
                </div>
              )}
            </div>
          </Card>

          {isAccepted && (
            <>
              {/* Progress */}
              <Card className="p-6 border-2">
                <h2 className="text-lg font-bold text-foreground mb-4">
                  Progress
                </h2>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">
                      {completedCount}/{totalDays} hari selesai
                    </p>
                    <p className="text-sm font-bold">
                      {Math.round((completedCount / totalDays) * 100)}%
                    </p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div
                      className="h-full bg-gradient-to-r from-brand-purple to-brand-pink rounded-full transition-all"
                      style={{
                        width: `${(completedCount / totalDays) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Daily Progress */}
                <div className="grid grid-cols-4 gap-2">
                  {challenge.daysProgress.map((day: any, idx: number) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-lg text-center text-sm font-bold transition-all ${
                        day.completed
                          ? "bg-gradient-to-br from-green-200 to-emerald-200 text-green-900"
                          : "bg-gray-100 text-muted-foreground"
                      }`}
                    >
                      <p>Hari {day.day}</p>
                      {day.completed && <p className="text-lg mt-1">✓</p>}
                      {day.minutes > 0 && (
                        <p className="text-xs mt-1">{day.minutes}m</p>
                      )}
                    </div>
                  ))}
                </div>
              </Card>

              {/* Requirements */}
              <Card className="p-6 border-2">
                <h2 className="text-lg font-bold text-foreground mb-4">
                  Requirements
                </h2>
                <ul className="space-y-3">
                  {challenge.requirements.map((req: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-1 w-5 h-5 rounded-full bg-brand-purple/20 flex items-center justify-center text-xs font-bold text-brand-purple">
                        ✓
                      </div>
                      <span className="text-foreground">{req}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Tips */}
              <Card className="p-6 border-2 bg-gradient-to-br from-yellow-50 to-orange-50">
                <h2 className="text-lg font-bold text-foreground mb-4">
                  💡 Tips & Trik
                </h2>
                <ul className="space-y-2">
                  {challenge.tips.map((tip: string, idx: number) => (
                    <li
                      key={idx}
                      className="text-sm text-foreground flex gap-2"
                    >
                      <span>•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </>
          )}

          {/* Action Buttons */}
          {!isAccepted && (
            <div className="space-y-3">
              <Button
                onClick={() => setIsAccepted(true)}
                className="w-full h-12 bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90 text-white font-semibold"
              >
                Ambil Challenge Ini
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/challenges")}
                className="w-full h-12 border-2"
              >
                Lihat Challenge Lain
              </Button>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
