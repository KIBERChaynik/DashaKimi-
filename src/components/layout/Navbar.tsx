import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, Phone } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const navLinks = [
  { name: 'Услуги', href: '#services' },
  { name: 'Галерея', href: '#gallery' },
  { name: 'Новости', href: '#news' },
  { name: 'Отзывы', href: '#reviews' },
  { name: 'Контакты', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-sm' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a 
            href="#" 
            className="flex flex-col"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="font-playfair text-xl md:text-2xl text-chocolate font-semibold">
              Нарине Бьюти
            </span>
            <span className="font-inter text-[10px] md:text-xs text-warm-gray uppercase tracking-[0.2em]">
              Салон красоты
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="link-underline font-inter text-sm text-chocolate hover:text-champagne transition-colors duration-300 py-1"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            <a 
              href="tel:+79114818520" 
              className="flex items-center gap-2 text-chocolate hover:text-champagne transition-colors duration-300"
            >
              <Phone className="w-4 h-4" />
              <span className="font-inter text-sm">+7 (911) 481-85-20</span>
            </a>
            <button 
              onClick={() => scrollToSection('#contact')}
              className="btn-primary text-xs px-6 py-3"
            >
              Записаться
            </button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <button className="p-2 text-chocolate">
                <Menu className="w-6 h-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:w-80 bg-cream border-l border-border-light">
              <div className="flex flex-col h-full pt-12">
                <nav className="flex flex-col gap-6">
                  {navLinks.map((link, index) => (
                    <motion.button
                      key={link.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => scrollToSection(link.href)}
                      className="font-playfair text-2xl text-chocolate hover:text-champagne transition-colors duration-300 text-left"
                    >
                      {link.name}
                    </motion.button>
                  ))}
                </nav>
                
                <div className="mt-auto pb-8">
                  <a 
                    href="tel:+79114818520" 
                    className="flex items-center gap-3 text-chocolate mb-6"
                  >
                    <Phone className="w-5 h-5" />
                    <span className="font-inter text-lg">+7 (911) 481-85-20</span>
                  </a>
                  <button 
                    onClick={() => scrollToSection('#contact')}
                    className="btn-primary w-full"
                  >
                    Записаться
                  </button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
