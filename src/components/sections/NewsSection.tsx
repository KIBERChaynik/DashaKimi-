import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Clock } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

const newsItems = [
  {
    image: '/images/news-eyebrows.jpg',
    title: 'Красивые, эстетичные брови — основа выразительного взгляда',
    excerpt: 'В салоне красоты «Нарине Бьюти» мы выполняем профессиональную коррекцию и окрашивание бровей. Наши мастера подберут идеальную форму, которая подчеркнёт ваши черты лица.',
    date: '1 февраля, 08:00',
    readTime: '3 мин',
    category: 'Брови',
  },
  {
    image: '/images/gallery-hair.jpg',
    title: 'Трендовое окрашивание 2025: что выбрать?',
    excerpt: 'Balayage, airtouch, шатуш или классическое окрашивание? Разбираем главные тренды сезона и помогаем выбрать технику именно для вас.',
    date: '28 января, 10:30',
    readTime: '5 мин',
    category: 'Волосы',
  },
  {
    image: '/images/gallery-manicure.jpg',
    title: 'Японский маникюр Masura: уход, а не просто красота',
    excerpt: 'Узнайте, почему японский маникюр становится всё популярнее. Это не просто эстетика, а настоящий уход за здоровьем ногтей.',
    date: '15 января, 14:00',
    readTime: '4 мин',
    category: 'Маникюр',
  },
];

export default function NewsSection() {
  return (
    <section id="news" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16"
        >
          <div>
            <motion.span
              variants={fadeInUp}
              className="inline-block font-inter text-xs text-champagne uppercase tracking-[0.2em] mb-4"
            >
              Блог
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="section-title mb-4"
            >
              Новости и статьи
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="section-subtitle max-w-xl"
            >
              Полезные советы, тренды beauty-индустрии и новости нашего салона
            </motion.p>
          </div>
          <motion.div variants={fadeInUp} className="mt-6 md:mt-0">
            <button className="inline-flex items-center gap-2 font-inter text-sm text-champagne hover:text-chocolate transition-colors duration-300">
              Все новости (192)
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </motion.div>

        {/* News Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {newsItems.map((item) => (
            <motion.article
              key={item.title}
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.4 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-elegant transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-chocolate/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Category Badge */}
                <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full">
                  <span className="font-inter text-xs text-chocolate uppercase tracking-wider">
                    {item.category}
                  </span>
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta */}
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex items-center gap-1.5 font-inter text-xs text-warm-gray">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.date}
                  </span>
                  <span className="flex items-center gap-1.5 font-inter text-xs text-warm-gray">
                    <Clock className="w-3.5 h-3.5" />
                    {item.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-playfair text-lg text-chocolate mb-3 line-clamp-2 group-hover:text-champagne transition-colors duration-300">
                  {item.title}
                </h3>

                {/* Excerpt */}
                <p className="font-inter text-sm text-warm-gray leading-relaxed line-clamp-3 mb-4">
                  {item.excerpt}
                </p>

                {/* Read More */}
                <button className="inline-flex items-center gap-2 font-inter text-sm text-champagne group-hover:text-chocolate transition-colors duration-300">
                  Читать далее
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
