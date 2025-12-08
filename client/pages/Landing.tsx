import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="flex items-center justify-between px-6 md:px-12 py-6">
        <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-brand-purple via-brand-pink to-brand-orange bg-clip-text text-transparent">
          Leveling
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login">
            <Button variant="ghost">Login</Button>
          </Link>
          <Link to="/register">
            <Button className="bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90">
              Register
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center min-h-[calc(100vh-120px)] px-6 md:px-12">
        <div className="max-w-4xl w-full grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
                Upgrade Skill-mu,{" "}
                <span className="bg-gradient-to-r from-brand-purple via-brand-pink to-brand-orange bg-clip-text text-transparent">
                  Hari demi Hari
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Belajar skill favorit-mu dengan teman virtual yang berkembang
                bersama progresmu. Mulai dari kucing buluk yang lucu hingga
                menjadi pahlawan yang keren!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/login" className="flex-1 sm:flex-none">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90 text-white gap-2"
                >
                  Masuk Sekarang
                  <ArrowRight size={20} />
                </Button>
              </Link>
              <Link to="/register" className="flex-1 sm:flex-none">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-2"
                >
                  Daftar Gratis
                </Button>
              </Link>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t">
              <div className="space-y-1">
                <p className="text-3xl font-bold text-primary">365</p>
                <p className="text-sm text-muted-foreground">Hari Belajar</p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold text-brand-pink">∞</p>
                <p className="text-sm text-muted-foreground">Skill Tersedia</p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold text-brand-orange">🎮</p>
                <p className="text-sm text-muted-foreground">Gamified</p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold text-brand-green">🐱</p>
                <p className="text-sm text-muted-foreground">Pet Evolution</p>
              </div>
            </div>
          </div>

          {/* Right - Illustration */}
          <div className="flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-sm">
              {/* Decorative circles */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-purple/20 to-transparent blur-3xl" />
              <div className="absolute top-1/4 right-1/4 w-32 h-32 rounded-full bg-brand-pink/20 blur-3xl" />
              <div className="absolute bottom-1/4 left-1/4 w-24 h-24 rounded-full bg-brand-orange/20 blur-3xl" />

              {/* Pet Illustration */}
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="text-center space-y-4">
                  {/* Cute cat illustration using emoji and styling */}
                  <div className="text-9xl animate-float">😸</div>

                  {/* Character info */}
                  <div className="bg-white rounded-lg shadow-lg p-4 backdrop-blur">
                    <p className="font-semibold text-foreground">
                      Anak Kucing Buluk
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Level 1 • Siap Belajar
                    </p>
                  </div>

                  {/* Achievement badges */}
                  <div className="flex justify-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-brand-yellow/20 flex items-center justify-center text-xl animate-pulse">
                      ✨
                    </div>
                    <div className="w-10 h-10 rounded-full bg-brand-purple/20 flex items-center justify-center text-xl animate-pulse">
                      🎯
                    </div>
                    <div className="w-10 h-10 rounded-full bg-brand-green/20 flex items-center justify-center text-xl animate-pulse">
                      🔥
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
