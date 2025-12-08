import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link, useLocation } from "react-router-dom";
import MainLayout from "@/components/MainLayout";

export default function PurchaseSuccess() {
  const location = useLocation();
  const accessoryName = (location.state as any)?.accessoryName || "Aksesori";
  const accessoryIcon = (location.state as any)?.accessoryIcon || "✨";

  return (
    <MainLayout showNav={false}>
      <div className="min-h-screen bg-gradient-to-br from-green-100 via-emerald-100 to-teal-100 flex items-center justify-center px-4">
        <div className="text-center max-w-md space-y-8">
          {/* Success Icon */}
          <div className="space-y-4">
            <p className="text-9xl animate-bounce">✅</p>
            <h1 className="text-4xl font-bold text-green-900">
              Pembelian Berhasil!
            </h1>
          </div>

          {/* Success Card */}
          <Card className="p-8 border-2 border-green-300 bg-white/80 backdrop-blur space-y-4">
            <p className="text-5xl text-center">{accessoryIcon}</p>
            <div>
              <p className="text-muted-foreground mb-1">Aksesori Baru</p>
              <p className="text-2xl font-bold text-foreground">
                {accessoryName}
              </p>
            </div>
            <p className="text-sm text-green-700 font-semibold">
              ✨ Aksesori siap dipakai di halaman Pet kamu!
            </p>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Link to="/pet" className="block">
              <Button className="w-full h-12 bg-gradient-to-r from-brand-green to-emerald-500 hover:opacity-90 text-white font-semibold text-lg">
                Kembali ke Pet-ku
              </Button>
            </Link>
            <Link to="/shop" className="block">
              <Button
                variant="outline"
                className="w-full h-12 border-2 border-green-400 text-green-700 font-semibold"
              >
                Belanja Lagi
              </Button>
            </Link>
          </div>

          {/* Celebration */}
          <div className="pt-4 space-y-2 text-sm text-green-700">
            <p>🎉 Selamat! Pet-mu semakin keren!</p>
            <p>💪 Terus latihan dan dapatkan aksesori yang lebih epic!</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
