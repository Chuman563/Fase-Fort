import { Menu, X, Instagram, Linkedin, Twitter, Youtube, Facebook } from 'lucide-react';
import { useState } from 'react';
import { ThemeToggle } from './ThemeToggle';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Layout({ children, currentPage, onNavigate }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'blog', label: 'Blog' },
    { id: 'initiatives', label: 'Initiatives' },
    { id: 'collaborations', label: 'Collaborations' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Header */}
      <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8">
        <nav className="max-w-7xl mx-auto">
          <div className="bg-background/70 backdrop-blur-xl border border-border/50 rounded-2xl shadow-lg px-6">
            <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 hover:opacity-70 transition-opacity group"
            >
              <div className="w-12 h-12 flex items-center justify-center p-2 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
               <img
              src="/logo.svg"
              alt="Fase Fort Logo"
              className="max-w-full max-h-full object-contain"
              />
              </div>
              <div className="flex flex-col">
                <span className="tracking-[0.3em] text-primary uppercase"style={{ fontFamily: 'Baskerville, Libre Baskerville, serif' }}>Fase Fort</span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`tracking-wide transition-all duration-200 ${
                    currentPage === item.id
                      ? 'text-primary'
                      : 'text-foreground/70 hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <ThemeToggle />
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center">
              <button
                className="p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
              <div className="lg:hidden mt-2 bg-background/70 backdrop-blur-xl border border-border/50 rounded-2xl shadow-lg p-6">
                <div className="flex flex-col space-y-4">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        onNavigate(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`text-left tracking-wide transition-colors ${
                        currentPage === item.id
                          ? 'text-primary'
                          : 'text-foreground/70 hover:text-primary'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                  <div className="pt-4 border-t border-border">
                    <ThemeToggle />
                  </div>
                </div>
              </div>
            )}
          </div>
        </nav>
      </header>

      {/* Main Content - Add padding for fixed header */}
      <main className="pt-28">{children}</main>

      {/* Footer */}
      <footer className="bg-secondary border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 flex items-center justify-center p-2 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
               <img
              src="/logo.svg"
              alt="Fase Fort Logo"
              className="max-w-full max-h-full object-contain"
              />
              </div>
                <div className="flex flex-col">
                  <span className="tracking-[0.3em] text-primary uppercase"style={{ fontFamily: 'Baskerville, Libre Baskerville, serif' }}>Fase Fort</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Where culture meets modern luxury. Celebrating Nigerian artisanship through
                contemporary design.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="mb-4 text-sm tracking-wider uppercase text-primary">Explore</h3>
              <div className="flex flex-col space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className="text-sm text-foreground/70 hover:text-primary transition-colors text-left"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="mb-4 text-sm tracking-wider uppercase text-primary">Connect</h3>
              <div className="flex flex-col space-y-3 text-sm text-muted-foreground">
                <p>info@fasefort.ng</p>
                <p>Lagos, Nigeria</p>
                <div className="flex gap-4 mt-4">
                  <a 
                    href="https://instagram.com/fasefort" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-primary/5 text-primary hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
                    aria-label="Follow us on Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a 
                    href="https://linkedin.com/company/fasefort" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-primary/5 text-primary hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
                    aria-label="Connect with us on LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a 
                    href="https://twitter.com/fasefort" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-primary/5 text-primary hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
                    aria-label="Follow us on Twitter"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a 
                    href="https://youtube.com/@fasefort" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-primary/5 text-primary hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
                    aria-label="Subscribe to our YouTube channel"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                  <a 
                    href="https://facebook.com/fasefort" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-primary/5 text-primary hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
                    aria-label="Like us on Facebook"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="mb-4 text-sm tracking-wider uppercase text-primary">Newsletter</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Stay updated on new collections and initiatives.
              </p>
              <div className="flex rounded-xl overflow-hidden">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button className="px-6 py-2 bg-primary text-primary-foreground hover:bg-accent transition-all hover:scale-105">
                  Join
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
              © 2025 Fase Fort. All rights reserved.
            </p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a 
                href="https://instagram.com/fasefort" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
              >
                <Instagram className="w-4 h-4" /> Instagram
              </a>
              <a 
                href="https://twitter.com/fasefort" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
              >
                <Twitter className="w-4 h-4" /> Twitter
              </a>
              <a 
                href="https://linkedin.com/company/fasefort" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
