import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Mentions = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background safe-area-inset">
      {/* Header */}
      <div className="flex items-center gap-4 px-4 pt-6 pb-4 border-b border-border">
        <button
          onClick={() => navigate("/")}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Mentions Légales & RGPD</h1>
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-4 py-6 max-w-2xl mx-auto"
      >
        <section className="mb-8">
          <h2 className="text-lg font-bold mb-3 text-primary">Éditeur du site</h2>
          <div className="card-gumroad p-4">
            <p className="text-muted-foreground">
              <strong>IUT de Toulon</strong><br />
              Département MMI (Métiers du Multimédia et de l'Internet)<br />
              Avenue de l'Université<br />
              83130 La Garde, France
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-bold mb-3 text-primary">Hébergement</h2>
          <div className="card-gumroad p-4">
            <p className="text-muted-foreground">
              Ce site est hébergé par Netlify, Inc.<br />
              512 2nd Street, Suite 200<br />
              San Francisco, CA 94107, USA
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-bold mb-3 text-primary">Protection des données personnelles</h2>
          <div className="card-gumroad p-4 space-y-4">
            <p className="text-muted-foreground">
              Conformément au Règlement Général sur la Protection des Données (RGPD) 
              et à la loi Informatique et Libertés, vous disposez d'un droit d'accès, 
              de rectification, de suppression et d'opposition aux données vous concernant.
            </p>
            <p className="text-muted-foreground">
              <strong>Données collectées :</strong> Adresse email (inscription newsletter uniquement)
            </p>
            <p className="text-muted-foreground">
              <strong>Finalité :</strong> Communication relative à la Journée Portes Ouvertes
            </p>
            <p className="text-muted-foreground">
              <strong>Durée de conservation :</strong> 1 an après la fin de l'événement
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-bold mb-3 text-primary">Vos droits</h2>
          <div className="card-gumroad p-4">
            <p className="text-muted-foreground mb-4">
              Pour exercer vos droits ou pour toute question relative à vos données personnelles, 
              vous pouvez nous contacter à :
            </p>
            <a 
              href="mailto:mmi-toulon@univ-tln.fr" 
              className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:brightness-110 transition-all"
            >
              mmi-toulon@univ-tln.fr
            </a>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-bold mb-3 text-primary">Cookies</h2>
          <div className="card-gumroad p-4">
            <p className="text-muted-foreground">
              Ce site n'utilise pas de cookies de tracking ou publicitaires. 
              Seuls des cookies techniques essentiels au fonctionnement du site 
              peuvent être utilisés.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold mb-3 text-primary">Crédits</h2>
          <div className="card-gumroad p-4">
            <p className="text-muted-foreground">
              Site conçu et réalisé par les étudiants du BUT MMI Toulon.<br />
              Images : Unsplash (licence libre)<br />
              Icônes : Lucide Icons
            </p>
          </div>
        </section>
      </motion.div>
    </div>
  );
};

export default Mentions;
