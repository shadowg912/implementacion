import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CarsSection from "@/components/CarsSection";
import CarsLoader from "@/components/CarsLoader";
import Footer from "@/components/Footer";

export const metadata = {
  title: "RentACar - Alquiler de Coches en España",
  description:
    "Catálogo de alquiler de coches. Flota moderna, precios transparentes y recogida en los principales aeropuertos y ciudades de España.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <Hero />
      <Suspense fallback={<CarsLoader />}>
        <CarsSection />
      </Suspense>
      <Footer />
    </main>
  );
}
