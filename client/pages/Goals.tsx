import MainLayout from "@/components/MainLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Plus, Target } from "lucide-react";

const goals = [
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
  return (
    <MainLayout>
      <div className="md:pt-20 min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-foreground">Daftar Goals</h1>
            <Button className="gap-2 bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90 text-white">
              <Plus size={20} />
              Tambah Goal
            </Button>
          </div>

          <div className="space-y-4">
            {goals.map((goal) => (
              <Link key={goal.id} to={`/goal-detail/${goal.id}`}>
                <Card className="p-6 border-2 hover:shadow-lg hover:border-primary transition-all cursor-pointer">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Target size={18} className="text-brand-purple" />
                        <h3 className="text-lg font-bold">{goal.name}</h3>
                      </div>
                      <div className="grid grid-cols-2 gap-3 mb-3">
                        <div>
                          <p className="text-xs text-muted-foreground">
                            Durasi
                          </p>
                          <p className="text-sm font-medium">{goal.duration}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">
                            Target Harian
                          </p>
                          <p className="text-sm font-medium">
                            {goal.dailyTarget}
                          </p>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-muted-foreground">
                            Progress
                          </p>
                          <p className="text-xs font-bold">
                            Hari {goal.progress}/{goal.total}
                          </p>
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
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90 text-white mt-2"
                    >
                      Lanjut
                    </Button>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
