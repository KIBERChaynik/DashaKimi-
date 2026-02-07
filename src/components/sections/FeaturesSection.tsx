import { motion } from 'framer-motion';
import { Award, Sparkles, Heart, Users, Scissors, Sparkle } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

const features = [
  {
    icon: Award,
    title: 'Награда 2025',
    description: 'Премиум «Хорошее место» от Яндекс Карт — признание качества сервиса',
  },
  {
    icon: Sparkles,
    title: 'Премиум материалы',
    description: 'Работаем только с профессиональной косметикой и премиальными брендами',
  },
  {
    icon: Heart,
    title: 'Индивидуальный подход',
    description: 'Каждый клиент получает персональную консультацию и подбор услуг',
  },
  {
    icon: Users,
    title: 'Опытные мастера',
    description: 'Наша команда — профессионалы с многолетним опытом и постоянным обучением',
  },
  {
    icon: Scissors,
    title: 'Полный спектр услуг',
    description: 'От маникюра до сложного окрашивания — всё в одном месте',
  },
  {
    icon: Sparkle,
    title: 'Косметология',
    description: 'Уход за лицом, пилинги, массажи и эпиляция в одном салоне',
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-24 md:py-32 bg-white">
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
            Преимущества
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="section-title mb-4"
          >
            Почему выбирают нас
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="section-subtitle max-w-2xl mx-auto"
          >
            Мы создаём атмосферу, где каждая деталь продумана для вашего комфорта 
            и безупречного результата.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="group text-center p-8 rounded-2xl bg-cream hover:bg-white hover:shadow-elegant transition-all duration-500"
            >
              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
                className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-white group-hover:bg-champagne/10 flex items-center justify-center transition-colors duration-300"
              >
                <feature.icon className="w-8 h-8 text-champagne" />
              </motion.div>

              {/* Content */}
              <h3 className="font-playfair text-xl text-chocolate mb-3">
                {feature.title}
              </h3>
              <p className="font-inter text-sm text-warm-gray leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Award Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-20 flex flex-col md:flex-row items-center justify-center gap-8 p-8 md:p-12 bg-cream rounded-3xl"
        >
          <div className="flex-shrink-0">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-champagne/10 flex items-center justify-center">
              <Award className="w-12 h-12 md:w-16 md:h-16 text-champagne" />
            </div>
          </div>
          <div className="text-center md:text-left">
            <h3 className="font-playfair text-2xl md:text-3xl text-chocolate mb-2">
              Хорошее место 2025
            </h3>
            <p className="font-inter text-warm-gray max-w-xl">
              Награда для любимых мест пользователей Яндекс Карт. 
              Это признание качества нашей работы и доверия клиентов. 
              Спасибо, что выбираете нас!
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
