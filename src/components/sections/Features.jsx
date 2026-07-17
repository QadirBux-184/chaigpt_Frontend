import { GiFruitBowl, GiChefToque } from 'react-icons/gi';
import { MdOutlineChair, MdOutlineTimer } from 'react-icons/md';
import AnimatedSection from '../common/AnimatedSection';
import CountUp from '../common/CountUp';
import Card from '../ui/Card';
import { STATS, FEATURES } from '../../data/constants';

const ICONS = { GiFruitBowl, GiChefToque, MdOutlineChair, MdOutlineTimer };

export default function Features() {
  return (
    <section className="py-20 bg-cafe-accent/30 dark:bg-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {STATS.map((stat, idx) => (
            <AnimatedSection key={stat.label} delay={idx * 0.1} className="text-center">
              <p className="fluid-h1 font-heading font-extrabold text-cafe-primary dark:text-dark-primary">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 font-medium mt-1">{stat.label}</p>
            </AnimatedSection>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, idx) => {
            const Icon = ICONS[feature.icon];
            return (
              <AnimatedSection key={feature.title} delay={idx * 0.1}>
                <Card className="p-6 h-full text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-warm-gradient dark:bg-vibrant-gradient flex items-center justify-center text-white text-2xl">
                    <Icon />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-cafe-secondary dark:text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{feature.desc}</p>
                </Card>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
