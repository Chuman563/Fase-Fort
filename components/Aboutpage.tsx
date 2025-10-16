import { ImageWithFallback } from './figma/ImageWithFallback';
import { Heart, Target, Users } from 'lucide-react';
import { SEO, organizationSchema } from './SEO';

export function AboutPage() {
  const team = [
    {
      id: 1,
      name: 'Amera',
      role: 'Director',
      bio: 'Visionary designer bridging traditional craft and contemporary fashion.',
      image: 'https://images.unsplash.com/photo-1707005539884-665cb3e1f929?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZmFzaGlvbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDUzNDkwM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 2,
      name: 'Hafsat Maude',
      role: 'Head of Artisan Relations',
      bio: 'Championing artisan communities and preserving traditional techniques.',
      image: 'https://images.unsplash.com/photo-1722989945755-caf8753de351?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwd29ya3Nob3AlMjBjcmVhdGl2ZXxlbnwxfHx8fDE3NjA1MzgzMDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 3,
      name: 'Kenneth',
      role: 'Brand Strategist & Designer',
      bio: 'Telling Nigerian stories on the global stage through strategic partnerships.',
      image: 'https://images.unsplash.com/photo-1543652711-77eeb35ae548?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwbWluaW1hbHxlbnwxfHx8fDE3NjA0ODM1MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 4,
      name: 'Ameer Nameeji',
      role: 'Photographer',
      bio: 'Ensuring quality and authenticity in every handcrafted piece.',
      image: 'https://images.unsplash.com/photo-1660695828403-b42e117e0b4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxOaWdlcmlhbiUyMGFydGlzYW4lMjBjcmFmdHN8ZW58MXx8fHwxNzYwNTM4MzAzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  return (
    <div className="w-full">
      <SEO
        title="About Fase Fort – Our Story, Mission & Team"
        description="Discover the vision, mission, and people behind Fase Fort — a Nigerian brand celebrating craftsmanship and cultural excellence."
        canonical="https://www.fasefort.ng/about"
        schema={organizationSchema}
      />
      {/* Hero Section */}
      <section className="relative py-32 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-6 text-5xl md:text-6xl tracking-tight">The Story of Fase Fort</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Born from a vision to elevate Nigerian artisanship to the global luxury market,
            Fase Fort is more than a brand—it's a cultural movement.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[3/4]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0aWxlJTIwd2VhdmluZyUyMGhhbmRzfGVufDF8fHx8MTc2MDUzODMwNHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Nigerian artisan weaving traditional textile by hand"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="aspect-[3/4] mt-12">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758188408858-0f5389c35f50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwcGF0dGVybiUyMHRleHRpbGVzfGVufDF8fHx8MTc2MDUzODMwNXww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Close-up of traditional African textile patterns and weaving"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div>
              <h2 className="mb-6 text-4xl tracking-tight">Our Mission & Vision</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Founded as a sub-brand of Fashion Series NG, Fase Fort emerged from a simple yet
                powerful belief: that Nigeria's rich heritage of craftsmanship deserves a place
                on the world stage.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                We work directly with master artisans across Nigeria, from the indigo dyers of
                Abeokuta to the weavers of Akwete, creating pieces that honor centuries-old
                techniques while speaking to contemporary sensibilities.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every garment, every textile, every accessory is a testament to the skill,
                creativity, and cultural wisdom of Nigerian makers. Through fair partnerships
                and sustainable practices, we're building a new model for luxury fashion—one
                rooted in authenticity, community, and cultural pride.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-background p-12">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h2 className="mb-4 text-3xl tracking-tight">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                To create a sustainable ecosystem where Nigerian artisans thrive, traditional
                crafts are preserved and elevated, and cultural stories are told through
                contemporary luxury fashion that resonates globally.
              </p>
            </div>
            <div className="bg-background p-12">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h2 className="mb-4 text-3xl tracking-tight">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                A world where African artisanship is recognized as the pinnacle of luxury
                craftsmanship, where cultural heritage drives innovation, and where fashion
                serves as a bridge between tradition and modernity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h2 className="mb-4 text-4xl tracking-tight">Meet the Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A passionate collective of creatives, strategists, and cultural advocates united
              by a shared vision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.id} className="group">
                <div className="aspect-[3/4] overflow-hidden bg-secondary mb-4 relative">
                  <ImageWithFallback
                    src={member.image}
                    alt={`Portrait of ${member.name}, ${member.role} at Fase Fort`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="text-white/90 text-sm leading-relaxed">{member.bio}</p>
                  </div>
                </div>
                <h3 className="text-lg mb-1">{member.name}</h3>
                <p className="text-sm text-primary tracking-wide">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fashion Series Initiative */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6 text-4xl tracking-tight">A Fashion Series Initiative</h2>
          <p className="text-lg leading-relaxed mb-8 opacity-90">
            Fase Fort is proudly part of Fashion Series NG, Nigeria's leading platform for
            fashion innovation, cultural documentation, and industry development. Together,
            we're building a sustainable future for African fashion.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-background text-foreground hover:bg-secondary transition-colors">
              Visit Fashion Series NG
            </button>
            <button className="px-8 py-4 border border-primary-foreground/30 hover:bg-white/10 transition-colors">
              View All Initiatives
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
