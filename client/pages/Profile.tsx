import MainLayout from "@/components/MainLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { LogOut, Cat, User, Zap } from "lucide-react";
import { useState } from "react"; 
// import PetDisplay from "@/components/PetDisplay"; // Import jika sudah ada

// --- START: Data Simulasi untuk Contoh ---
const userData = {
  name: "Muhammad Rizki",
  email: "rizki@example.com",
  streak: 7, // Streak Hari
  petConfig: { // Konfigurasi Pet (untuk PetDisplay)
    type: 'cat',
    accessories: ['jacket', 'bandana_red', 'wings_small']
  }
};
// --- END: Data Simulasi untuk Contoh ---


export default function Profile() {
  // Simpan state Dark Mode lokal untuk demo ini, walaupun switch-nya dihapus
  const [isDarkMode] = useState(false); 
  
  // Simulasi Fungsi Logout
  const handleLogout = () => {
    alert("Anda telah berhasil Logout! Mengarahkan ke halaman Login...");
    // Di aplikasi nyata, tambahkan logika: 
    // const router = useRouter(); 
    // logout(); 
    // router.push('/login'); 
  };

  return (
    <MainLayout>
      <div className={`md:pt-20 min-h-screen p-6 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 text-black'}`}>
        <div className="max-w-2xl mx-auto space-y-6">
          <h1 className="text-3xl font-bold text-foreground">Profile & Pet</h1>

          {/* PET & STREAK SECTION */}
          <Card className="p-6 border-2 space-y-4 text-center">
            <h2 className="text-xl font-bold mb-4">Pet Kesayangan Anda</h2>
            
            {/* Tampilan Pet dengan Aksesori */}
            {/* Ganti div ini dengan komponen PetDisplay jika sudah diimplementasikan:
            <PetDisplay config={userData.petConfig} className="mx-auto w-32 h-32" /> */}
            <div className="mx-auto w-32 h-32 flex items-center justify-center bg-gray-100 rounded-lg border-dashed border-2">
                <Cat size={48} className="text-purple-500" />
            </div>
            <p className="text-sm text-muted-foreground">(Aksesori akan tampil di sini)</p>
            
            {/* Streak */}
            <div className="flex justify-center items-center mt-4 pt-4 border-t">
              <Zap className="text-yellow-500 mr-2" size={20} />
              <span className="text-lg font-semibold">Streak: {userData.streak} Hari Berturut-turut</span>
            </div>
          </Card>

          {/* Profile Info */}
          <Card className="p-6 border-2 space-y-4">
            <h2 className="text-lg font-bold">Informasi Akun</h2>
            <div className="flex items-center justify-between py-2 border-t">
              <span className="text-muted-foreground">Nama</span>
              <p className="font-semibold">{userData.name}</p>
            </div>
            <div className="flex items-center justify-between py-2 border-t">
              <span className="text-muted-foreground">Email</span>
              <p className="font-semibold">{userData.email}</p>
            </div>
            <Button className="w-full border-2 gap-2" variant="outline">
                <User size={18} /> Edit Profil (Ubah Nama, dll.)
            </Button>
          </Card>

          {/* Settings */}
          <Card className="p-6 border-2 space-y-4">
            <h2 className="text-lg font-bold">Pengaturan Aplikasi</h2>

            {/* DARK MODE DIHAPUS SESUAI PERMINTAAN */}

            <div className="flex items-center justify-between py-3 border-t">
              <span>Notifikasi Reminder</span>
              <Switch defaultChecked />
            </div>

            {/* Ganti Pet Policy */}
            <div className="flex items-center justify-between py-3 border-t">
              <span>Ganti Karakter Pet</span>
              <Button 
                variant="destructive" 
                onClick={() => alert("Perhatian! Untuk mengganti Pet, Anda harus melakukan Log Out dan Register Ulang. Semua progress (Level, Koin, Goals) akan hilang.")}
              >
                Ganti Pet (Mulai Ulang)
              </Button>
            </div>
            <p className="text-xs text-red-500 mt-1">Perubahan Pet menghapus data progress Anda. Harap berhati-hati.</p>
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
          <Button variant="destructive" onClick={handleLogout} className="w-full gap-2">
            <LogOut size={18} />
            Logout
          </Button>
        </div>
      </div>
    </MainLayout>
  );
}