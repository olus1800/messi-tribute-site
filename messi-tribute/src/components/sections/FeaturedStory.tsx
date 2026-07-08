/**
 * Featured Story Section
 * Argentina 3-2 Egypt, World Cup 2026 Round of 16 - The Greatest Comeback
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { TimelineItem, MomentumGraph, Badge } from '../ui';
import { MATCH_STATS, MATCH_TIMELINE, MOMENTUM_DATA } from '../../data/matchTimeline';
import { borderRadius } from '../../data/designTokens';
import { getAnimationVariants } from '../../utils/animation';
import featuredImage from '../../assets/IMG_5145.JPG';

const KEY_FACTS = [
  'Down 2-0 at halftime — Argentina looked out, then Messi took over.',
  'His 83rd-minute equalizer was World Cup goal #21 — the all-time record.',
  'Enzo Fernández sealed a 3-2 win in the 90+2th minute. Comeback complete.',
];

export const FeaturedStory: React.FC = () => {
  const variants = getAnimationVariants();

  return (
    <section id="featured-story" className="w-full py-16 md:py-20 bg-navy">
      <Container size="lg">
        {/* Header */}
        <motion.div
          variants={variants.container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <motion.div variants={variants.item} className="mb-4">
            <Badge variant="default" icon="🏆">
              Featured Story • World Cup 2026
            </Badge>
          </motion.div>

          <motion.h2
            variants={variants.item}
            className="text-4xl sm:text-5xl font-archivo-black text-off-white mb-3"
          >
            The Comeback
          </motion.h2>

          <motion.p
            variants={variants.item}
            className="text-base sm:text-lg text-off-white/70 max-w-2xl mx-auto"
          >
            Down 2-0 at halftime against Egypt. One of the greatest comebacks in World Cup history.
          </motion.p>
        </motion.div>

        {/* Featured image */}
        <motion.div
          variants={variants.scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-10"
        >
          <div className="relative overflow-hidden rounded-2xl border-2 border-sky-blue/50 shadow-2xl">
            <img
              src={featuredImage}
              alt="Featured story - Argentina vs Egypt"
              className="w-full h-auto object-cover aspect-video"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
              <Badge variant="success" icon="⭐">
                3-2 Final • Historic Comeback
              </Badge>
            </div>
          </div>
        </motion.div>

        {/* Match Stats Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-10"
          variants={variants.container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {MATCH_STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={variants.item}
              className={`rounded-lg p-3 text-center border ${
                stat.highlight
                  ? 'bg-gold/10 border-gold/50'
                  : 'bg-navy/50 border-sky-blue/20'
              }`}
              style={{ borderRadius: borderRadius.lg }}
            >
              <p className="text-[10px] text-off-white/60 font-jetbrains mb-1.5 uppercase tracking-wide">
                {stat.label}
              </p>
              <p
                className={`text-lg md:text-xl font-archivo-black ${
                  stat.highlight ? 'text-gold' : 'text-sky-blue'
                }`}
              >
                {stat.value}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Momentum Graph */}
        <motion.div
          variants={variants.fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-14"
        >
          <MomentumGraph data={MOMENTUM_DATA} featured={true} />
        </motion.div>

        {/* Match Timeline */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-10"
        >
          <h3 className="text-xl font-archivo-black text-off-white mb-8 text-center">
            Match Timeline
          </h3>

          <motion.div
            className="space-y-2 max-w-2xl mx-auto"
            variants={variants.container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {MATCH_TIMELINE.map((event, idx) => (
              <TimelineItem
                key={`${event.minute}-${event.event}`}
                {...event}
                index={idx}
                isAlternating={false}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* Key Facts */}
        <motion.div
          variants={variants.container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-navy/50 border border-sky-blue/30 rounded-lg p-6"
          style={{ borderRadius: borderRadius.lg }}
        >
          <h3 className="text-lg font-archivo-black text-off-white mb-4">
            Why It Mattered
          </h3>

          <ul className="space-y-3">
            {KEY_FACTS.map((fact, idx) => (
              <motion.li
                key={idx}
                variants={variants.item}
                className="flex gap-3 text-off-white/80"
              >
                <span className="text-gold font-archivo-black flex-shrink-0">⚽</span>
                <span className="font-inter text-sm sm:text-base leading-relaxed">{fact}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </Container>
    </section>
  );
};

export default FeaturedStory;
