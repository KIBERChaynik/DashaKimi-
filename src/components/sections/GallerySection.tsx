import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

const galleryItems = [
  {
    src: '/images/gallery-manicure.jpg',
    title: 'Маникюр',
    category: 'Ногтевой сервис',
  },
  {
    src: '/images/gallery-hair.jpg',
    title: 'Окрашивание',
    category: 'Парикмахерские услуги',
  },
  {
    src: '/images/gallery-brows.jpg',
    title: 'Брови',
    category: 'Брови и ресницы',
  },
  {
    src: '/images/gallery-makeup.jpg',
    title: 'Макияж',
    category: 'Визаж',
  },
  {
    src: '/images/gallery-styling.jpg',
    title: 'Укладка',
    category: 'Парикмахерские услуги',
  },
  {
    src: '/images/hero-salon.jpg',
    title: 'Интерьер',
    category: 'Салон',
  },
];

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-cream">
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
            Портфолио
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="section-title mb-4"
          >
            Наши работы
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="section-subtitle max-w-2xl mx-auto"
          >
            Результаты, которыми мы гордимся. Каждая работа — это воплощение 
            профессионализма и внимания к деталям.
          </motion.p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
        >
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.title}
              variants={fadeInUp}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer ${
                index === 0 || index === 5 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
              onClick={() => setSelectedImage(item)}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={`relative overflow-hidden ${
                index === 0 || index === 5 ? 'h-64 md:h-[500px]' : 'h-48 md:h-64'
              }`}>
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-chocolate/0 group-hover:bg-chocolate/40 transition-all duration-500" />
                
                {/* Zoom Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center">
                    <ZoomIn className="w-6 h-6 text-chocolate" />
                  </div>
                </div>

                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-chocolate/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="font-inter text-xs text-white/70 uppercase tracking-wider">
                    {item.category}
                  </span>
                  <h3 className="font-playfair text-lg md:text-xl text-white mt-1">
                    {item.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-12"
        >
          <a 
            href="https://vk.com/narine.beauty.studio" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-inter text-sm text-champagne hover:text-chocolate transition-colors duration-300"
          >
            Смотреть больше работ в VK
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm6.089 13.34c.917 1.017 1.911 1.956 2.741 3.053.37.493.717.998.983 1.553.378.777.036 1.632-.658 1.679l-2.434-.001c-.629.052-1.13-.203-1.558-.593-.338-.311-.65-.644-.973-.967-.133-.134-.273-.26-.439-.36-.333-.2-.622-.139-.813.194-.196.341-.241.721-.261 1.104-.033.635-.247.801-.883.831-1.402.066-2.731-.145-3.973-.777-1.09-.558-1.935-1.34-2.67-2.28-1.433-1.857-2.531-3.905-3.52-6.016-.223-.455-.06-.7.442-.709.795-.015 1.59-.014 2.385-.002.298.005.494.175.61.453.422 1.025.935 2.008 1.578 2.917.172.247.347.493.565.705.26.253.52.184.66-.165.089-.225.127-.465.147-.706.066-.822.075-1.643-.033-2.462-.063-.466-.319-.767-.78-.849-.233-.042-.198-.122-.085-.246.196-.219.38-.253.742-.253h2.748c.432.087.528.285.587.718l.002 3.066c-.005.169.085.672.388.786.242.089.402-.13.547-.298.66-.755 1.13-1.64 1.555-2.555.094-.202.179-.412.259-.62.119-.313.338-.429.672-.423l2.648.003c.075 0 .151.001.224.017.427.093.543.305.39.717-.326.885-.962 1.64-1.586 2.37-.221.274-.451.541-.653.83-.195.278-.18.418.041.664z"/>
            </svg>
          </a>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-chocolate/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors duration-300"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Image */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-4xl max-h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-chocolate/90 to-transparent rounded-b-lg">
                <span className="font-inter text-xs text-white/70 uppercase tracking-wider">
                  {selectedImage.category}
                </span>
                <h3 className="font-playfair text-2xl text-white mt-1">
                  {selectedImage.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

