import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

const reviews = [
  {
    id: 1,
    author: 'Книжный маньяк',
    level: 'Знаток города 9 уровня',
    date: '25 августа 2025',
    rating: 5,
    text: 'Отличный салон. Очень внимательная сама хозяйка. Предложили чай-кофе. Очень порадовало, что ради заработка не делают лишнего — честный подход к клиентам. Мастера профессиональные, атмосфера уютная. Обязательно вернусь!',
    avatar: 'К',
    response: 'Спасибо за тёплый отзыв! Будем рады видеть вас снова ❤️',
  },
  {
    id: 2,
    author: 'Ольга К.',
    level: 'Знаток города 9 уровня',
    date: '30 августа 2025',
    rating: 5,
    text: 'Очень довольна стрижкой у мастера Татьяны. Таня настоящий профессионал — всё сделала красиво и точно по моим пожеланиям. Сервис салона на высшем уровне: заранее прислали карту и адрес, встретили у двери. Рекомендую!',
    avatar: 'О',
    response: 'Ольга, благодарим за доверие! Татьяна — наш золотой мастер ✨',
  },
  {
    id: 3,
    author: 'Наталья Тер-Тумасова',
    level: 'Знаток города 5 уровня',
    date: '10 января 2025',
    rating: 5,
    text: 'Хочу поблагодарить мастера Ольгу из «Нарине бьюти» за прекрасный маникюр! Очень внимательный и аккуратный мастер, настоящий перфекционист. Результат держится уже третью неделю без сколов. Спасибо!',
    avatar: 'Н',
    response: 'Наталья, спасибо за отзыв! Ольга передаёт привет 💅',
  },
  {
    id: 4,
    author: 'Марина С.',
    level: 'Знаток города 7 уровня',
    date: '5 декабря 2024',
    rating: 5,
    text: 'Делала окрашивание у Алены — результат превзошёл все ожидания! Цвет идеальный, волосы блестящие и здоровые. Отдельное спасибо за консультацию по уходу. Салон чистый, уютный, персонал приветливый.',
    avatar: 'М',
    response: 'Марина, рады что вам понравилось! Ждём вас на поддержании цвета 🎨',
  },
];

export default function ReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="reviews" className="py-24 md:py-32 bg-white">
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
            Отзывы
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="section-title mb-4"
          >
            Что говорят наши клиенты
          </motion.h2>
          <motion.div
            variants={fadeInUp}
            className="flex items-center justify-center gap-4"
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-champagne text-champagne" />
              ))}
            </div>
            <span className="font-playfair text-2xl text-chocolate font-semibold">
              5.0
            </span>
            <span className="font-inter text-sm text-warm-gray">
              (390 отзывов)
            </span>
          </motion.div>
        </motion.div>

        {/* Reviews Carousel */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="relative"
        >
          {/* Main Review Card */}
          <div className="relative bg-cream rounded-3xl p-8 md:p-12 max-w-4xl mx-auto">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-8 md:left-12 w-12 h-12 rounded-full bg-champagne flex items-center justify-center">
              <Quote className="w-6 h-6 text-white" />
            </div>

            {/* Review Content */}
            <div className="pt-4">
              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-champagne text-champagne" />
                ))}
              </div>

              {/* Text */}
              <p className="font-inter text-lg md:text-xl text-chocolate leading-relaxed mb-8">
                "{reviews[currentIndex].text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-champagne/20 flex items-center justify-center">
                  <span className="font-playfair text-xl text-champagne">
                    {reviews[currentIndex].avatar}
                  </span>
                </div>
                <div>
                  <h4 className="font-playfair text-lg text-chocolate">
                    {reviews[currentIndex].author}
                  </h4>
                  <p className="font-inter text-sm text-warm-gray">
                    {reviews[currentIndex].level} • {reviews[currentIndex].date}
                  </p>
                </div>
              </div>

              {/* Response */}
              <div className="pl-4 border-l-2 border-champagne/30">
                <p className="font-inter text-sm text-warm-gray italic">
                  <span className="text-champagne font-medium">Ответ организации:</span>
                  <br />
                  {reviews[currentIndex].response}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevReview}
              className="w-12 h-12 rounded-full bg-white border border-border-light flex items-center justify-center hover:bg-champagne hover:border-champagne hover:text-white transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'w-8 bg-champagne'
                      : 'bg-border-light hover:bg-champagne/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextReview}
              className="w-12 h-12 rounded-full bg-white border border-border-light flex items-center justify-center hover:bg-champagne hover:border-champagne hover:text-white transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://yandex.ru/maps/org/narine_byuti/..."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-inter text-sm text-champagne hover:text-chocolate transition-colors duration-300"
          >
            Оставить отзыв на Яндекс Картах
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
