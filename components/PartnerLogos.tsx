import { motion, AnimatePresence } from "framer-motion";


interface Partner {
  id: number;
  name: string;
  logo: JSX.Element;
}

interface PartnerLogosProps {
  onNavigate?: (page: string) => void;
  displayMode?: 'strip' | 'grid';
}

export function PartnerLogos({ onNavigate, displayMode = 'strip' }: PartnerLogosProps) {
  const partners: Partner[] = [
    {
      id: 1,
      name: 'Federal Ministry of Culture',
      logo: (
        <svg viewBox="0 0 120 60" className="w-full h-full">
          <rect x="10" y="10" width="100" height="40" rx="4" fill="currentColor" opacity="0.1" />
          <text x="60" y="35" textAnchor="middle" fill="currentColor" className="text-xs">
            FMC
          </text>
        </svg>
      ),
    },
    {
      id: 2,
      name: 'Lagos Fashion Week',
      logo: (
        <svg viewBox="0 0 120 60" className="w-full h-full">
          <circle cx="30" cy="30" r="15" fill="currentColor" opacity="0.1" />
          <text x="60" y="35" textAnchor="middle" fill="currentColor" className="text-xs">
            LFW
          </text>
        </svg>
      ),
    },
    {
      id: 3,
      name: 'National Museum',
      logo: (
        <svg viewBox="0 0 120 60" className="w-full h-full">
          <polygon points="60,15 90,45 30,45" fill="currentColor" opacity="0.1" />
          <text x="60" y="55" textAnchor="middle" fill="currentColor" className="text-xs">
            MUSEUM
          </text>
        </svg>
      ),
    },
    {
      id: 4,
      name: 'Craft Revival Initiative',
      logo: (
        <svg viewBox="0 0 120 60" className="w-full h-full">
          <path
            d="M40,30 Q60,10 80,30 Q60,50 40,30"
            fill="currentColor"
            opacity="0.1"
          />
          <text x="60" y="35" textAnchor="middle" fill="currentColor" className="text-xs">
            CRI
          </text>
        </svg>
      ),
    },
    {
      id: 5,
      name: 'Design Nigeria',
      logo: (
        <svg viewBox="0 0 120 60" className="w-full h-full">
          <rect x="20" y="20" width="80" height="20" rx="10" fill="currentColor" opacity="0.1" />
          <text x="60" y="35" textAnchor="middle" fill="currentColor" className="text-xs">
            DESIGN NG
          </text>
        </svg>
      ),
    },
    {
      id: 6,
      name: 'African Fashion Alliance',
      logo: (
        <svg viewBox="0 0 120 60" className="w-full h-full">
          <circle cx="40" cy="30" r="10" fill="currentColor" opacity="0.1" />
          <circle cx="60" cy="30" r="10" fill="currentColor" opacity="0.1" />
          <circle cx="80" cy="30" r="10" fill="currentColor" opacity="0.1" />
          <text x="60" y="55" textAnchor="middle" fill="currentColor" className="text-xs">
            AFA
          </text>
        </svg>
      ),
    },
    {
      id: 7,
      name: 'Textile Heritage Foundation',
      logo: (
        <svg viewBox="0 0 120 60" className="w-full h-full">
          <rect x="30" y="15" width="60" height="30" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.3" />
          <line x1="45" y1="15" x2="45" y2="45" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          <line x1="60" y1="15" x2="60" y2="45" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          <line x1="75" y1="15" x2="75" y2="45" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          <text x="60" y="55" textAnchor="middle" fill="currentColor" className="text-xs">
            THF
          </text>
        </svg>
      ),
    },
    {
      id: 8,
      name: 'Global Artisan Network',
      logo: (
        <svg viewBox="0 0 120 60" className="w-full h-full">
          <circle cx="60" cy="30" r="18" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.3" />
          <circle cx="60" cy="30" r="3" fill="currentColor" />
          <line x1="60" y1="30" x2="75" y2="20" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          <line x1="60" y1="30" x2="45" y2="40" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          <text x="60" y="55" textAnchor="middle" fill="currentColor" className="text-xs">
            GAN
          </text>
        </svg>
      ),
    },
  ];

  const handlePartnerClick = () => {
    if (onNavigate) {
      onNavigate('collaborations');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (displayMode === 'strip') {
    return (
      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
        {partners.slice(0, 5).map((partner) => (
          <motion.button
            key={partner.id}
            onClick={handlePartnerClick}
            className="w-32 h-16 text-muted-foreground hover:text-primary transition-all hover:scale-110 cursor-pointer"
            whileHover={{ y: -4 }}
            aria-label={`View partnership with ${partner.name}`}
          >
            {partner.logo}
          </motion.button>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {partners.map((partner, index) => (
        <motion.button
          key={partner.id}
          onClick={handlePartnerClick}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          whileHover={{ scale: 1.05, y: -4 }}
          className="aspect-video bg-card border border-border rounded-xl p-6 flex flex-col items-center justify-center gap-3 text-muted-foreground hover:text-primary hover:border-primary/50 transition-all cursor-pointer group shadow-sm hover:shadow-lg"
        >
          <div className="w-full h-12">{partner.logo}</div>
          <p className="text-xs text-center group-hover:text-primary transition-colors">
            {partner.name}
          </p>
        </motion.button>
      ))}
    </div>
  );
}
