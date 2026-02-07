import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, Instagram } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

const footerLinks = {
  services: [
    { name: 'Маникюр', href: '#services' },
    { name: 'Педикюр', href: '#services' },
    { name: 'Стрижки', href: '#services' },
    { name: 'Окрашивание', href: '#services' },
    { name: 'Косметология', href: '#services' },
  ],
  info: [
    { name: 'О нас', href: '#' },
    { name: 'Галерея', href: '#gallery' },
    { name: 'Новости', href: '#news' },
    { name: 'Отзывы', href: '#reviews' },
    { name: 'Контакты', href: '#contact' },
  ],
};

export default function Footer() {
  const scrollToSection = (href: string) => {
    if (href === '#') return;
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-chocolate text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8"
        >
          {/* Brand Column */}
          <motion.div variants={fadeInUp} className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="font-playfair text-2xl text-white mb-1">
                Нарине Бьюти
              </h3>
              <p className="font-inter text-xs text-white/60 uppercase tracking-[0.2em]">
                Салон красоты
              </p>
            </div>
            <p className="font-inter text-sm text-white/70 leading-relaxed mb-6">
              Ваш любимый салон красоты в Калининграде. Все услуги в одном месте — от маникюра до сложного окрашивания.
            </p>
            <div className="flex items-center gap-3">
              <a 
                href="https://vk.com/narine.beauty.studio" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-champagne transition-colors duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm6.089 13.34c.917 1.017 1.911 1.956 2.741 3.053.37.493.717.998.983 1.553.378.777.036 1.632-.658 1.679l-2.434-.001c-.629.052-1.13-.203-1.558-.593-.338-.311-.65-.644-.973-.967-.133-.134-.273-.26-.439-.36-.333-.2-.622-.139-.813.194-.196.341-.241.721-.261 1.104-.033.635-.247.801-.883.831-1.402.066-2.731-.145-3.973-.777-1.09-.558-1.935-1.34-2.67-2.28-1.433-1.857-2.531-3.905-3.52-6.016-.223-.455-.06-.7.442-.709.795-.015 1.59-.014 2.385-.002.298.005.494.175.61.453.422 1.025.935 2.008 1.578 2.917.172.247.347.493.565.705.26.253.52.184.66-.165.089-.225.127-.465.147-.706.066-.822.075-1.643-.033-2.462-.063-.466-.319-.767-.78-.849-.233-.042-.198-.122-.085-.246.196-.219.38-.253.742-.253h2.748c.432.087.528.285.587.718l.002 3.066c-.005.169.085.672.388.786.242.089.402-.13.547-.298.66-.755 1.13-1.64 1.555-2.555.094-.202.179-.412.259-.62.119-.313.338-.429.672-.423l2.648.003c.075 0 .151.001.224.017.427.093.543.305.39.717-.326.885-.962 1.64-1.586 2.37-.221.274-.451.541-.653.83-.195.278-.18.418.041.664z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-champagne transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Services Column */}
          <motion.div variants={fadeInUp}>
            <h4 className="font-playfair text-lg text-white mb-6">
              Услуги
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="font-inter text-sm text-white/70 hover:text-champagne transition-colors duration-300"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Info Column */}
          <motion.div variants={fadeInUp}>
            <h4 className="font-playfair text-lg text-white mb-6">
              Информация
            </h4>
            <ul className="space-y-3">
              {footerLinks.info.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="font-inter text-sm text-white/70 hover:text-champagne transition-colors duration-300"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Column */}
          <motion.div variants={fadeInUp}>
            <h4 className="font-playfair text-lg text-white mb-6">
              Контакты
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-champagne flex-shrink-0 mt-0.5" />
                <span className="font-inter text-sm text-white/70">
                  ул. Фрунзе, 51<br />
                  Калининград
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-champagne flex-shrink-0" />
                <a 
                  href="tel:+79114818520"
                  className="font-inter text-sm text-white/70 hover:text-champagne transition-colors duration-300"
                >
                  +7 (911) 481-85-20
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-champagne flex-shrink-0" />
                <span className="font-inter text-sm text-white/70">
                  Ежедневно: 9:00 — 21:00
                </span>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 pt-8 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-inter text-xs text-white/50">
              © 2025 Нарине Бьюти. Все права защищены.
            </p>
            <div className="flex items-center gap-6">
              <button className="font-inter text-xs text-white/50 hover:text-white/70 transition-colors duration-300">
                Политика конфиденциальности
              </button>
              <button className="font-inter text-xs text-white/50 hover:text-white/70 transition-colors duration-300">
                Договор оферты
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
