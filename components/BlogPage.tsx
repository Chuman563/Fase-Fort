import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, ChevronRight, Tag } from 'lucide-react';
import { useState, useEffect } from 'react';
import { SEO, createBreadcrumbSchema } from './SEO';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
  author?: string;
  tags?: string[];
}

interface BlogPageProps {
  onNavigate?: (page: string) => void;
}

export function BlogPage({ onNavigate }: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [posts, setPosts] = useState<BlogPost[]>([]);

  const categories = ['All', 'Craft', 'Sustainability', 'People', 'Culture', 'Design'];

  // Load posts from localStorage
  useEffect(() => {
    const savedPosts = localStorage.getItem('blogPosts');
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      // Default posts if none exist
      const defaultPosts: BlogPost[] = [
    {
      id: 1,
      title: 'The Art of Nigerian Textile Making',
      excerpt:
        'Exploring centuries-old techniques that continue to inspire modern design and cultural expression.',
      category: 'Craft',
      date: 'Oct 10, 2025',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1758188408858-0f5389c35f50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwcGF0dGVybiUyMHRleHRpbGVzfGVufDF8fHx8MTc2MDUzODMwNXww&ixlib=rb-4.1.0&q=80&w=1080',
      featured: true,
    },
    {
      id: 2,
      title: 'Sustainable Luxury: A New Paradigm',
      excerpt: 'How artisan-led production is reshaping the fashion industry for a better future.',
      category: 'Sustainability',
      date: 'Oct 5, 2025',
      readTime: '7 min read',
      image: 'https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0aWxlJTIwd2VhdmluZyUyMGhhbmRzfGVufDF8fHx8MTc2MDUzODMwNHww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 3,
      title: 'Stories from the Studio',
      excerpt: 'Meet the artisans behind our latest collection and hear their creative journeys.',
      category: 'People',
      date: 'Sep 28, 2025',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1660695828403-b42e117e0b4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxOaWdlcmlhbiUyMGFydGlzYW4lMjBjcmFmdHN8ZW58MXx8fHwxNzYwNTM4MzAzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 4,
      title: 'Adire: The Indigo Revolution',
      excerpt: 'Diving deep into the traditional resist-dye technique and its modern renaissance.',
      category: 'Culture',
      date: 'Sep 20, 2025',
      readTime: '8 min read',
      image: 'https://images.unsplash.com/photo-1722989945755-caf8753de351?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwd29ya3Nob3AlMjBjcmVhdGl2ZXxlbnwxfHx8fDE3NjA1MzgzMDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 5,
      title: 'Design Thinking Meets Traditional Craft',
      excerpt: 'How we bridge contemporary design methodologies with ancestral knowledge.',
      category: 'Design',
      date: 'Sep 15, 2025',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1704729105381-f579cfcefd63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwc3R1ZGlvJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2MDQ1MjI4MHww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 6,
      title: 'The Economics of Artisan Fashion',
      excerpt: 'Understanding the value chain and fair trade practices in luxury craft.',
      category: 'Sustainability',
      date: 'Sep 8, 2025',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1543652711-77eeb35ae548?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwbWluaW1hbHxlbnwxfHx8fDE3NjA0ODM1MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];
      setPosts(defaultPosts);
      localStorage.setItem('blogPosts', JSON.stringify(defaultPosts));
    }
  }, []);

  const filteredPosts =
    selectedCategory === 'All'
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  const featuredPost = posts.find((post) => post.featured);
  const regularPosts = filteredPosts.filter((post) => !post.featured);

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', url: 'https://www.fasefort.ng/' },
    { name: 'Blog', url: 'https://www.fasefort.ng/blog' },
  ]);

  return (
    <div className="w-full">
      <SEO
        title="The Fashion Series Blog – Design, Culture & Craft Stories"
        description="Stay inspired with features and essays on Nigerian fashion, art, and creative economy from Fashion Series NG."
        canonical="https://www.fasefort.ng/blog"
        schema={breadcrumbSchema}
      />
      {/* Header */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-6 text-5xl md:text-6xl tracking-tight">The Fashion Series Journal</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Stay inspired with features and essays on Nigerian fashion, art, and creative economy
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-20 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-foreground hover:bg-primary/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && selectedCategory === 'All' && (
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src={featuredPost.image}
                  alt={`Flatlay of hand-dyed Adire fabric and sketchbook - ${featuredPost.title}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 cursor-pointer"
                  loading="eager"
                />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs tracking-widest text-primary uppercase">
                    Featured
                  </span>
                  <span className="text-xs text-muted-foreground">
                    <Tag className="w-3 h-3 inline mr-1" />
                    {featuredPost.category}
                  </span>
                </div>
                <h2 className="mb-4 text-4xl tracking-tight">{featuredPost.title}</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {featuredPost.date}
                  </span>
                  <span>{featuredPost.readTime}</span>
                </div>
                <button 
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    if (onNavigate) onNavigate(`blog-post-${featuredPost.id}`);
                  }}
                  className="px-6 py-3 bg-primary text-primary-foreground hover:bg-accent transition-all hover:scale-105 inline-flex items-center gap-2 rounded-xl"
                >
                  Read Full Article
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <article 
                key={post.id} 
                className="group cursor-pointer"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  if (onNavigate) onNavigate(`blog-post-${post.id}`);
                }}
              >
                <div className="aspect-[4/3] overflow-hidden bg-secondary mb-4 rounded-xl">
                  <ImageWithFallback
                    src={post.image}
                    alt={`${post.title} - Nigerian fashion and craft story`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs tracking-widest text-primary uppercase">
                    {post.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{post.date}</span>
                </div>
                <h3 className="mb-3 text-xl group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{post.readTime}</span>
                  <span className="text-sm text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read More
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No posts found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4 text-3xl tracking-tight">Stay Inspired</h2>
          <p className="text-muted-foreground mb-8">
            Subscribe to receive our latest stories, insights, and collection updates
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-6 py-4 bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button className="px-8 py-4 bg-primary text-primary-foreground hover:bg-accent transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
