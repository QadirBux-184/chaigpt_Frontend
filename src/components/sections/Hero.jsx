import { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';
import { GiCoffeeCup } from 'react-icons/gi';
import { heroImages } from '../../data/heroImages';
import Button from '../ui/Button';

const FULL_TEXT = 'ChaiGPT Café';

function useTypingEffect(text, speed = 120) {
  const [displayed, setDisplayed] = useState('');
  useEffect(() => {
    let i = 0;
    setDisplayed('');
    const interval = setInterval(() => {
      i += 1;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);
  return displayed;
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const typed = useTypingEffect(FULL_TEXT);
  const timeoutRef = useRef(null);

  const next = useCallback(() => setIndex((i) => (i + 1) % heroImages.length), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + heroImages.length) % heroImages.length), []);

  useEffect(() => {
    if (paused) return undefined;
    timeoutRef.current = setTimeout(next, 5000);
    return () => clearTimeout(timeoutRef.current);
  }, [index, paused, next]);

  return (
    <section
      id="home"
      className="relative h-[100svh] min-h-[600px] w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={heroImages[index].id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <img
            src={heroImages[index].url}
            alt={heroImages[index].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <GiCoffeeCup className="text-4xl sm:text-5xl text-amber-300" />
            <h1 className="fluid-h1 font-heading font-extrabold text-white min-h-[1.2em]">
              {typed}
              <span className="inline-block w-1 h-[0.9em] bg-amber-300 ml-1 animate-pulse align-middle" />
            </h1>
          </div>
          <p className="font-accent text-2xl sm:text-3xl text-amber-200 mb-3">"A Chat Full of Comfort"</p>
          <p className="fluid-body text-white/90 mb-8">Great Food, Good Mood, Good Chats</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })}>
              Explore Menu
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="!text-white !border-white hover:!bg-white/10"
              onClick={() => document.querySelector('#reservation')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Book Table
            </Button>
          </div>
        </motion.div>
      </div>

      <button
        onClick={prev}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm items-center justify-center text-white transition-colors"
      >
        <MdChevronLeft size={28} />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm items-center justify-center text-white transition-colors"
      >
        <MdChevronRight size={28} />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {heroImages.map((img, i) => (
          <button
            key={img.id}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === index ? 'w-8 bg-amber-300' : 'w-2 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
