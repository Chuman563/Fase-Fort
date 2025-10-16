import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight, Award, Building2, Globe2, Newspaper } from 'lucide-react';
import { SEO, organizationSchema } from './SEO';
import { motion, AnimatePresence } from "framer-motion";
import { PartnerLogos } from './PartnerLogos';

interface CollaborationsPageProps {
  onNavigate: (page: string) => void;
}

export function CollaborationsPage({ onNavigate }: CollaborationsPageProps) {
  const partners = [
    {
      id: 1,
      name: 'Federal Ministry of Culture and Tourism',
      type: 'Government',
      description:
        'Strategic partnership promoting Nigerian cultural heritage through fashion and design initiatives.',
      logo: Building2,
    },
    {
      id: 2,
      name: 'Lagos Fashion Week',
      type: 'Industry',
      description:
        'Collaborative showcases elevating artisan work on Africa\'s premier fashion platform.',
      logo: Award,
    },
    {
      id: 3,
      name: 'National Museum Lagos',
      type: 'Cultural',
      description: 'Curatorial partnerships exploring the intersection of traditional craft and contemporary art.',
      logo: Building2,
    },
    {
      id: 4,
      name: 'Craft Revival Initiative',
      type: 'NGO',
      description:
        'Joint programs supporting artisan communities across Nigeria with training and resources.',
      logo: Globe2,
    },
    {
      id: 5,
      name: 'Design Nigeria',
      type: 'Industry',
      description: 'Collaborative platform for promoting Nigerian design excellence globally.',
      logo: Award,
    },
    {
      id: 6,
      name: 'African Fashion Institute',
      type: 'Education',
      description:
        'Educational partnerships developing curriculum around sustainable artisan fashion.',
      logo: Building2,
    },
  ];

  const showcases = [
    {
      id: 1,
      title: 'Threads of Heritage Exhibition',
      partner: 'National Museum Lagos',
      description:
        'A six-month exhibition exploring 200 years of Nigerian textile innovation, featuring contemporary pieces alongside historical artifacts.',
      image: 'https://images.unsplash.com/photo-1758188408858-0f5389c35f50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwcGF0dGVybiUyMHRleHRpbGVzfGVufDF8fHx8MTc2MDUzODMwNXww&ixlib=rb-4.1.0&q=80&w=1080',
      year: '2025',
    },
    {
      id: 2,
      title: 'Artisan Runway Collective',
      partner: 'Lagos Fashion Week',
      description:
        'Annual runway showcase featuring collaborative collections between Fase Fort artisans and emerging designers.',
      image: 'https://images.unsplash.com/photo-1543652711-77eeb35ae548?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwbWluaW1hbHxlbnwxfHx8fDE3NjA0ODM1MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      year: '2024-2025',
    },
    {
      id: 3,
      title: 'Global Craft Diplomacy',
      partner: 'Ministry of Culture',
      description:
        'International touring exhibition representing Nigerian craftsmanship at major design capitals.',
      image: 'https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBtaW5pbWFsaXN0JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzYwNDY1MTE1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      year: '2024',
    },
  ];

  const press = [
    {
      id: 1,
      publication: 'Vogue Business',
      title: 'How Fase Fort is Redefining Luxury Through Artisan Collaboration',
      date: 'September 2025',
    },
    {
      id: 2,
      publication: 'The Guardian',
      title: 'Nigerian Craft Meets Global Fashion: Inside the Fase Fort Movement',
      date: 'August 2025',
    },
    {
      id: 3,
      publication: 'Business Day',
      title: 'Sustainable Fashion: Fase Fort\'s Model for Artisan Empowerment',
      date: 'July 2025',
    },
    {
      id: 4,
      publication: 'Wallpaper Magazine',
      title: 'The New Wave of Cultural Luxury from West Africa',
      date: 'June 2025',
    },
    {
      id: 5,
      publication: 'Elle',
      title: 'Five Nigerian Fashion Brands Changing the Industry',
      date: 'May 2025',
    },
    {
      id: 6,
      publication: 'Forbes Africa',
      title: 'Fashion Series NG: Building an Artisan Economy',
      date: 'April 2025',
    },
  ];

  return (
    <div className="w-full">
      <SEO
        title="Fase Fort Collaborations – Creative Partnerships & Global Alliances"
        description="Discover Fase Fort's partnerships with ministries, cultural brands, and global institutions."
        canonical="https://www.fasefort.ng/collaborations"
        schema={organizationSchema}
      />
      {/* Hero Section */}
      <section className="relative py-32 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-6 text-5xl md:text-6xl tracking-tight">Collaboration as Cultural Exchange</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Building bridges through creative diplomacy, cultural exchange, and shared vision
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our partnerships span government institutions, cultural organizations, fashion
            platforms, and educational bodies—all united by a commitment to elevating Nigerian
            craftsmanship and creating sustainable opportunities for artisan communities.
          </p>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4 text-4xl tracking-tight"
            >
              Our Partners
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground max-w-2xl mx-auto"
            >
              Collaborative relationships driving cultural innovation and economic development
            </motion.p>
          </div>

          <PartnerLogos displayMode="grid" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-background p-8 hover:shadow-lg transition-all rounded-xl"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <partner.logo className="w-6 h-6 text-primary" />
                </div>
                <span className="text-xs tracking-widest text-primary uppercase mb-2 block">
                  {partner.type}
                </span>
                <h3 className="mb-3 text-xl">{partner.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {partner.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Showcases */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4 text-4xl tracking-tight">Featured Projects</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Signature projects and exhibitions showcasing the power of partnership
            </p>
          </div>

          <div className="space-y-16">
            {showcases.map((showcase, index) => (
              <div
                key={showcase.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="aspect-[4/3] overflow-hidden">
                    <ImageWithFallback
                      src={showcase.image}
                      alt={`${showcase.title} - Partnership with ${showcase.partner}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <span className="text-xs tracking-widest text-primary uppercase mb-2 block">
                    {showcase.year}
                  </span>
                  <h3 className="mb-3 text-3xl tracking-tight">{showcase.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    In partnership with {showcase.partner}
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {showcase.description}
                  </p>
                  <button className="text-primary hover:text-accent inline-flex items-center gap-2 group">
                    View Project Details
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press & Media */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
              <Newspaper className="w-6 h-6 text-primary" />
            </div>
            <h2 className="mb-4 text-4xl tracking-tight">Press Highlights</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Featured coverage and industry recognition
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {press.map((item) => (
              <div
                key={item.id}
                className="bg-background p-6 border-l-2 border-primary hover:shadow-md transition-shadow cursor-pointer"
              >
                <p className="text-xs tracking-widest text-primary uppercase mb-2">
                  {item.publication}
                </p>
                <h4 className="mb-2 text-lg">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership CTA */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6 text-4xl tracking-tight">Partner With Fase Fort</h2>
          <p className="text-lg leading-relaxed mb-8 opacity-90">
            We're always exploring new collaborations that align with our values of cultural
            preservation, artisan empowerment, and sustainable luxury. Let's create something
            meaningful together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              onClick={() => onNavigate('contact')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-background text-foreground hover:bg-secondary transition-all rounded-xl inline-flex items-center justify-center gap-2"
            >
              Get in Touch
              <ArrowRight className="w-4 h-4" />
            </motion.button>
            <motion.button
              onClick={() => onNavigate('initiatives')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border border-primary-foreground/30 hover:bg-white/10 transition-all rounded-xl"
            >
              View Our Initiatives
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
}
