import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { User } from "lucide-react";

interface HomeSlideProps {
  onOpenModal: () => void;
}

const HomeSlide = ({ onOpenModal }: HomeSlideProps) => {
  const [visitorCount, setVisitorCount] = useState(69);

  // Simuler un compteur de visiteurs
  useEffect(() => {
    const interval = setInterval(() => {
      setVisitorCount(prev => prev + Math.floor(Math.random() * 2));
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full w-full flex flex-col items-center justify-center px-6 gap-8">
      {/* Compteur de visiteurs */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="-mt-16"
      >
        <div className="flex items-center gap-2 px-5 py-2.5 bg-secondary text-secondary-foreground rounded-full font-semibold border-2 border-foreground shadow-[4px_4px_0px_0px_hsl(var(--foreground))]">
          <span style={{ fontFamily: 'Inter, sans-serif' }}>Nombres de visiteurs : {visitorCount}</span>
          <User size={18} />
        </div>
      </motion.div>

      {/* MMIDAY Logo centré */}
      <motion.img
        src="/Logo MMIDAY.png"
        alt="Logo MMIDAY"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="w-64 h-auto object-contain"
      />

      {/* Bouton Obtenir ton QR code */}
      <motion.button
        onClick={onOpenModal}
        className="btn-cta text-lg border-2 border-foreground shadow-[4px_4px_0px_0px_hsl(var(--foreground))]"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Obtenir ton QR code
      </motion.button>
    </div>
  );
};

export default HomeSlide;
