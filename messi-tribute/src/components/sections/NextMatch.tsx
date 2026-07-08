/**
 * Next Match Section
 * Quarterfinal countdown timer - July 11, 2026 Kansas City
 * vs Switzerland/Colombia winner
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { CountdownTimer, Badge } from '../ui';
import { NEXT_MATCH, TOURNAMENT_STAGES } from '../../data/constants';
import { borderRadius } from '../../data/designTokens';
import { getAnimationVariants } from '../../utils/animation';
import nextMatchImage from '../../assets/IMG_5145.JPG';

export const NextMatch: React.FC = () => {
  const variants = getAnimationVariants();

  return (
    <section id="next-match" className="w-full py-16 md:py-20 bg-navy">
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
            <Badge variant="warning" icon="⏱️">
              World Cup 2026 • Quarterfinal
            </Badge>
          </motion.div>

          <motion.h2
            variants={variants.item}
            className="text-4xl sm:text-5xl font-archivo-black text-off-white mb-3"
          >
            Up Next
          </motion.h2>

          <motion.p
            variants={variants.item}
            className="text-base sm:text-lg text-off-white/70 max-w-2xl mx-auto"
          >
            Switzerland/Colombia winner. July 11, Kansas City. The journey continues.
          </motion.p>
        </motion.div>

        {/* Main layout: Image + Countdown + Match Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-14">
          {/* Featured image */}
          <motion.div
            variants={variants.slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="overflow-hidden rounded-2xl border-2 border-gold/30 shadow-2xl">
              <img
                src={nextMatchImage}
                alt="Next match focus"
                className="w-full h-64 sm:h-72 object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Right side: Countdown + Match Info */}
          <motion.div
            variants={variants.slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Countdown Timer */}
            <CountdownTimer
              targetDate={NEXT_MATCH.date}
              showRelativeTime={true}
            />

            {/* Match Details */}
            <motion.div
              className="grid grid-cols-2 gap-3"
              variants={variants.container}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                { label: 'Opponent', value: NEXT_MATCH.opponent, icon: '🏳️' },
                { label: 'Stage', value: NEXT_MATCH.stage, icon: '📊' },
                { label: 'Date', value: 'July 11, 2026', icon: '📅' },
                { label: 'Venue', value: NEXT_MATCH.venue, icon: '🏟️' },
              ].map((info) => (
                <motion.div
                  key={info.label}
                  variants={variants.item}
                  className="bg-navy/50 border border-sky-blue/20 rounded-lg p-3"
                  style={{ borderRadius: borderRadius.lg }}
                >
                  <div className="flex items-start gap-2.5">
                    <span className="text-lg">{info.icon}</span>
                    <div>
                      <p className="text-[10px] text-off-white/60 font-jetbrains uppercase tracking-wide mb-0.5">
                        {info.label}
                      </p>
                      <p className="text-sm font-archivo-black text-sky-blue leading-tight">
                        {info.value}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Tournament Progress */}
        <motion.div
          variants={variants.container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="border-t border-sky-blue/20 pt-10"
        >
          <h3 className="text-lg font-archivo-black text-off-white mb-6 text-center">
            Tournament Progress
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {TOURNAMENT_STAGES.map((stage) => {
              const statusColors = {
                completed: 'bg-gold/10 border-gold/50 text-gold',
                current: 'bg-sky-blue/10 border-sky-blue/50 text-sky-blue',
                upcoming: 'bg-navy/50 border-slate/30 text-slate',
              };

              return (
                <motion.div
                  key={stage.stage}
                  variants={variants.item}
                  className={`rounded-lg p-3 text-center border ${statusColors[stage.status]}`}
                  style={{ borderRadius: borderRadius.lg }}
                >
                  <p className="text-lg mb-1">{stage.icon}</p>
                  <p className="font-archivo-black text-off-white text-sm mb-0.5">
                    {stage.stage}
                  </p>
                  <p className="text-[10px] font-jetbrains uppercase tracking-wide opacity-75">
                    {stage.status === 'completed' ? '✓ Done' : stage.status === 'current' ? '▶ Now' : '○ TBD'}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default NextMatch;
