import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import MainLayout from "@/components/MainLayout";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <MainLayout showNav={false}>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 px-4">
        <div className="text-center space-y-6">
          <div className="text-9xl animate-float">😹</div>
          <h1 className="text-6xl font-bold text-foreground">404</h1>
          <p className="text-2xl text-muted-foreground">
            Halaman tidak ditemukan
          </p>
          <p className="text-muted-foreground max-w-md">
            Sepertinya pet-mu tersesat di sini. Mari kembali ke petualangan
            belajar!
          </p>
          <Link to="/">
            <Button className="mt-4 bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90 text-white">
              Kembali ke Home
            </Button>
          </Link>
        </div>
      </div>
    </MainLayout>
  );
};

export default NotFound;
