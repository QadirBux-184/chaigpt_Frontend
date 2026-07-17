import { MdAccessTime, MdPhone } from 'react-icons/md';
import { FaCheckCircle } from 'react-icons/fa';
import AnimatedSection from '../common/AnimatedSection';
import { galleryImages } from '../../data/heroImages';
import { CAFE_INFO, WHY_CHOOSE_US } from '../../data/constants';

export default function About() {
  return (
    <section id="about" className="py-20 bg-cafe-accent/30 dark:bg-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <p className="font-accent text-2xl text-cafe-primary dark:text-dark-primary mb-1">📖 About Us</p>
          <h2 className="fluid-h2 font-heading font-extrabold text-cafe-secondary dark:text-white">The Story of ChaiGPT Café</h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <AnimatedSection direction="left" className="grid grid-cols-2 gap-3">
            {galleryImages.slice(0, 4).map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`ChaiGPT Café gallery ${i + 1}`}
                loading="lazy"
                className={`rounded-2xl object-cover w-full h-40 sm:h-48 hover:scale-105 transition-transform duration-300 shadow-md ${i % 3 === 0 ? 'mt-6' : ''}`}
              />
            ))}
          </AnimatedSection>

          <AnimatedSection direction="right">
            <h3 className="font-heading text-2xl font-bold text-cafe-secondary dark:text-white mb-4">Our Story</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
              ChaiGPT Café began as a small tea stall with a big dream — to create a space where great
              conversations and great food go hand in hand. Over ten years, we've grown into a beloved
              neighborhood spot known for our sizzling karahis, fresh tandoor bread, and unbeatable chai.
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Our mission is simple: serve authentic, comforting food in a warm atmosphere where every
              guest feels at home. Quality, hospitality, and community are the values that guide everything we do.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center gap-2 text-cafe-secondary dark:text-white">
                <MdAccessTime className="text-cafe-primary dark:text-dark-primary text-xl" />
                <span className="text-sm font-medium">{CAFE_INFO.hours}</span>
              </div>
              <div className="flex items-center gap-2 text-cafe-secondary dark:text-white">
                <MdPhone className="text-cafe-primary dark:text-dark-primary text-xl" />
                <span className="text-sm font-medium">{CAFE_INFO.phone}</span>
              </div>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection>
          <h3 className="text-center font-heading text-2xl font-bold text-cafe-secondary dark:text-white mb-8">🎯 Why Choose Us</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => (
              <AnimatedSection key={item.title} delay={idx * 0.1} className="flex flex-col items-center text-center bg-white dark:bg-dark-secondary/60 rounded-2xl p-6 shadow-md">
                <FaCheckCircle className="text-cafe-primary dark:text-dark-primary text-2xl mb-3" />
                <h4 className="font-semibold text-cafe-secondary dark:text-white mb-1">{item.title}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
