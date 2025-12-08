import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const petEmojis: { [key: string]: string[] } = {
  cat: ["😸", "😼", "😻"],
  dog: ["🐕", "🦮", "🐶"],
  hamster: ["🐹", "🐹"],
};

export default function PetNaming() {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedCharacter = (location.state as any)?.character || "cat";
  const [petName, setPetName] = useState("");

  const handleConfirm = () => {
    if (petName.trim()) {
      // Store pet name in localStorage or state
      localStorage.setItem("petName", petName);
      localStorage.setItem("selectedCharacter", selectedCharacter);
      navigate("/dashboard");
    }
  };

  const getPetDisplay = () => {
    const emojis = petEmojis[selectedCharacter] || ["😸"];
    return (
      <div className="flex flex-col items-center gap-2">
        <div className="text-6xl">{emojis[0]}</div>
        <div className="flex gap-1 text-4xl">
          <span>{emojis[0]}</span>
          {emojis.length > 1 && <span>{emojis[1]}</span>}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Beri Nama Pet-mu
          </h1>
          <p className="text-muted-foreground">
            Pet-mu siap menunggu nama istimewa
          </p>
        </div>

        {/* Pet Display */}
        <div className="bg-white rounded-2xl shadow-xl p-12 text-center mb-8">
          {getPetDisplay()}
        </div>

        {/* Naming Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Nama Pet
            </label>
            <Input
              type="text"
              placeholder="Masukkan nama pet-mu"
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              maxLength={20}
              className="h-11"
              autoFocus
            />
            <p className="text-xs text-muted-foreground">
              {petName.length}/20 karakter
            </p>
          </div>

          <Button
            onClick={handleConfirm}
            disabled={!petName.trim()}
            className="w-full h-11 bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90 text-white font-semibold disabled:opacity-50"
          >
            Mulai Petualangan
          </Button>
        </div>
      </div>
    </div>
  );
}
