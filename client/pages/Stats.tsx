import MainLayout from "@/components/MainLayout";
import { Card } from "@/components/ui/card";

export default function Stats() {
  return (
    <MainLayout>
      <div className="md:pt-20 min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-3xl font-bold text-foreground">Statistik</h1>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 border-2">
              <h2 className="text-lg font-bold mb-4">Grafik Streak</h2>
              <div className="h-48 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-end justify-around p-4">
                {[1, 3, 2, 5, 4, 3, 5, 6, 7, 8, 9, 10, 12].map((v, i) => (
                  <div
                    key={i}
                    className="bg-gradient-to-t from-brand-purple to-brand-pink rounded-t"
                    style={{
                      height: `${v * 8}%`,
                      width: "6px",
                    }}
                  />
                ))}
              </div>
            </Card>

            <Card className="p-6 border-2">
              <h2 className="text-lg font-bold mb-4">Statistik Umum</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b">
                  <span className="text-muted-foreground">
                    Total Waktu Belajar
                  </span>
                  <span className="font-bold">45 jam</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b">
                  <span className="text-muted-foreground">Level Pet</span>
                  <span className="font-bold">Level 2</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b">
                  <span className="text-muted-foreground">
                    Challenge Selesai
                  </span>
                  <span className="font-bold">7</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total Koin</span>
                  <span className="font-bold text-brand-yellow">520 🪙</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
