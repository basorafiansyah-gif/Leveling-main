import MainLayout from "@/components/MainLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const accessoriesByCategory = {
  headwear: [
    { id: 1, name: "Topi Koboi", icon: "🤠", price: 50 },
    { id: 2, name: "Bandana Ninja", icon: "🎎", price: 75 },
    { id: 3, name: "Mahkota Emas", icon: "👑", price: 200 },
  ],
  outfit: [
    { id: 4, name: "Hoodie", icon: "👕", price: 100 },
    { id: 5, name: "Armor Ringan", icon: "🛡️", price: 150 },
    { id: 6, name: "Jaket Keren", icon: "🧥", price: 125 },
  ],
  accessories: [
    { id: 7, name: "Sayap Kecil", icon: "👼", price: 80 },
    { id: 8, name: "Tas Lucu", icon: "👜", price: 60 },
    { id: 9, name: "Cape Hero", icon: "🧛", price: 300 },
  ],
};

export default function ShopPage() {
  const [coins, setCoins] = useState(520);
  const [ownedAccessories, setOwnedAccessories] = useState<number[]>([
    1, 2, 4, 6, 7,
  ]);
  const [showBuyModal, setShowBuyModal] = useState(false);
  const [selectedAccessory, setSelectedAccessory] = useState<any>(null);
  const [showInsufficientModal, setShowInsufficientModal] = useState(false);
  const [insufficientAccessory, setInsufficientAccessory] = useState<any>(null);

  useEffect(() => {
    const savedCoins = localStorage.getItem("coins");
    if (savedCoins) setCoins(parseInt(savedCoins));
  }, []);

  const handleBuyClick = (accessory: any) => {
    if (coins >= accessory.price) {
      setSelectedAccessory(accessory);
      setShowBuyModal(true);
    } else {
      setInsufficientAccessory(accessory);
      setShowInsufficientModal(true);
    }
  };

  const handleConfirmBuy = () => {
    if (selectedAccessory) {
      setCoins(coins - selectedAccessory.price);
      setOwnedAccessories([...ownedAccessories, selectedAccessory.id]);
      localStorage.setItem(
        "coins",
        (coins - selectedAccessory.price).toString(),
      );
      setShowBuyModal(false);
      setSelectedAccessory(null);
    }
  };

  const allAccessories = Object.values(accessoriesByCategory).flat();

  const AccessoryCard = ({ accessory }: { accessory: any }) => {
    const isOwned = ownedAccessories.includes(accessory.id);

    return (
      <Card className="p-6 border-2 hover:shadow-lg transition-all h-full flex flex-col">
        {/* Accessory Icon */}
        <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl p-8 mb-4 flex items-center justify-center h-32 flex-1">
          <p className="text-6xl">{accessory.icon}</p>
        </div>

        {/* Accessory Info */}
        <h3 className="font-bold text-lg mb-2 text-foreground">
          {accessory.name}
        </h3>
        <p className="text-brand-yellow font-bold mb-4 text-lg">
          {accessory.price} 🪙
        </p>

        {/* Status Badge */}
        {isOwned && (
          <p className="text-xs font-semibold text-brand-green mb-3">
            ✓ Sudah Dimiliki
          </p>
        )}

        {/* Action Button */}
        <Button
          onClick={() => handleBuyClick(accessory)}
          className={`w-full font-semibold ${
            isOwned
              ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
              : "bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90 text-white"
          }`}
        >
          {isOwned ? "Sudah Dimiliki" : "Beli"}
        </Button>
      </Card>
    );
  };

  return (
    <MainLayout>
      <div className="md:pt-20 min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/pet">
                <Button variant="ghost" size="sm" className="gap-2">
                  <ArrowLeft size={18} />
                  Kembali
                </Button>
              </Link>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-brand-purple via-brand-pink to-brand-orange bg-clip-text text-transparent">
                Toko Aksesori
              </h1>
            </div>

            {/* Coin Balance */}
            <Card className="px-6 py-3 border-2 bg-gradient-to-r from-brand-yellow/20 to-orange-100">
              <div>
                <p className="text-xs text-muted-foreground font-medium">
                  Koin Kamu
                </p>
                <p className="text-3xl font-bold text-brand-yellow">
                  {coins} 🪙
                </p>
              </div>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="headwear" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-white border-2 p-1">
              <TabsTrigger value="headwear">👑 Headwear</TabsTrigger>
              <TabsTrigger value="outfit">👕 Outfit</TabsTrigger>
              <TabsTrigger value="accessories">💎 Accessories</TabsTrigger>
            </TabsList>

            {Object.entries(accessoriesByCategory).map(([category, items]) => (
              <TabsContent
                key={category}
                value={category}
                className="space-y-6 mt-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((accessory) => (
                    <AccessoryCard key={accessory.id} accessory={accessory} />
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Buy Confirmation Modal */}
        {showBuyModal && selectedAccessory && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="p-8 border-2 w-full max-w-md bg-white">
              <div className="text-center space-y-4">
                <p className="text-5xl">{selectedAccessory.icon}</p>
                <h3 className="text-2xl font-bold">
                  Beli {selectedAccessory.name}?
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-1">
                    Harga Aksesori
                  </p>
                  <p className="text-3xl font-bold text-brand-yellow">
                    {selectedAccessory.price} 🪙
                  </p>
                </div>
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-1">
                    Sisa Koin Kamu
                  </p>
                  <p className="text-2xl font-bold text-brand-blue">
                    {coins - selectedAccessory.price} 🪙
                  </p>
                </div>

                <div className="flex gap-3 mt-6">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowBuyModal(false);
                      setSelectedAccessory(null);
                    }}
                    className="flex-1 border-2"
                  >
                    Batal
                  </Button>
                  <Button
                    onClick={handleConfirmBuy}
                    className="flex-1 bg-gradient-to-r from-brand-green to-emerald-400 hover:opacity-90 text-white font-semibold"
                  >
                    Beli Sekarang
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Insufficient Coins Modal */}
        {showInsufficientModal && insufficientAccessory && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="p-8 border-2 w-full max-w-md bg-white">
              <div className="text-center space-y-4">
                <p className="text-6xl">❌</p>
                <h3 className="text-2xl font-bold text-red-600">
                  Koin Tidak Cukup
                </h3>
                <div className="bg-red-50 rounded-lg p-4 border border-red-200">
                  <p className="text-sm text-muted-foreground mb-2">
                    {insufficientAccessory.name}
                  </p>
                  <p className="text-2xl font-bold text-red-600 mb-3">
                    {insufficientAccessory.price} 🪙
                  </p>
                  <p className="text-xs text-red-600">
                    Kamu hanya punya {coins} 🪙
                  </p>
                  <p className="text-xs text-red-600 mt-1">
                    Butuh {insufficientAccessory.price - coins} 🪙 lagi
                  </p>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <p className="text-sm text-blue-700 font-semibold">
                    💡 Trik: Selesaikan goals dan challenges untuk mendapat koin
                    lebih!
                  </p>
                </div>

                <Button
                  onClick={() => {
                    setShowInsufficientModal(false);
                    setInsufficientAccessory(null);
                  }}
                  className="w-full bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90 text-white font-semibold"
                >
                  Oke, Ngerti
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
