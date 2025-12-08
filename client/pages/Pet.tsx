import MainLayout from "@/components/MainLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, ShoppingBag } from "lucide-react";

const petEmojis: { [key: string]: string[] } = {
  cat: ["😸", "😼"],
  dog: ["🐕", "🦮"],
  hamster: ["🐹", "🐹"],
};

const accessoryIcons: { [key: string]: string } = {
  "Bandana Ninja": "🎎",
  "Hoodie Keren": "👕",
  "Cape Hero": "🧛",
  "Mahkota Emas": "👑",
  "Jaket Keren": "🧥",
  "Sayap Kecil": "👼",
  "Topi Koboi": "🤠",
  "Armor Ringan": "🛡️",
  "Tas Lucu": "👜",
};

const allAccessories = [
  {
    id: 1,
    name: "Bandana Ninja",
    icon: "🎎",
    price: 75,
    owned: true,
    equipped: true,
  },
  {
    id: 2,
    name: "Hoodie Keren",
    icon: "👕",
    price: 100,
    owned: true,
    equipped: true,
  },
  {
    id: 3,
    name: "Cape Hero",
    icon: "🧛",
    price: 300,
    owned: false,
    equipped: false,
  },
  {
    id: 4,
    name: "Mahkota Emas",
    icon: "👑",
    price: 200,
    owned: true,
    equipped: false,
  },
  {
    id: 5,
    name: "Jaket Keren",
    icon: "🧥",
    price: 125,
    owned: false,
    equipped: false,
  },
  {
    id: 6,
    name: "Sayap Kecil",
    icon: "👼",
    price: 80,
    owned: true,
    equipped: false,
  },
];

export default function Pet() {
  const [petName, setPetName] = useState("Pet-mu");
  const [selectedCharacter, setSelectedCharacter] = useState("cat");
  const [coins, setCoins] = useState(520);
  const [accessories, setAccessories] = useState(allAccessories);
  const [showRenameModal, setShowRenameModal] = useState(false);
  const [newPetName, setNewPetName] = useState(petName);

  useEffect(() => {
    const stored = localStorage.getItem("petName");
    const character = localStorage.getItem("selectedCharacter") || "cat";
    const savedCoins = localStorage.getItem("coins");
    if (stored) setPetName(stored);
    setSelectedCharacter(character);
    if (savedCoins) setCoins(parseInt(savedCoins));
  }, []);

  const equippedAccessories = accessories.filter((a) => a.equipped);
  const availableAccessories = accessories.filter(
    (a) => !a.equipped && a.owned,
  );

  const handleToggleEquip = (accessoryId: number) => {
    setAccessories(
      accessories.map((a) =>
        a.id === accessoryId ? { ...a, equipped: !a.equipped } : a,
      ),
    );
  };

  const handleSaveName = () => {
    if (newPetName.trim()) {
      setPetName(newPetName);
      localStorage.setItem("petName", newPetName);
      setShowRenameModal(false);
    }
  };

  const petEmoji = petEmojis[selectedCharacter] || ["😸", "😼"];

  return (
    <MainLayout>
      <div className="md:pt-20 min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-brand-purple via-brand-pink to-brand-orange bg-clip-text text-transparent">
              Pet-ku
            </h1>
            <Link to="/shop">
              <Button className="gap-2 bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90 text-white">
                <ShoppingBag size={18} />
                Ke Toko
              </Button>
            </Link>
          </div>

          {/* Main Pet Card */}
          <Card className="p-8 border-2 bg-gradient-to-br from-purple-100/50 via-pink-100/50 to-blue-100/50 rounded-3xl">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Pet Display with Accessories */}
              <div className="flex flex-col items-center justify-center space-y-6">
                <div className="relative w-48 h-48 bg-gradient-to-br from-white to-gray-50 rounded-2xl flex items-center justify-center shadow-lg border-2 border-brand-purple/20">
                  {/* Pet Character */}
                  <div className="text-center">
                    <div className="flex flex-col items-center gap-2 mb-4">
                      <div className="text-6xl">{petEmoji[0]}</div>
                      <div className="flex gap-2 text-5xl">
                        <span>{petEmoji[0]}</span>
                        {petEmoji[1] && <span>{petEmoji[1]}</span>}
                      </div>
                    </div>

                    {/* Equipped Accessories Display */}
                    {equippedAccessories.length > 0 && (
                      <div className="flex gap-2 justify-center mt-4 flex-wrap">
                        {equippedAccessories.map((acc) => (
                          <span
                            key={acc.id}
                            className="text-2xl bg-white rounded-full p-2 shadow-md border border-brand-purple/20"
                            title={acc.name}
                          >
                            {acc.icon}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Pet Name & Rename */}
                <div className="text-center w-full">
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <h2 className="text-3xl font-bold text-foreground">
                      {petName}
                    </h2>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowRenameModal(true)}
                      className="text-xs"
                    >
                      ✏️ Ubah Nama
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Level 2 • Mulai Bersih
                  </p>
                </div>
              </div>

              {/* Stats & Progress */}
              <div className="space-y-6">
                {/* Level Info */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-foreground">
                      Level
                    </span>
                    <span className="text-3xl font-bold text-brand-purple">
                      02
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-brand-purple to-brand-pink"
                      style={{ width: "65%" }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Perlu 1.350 EXP untuk naik ke Level 3
                  </p>
                </div>

                {/* EXP Progress */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-foreground">
                      Total EXP
                    </span>
                    <span className="text-2xl font-bold text-brand-orange">
                      2,650 / 4,000
                    </span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-brand-orange to-brand-yellow"
                      style={{ width: "66%" }}
                    />
                  </div>
                </div>

                {/* Cleanliness Status */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-foreground">
                      Status Kebersihan
                    </span>
                    <span className="text-xl">✨ Bersih</span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-brand-green to-emerald-400"
                      style={{ width: "85%" }}
                    />
                  </div>
                </div>

                {/* Coin Balance */}
                <div className="bg-gradient-to-r from-brand-yellow/20 to-orange-100 rounded-xl p-4 border border-brand-yellow/30">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground">
                      Koin Kamu
                    </span>
                    <span className="text-2xl font-bold text-brand-yellow">
                      {coins} 🪙
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Equipped Accessories Section */}
          {equippedAccessories.length > 0 && (
            <Card className="p-6 border-2">
              <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Sparkles size={20} className="text-brand-purple" />
                Aksesori Terpasang ({equippedAccessories.length})
              </h2>
              <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
                {equippedAccessories.map((acc) => (
                  <div
                    key={acc.id}
                    className="p-4 bg-gradient-to-br from-brand-purple/10 to-brand-pink/10 rounded-xl border-2 border-brand-purple/30 text-center hover:shadow-lg transition-shadow"
                  >
                    <p className="text-4xl mb-2">{acc.icon}</p>
                    <p className="text-sm font-medium text-foreground mb-3">
                      {acc.name}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleToggleEquip(acc.id)}
                      className="w-full text-xs h-8"
                    >
                      Lepas
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Available Accessories Section */}
          {availableAccessories.length > 0 && (
            <Card className="p-6 border-2">
              <h2 className="text-xl font-bold text-foreground mb-4">
                Aksesori Tersedia
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {availableAccessories.map((acc) => (
                  <div
                    key={acc.id}
                    className="p-4 bg-gray-50 rounded-xl border border-gray-200 text-center hover:shadow-md transition-shadow"
                  >
                    <p className="text-4xl mb-2">{acc.icon}</p>
                    <p className="text-sm font-medium text-foreground mb-3">
                      {acc.name}
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleToggleEquip(acc.id)}
                      className="w-full text-xs h-8 bg-gradient-to-r from-brand-purple/10 to-brand-pink/10 hover:from-brand-purple/20 hover:to-brand-pink/20"
                    >
                      Pakai
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Rename Modal */}
          {showRenameModal && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <Card className="p-8 border-2 w-full max-w-md">
                <h3 className="text-2xl font-bold mb-4">Ubah Nama Pet</h3>
                <input
                  type="text"
                  value={newPetName}
                  onChange={(e) => setNewPetName(e.target.value)}
                  maxLength={20}
                  className="w-full px-4 py-2 border-2 rounded-lg mb-4 focus:outline-none focus:border-brand-purple"
                  placeholder="Nama baru"
                  autoFocus
                />
                <p className="text-xs text-muted-foreground mb-4">
                  {newPetName.length}/20 karakter
                </p>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setShowRenameModal(false)}
                    className="flex-1"
                  >
                    Batal
                  </Button>
                  <Button
                    onClick={handleSaveName}
                    className="flex-1 bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90 text-white"
                  >
                    Simpan
                  </Button>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
