import MainLayout from "@/components/MainLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Zap } from "lucide-react";

const challenges = [
  {
    id: "1",
    name: "7-Day Super Streak",
    description: "Latihan 30 menit setiap hari selama 7 hari berturut-turut",
    reward: "+50 koin",
    difficulty: "Medium",
  },
  {
    id: "2",
    name: "Focus Boost",
    description: "Tambah 10 menit ekstra latihan hari ini",
    reward: "+5 koin",
    difficulty: "Easy",
  },
  {
    id: "3",
    name: "Weekend Power-up",
    description: "Latihan 45 menit di Sabtu & Minggu",
    reward: "+30 koin",
    difficulty: "Hard",
  },
];

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Easy":
      return "bg-green-100 text-green-700";
    case "Medium":
      return "bg-yellow-100 text-yellow-700";
    case "Hard":
      return "bg-red-100 text-red-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

export default function Challenges() {
  return (
    <MainLayout>
      <div className="md:pt-20 min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-8">
            Challenges
          </h1>

          <div className="space-y-4">
            {challenges.map((challenge) => (
              <Link key={challenge.id} to={`/challenge-detail/${challenge.id}`}>
                <Card className="p-6 border-2 hover:shadow-lg hover:border-primary transition-all cursor-pointer">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Zap className="text-brand-orange" size={20} />
                        <h3 className="text-lg font-bold">{challenge.name}</h3>
                        <span
                          className={`text-xs font-semibold px-2 py-1 rounded-full ${getDifficultyColor(
                            challenge.difficulty,
                          )}`}
                        >
                          {challenge.difficulty}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {challenge.description}
                      </p>
                      <p className="text-sm font-semibold text-brand-yellow">
                        🪙 {challenge.reward}
                      </p>
                    </div>
                    <Button className="bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90 text-white whitespace-nowrap">
                      Lihat Detail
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
