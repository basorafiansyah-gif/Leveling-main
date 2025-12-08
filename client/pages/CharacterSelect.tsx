import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const characters = [
  {
    id: "cat",
    name: "Anak Kucing Buluk",
    emoji: ["😸", "😼"],
    description: "Lucu, buluk, dan penuh energi! Siap belajar bersama kamu.",
  },
  {
    id: "dog",
    name: "Anak Anjing Kecil",
    emoji: ["🐕", "🦮"],
    description: "Ceria dan setia, akan menemani setiap latihan kamu.",
  },
  {
    id: "hamster",
    name: "Hamster Kecil",
    emoji: ["🐹", "🐹"],
    description: "Mungil tapi tangguh, siap petualangan skill learning.",
  },
];

export default function CharacterSelect() {
  const navigate = useNavigate();
  const [selectedCharacter, setSelectedCharacter] = useState<string | null>(
    null,
  );

  const handleSelect = () => {
    if (selectedCharacter) {
      navigate("/pet-naming", { state: { character: selectedCharacter } });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-3">
            Pilih Karakter Pet-mu
          </h1>
          <p className="text-muted-foreground text-lg">
            Pet ini akan tumbuh dan berkembang seiring dengan kemajuan belajar
            kamu. Semakin lama streak kamu, semakin keren pet-nya! 🎮
          </p>
        </div>

        {/* Character Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {characters.map((character) => (
            <button
              key={character.id}
              onClick={() => setSelectedCharacter(character.id)}
              className={`p-6 rounded-2xl transition-all duration-300 ${
                selectedCharacter === character.id
                  ? "bg-white shadow-xl ring-2 ring-primary scale-105"
                  : "bg-white shadow-lg hover:shadow-xl hover:scale-102"
              }`}
            >
              <div className="flex flex-col items-center justify-center mb-4 h-40 text-center animate-float">
                <div className="text-5xl">{character.emoji[0]}</div>
                <div className="flex gap-2 text-4xl mt-1">
                  <span>{character.emoji[0]}</span>
                  {character.emoji[1] && <span>{character.emoji[1]}</span>}
                </div>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {character.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {character.description}
              </p>

              {selectedCharacter === character.id && (
                <div className="mt-4 pt-4 border-t text-primary text-sm font-semibold">
                  ✓ Dipilih
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Select Button */}
        <div className="text-center">
          <Button
            onClick={handleSelect}
            disabled={!selectedCharacter}
            className="px-8 py-6 text-lg font-semibold bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90 text-white disabled:opacity-50"
          >
            Adopsi Pet-ku!
          </Button>
        </div>
      </div>
    </div>
  );
}
