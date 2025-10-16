import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowLeft, Package, Ruler, Sparkles, Tag, User, Mail, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";

import { SEO } from './SEO';

interface Product {
  id: number;
  name: string;
  category: string;
  image: string;
  images?: string[];
  price?: string;
  description?: string;
  artisan?: {
    name: string;
    bio: string;
    location: string;
  };
  materials?: string[];
  dimensions?: {
    width?: string;
    height?: string;
    length?: string;
    weight?: string;
  };
  craftsmanship?: string;
  availability?: 'Available' | 'Made to Order' | 'Sold Out' | 'Coming Soon';
  productionTime?: string;
}

interface ProductDetailProps {
  productId: number;
  onBack: () => void;
}

export function ProductDetail({ productId, onBack }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  // Mock product data - in production, this would come from an API or localStorage
  const products: Product[] = [
    {
      id: 1,
      name: 'Adire Revival Collection',
      category: 'Textiles',
      image: 'https://images.unsplash.com/photo-1758188408858-0f5389c35f50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwcGF0dGVybiUyMHRleHRpbGVzfGVufDF8fHx8MTc2MDUzODMwNXww&ixlib=rb-4.1.0&q=80&w=1080',
      images: [
        'https://images.unsplash.com/photo-1758188408858-0f5389c35f50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwcGF0dGVybiUyMHRleHRpbGVzfGVufDF8fHx8MTc2MDUzODMwNXww&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0aWxlJTIwd2VhdmluZyUyMGhhbmRzfGVufDF8fHx8MTc2MDUzODMwNHww&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1722989945755-caf8753de351?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwd29ya3Nob3AlMjBjcmVhdGl2ZXxlbnwxfHx8fDE3NjA1MzgzMDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      ],
      price: 'Available on Inquiry',
      description: 'A contemporary interpretation of the traditional Adire textile art. This collection features hand-dyed indigo fabrics with intricate resist-dye patterns that tell stories of Nigerian heritage and modern design sensibility.',
      artisan: {
        name: 'Amina Bakare',
        bio: 'Master textile artist with over 20 years of experience in traditional Adire techniques. Amina learned the craft from her grandmother and has dedicated her life to preserving and innovating this ancient art form.',
        location: 'Abeokuta, Ogun State',
      },
      materials: ['100% Cotton', 'Natural Indigo Dye', 'Hand-processed Cassava Starch'],
      dimensions: {
        width: '150cm',
        length: '200cm',
      },
      craftsmanship: 'Each piece is hand-tied and dyed using traditional resist-dye techniques passed down through generations. The process takes 2-3 weeks from preparation to final finishing, with multiple dye baths to achieve the signature deep indigo color.',
      availability: 'Made to Order',
      productionTime: '3-4 weeks',
    },
    {
      id: 2,
      name: 'Handwoven Elegance',
      category: 'Garments',
      image: 'https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0aWxlJTIwd2VhdmluZyUyMGhhbmRzfGVufDF8fHx8MTc2MDUzODMwNHww&ixlib=rb-4.1.0&q=80&w=1080',
      images: [
        'https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0aWxlJTIwd2VhdmluZyUyMGhhbmRzfGVufDF8fHx8MTc2MDUzODMwNHww&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1660695828403-b42e117e0b4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxOaWdlcmlhbiUyMGFydGlzYW4lMjBjcmFmdHN8ZW58MXx8fHwxNzYwNTM4MzAzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      ],
      price: 'Available on Inquiry',
      description: 'Luxurious handwoven garments that showcase the finest Aso Oke weaving traditions. Each piece represents countless hours of skilled craftsmanship and cultural storytelling.',
      artisan: {
        name: 'Alhaji Musa Ibrahim',
        bio: 'Third-generation master weaver specializing in Aso Oke. Alhaji Musa has trained over 50 apprentices and his work has been featured in international exhibitions.',
        location: 'Iseyin, Oyo State',
      },
      materials: ['Handspun Cotton', 'Silk Threads', 'Metallic Lurex Accents'],
      dimensions: {
        length: 'Custom sizing available',
      },
      craftsmanship: 'Woven on traditional looms, each garment takes 4-6 weeks to complete. The intricate patterns are created thread by thread, with precision that can only come from years of dedicated practice.',
      availability: 'Available',
      productionTime: '4-6 weeks',
    },
    {
      id: 3,
      name: 'Contemporary Crafts',
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1660695828403-b42e117e0b4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxOaWdlcmlhbiUyMGFydGlzYW4lMjBjcmFmdHN8ZW58MXx8fHwxNzYwNTM4MzAzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      images: [
        'https://images.unsplash.com/photo-1660695828403-b42e117e0b4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxOaWdlcmlhbiUyMGFydGlzYW4lMjBjcmFmdHN8ZW58MXx8fHwxNzYwNTM4MzAzfDA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1722989945755-caf8753de351?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwd29ya3Nob3AlMjBjcmVhdGl2ZXxlbnwxfHx8fDE3NjA1MzgzMDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      ],
      price: 'Available on Inquiry',
      description: 'Modern accessories that blend traditional Nigerian craft techniques with contemporary design aesthetics. Perfect for the discerning collector.',
      artisan: {
        name: 'Chioma Okafor',
        bio: 'Award-winning accessory designer combining traditional beadwork with modern metalworking. Chioma\'s pieces have been worn by celebrities and featured in Vogue.',
        location: 'Lagos, Nigeria',
      },
      materials: ['Brass', 'Traditional Beads', 'Leather'],
      dimensions: {
        width: 'Various sizes available',
      },
      craftsmanship: 'Each accessory is handcrafted using a combination of traditional and modern techniques. The brass elements are hand-forged, while beads are individually selected and strung.',
      availability: 'Available',
      productionTime: '2-3 weeks',
    },
    {
      id: 4,
      name: 'Luxury Minimalism',
      category: 'Ready-to-Wear',
      image: 'https://images.unsplash.com/photo-1543652711-77eeb35ae548?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwbWluaW1hbHxlbnwxfHx8fDE3NjA0ODM1MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      images: [
        'https://images.unsplash.com/photo-1543652711-77eeb35ae548?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwbWluaW1hbHxlbnwxfHx8fDE3NjA0ODM1MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1707005539884-665cb3e1f929?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZmFzaGlvbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDUzNDkwM3ww&ixlib=rb-4.1.0&q=80&w=1080',
      ],
      price: 'Available on Inquiry',
      description: 'Clean lines and timeless silhouettes meet Nigerian craftsmanship. This ready-to-wear collection represents the perfect fusion of minimalist design and artisanal excellence.',
      artisan: {
        name: 'Biodun Fashola',
        bio: 'Fashion designer with training from Central Saint Martins. Biodun returned to Nigeria to create pieces that honor heritage while pushing design boundaries.',
        location: 'Lagos, Nigeria',
      },
      materials: ['Premium Cotton', 'Silk Blend', 'Handwoven Details'],
      dimensions: {
        length: 'Standard sizes: XS-XL, Custom available',
      },
      craftsmanship: 'Precision tailoring combined with handwoven accents. Each piece undergoes multiple fittings and quality checks to ensure perfect drape and finish.',
      availability: 'Made to Order',
      productionTime: '4-5 weeks',
    },
  ];

  const product = products.find((p) => p.id === productId);

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to an API
    alert(
      `Thank you for your inquiry about ${product?.name}. We'll get back to you within 24-48 hours at ${inquiryForm.email}`
    );
    setInquiryForm({ name: '', email: '', phone: '', message: '' });
    setInquiryOpen(false);
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Product not found</p>
      </div>
    );
  }

  const productImages = product.images || [product.image];
  const relatedProducts = products.filter(
    (p) => p.id !== productId && p.category === product.category
  ).slice(0, 3);

  return (
    <div className="w-full">
      <SEO
        title={`${product.name} – Fase Fort Collections`}
        description={product.description || `Explore ${product.name} from our ${product.category} collection`}
        canonical={`https://www.fasefort.ng/product/${productId}`}
      />

      {/* Back Button */}
      <div className="bg-secondary border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </button>
        </div>
      </div>

      {/* Product Details */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Main Image */}
              <div className="aspect-[4/5] overflow-hidden bg-secondary rounded-2xl mb-4">
                <ImageWithFallback
                  src={productImages[selectedImage]}
                  alt={`${product.name} - View ${selectedImage + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnail Gallery */}
              {productImages.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {productImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`aspect-square overflow-hidden rounded-xl transition-all hover:scale-105 ${
                        selectedImage === idx
                          ? 'ring-2 ring-primary'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <ImageWithFallback
                        src={img}
                        alt={`${product.name} thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="sticky top-32">
                {/* Category & Availability */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm">
                    <Tag className="w-3 h-3 inline mr-1" />
                    {product.category}
                  </span>
                  <span
                    className={`px-4 py-1.5 rounded-full text-sm ${
                      product.availability === 'Available'
                        ? 'bg-green-500/10 text-green-700 dark:text-green-400'
                        : product.availability === 'Made to Order'
                        ? 'bg-blue-500/10 text-blue-700 dark:text-blue-400'
                        : 'bg-gray-500/10 text-gray-700 dark:text-gray-400'
                    }`}
                  >
                    {product.availability}
                  </span>
                </div>

                {/* Title */}
                <h1 className="mb-4 text-4xl md:text-5xl tracking-tight">{product.name}</h1>

                {/* Price */}
                <p className="text-2xl text-primary mb-6">{product.price}</p>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>

                {/* Inquiry Button */}
                <button
                  onClick={() => setInquiryOpen(!inquiryOpen)}
                  className="w-full py-4 bg-primary text-primary-foreground rounded-xl hover:bg-accent transition-all hover:scale-105 mb-8 flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-5 h-5" />
                  Inquire About This Piece
                </button>

                {/* Inquiry Form */}
                {inquiryOpen && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    onSubmit={handleInquiry}
                    className="mb-8 p-6 bg-secondary rounded-xl"
                  >
                    <h3 className="mb-4">Send Inquiry</h3>
                    <div className="space-y-4">
                      <input
                        type="text"
                        placeholder="Your Name *"
                        value={inquiryForm.name}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                        required
                        className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <input
                        type="email"
                        placeholder="Your Email *"
                        value={inquiryForm.email}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                        required
                        className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        value={inquiryForm.phone}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <textarea
                        placeholder="Your Message *"
                        value={inquiryForm.message}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                        required
                        rows={4}
                        className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <button
                        type="submit"
                        className="w-full py-3 bg-primary text-primary-foreground rounded-xl hover:bg-accent transition-all hover:scale-105"
                      >
                        Send Inquiry
                      </button>
                    </div>
                  </motion.form>
                )}

                {/* Details */}
                <div className="space-y-6">
                  {/* Materials */}
                  {product.materials && (
                    <div className="pb-6 border-b border-border">
                      <h3 className="mb-3 flex items-center gap-2">
                        <Package className="w-5 h-5 text-primary" />
                        Materials
                      </h3>
                      <ul className="space-y-2 text-muted-foreground">
                        {product.materials.map((material, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <Sparkles className="w-3 h-3 text-primary" />
                            {material}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Dimensions */}
                  {product.dimensions && (
                    <div className="pb-6 border-b border-border">
                      <h3 className="mb-3 flex items-center gap-2">
                        <Ruler className="w-5 h-5 text-primary" />
                        Dimensions
                      </h3>
                      <div className="text-muted-foreground space-y-1">
                        {product.dimensions.width && <p>Width: {product.dimensions.width}</p>}
                        {product.dimensions.height && <p>Height: {product.dimensions.height}</p>}
                        {product.dimensions.length && <p>Length: {product.dimensions.length}</p>}
                        {product.dimensions.weight && <p>Weight: {product.dimensions.weight}</p>}
                      </div>
                    </div>
                  )}

                  {/* Production Time */}
                  {product.productionTime && (
                    <div className="pb-6 border-b border-border">
                      <h3 className="mb-2">Production Time</h3>
                      <p className="text-muted-foreground">{product.productionTime}</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Story */}
      {product.craftsmanship && (
        <section className="py-16 bg-secondary">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-6 text-3xl tracking-tight">The Craft</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">{product.craftsmanship}</p>
            </motion.div>
          </div>
        </section>
      )}

      {/* Artisan Story */}
      {product.artisan && (
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-card rounded-2xl p-8 md:p-12 border border-border"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl">Meet the Artisan</h3>
                  <p className="text-muted-foreground">{product.artisan.location}</p>
                </div>
              </div>
              <h4 className="mb-4 text-xl">{product.artisan.name}</h4>
              <p className="text-muted-foreground leading-relaxed">{product.artisan.bio}</p>
            </motion.div>
          </div>
        </section>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="mb-12 text-3xl tracking-tight">More from {product.category}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProducts.map((relatedProduct) => (
                <motion.article
                  key={relatedProduct.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    window.location.hash = `product-${relatedProduct.id}`;
                  }}
                  className="group cursor-pointer"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-background rounded-xl mb-4">
                    <ImageWithFallback
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <p className="text-xs tracking-widest text-primary uppercase mb-2">
                    {relatedProduct.category}
                  </p>
                  <h3 className="text-lg group-hover:text-primary transition-colors">
                    {relatedProduct.name}
                  </h3>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
