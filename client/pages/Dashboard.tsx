import MainLayout from "@/components/MainLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Plus, Play } from "lucide-react";
import { useEffect, useState } from "react";

const petEmojis: { [key: string]: string[] } = {
  cat: ["😸", "😼"],
  dog: ["🐕", "🦮"],
  hamster: ["🐹", "🐹"],
};

export default function Dashboard() {
  const [petName, setPetName] = useState("Pet-mu");
  const [selectedCharacter, setSelectedCharacter] = useState("cat");

  useEffect(() => {
    const stored = localStorage.getItem("petName");
    const character = localStorage.getItem("selectedCharacter") || "cat";
    if (stored) setPetName(stored);
    setSelectedCharacter(character);
  }, []);

  return (
    <MainLayout>
      <div className="md:pt-20 min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        {/* Greeting Section */}
        <div className="bg-gradient-to-r from-brand-purple via-brand-pink to-brand-orange p-6 md:p-8 text-white rounded-b-3xl md:rounded-b-none">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Halo, Muhammad! 👋
            </h1>
            <p className="text-white/90">
              {petName} siap membantu belajar hari ini
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto p-6 md:p-8 space-y-8">
          {/* Stats Grid */}
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="p-6 border-2">
              <p className="text-muted-foreground text-sm font-medium mb-1">
                Total Goals Aktif
              </p>
              <p className="text-3xl font-bold text-primary">5</p>
              <p className="text-xs text-muted-foreground mt-1">
                Sedang dijalankan
              </p>
            </Card>
            <Card className="p-6 border-2">
              <p className="text-muted-foreground text-sm font-medium mb-1">
                Menit Latihan Hari Ini
              </p>
              <p className="text-3xl font-bold text-brand-orange">45</p>
              <p className="text-xs text-muted-foreground mt-1">
                dari 60 menit target
              </p>
            </Card>
            <Card className="p-6 border-2">
              <p className="text-muted-foreground text-sm font-medium mb-1">
                Streak Hari Ini
              </p>
              <p className="text-3xl font-bold text-brand-green">🔥 12</p>
              <p className="text-xs text-muted-foreground mt-1">
                Hari berturut-turut
              </p>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 gap-4">
            <Link to="/goals">
              <Button className="w-full h-16 bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90 text-white text-lg font-semibold gap-3">
                <Plus size={24} />
                Tambah Goal Baru
              </Button>
            </Link>
            <Button className="w-full h-16 bg-gradient-to-r from-brand-green to-brand-yellow hover:opacity-90 text-white text-lg font-semibold gap-3">
              <Play size={24} />
              Mulai Latihan
            </Button>
          </div>

          {/* Pet Preview */}
          <Card className="p-6 border-2">
            <h2 className="text-xl font-bold text-foreground mb-4">
              Perkembangan Pet-mu
            </h2>
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl p-8 flex items-center justify-between">
              <div>
                <div className="flex flex-col items-start gap-1 mb-2">
                  <div className="text-4xl">
                    {petEmojis[selectedCharacter][0]}
                  </div>
                  <div className="flex gap-1 text-3xl">
                    <span>{petEmojis[selectedCharacter][0]}</span>
                    {petEmojis[selectedCharacter][1] && (
                      <span>{petEmojis[selectedCharacter][1]}</span>
                    )}
                  </div>
                </div>
                <p className="font-bold text-lg">{petName}</p>
                <p className="text-sm text-muted-foreground">
                  Level 2 • Mulai Bersih
                </p>
                <div className="mt-2 bg-white rounded-full h-2 w-48">
                  <div
                    className="h-full bg-gradient-to-r from-brand-purple to-brand-pink rounded-full"
                    style={{ width: "65%" }}
                  />
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground mb-2">
                  Exp Progress
                </p>
                <p className="text-2xl font-bold text-primary">2,650 / 4,000</p>
              </div>
            </div>
          </Card>

          {/* Recent Goals */}
          <Card className="p-6 border-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-foreground">
                3 Goals Terbaru
              </h2>
              <Link to="/goals">
                <Button variant="ghost" size="sm">
                  Lihat Semua
                </Button>
              </Link>
            </div>
            <div className="space-y-3">
              {[
                {
                  id: "1",
                  name: "Belajar Gitar",
                  progress: 8,
                  target: 30,
                  daily: "15 menit/hari",
                },
                {
                  id: "2",
                  name: "Web Development",
                  progress: 12,
                  target: 30,
                  daily: "30 menit/hari",
                },
                {
                  id: "3",
                  name: "Digital Drawing",
                  progress: 5,
                  target: 21,
                  daily: "20 menit/hari",
                },
              ].map((goal) => (
                <Link
                  key={goal.id}
                  to={`/goal-detail/${goal.id}`}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{goal.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {goal.daily}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="bg-white rounded-full h-2 w-32 mb-1">
                      <div
                        className="h-full bg-gradient-to-r from-brand-purple to-brand-pink rounded-full"
                        style={{
                          width: `${(goal.progress / goal.target) * 100}%`,
                        }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Hari {goal.progress}/{goal.target}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
