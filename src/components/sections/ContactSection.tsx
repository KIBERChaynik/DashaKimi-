import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, Train, Car } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-cream">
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
            Контакты
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="section-title mb-4"
          >
            Приходите к нам
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="section-subtitle max-w-2xl mx-auto"
          >
            Мы находимся в центре Калининграда. Удобное расположение и парковка рядом.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-8"
          >
            {/* Address Card */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-champagne/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-champagne" />
                </div>
                <div>
                  <h3 className="font-playfair text-lg text-chocolate mb-2">
                    Адрес
                  </h3>
                  <p className="font-inter text-warm-gray mb-2">
                    ул. Фрунзе, 51
                  </p>
                  <p className="font-inter text-sm text-warm-gray/70">
                    Калининград, Россия
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-sm text-warm-gray">
                    <Train className="w-4 h-4 text-champagne" />
                    <span>Остановка «Инфекционная больница» — 74 м</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Phone Card */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-champagne/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-champagne" />
                </div>
                <div className="flex-1">
                  <h3 className="font-playfair text-lg text-chocolate mb-2">
                    Телефон
                  </h3>
                  <a
                    href="tel:+79114818520"
                    className="font-inter text-xl text-chocolate hover:text-champagne transition-colors duration-300"
                  >
                    +7 (911) 481-85-20
                  </a>
                  <p className="font-inter text-sm text-warm-gray mt-2">
                    Звоните или пишите в WhatsApp
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Hours Card */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-champagne/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-champagne" />
                </div>
                <div>
                  <h3 className="font-playfair text-lg text-chocolate mb-2">
                    Режим работы
                  </h3>
                  <div className="space-y-1">
                    <div className="flex justify-between gap-8">
                      <span className="font-inter text-warm-gray">Ежедневно</span>
                      <span className="font-inter text-chocolate font-medium">9:00 — 21:00</span>
                    </div>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="font-inter text-xs text-green-700">
                      Сейчас открыто
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="tel:+79114818520"
                className="btn-primary flex-1 text-center"
              >
                Позвонить
              </a>
              <a
                href="https://yandex.ru/maps/?rtext=~54.7064,20.5103"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex-1 text-center inline-flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4" />
                Построить маршрут
              </a>
            </motion.div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="bg-white rounded-3xl p-4 shadow-sm h-full min-h-[400px]">
              {/* Yandex Map Embed */}
              <div className="w-full h-full rounded-2xl overflow-hidden bg-cream relative">
                <iframe
                  src="https://yandex.ru/map-widget/v1/?ll=20.5103%2C54.7064&z=16&pt=20.5103%2C54.7064%2Cpm2rdl"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  allowFullScreen
                  className="absolute inset-0"
                  style={{ minHeight: '400px' }}
                />
              </div>
            </div>

            {/* Parking Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-6 bg-white rounded-2xl p-6 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-champagne/10 flex items-center justify-center">
                  <Car className="w-5 h-5 text-champagne" />
                </div>
                <div>
                  <h4 className="font-playfair text-base text-chocolate">
                    Парковка
                  </h4>
                  <p className="font-inter text-sm text-warm-gray">
                    Рядом с салоном есть платная парковка и свободные места на улице
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
