import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { SEO, organizationSchema } from './SEO';
import { trackEvent } from './Analytics';
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from 'react';
import { PartnerLogos } from './PartnerLogos';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const featuredProducts = [
    {
      id: 1,
      name: 'Adire Revival Collection',
      category: 'Textiles',
      image: 'https://images.unsplash.com/photo-1758188408858-0f5389c35f50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwcGF0dGVybiUyMHRleHRpbGVzfGVufDF8fHx8MTc2MDUzODMwNXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 2,
      name: 'Handwoven Elegance',
      category: 'Garments',
      image: 'https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0aWxlJTIwd2VhdmluZyUyMGhhbmRzfGVufDF8fHx8MTc2MDUzODMwNHww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 3,
      name: 'Contemporary Crafts',
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1660695828403-b42e117e0b4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxOaWdlcmlhbiUyMGFydGlzYW4lMjBjcmFmdHN8ZW58MXx8fHwxNzYwNTM4MzAzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 4,
      name: 'Luxury Minimalism',
      category: 'Ready-to-Wear',
      image: 'https://images.unsplash.com/photo-1543652711-77eeb35ae548?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwbWluaW1hbHxlbnwxfHx8fDE3NjA0ODM1MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const blogPosts = [
    {
      id: 1,
      title: 'The Art of Nigerian Textile Making',
      excerpt: 'Exploring centuries-old techniques that continue to inspire modern design.',
      category: 'Craft',
      date: 'Oct 10, 2025',
    },
    {
      id: 2,
      title: 'Sustainable Luxury: A New Paradigm',
      excerpt: 'How artisan-led production is reshaping the fashion industry.',
      category: 'Sustainability',
      date: 'Oct 5, 2025',
    },
    {
      id: 3,
      title: 'Stories from the Studio',
      excerpt: 'Meet the artisans behind our latest collection.',
      category: 'People',
      date: 'Sep 28, 2025',
    },
  ];

  const partners = [
    'Federal Ministry of Culture',
    'Lagos Fashion Week',
    'National Museum',
    'Craft Revival Initiative',
    'Design Nigeria',
  ];

  return (
    <div className="w-full">
      <SEO
        title="Fase Fort – Nigerian Luxury & Artisan Craftsmanship"
        description="Explore Fase Fort, a Fashion Series initiative merging culture, craft, and modern luxury with products and creative stories."
        canonical="https://www.fasefort.ng/"
        schema={organizationSchema}
      />
      {/* Hero Section with Parallax */}
      <section ref={heroRef} className="relative h-[85vh] overflow-hidden">
        <motion.div
          style={{ y: scrollY * 0.5 }}
          className="absolute inset-0"
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1707005539884-665cb3e1f929?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZmFzaGlvbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDUzNDkwM3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Nigerian luxury fashion showcasing contemporary artisan craftsmanship"
            className="w-full h-[110%] object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-3xl"
            >
              <h1 className="text-white mb-6 text-5xl md:text-7xl tracking-tight">
                Where Culture Meets Modern Luxury
              </h1>
              <p className="text-white/90 mb-8 max-w-xl text-lg leading-relaxed">
                Celebrating Nigerian artisanship through contemporary design. Each piece tells
                a story of heritage, craftsmanship, and cultural pride.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  onClick={() => onNavigate('about')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-primary text-primary-foreground hover:bg-accent transition-all rounded-xl inline-flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl"
                >
                  Discover Our Story
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
                <motion.button
                  onClick={() => onNavigate('initiatives')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/30 hover:bg-white/20 transition-all rounded-xl"
                >
                  Explore Initiatives
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4 text-4xl tracking-tight">Featured Collections</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Handcrafted pieces that blend traditional Nigerian techniques with contemporary design
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => {
                  trackEvent('product_click', { product_name: product.name, category: product.category });
                  onNavigate(`product-${product.id}`);
                }}
              >
                <div className="aspect-[3/4] overflow-hidden bg-secondary mb-4 rounded-xl">
                  <ImageWithFallback
                    src={product.image}
                    alt={`${product.name} - ${product.category} handcrafted by Nigerian artisans`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div>
                  <p className="text-xs tracking-widest text-primary uppercase mb-2">
                    {product.category}
                  </p>
                  <h3 className="text-lg group-hover:text-primary transition-colors">{product.name}</h3>
                  <motion.button 
                    whileHover={{ x: 4 }}
                    className="mt-2 text-sm text-muted-foreground hover:text-primary inline-flex items-center gap-1 transition-colors"
                  >
                    View Details
                    <ChevronRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Philosophy Preview */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="aspect-square overflow-hidden rounded-2xl"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1704729105381-f579cfcefd63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc3R1ZGlvJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2MDQ1MjI4MHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Fase Fort design studio workspace in Lagos, Nigeria"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="mb-6 text-4xl tracking-tight">The Artisan Touch</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                At Fase Fort, we believe that true luxury lies in authenticity. Each piece we
                create is a collaboration between master artisans and contemporary designers,
                resulting in works that honor tradition while embracing innovation.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Through our National Artisan Residency program and carefully curated capsule
                collections, we're building bridges between Nigeria's rich cultural heritage and
                the global fashion stage.
              </p>
              <motion.button
                onClick={() => onNavigate('about')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all rounded-xl inline-flex items-center gap-2"
              >
                Learn More About Us
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="mb-2 text-4xl tracking-tight">Latest from Fashion Series</h2>
              <p className="text-muted-foreground">
                Stories, insights, and conversations from our community
              </p>
            </div>
            <button
              onClick={() => onNavigate('blog')}
              className="hidden md:inline-flex items-center gap-2 text-primary hover:gap-3 transition-all"
            >
              View All Posts
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="group cursor-pointer"
                onClick={() => onNavigate('blog')}
              >
                <div className="mb-4">
                  <span className="text-xs tracking-widest text-primary uppercase">
                    {post.category}
                  </span>
                  <span className="text-xs text-muted-foreground ml-3">{post.date}</span>
                </div>
                <h3 className="mb-3 text-xl group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{post.excerpt}</p>
                <span className="text-sm text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read More
                  <ChevronRight className="w-4 h-4" />
                </span>
              </article>
            ))}
          </div>

          <button
            onClick={() => onNavigate('blog')}
            className="md:hidden mt-8 w-full py-3 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            View All Posts
          </button>
        </div>
      </section>

      {/* Partners Strip */}
      <section className="py-16 bg-secondary border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-xs tracking-widest text-primary uppercase mb-8"
          >
            Our Partners
          </motion.p>
          <PartnerLogos onNavigate={onNavigate} displayMode="strip" />
        </div>
      </section>
    </div>
  );
}
