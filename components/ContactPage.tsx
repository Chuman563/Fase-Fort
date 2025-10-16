import { Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { SEO, organizationSchema } from './SEO';
import { trackEvent } from './Analytics';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: 'general',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Track form submission
    trackEvent('form_submission', {
      form_name: 'contact_form',
      inquiry_type: formData.inquiryType,
    });
    
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', inquiryType: 'general', message: '' });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="w-full">
      <SEO
        title="Contact Fase Fort – Partnership & Media Inquiries"
        description="Get in touch with Fase Fort for collaborations, press requests, or artisan project partnerships."
        canonical="https://www.fasefort.ng/contact"
        schema={organizationSchema}
      />
      {/* Hero Section */}
      <section className="relative py-32 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-6 text-5xl md:text-6xl tracking-tight">Let's Connect</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Whether you're interested in our collections, partnerships, or have a question,
            we're here to help
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div>
              <h2 className="mb-8 text-3xl tracking-tight">Get in Touch</h2>
              <p className="text-muted-foreground mb-12 leading-relaxed">
                Our team is ready to discuss collaborations, answer questions about our
                collections, or explore partnership opportunities. We typically respond within
                24-48 hours.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-2">Email</h3>
                    <p className="text-muted-foreground">info@fasefort.ng</p>
                    <p className="text-muted-foreground text-sm">partnerships@fasefort.ng</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-2">Phone</h3>
                    <p className="text-muted-foreground">+234 (0) 901 234 5678</p>
                    <p className="text-muted-foreground text-sm">Mon-Fri, 9am-5pm WAT</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-2">Office</h3>
                    <p className="text-muted-foreground">
                      Fase Fort Studio
                      <br />
                      12 Banana Island Road
                      <br />
                      Ikoyi, Lagos
                      <br />
                      Nigeria
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-border">
                <h2 className="mb-4 text-2xl tracking-tight">Follow Us</h2>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="px-6 py-3 bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href="#"
                    className="px-6 py-3 bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    Twitter
                  </a>
                  <a
                    href="#"
                    className="px-6 py-3 bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-secondary p-8 lg:p-12">
                <h2 className="mb-6 text-2xl tracking-tight">Send Us a Message</h2>

                {submitted ? (
                  <div className="bg-primary/10 border border-primary p-6 text-center">
                    <p className="text-primary">
                      Thank you for your message! We'll get back to you soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block mb-2 text-sm">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block mb-2 text-sm">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="inquiryType" className="block mb-2 text-sm">
                        Inquiry Type
                      </label>
                      <select
                        id="inquiryType"
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="general">General Inquiry</option>
                        <option value="partnership">Partnership Opportunity</option>
                        <option value="press">Press & Media</option>
                        <option value="artisan">Artisan Program</option>
                        <option value="collection">Collection Inquiry</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block mb-2 text-sm">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                        placeholder="Tell us more about your inquiry..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full px-8 py-4 bg-primary text-primary-foreground hover:bg-accent transition-colors"
                    >
                      Send Message
                    </button>

                    <p className="text-xs text-muted-foreground">
                      By submitting this form, you agree to our privacy policy and consent to being
                      contacted by Fase Fort.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] lg:aspect-[21/9] bg-background border border-border flex items-center justify-center">
            <div className="text-center p-8">
              <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
              <p className="text-muted-foreground">
                Interactive map would be embedded here
                <br />
                <span className="text-sm">12 Banana Island Road, Ikoyi, Lagos, Nigeria</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visit Section */}
      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6 text-3xl tracking-tight">Visit Our Studio</h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Our Lagos studio is open for private appointments. Experience our collections
            firsthand and meet with our team to discuss custom commissions or collaborations.
          </p>
          <button className="px-8 py-4 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
            Schedule a Visit
          </button>
        </div>
      </section>
    </div>
  );
}
