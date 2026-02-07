import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X, Check, Mail, MapPin, Calendar, Clock } from "lucide-react";

interface NewsletterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const NewsletterModal = ({ isOpen, onClose }: NewsletterModalProps) => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    setIsSubmitted(true);

    // Reset after 2 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setEmail("");
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="modal-overlay"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25 }}
            className="modal-content relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <X size={20} />
            </button>

            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.1 }}
                    className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4"
                  >
                    <Check size={32} className="text-primary" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-2">QR Code généré !</h3>
                  <p className="text-muted-foreground">
                    Vous recevrez votre QR code par email.
                  </p>
                </motion.div>
              ) : (
                <motion.div key="form">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center mb-4 shadow-button">
                    <Mail size={24} className="text-primary-foreground" />
                  </div>

                  <h3 className="text-xl font-bold mb-2">Obtenir ton QR Code</h3>

                  {/* Infos événement */}
                  <div className="bg-muted rounded-xl p-4 mb-6 space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <Calendar size={18} className="text-primary" />
                      <span className="font-medium">31 Janvier 2026</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Clock size={18} className="text-primary" />
                      <span className="font-medium">9h00 - 16h00</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <MapPin size={18} className="text-primary" />
                      <span className="font-medium">IUT de Toulon, campus porte d'Italie</span>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="votre@email.com"
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:outline-none transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full btn-cta disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                          className="w-5 h-5 border-2 border-secondary-foreground border-t-transparent rounded-full mx-auto"
                        />
                      ) : (
                        "Recevoir mon QR Code"
                      )}
                    </button>
                  </form>

                  <p className="text-xs text-muted-foreground text-center mt-4">
                    En vous inscrivant, vous acceptez notre{" "}
                    <a href="/mentions" className="underline hover:text-primary">
                      politique de confidentialité
                    </a>
                    .
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NewsletterModal;
