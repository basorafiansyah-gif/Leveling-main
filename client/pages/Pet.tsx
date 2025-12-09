 import MainLayout from "@/components/MainLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
// Import ikon yang diperlukan, tambahkan Lock untuk visual kunci
import { Sparkles, ShoppingBag, Shield, DollarSign, Zap, Sun, Lock, Heart } from "lucide-react";

// =========================================================
// KONSTANTA & DATA PET
// =========================================================

// --- Konstanta dan Tipe Buff Baru ---
const BUFF_TYPES = {
    STREAK_SHIELD: 'STREAK_SHIELD',
    COIN_BONUS: 'COIN_BONUS',
    EXP_BONUS: 'EXP_BONUS',
    // RENAMED: CLEANLINESS_BOOST menjadi MOOD_SUSTAIN
    MOOD_SUSTAIN: 'MOOD_SUSTAIN'
};

// --- DATA BARU: EMOJI UNTUK REPRESENTASI BUFF ---
// Digunakan untuk menampilkan ikon ability pada kartu aksesori
const BUFF_EMOJIS: Record<string, string> = {
    [BUFF_TYPES.COIN_BONUS]: "💰",       // Koin/Uang
    [BUFF_TYPES.EXP_BONUS]: "⚡",        // EXP/Kekuatan
    [BUFF_TYPES.STREAK_SHIELD]: "🛡️",   // Perisai/Shield
    [BUFF_TYPES.MOOD_SUSTAIN]: "💖",    // Hati/Mood Sustain (Diganti dari 🧼)
};


// Data Aksesori DENGAN Buff
const allAccessoriesData = [
    {
        id: 1, name: "Koin Booster I", icon: "🎎", price: 75, owned: true, equipped: true,
        buffType: BUFF_TYPES.COIN_BONUS, buffValue: 0.10, buffDesc: "+10% Koin dari sesi belajar."
    },
    {
        id: 2, name: "EXP Booster I", icon: "👕", price: 100, owned: true, equipped: true,
        buffType: BUFF_TYPES.EXP_BONUS, buffValue: 0.05, buffDesc: "+5% EXP dari sesi belajar."
    },
    {
        id: 3, name: "Perisai Streak I", icon: "🧛", price: 300, owned: false, equipped: false,
        buffType: BUFF_TYPES.STREAK_SHIELD, buffValue: 1, buffDesc: "Perisai Streak (melindungi 1 hari terlewat)."
    },
    {
        id: 4, name: "Koin Booster II", icon: "👑", price: 200, owned: true, equipped: false,
        buffType: BUFF_TYPES.COIN_BONUS, buffValue: 0.20, buffDesc: "+20% Koin dari sesi belajar."
    },
    {
        id: 5, name: "EXP Booster II", icon: "🧥", price: 125, owned: false, equipped: false,
        buffType: BUFF_TYPES.EXP_BONUS, buffValue: 0.10, buffDesc: "+10% EXP dari sesi belajar."
    },
    {
        // UPDATED: Dari Perawat Kebersihan menjadi Perisai Mood
        id: 6, name: "Perisai Mood I", icon: "👼", price: 80, owned: true, equipped: false,
        buffType: BUFF_TYPES.MOOD_SUSTAIN, buffValue: 0.10, buffDesc: "Mood Pet berkurang 10% lebih lambat."
    },
];

// --- Data Pet EMOJI BERDASARKAN LEVEL (Evolusi) ---
const petEvolutionStages = {
    cat: [
        { level: 1, name: "Anak Kucing", emoji: "🐱" }, // Stage 1
        { level: 5, name: "Kucing Remaja", emoji: "🐈" }, // Stage 2
        { level: 10, name: "Harimau Study", emoji: "🐅" }, // Stage 3 (Final Evolution)
        { level: 15, name: "Kucing Master", emoji: "😼" }, // Stage 4 (Bonus)
    ],
    dog: [
        { level: 1, name: "Anak Anjing", emoji: "🐶" },
        { level: 5, name: "Anjing Husky", emoji: "🐕" },
        { level: 10, name: "Serigala Belajar", emoji: "🐺" },
        { level: 15, name: "Anjing Master", emoji: "🦮" },
    ],
    hamster: [
        { level: 1, name: "Hamster Kecil", emoji: "🐹" },
        { level: 5, name: "Tikus Pintar", emoji: "🐭" },
        { level: 10, name: "Beruang Mini", emoji: "🐻" },
        { level: 15, name: "Hamster Master", emoji: "🐼" },
    ],
};

// =========================================================
// FUNGSI UTILITY
// =========================================================

/**
 * Menentukan emoji Pet saat ini berdasarkan Level.
 * @param level Level Pet
 * @param characterType Tipe Pet
 * @returns Emoji yang sesuai
 */
const getPetVisual = (level: number, characterType: keyof typeof petEvolutionStages): string => {
    const stages = petEvolutionStages[characterType];

    // Cari stage tertinggi yang levelnya sudah dicapai atau terlampaui
    const currentStage = stages.reduce((latest, stage) => {
        if (level >= stage.level) {
            return stage;
        }
        return latest;
    }, stages[0]);
    // Menggunakan stages[0] sebagai default (Level 1)

    return currentStage.emoji;
};

// --- FUNGSI BARU UNTUK MOOD PET ---
const MOOD_STATUS_MAP = [
    { threshold: 80, status: "Sangat Senang", emoji: "😄", color: "from-brand-green to-emerald-400" },
    { threshold: 50, status: "Senang", emoji: "🙂", color: "from-yellow-400 to-amber-500" },
    { threshold: 20, status: "Agak Sedih", emoji: "😐", color: "from-orange-400 to-red-400" },
    { threshold: 0, status: "Sangat Sedih", emoji: "😔", color: "from-red-600 to-red-800" },
];

const getMoodStatus = (mood: number) => {
    return MOOD_STATUS_MAP.find(m => mood >= m.threshold) || MOOD_STATUS_MAP[MOOD_STATUS_MAP.length - 1];
};
// --- AKHIR FUNGSI MOOD PET ---


// =========================================================
// KOMPONEN UTAMA
// =========================================================

export default function Pet() {
    const [petName, setPetName] = useState("Pet-mu");
    const [selectedCharacter, setSelectedCharacter] = useState<keyof typeof petEvolutionStages>("cat");
    const [coins, setCoins] = useState(520);
    const [accessories, setAccessories] = useState(allAccessoriesData);
    const [showRenameModal, setShowRenameModal] = useState(false);
    const [newPetName, setNewPetName] = useState(petName);

    // --- STATE SIMULASI LEVEL/EXP & MOOD ---
    // Atur level saat ini (Misal: sudah mencapai Level 6)
    const [petLevel, setPetLevel] = useState(6);
    const MAX_LEVEL = 15; // Level Maksimum untuk visualisasi
    // NEW: Status Mood Pet (0-100%)
    const [petMood, setPetMood] = useState(85);
    // --- END STATE SIMULASI ---


    useEffect(() => {
        // Logika loading dari localStorage
        const stored = localStorage.getItem("petName");
        const character = localStorage.getItem("selectedCharacter") as keyof typeof petEvolutionStages || "cat";
        const savedCoins = localStorage.getItem("coins");

        if (stored) setPetName(stored);
        setSelectedCharacter(character);
        if (savedCoins) setCoins(parseInt(savedCoins));

    }, []);

    // NOTE: Variabel ini tetap menggunakan 'accessories' agar kode fungsional
    const equippedAccessories = accessories.filter((a) => a.equipped);
    const availableAccessories = accessories.filter(
        (a) => !a.equipped && a.owned,
    );

    // --- LOGIKA PERHITUNGAN BUFF AKTIF (Diperjelas agar selalu dinamis) ---
    const activeBuffs = useMemo(() => {
        // Inisialisasi nilai buff ke 0
        const buffs = {
            coinBonus: 0,
            expBonus: 0,
            streakShield: 0,
            moodSustain: 0 // RENAMED: dari cleanlinessBoost
        };

        equippedAccessories.forEach(acc => {
            switch (acc.buffType) {
                case BUFF_TYPES.COIN_BONUS:
                    buffs.coinBonus += acc.buffValue;
                    break;
                case BUFF_TYPES.EXP_BONUS:
                    buffs.expBonus += acc.buffValue;
                    break;
                case BUFF_TYPES.STREAK_SHIELD:
                    // Menggunakan Math.max untuk memastikan hanya perisai terkuat yang aktif (misalnya jika ada shield 1 hari dan 2 hari)
                    buffs.streakShield = Math.max(buffs.streakShield, acc.buffValue);
                    break;
                case BUFF_TYPES.MOOD_SUSTAIN: // UPDATED BUFF TYPE
                    buffs.moodSustain += acc.buffValue; // UPDATED PROPERTY
                    break;
            }
        });
        return buffs;
    }, [equippedAccessories]);
    // --- AKHIR LOGIKA PERHITUNGAN BUFF AKTIF ---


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

    // Panggil fungsi visual Pet saat ini
    const petEmoji = getPetVisual(petLevel, selectedCharacter);

    // Panggil fungsi status mood saat ini
    const { status: currentMoodStatus, emoji: moodEmoji, color: moodColorClass } = getMoodStatus(petMood);


    // Komponen Pembantu Buff (Sama)
    const BuffIndicator = ({ icon: Icon, title, value, unit = '' }: { icon: any, title: string, value: string, unit?: string }) => (
        <div className="flex items-center p-3 bg-white/70 rounded-lg shadow-inner border border-gray-200">
            <Icon size={20} className="mr-3 text-brand-purple" />
            <div>
                <p className="text-xs text-muted-foreground">{title}</p>
                <p className="font-bold text-sm">{value}{unit}</p>
            </div>
        </div>
    );

    return (
        <MainLayout>
            <div className="md:pt-20 min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
                <div className="max-w-5xl mx-auto space-y-8">
                    {/* Header (Sama) */}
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

                    {/* Active Buffs Summary (Nama Ability sudah sesuai) */}
                    <Card className="p-4 border-2 shadow-md">
                        <h2 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                            <Zap size={20} className="text-yellow-500" /> Buff Aktif
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            <BuffIndicator icon={DollarSign} title="Peningkatan Koin" value={`${(activeBuffs.coinBonus * 100).toFixed(0)}`} unit="%" />
                            <BuffIndicator icon={Zap} title="Peningkatan EXP" value={`${(activeBuffs.expBonus * 100).toFixed(0)}`} unit="%" />
                            <BuffIndicator icon={Shield} title="Perlindungan Streak" value={`${activeBuffs.streakShield}`} unit=" Hari" />
                            {/* UPDATED: Ketahanan Kebersihan menjadi Ketahanan Mood */}
                            <BuffIndicator icon={Heart} title="Ketahanan Mood" value={`${(activeBuffs.moodSustain * 100).toFixed(0)}`} unit="%" />
                        </div>
                    </Card>

                    {/* Main Pet Card (Sama) */}
                    <Card className="p-8 border-2 bg-gradient-to-br from-purple-100/50 via-pink-100/50 to-blue-100/50 rounded-3xl">
                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Pet Display with Accessories */}
                            <div className="flex flex-col items-center justify-center space-y-6">
                                <div className="relative w-48 h-48 bg-gradient-to-br from-white to-gray-50 rounded-2xl flex items-center justify-center shadow-lg border-2 border-brand-purple/20">
                                    <div className="text-center">
                                        <div className="text-6xl mb-4">{petEmoji}</div> {/* Pet Emoji */}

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
                                    {/* UPDATED: Status Kebersihan diubah ke Status Mood */}
                                    <p className="text-sm text-muted-foreground">
                                        Level {petLevel} • {currentMoodStatus}
                                    </p>
                                </div>
                            </div>

                            {/* Stats & Progress (Sama) */}
                            <div className="space-y-6">
                                {/* Level Info */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-semibold text-foreground">
                                            Level
                                        </span>
                                        <span className="text-3xl font-bold text-brand-purple">
                                            {petLevel < 10 ? `0${petLevel}` : petLevel}
                                        </span>
                                    </div>
                                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-brand-purple to-brand-pink"
                                            style={{ width: "65%" }}
                                        />
                                    </div>
                                    <p className="text-xs text-muted-foreground">
                                        Perlu 1.350 EXP untuk naik ke Level {petLevel + 1}
                                    </p>
                                </div>
                                {/* ... (EXP, Cleanliness, Coin Balance tetap sama) ... */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-semibold text-foreground">Total EXP</span>
                                        <span className="text-2xl font-bold text-brand-orange">2,650 / 4,000</span>
                                    </div>
                                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-brand-orange to-brand-yellow" style={{ width: "66%" }} />
                                    </div>
                                </div>

                                {/* UPDATED: Status Kebersihan menjadi Status Mood Pet */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-semibold text-foreground">Status Mood Pet</span>
                                        {/* Menampilkan Emoji dan Status Mood */}
                                        <span className="text-xl">{moodEmoji} {currentMoodStatus}</span>
                                    </div>
                                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                                        {/* Bar progress menggunakan moodColorClass dan petMood state */}
                                        <div
                                            className={`h-full bg-gradient-to-r ${moodColorClass}`}
                                            style={{ width: `${petMood}%` }}
                                        />
                                    </div>
                                </div>
                                
                                <div className="bg-gradient-to-r from-brand-yellow/20 to-orange-100 rounded-xl p-4 border border-brand-yellow/30">
                                    <div className="flex items-center justify-between">
                                        <span className="font-semibold text-foreground">Koin Kamu</span>
                                        <span className="text-2xl font-bold text-brand-yellow">{coins} 🪙</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    {/* --- BAGIAN EVOLUSI PET (Sama) --- */}
                    <Card className="p-6 border-2 shadow-md">
                        <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                            Evolusi {selectedCharacter === 'cat' ? 'Kucing' : selectedCharacter === 'dog' ? 'Anjing' : 'Hamster'}
                        </h2>
                        <div className="flex justify-between items-start space-x-4 overflow-x-auto pb-2">
                            {petEvolutionStages[selectedCharacter].map((stage, index) => {
                                const isUnlocked = petLevel >= stage.level;
                                const isCurrent = isUnlocked && (index === petEvolutionStages[selectedCharacter].length - 1 || petLevel < petEvolutionStages[selectedCharacter][index + 1].level);

                                return (
                                    <div key={stage.level} className="flex flex-col items-center min-w-[100px] text-center">
                                        <div
                                            className={`relative p-4 rounded-full border-4 transition-all duration-300 ${
                                                isCurrent
                                                    ? 'border-brand-purple bg-purple-100 shadow-xl'
                                                    : isUnlocked
                                                        ? 'border-brand-green/50 bg-green-50'
                                                        : 'border-gray-300 bg-gray-100/50'
                                                }`}
                                        >
                                            {isUnlocked ? (
                                                <div className="text-4xl">{stage.emoji}</div>
                                            ) : (
                                                <div className="text-4xl opacity-30">
                                                    {stage.emoji}
                                                </div>
                                            )}
                                            {!isUnlocked && (
                                                <Lock size={20} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-500" />
                                            )}
                                        </div>
                                        <p className={`mt-2 font-semibold text-sm ${isCurrent ? 'text-brand-purple' : isUnlocked ? 'text-foreground' : 'text-muted-foreground'}`}>
                                            {stage.name}
                                        </p>
                                        <p className={`text-xs ${isUnlocked ? 'text-green-600' : 'text-gray-500'}`}>
                                            {isUnlocked ? "Tercapai" : `Level ${stage.level}`}
                                        </p>

                                        {/* Progress Bar Mini */}
                                        {index < petEvolutionStages[selectedCharacter].length - 1 && (
                                            <div className="relative w-full h-1 my-3">
                                                <div className="h-full bg-gray-200 rounded-full absolute w-full"></div>
                                                {/* Hitung persentase menuju stage berikutnya */}
                                                <div
                                                    className="h-full bg-gradient-to-r from-brand-purple to-brand-pink rounded-full absolute"
                                                    style={{
                                                        width: `${Math.min(100, (petLevel - stage.level) / (petEvolutionStages[selectedCharacter][index + 1].level - stage.level) * 100)}%`
                                                    }}
                                                ></div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </Card>

                    {/* Equipped Accessories Section (Judul tetap Ability Terpasang) */}
                    {equippedAccessories.length > 0 && (
                        <Card className="p-6 border-2">
                            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                                <Sparkles size={20} className="text-brand-purple" />
                                Ability Terpasang ({equippedAccessories.length})
                            </h2>
                            <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
                                {equippedAccessories.map((acc) => (
                                    <div
                                        key={acc.id}
                                        className="p-4 bg-gradient-to-br from-brand-purple/10 to-brand-pink/10 rounded-xl border-2 border-brand-purple/30 text-center hover:shadow-lg transition-shadow"
                                    >
                                        {/* Menggunakan EMOJI BUFF yang diperbarui (mis. 💖 untuk Mood Sustain) */}
                                        <p className="text-4xl mb-2">{BUFF_EMOJIS[acc.buffType]}</p>

                                        <p className="text-sm font-medium text-foreground mb-1">
                                            {/* Nama Aksesori/Ability BARU */}
                                            {acc.name}
                                        </p>
                                        {/* Buff Description */}
                                        <p className="text-xs text-green-600 font-semibold mb-3">
                                            {acc.buffDesc}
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

                    {/* Available Accessories Section (Judul tetap Ability Tersedia) */}
                    {availableAccessories.length > 0 && (
                        <Card className="p-6 border-2">
                            <h2 className="text-xl font-bold text-foreground mb-4">
                                Ability Tersedia
                            </h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {availableAccessories.map((acc) => (
                                    <div
                                        key={acc.id}
                                        className="p-4 bg-gray-50 rounded-xl border border-gray-200 text-center hover:shadow-md transition-shadow"
                                    >
                                        {/* Menggunakan EMOJI BUFF yang diperbarui */}
                                        <p className="text-4xl mb-2">{BUFF_EMOJIS[acc.buffType]}</p>

                                        <p className="text-sm font-medium text-foreground mb-1">
                                            {/* Nama Aksesori/Ability BARU */}
                                            {acc.name}
                                        </p>
                                        {/* Buff Description */}
                                        <p className="text-xs text-green-600 font-semibold mb-3">
                                            {acc.buffDesc}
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

                    {/* Rename Modal (Sama) */}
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