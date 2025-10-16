import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight, Award, Briefcase, Globe, Users } from 'lucide-react';
import { SEO, createEventSchema } from './SEO';
import { motion, AnimatePresence } from "framer-motion";

interface InitiativesPageProps {
  onNavigate: (page: string) => void;
}

export function InitiativesPage({ onNavigate }: InitiativesPageProps) {
  const initiatives = [
    {
      id: 1,
      title: 'National Artisan Residency',
      description:
        'A six-month immersive program that pairs master artisans with contemporary designers to co-create innovative pieces while preserving traditional techniques.',
      icon: Users,
      image: 'https://images.unsplash.com/photo-1722989945755-caf8753de351?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwd29ya3Nob3AlMjBjcmVhdGl2ZXxlbnwxfHx8fDE3NjA1MzgzMDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      impact: '47 artisans trained • 12 collections launched • 8 regions covered',
    },
    {
      id: 2,
      title: 'Capsule Collections',
      description:
        'Limited-edition collections created in collaboration with Nigerian artisans, each telling a unique story of culture, craft, and contemporary vision.',
      icon: Award,
      image: 'https://images.unsplash.com/photo-1543652711-77eeb35ae548?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwbWluaW1hbHxlbnwxfHx8fDE3NjA0ODM1MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      impact: '15 collections • 200+ unique pieces • 30 artisan partnerships',
    },
    {
      id: 3,
      title: 'Global Showcases',
      description:
        'International exhibitions and fashion events that bring Nigerian craftsmanship to global audiences, creating opportunities for cultural exchange and commerce.',
      icon: Globe,
      image: 'https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBtaW5pbWFsaXN0JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzYwNDY1MTE1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      impact: '9 countries • 25 exhibitions • 50,000+ attendees',
    },
    {
      id: 4,
      title: 'Craft Mentorship Program',
      description:
        'Connecting emerging artisans with master craftspeople to ensure the transfer of traditional knowledge to the next generation while introducing modern business practices.',
      icon: Briefcase,
      image: 'https://images.unsplash.com/photo-1660695828403-b42e117e0b4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxOaWdlcmlhbiUyMGFydGlzYW4lMjBjcmFmdHN8ZW58MXx8fHwxNzYwNTM4MzAzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      impact: '63 mentees • 18 master artisans • 95% completion rate',
    },
  ];

  const gallery = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0aWxlJTIwd2VhdmluZyUyMGhhbmRzfGVufDF8fHx8MTc2MDUzODMwNHww&ixlib=rb-4.1.0&q=80&w=1080',
      caption: 'Artisan residency workshop',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1758188408858-0f5389c35f50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwcGF0dGVybiUyMHRleHRpbGVzfGVufDF8fHx8MTc2MDUzODMwNXww&ixlib=rb-4.1.0&q=80&w=1080',
      caption: 'Traditional textile patterns',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1704729105381-f579cfcefd63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc3R1ZGlvJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2MDQ1MjI4MHww&ixlib=rb-4.1.0&q=80&w=1080',
      caption: 'Design collaboration session',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1707005539884-665cb3e1f929?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZmFzaGlvbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDUzNDkwM3ww&ixlib=rb-4.1.0&q=80&w=1080',
      caption: 'Collection showcase',
    },
  ];

  const eventSchema = createEventSchema({
    name: 'National Artisan Residency Program',
    description: 'Six-month immersive program pairing master artisans with contemporary designers',
    startDate: '2025-01-15',
    endDate: '2025-07-15',
    location: 'Fase Fort Studio, Lagos',
  });

  return (
    <div className="w-full">
      <SEO
        title="Fase Fort Initiatives – Empowering Artisans & Cultural Innovation"
        description="Explore programs like the National Artisan Residency and Capsule Collections that nurture Nigeria's creative talent."
        canonical="https://www.fasefort.ng/initiatives"
        schema={eventSchema}
      />
      {/* Hero Section */}
      <section className="relative py-32 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-6 text-5xl md:text-6xl tracking-tight">Building the Future of Craft</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Building sustainable pathways for artisan communities through education, collaboration,
            and global exposure
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            At Fase Fort, we believe that preserving cultural heritage and creating economic
            opportunities go hand in hand. Our initiatives are designed to empower artisan
            communities, celebrate traditional craftsmanship, and create sustainable pathways
            for Nigerian craft to thrive on the global stage.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Each program is rooted in fair practices, cultural respect, and a commitment to
            long-term community development.
          </p>
        </div>
      </section>

      {/* Initiatives Grid */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {initiatives.map((initiative, index) => (
              <div
                key={initiative.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={index % 2 === 1 ? 'lg:order-2' : ''}
                >
                  <div className="aspect-[4/3] overflow-hidden bg-background rounded-2xl">
                    <ImageWithFallback
                      src={initiative.image}
                      alt={`${initiative.title} - Empowering Nigerian artisans through cultural programs`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className={index % 2 === 1 ? 'lg:order-1' : ''}
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6"
                  >
                    <initiative.icon className="w-6 h-6 text-primary" />
                  </motion.div>
                  <h2 className="mb-4 text-3xl tracking-tight">{initiative.title}</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {initiative.description}
                  </p>
                  <div className="bg-background p-4 border-l-2 border-primary mb-6 rounded-r-xl">
                    <p className="text-sm text-muted-foreground">
                      <span className="text-primary">Impact: </span>
                      {initiative.impact}
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ x: 4 }}
                    className="text-primary hover:text-accent inline-flex items-center gap-2 group"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4 text-4xl tracking-tight">Global Showcases</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Moments from our workshops, collaborations, and community events
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gallery.map((item) => (
              <div key={item.id} className="group cursor-pointer">
                <div className="aspect-[4/3] overflow-hidden bg-secondary mb-3">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="text-sm text-muted-foreground">{item.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6 text-4xl tracking-tight">Partner With Us</h2>
          <p className="text-lg leading-relaxed mb-8 opacity-90">
            We're always looking for collaborators who share our vision of sustainable,
            culturally-rooted luxury. Whether you're an institution, brand, or artisan community,
            let's explore how we can work together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 bg-background text-foreground hover:bg-secondary transition-colors inline-flex items-center justify-center gap-2"
            >
              Get in Touch
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('collaborations')}
              className="px-8 py-4 border border-primary-foreground/30 hover:bg-white/10 transition-colors"
            >
              View Current Partners
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
