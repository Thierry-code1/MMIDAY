import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";

interface PortfolioSlideProps {
  onBack: () => void;
}

const PortfolioSlide = ({ onBack }: PortfolioSlideProps) => {
  return (
    <div className="h-full w-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-start px-4 pt-16 pb-4">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
        >
          <ChevronLeft size={20} />
          <span className="font-medium">Retour</span>
        </button>
      </div>

      {/* Content - Titre en gros centré */}
      <div className="flex-1 flex items-center justify-center px-4">
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-7xl font-black text-center"
        >
          Projets
        </motion.h1>
      </div>
    </div>
  );
};

export default PortfolioSlide;
