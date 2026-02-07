import { motion } from 'framer-motion';
import { Star, Award, Camera, MessageSquare, FileText } from 'lucide-react';
import { fadeInUpDelayed, scaleIn } from '@/lib/animations';

const stats = [
  { icon: Camera, value: '192', label: 'Фото' },
  { icon: MessageSquare, value: '342', label: 'Отзыва' },
  { icon: FileText, value: '321', label: 'Новость' },
];

export default function HeroSection() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-cream">
      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Large circle - top right */}
        <motion.div
          animate={{
            y: [0, -30, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 8,
            ease: 'easeInOut',
            repeat: Infinity,
          }}
          className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-blush/30 blur-3xl"
        />
        
        {/* Medium circle - bottom left */}
        <motion.div
          animate={{
            y: [0, 20, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 6,
            ease: 'easeInOut',
            repeat: Infinity,
            delay: 1,
          }}
          className="absolute bottom-20 -left-32 w-80 h-80 rounded-full bg-dusty-rose/20 blur-3xl"
        />
        
        {/* Small circle - center */}
        <motion.div
          animate={{
            y: [0, -15, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 5,
            ease: 'easeInOut',
            repeat: Infinity,
            delay: 2,
          }}
          className="absolute top-1/3 left-1/4 w-32 h-32 rounded-full bg-champagne/20 blur-2xl"
        />

        {/* Decorative shapes */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute top-32 right-1/4 w-4 h-4 rounded-full bg-champagne/40"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-40 right-20 w-3 h-3 rounded-full bg-dusty-rose/50"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content Column */}
          <div className="order-2 lg:order-1">
            {/* Badge */}
            <motion.div
              variants={fadeInUpDelayed(0.1)}
              initial="hidden"
              animate="visible"
              className="inline-flex items-center gap-2 mb-6"
            >
              <span className="flex items-center gap-1.5 px-4 py-2 bg-white rounded-full shadow-sm">
                <Award className="w-4 h-4 text-champagne" />
                <span className="font-inter text-xs text-chocolate uppercase tracking-wider">
                  Хорошее место 2025
                </span>
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={fadeInUpDelayed(0.2)}
              initial="hidden"
              animate="visible"
              className="font-playfair text-5xl md:text-6xl lg:text-7xl text-chocolate leading-[1.1] mb-4"
            >
              Нарине
              <br />
              <span className="text-champagne">Бьюти</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeInUpDelayed(0.3)}
              initial="hidden"
              animate="visible"
              className="font-inter text-lg text-warm-gray mb-6"
            >
              Салон красоты в Калининграде
            </motion.p>

            {/* Rating */}
            <motion.div
              variants={fadeInUpDelayed(0.4)}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-4 mb-8"
            >
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-champagne text-champagne" />
                  ))}
                </div>
                <span className="font-playfair text-2xl text-chocolate font-semibold">
                  5.0
                </span>
              </div>
              <span className="font-inter text-sm text-warm-gray">
                (390 отзывов)
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={fadeInUpDelayed(0.5)}
              initial="hidden"
              animate="visible"
              className="font-inter text-base text-warm-gray leading-relaxed mb-10 max-w-lg"
            >
              Ваш любимый салон красоты в Калининграде: все услуги в одном месте! 
              От маникюра и педикюра до профессионального окрашивания и косметологических процедур.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUpDelayed(0.6)}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <button 
                onClick={() => scrollToSection('#contact')}
                className="btn-primary"
              >
                Записаться
              </button>
              <button 
                onClick={() => scrollToSection('#services')}
                className="btn-secondary"
              >
                Узнать больше
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeInUpDelayed(0.7)}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-8"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-2">
                  <stat.icon className="w-4 h-4 text-champagne" />
                  <div>
                    <span className="font-playfair text-lg text-chocolate font-semibold">
                      {stat.value}
                    </span>
                    <span className="font-inter text-xs text-warm-gray ml-1">
                      {stat.label}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Image Column */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            className="order-1 lg:order-2 relative"
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-elegant">
                <img
                  src="/images/hero-salon.jpg"
                  alt="Интерьер салона Нарине Бьюти"
                  className="w-full h-[400px] lg:h-[600px] object-cover"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-chocolate/20 to-transparent" />
              </div>

              {/* Floating Card - Open Status */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-elegant"
              >
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  <div>
                    <p className="font-inter text-sm text-chocolate font-medium">
                      Открыто до 21:00
                    </p>
                    <p className="font-inter text-xs text-warm-gray">
                      Ежедневно 9:00 — 21:00
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Card - Rating */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-elegant"
              >
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-champagne/10 flex items-center justify-center">
                    <Star className="w-5 h-5 text-champagne fill-champagne" />
                  </div>
                  <div>
                    <p className="font-playfair text-lg text-chocolate font-semibold">
                      5.0
                    </p>
                    <p className="font-inter text-xs text-warm-gray">
                      Рейтинг
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
      >
        <span className="font-inter text-xs text-warm-gray uppercase tracking-widest">
          Листайте вниз
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-champagne/40 flex items-start justify-center p-2"
        >
          <motion.div className="w-1 h-2 rounded-full bg-champagne" />
        </motion.div>
      </motion.div>
    </section>
  );
}
