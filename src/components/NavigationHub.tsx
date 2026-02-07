import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, Menu, X } from "lucide-react";
import HomeSlide from "./slides/HomeSlide";
import MapSlide from "./slides/MapSlide";
import PortfolioSlide from "./slides/PortfolioSlide";
import InfoSlide from "./slides/InfoSlide";
import NewsletterModal from "./NewsletterModal";

type SlidePosition = "home" | "map" | "portfolio" | "info";

const slideVariants = {
  enter: (direction: { x: number; y: number }) => ({
    x: direction.x * 100 + "%",
    y: direction.y * 100 + "%",
    opacity: 0,
  }),
  center: {
    x: 0,
    y: 0,
    opacity: 1,
  },
  exit: (direction: { x: number; y: number }) => ({
    x: direction.x * -100 + "%",
    y: direction.y * -100 + "%",
    opacity: 0,
  }),
};

const NavigationHub = () => {
  const [currentSlide, setCurrentSlide] = useState<SlidePosition>("home");
  const [direction, setDirection] = useState({ x: 0, y: 0 });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);


  const navigateTo = useCallback((target: SlidePosition) => {
    const directions: Record<SlidePosition, { x: number; y: number }> = {
      home: { x: 0, y: 0 },
      map: { x: -1, y: 0 },
      portfolio: { x: 1, y: 0 },
      info: { x: 0, y: 1 },
    };

    if (currentSlide === "home") {
      setDirection(directions[target]);
    } else if (target === "home") {
      // Reverse direction when going back to home
      const current = directions[currentSlide];
      setDirection({ x: -current.x, y: -current.y });
    }
    
    setCurrentSlide(target);
    setMenuOpen(false);
  }, [currentSlide]);

  const handleDragEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const threshold = 50;
      const { offset } = info;

      if (currentSlide === "home") {
        if (offset.x < -threshold) {
          navigateTo("portfolio");
        } else if (offset.x > threshold) {
          navigateTo("map");
        } else if (offset.y < -threshold) {
          navigateTo("info");
        }
      } else {
        // Swipe back to home from any slide
        if (currentSlide === "map" && offset.x < -threshold) {
          navigateTo("home");
        } else if (currentSlide === "portfolio" && offset.x > threshold) {
          navigateTo("home");
        } else if (currentSlide === "info" && offset.y > threshold) {
          navigateTo("home");
        }
      }
    },
    [currentSlide, navigateTo]
  );

  const renderSlide = () => {
    switch (currentSlide) {
      case "home":
        return <HomeSlide onOpenModal={() => setIsModalOpen(true)} />;
      case "map":
        return <MapSlide onBack={() => navigateTo("home")} />;
      case "portfolio":
        return <PortfolioSlide onBack={() => navigateTo("home")} />;
      case "info":
        return <InfoSlide onBack={() => navigateTo("home")} />;
      default:
        return <HomeSlide onOpenModal={() => setIsModalOpen(true)} />;
    }
  };

  return (
    <div className="h-full w-full overflow-hidden relative safe-area-inset">
      {/* Top bar - Menu only */}
      <div className="absolute top-4 right-4 z-30">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 rounded-lg bg-card border-2 border-border transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none shadow-[4px_4px_0px_0px_hsl(var(--foreground))]"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Quick menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-16 right-4 z-40 bg-card border-2 border-border rounded-xl p-2 shadow-soft"
          >
            <button
              onClick={() => navigateTo("home")}
              className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted transition-colors font-medium"
            >
              Accueil
            </button>
            <button
              onClick={() => navigateTo("map")}
              className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted transition-colors font-medium"
            >
              Infos
            </button>
            <button
              onClick={() => navigateTo("portfolio")}
              className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted transition-colors font-medium"
            >
              Projets
            </button>
            <button
              onClick={() => navigateTo("info")}
              className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted transition-colors font-medium"
            >
              Programme
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation indicators - only on home */}
      {currentSlide === "home" && (
        <>
          {/* Left indicator - Infos */}
          <button
            onClick={() => navigateTo("map")}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex items-center gap-1 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-medium border-2 border-border transition-all hover:translate-x-[2px] hover:shadow-none shadow-[4px_4px_0px_0px_hsl(var(--foreground))]"
          >
            <ChevronLeft size={18} />
            <span className="text-sm">Infos</span>
          </button>

          {/* Right indicator - Projet */}
          <button
            onClick={() => navigateTo("portfolio")}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex items-center gap-1 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-medium border-2 border-border transition-all hover:translate-x-[2px] hover:shadow-none shadow-[4px_4px_0px_0px_hsl(var(--foreground))]"
          >
            <span className="text-sm">Projets</span>
            <ChevronRight size={18} />
          </button>

          {/* Bottom indicator - Programme */}
          <button
            onClick={() => navigateTo("info")}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-medium border-2 border-border transition-all hover:translate-y-[2px] hover:shadow-none shadow-[4px_4px_0px_0px_hsl(var(--foreground))]"
          >
            <span className="text-sm">Programme</span>
          </button>
        </>
      )}

      {/* Main slide container */}
      <motion.div
        className="h-full w-full"
        drag={currentSlide === "home" ? true : "x"}
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={0.2}
        onDragEnd={handleDragEnd}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
            className="slide-container"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Newsletter Modal */}
      <NewsletterModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default NavigationHub;
