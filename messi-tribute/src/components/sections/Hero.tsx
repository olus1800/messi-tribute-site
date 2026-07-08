/**
 * Hero Section
 * Messi overview with career stats and call-to-action
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { HERO_STATS } from '../../data/constants';
import { borderRadius } from '../../data/designTokens';
import { getAnimationVariants } from '../../utils/animation';
import worldCupImage from '../../assets/world-cup.png';

interface HeroProps {
  onCtaClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  const variants = getAnimationVariants();

  return (
    <section
      id="hero"
      className="relative w-full min-h-[88vh] bg-navy pt-28 pb-12 md:pt-36 md:pb-16 overflow-hidden flex items-center"
    >
      {/* Subtle radial glow backdrop — replaces heavy background image */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -right-24 w-80 h-80 sm:w-96 sm:h-96 bg-sky-blue/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 sm:w-96 sm:h-96 bg-gold/10 rounded-full blur-3xl" />
      </div>

      <Container size="lg" className="relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left: Text content */}
          <motion.div
            variants={variants.slideInLeft}
            initial="hidden"
            animate="visible"
          >
            {/* Overline badge */}
            <motion.div className="mb-5">
              <span
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs sm:text-sm font-jetbrains text-gold"
                style={{ borderRadius: borderRadius.full }}
              >
                ⚽ The Greatest to Ever Play
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={variants.item}
              className="text-4xl sm:text-5xl md:text-6xl font-archivo-black text-off-white mb-5 leading-tight"
            >
              Lionel Messi
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={variants.item}
              className="text-base sm:text-lg text-off-white/80 mb-6 leading-relaxed max-w-md"
            >
              Eight Ballon d'Ors. Twenty-one World Cup goals. One World Cup lifted.
              A career built on brilliance, humility, and heart — for every fan who
              never stopped believing.
            </motion.p>

            {/* Inline compact stat strip — replaces bulky stat grid */}
            <motion.div
              variants={variants.container}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap gap-x-6 gap-y-4 mb-8 pb-6 border-b border-sky-blue/15"
            >
              {HERO_STATS.map((stat) => (
                <motion.div key={stat.label} variants={variants.item}>
                  <p className="text-2xl sm:text-3xl font-archivo-black text-gold leading-none">
                    {stat.value}
                  </p>
                  <p className="text-[11px] sm:text-xs font-jetbrains text-off-white/60 uppercase tracking-wide mt-1.5">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.button
              variants={variants.item}
              onClick={() => {
                const element = document.getElementById('featured-story');
                element?.scrollIntoView({ behavior: 'smooth' });
                onCtaClick?.();
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-7 py-3.5 bg-sky-blue text-navy font-archivo-black rounded-lg hover:bg-gold hover:text-navy transition-all duration-300 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              style={{ borderRadius: borderRadius.lg }}
            >
              ↓ The Comeback Story
            </motion.button>
          </motion.div>

          {/* Right: World Cup trophy image */}
          <motion.div
            variants={variants.slideInRight}
            initial="hidden"
            animate="visible"
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl border-2 border-gold/40 shadow-2xl">
              <img
                src={worldCupImage}
                alt="Lifting the FIFA World Cup trophy"
                className="w-full h-72 sm:h-96 lg:h-[28rem] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/95 text-navy px-3 py-1.5 text-xs font-archivo-black">
                  🏆 World Champions
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-navy/80 border border-sky-blue/40 text-sky-blue px-3 py-1.5 text-xs font-jetbrains">
                  21 WC Goals • Record
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
