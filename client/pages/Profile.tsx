import MainLayout from "@/components/MainLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { LogOut } from "lucide-react";

export default function Profile() {
  return (
    <MainLayout>
      <div className="md:pt-20 min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
        <div className="max-w-2xl mx-auto space-y-6">
          <h1 className="text-3xl font-bold text-foreground">Profile</h1>

          {/* Profile Info */}
          <Card className="p-6 border-2 space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Nama</p>
              <p className="text-lg font-semibold">Muhammad Rizki</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">Email</p>
              <p className="text-lg font-semibold">rizki@example.com</p>
            </div>
            <Button className="w-full border-2">Edit Profil</Button>
          </Card>

          {/* Settings */}
          <Card className="p-6 border-2 space-y-4">
            <h2 className="text-lg font-bold">Pengaturan</h2>

            <div className="flex items-center justify-between py-3 border-t">
              <span>Dark Mode</span>
              <Switch />
            </div>

            <div className="flex items-center justify-between py-3 border-t">
              <span>Notifikasi Reminder</span>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between py-3 border-t">
              <span>Ganti Karakter Pet</span>
              <Button variant="ghost">Pilih</Button>
            </div>
          </Card>

          {/* About */}
          <Card className="p-6 border-2 space-y-4">
            <h2 className="text-lg font-bold">Tentang Aplikasi</h2>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>SkillPet v1.0.0</p>
              <p>Belajar skill dengan cara yang menyenangkan dan gamified</p>
              <Button variant="ghost" className="w-full mt-2">
                Lihat Terms of Service
              </Button>
            </div>
          </Card>

          {/* Logout */}
          <Button variant="destructive" className="w-full gap-2">
            <LogOut size={18} />
            Logout
          </Button>
        </div>
      </div>
    </MainLayout>
  );
}
