import { motion } from 'framer-motion';
import { Scissors, Sparkles, Eye, Hand, Footprints, ChevronRight } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

const services = [
  {
    icon: Sparkles,
    name: 'Трендовое окрашивание волос',
    price: '8000',
    description: 'Balayage, airtouch, шатуш — любые сложные техники',
    popular: true,
  },
  {
    icon: Scissors,
    name: 'Окрашивание в один тон',
    price: '3000',
    description: 'Профессиональная краска премиум-класса',
    popular: false,
  },
  {
    icon: Hand,
    name: 'Маникюр с покрытием гель-лаком',
    price: '2500',
    description: 'Аппаратный или классический маникюр',
    popular: true,
  },
  {
    icon: Footprints,
    name: 'Экспресс-педикюр с покрытием',
    price: '2400',
    description: 'Быстрый уход за стопами и пальцами',
    popular: false,
  },
  {
    icon: Sparkles,
    name: 'Лазерная эпиляция, бикини',
    price: '1000',
    description: 'Безопасное и эффективное удаление волос',
    popular: false,
  },
  {
    icon: Hand,
    name: 'Японский маникюр Masura',
    price: '2100',
    description: 'Уходовая система для натуральных ногтей',
    popular: false,
  },
  {
    icon: Scissors,
    name: 'Стрижка женская',
    price: '1700',
    description: 'Мытьё, стрижка, укладка',
    popular: true,
  },
  {
    icon: Sparkles,
    name: 'Дневная укладка волос',
    price: '1500',
    description: 'Локоны, выпрямление, объём у корней',
    popular: false,
  },
  {
    icon: Hand,
    name: 'Маникюр без покрытия',
    price: '1550',
    description: 'Аппаратный или классический маникюр',
    popular: false,
  },
  {
    icon: Eye,
    name: 'Архитектура и окрашивание бровей',
    price: '1300',
    description: 'Коррекция, окрашивание, укладка',
    popular: true,
  },
  {
    icon: Footprints,
    name: 'Препаратный педикюр Kart',
    price: '3200',
    description: 'Израильская профессиональная система',
    popular: false,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeInUp}
            className="inline-block font-inter text-xs text-champagne uppercase tracking-[0.2em] mb-4"
          >
            Наши услуги
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="section-title mb-4"
          >
            Услуги и цены
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="section-subtitle max-w-2xl mx-auto"
          >
            Профессиональный уход за вашей красотой. Мы используем только 
            премиальные материалы и современные техники.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.name}
              variants={fadeInUp}
              whileHover={{ y: -8, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }}
              className="group relative bg-cream rounded-2xl p-6 transition-shadow duration-500 hover:shadow-elegant-hover"
            >
              {/* Popular Badge */}
              {service.popular && (
                <span className="absolute top-4 right-4 px-3 py-1 bg-champagne/10 rounded-full">
                  <span className="font-inter text-xs text-champagne uppercase tracking-wider">
                    Популярное
                  </span>
                </span>
              )}

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-4 group-hover:bg-champagne/10 transition-colors duration-300">
                <service.icon className="w-6 h-6 text-champagne" />
              </div>

              {/* Content */}
              <h3 className="font-playfair text-lg text-chocolate mb-2 pr-20">
                {service.name}
              </h3>
              <p className="font-inter text-sm text-warm-gray mb-4">
                {service.description}
              </p>

              {/* Price */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-playfair text-2xl text-chocolate font-semibold group-hover:text-champagne transition-colors duration-300">
                    {service.price}
                  </span>
                  <span className="font-inter text-sm text-warm-gray ml-1">₽</span>
                </div>
                <button className="flex items-center gap-1 font-inter text-sm text-champagne opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Подробнее
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-12"
        >
          <button className="btn-secondary inline-flex items-center gap-2">
            Посмотреть все услуги
            <ChevronRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Features Row */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 pt-16 border-t border-border-light"
        >
          {[
            { value: '1700-4000', label: 'Женская стрижка', unit: '₽' },
            { value: '1200-1500', label: 'Мужская стрижка', unit: '₽' },
            { value: '10+', label: 'Лет опыта', unit: '' },
            { value: '390+', label: 'Довольных клиентов', unit: '' },
          ].map((feature) => (
            <motion.div
              key={feature.label}
              variants={fadeInUp}
              className="text-center"
            >
              <span className="font-playfair text-3xl md:text-4xl text-champagne">
                {feature.value}
              </span>
              {feature.unit && (
                <span className="font-playfair text-2xl text-champagne">{feature.unit}</span>
              )}
              <p className="font-inter text-sm text-warm-gray mt-2">
                {feature.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
