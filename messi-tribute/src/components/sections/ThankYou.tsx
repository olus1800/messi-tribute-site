/**
 * Thank You Section
 * A heartfelt tribute message to Lionel Messi from the fans
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { borderRadius } from '../../data/designTokens';
import { getAnimationVariants } from '../../utils/animation';

export const ThankYou: React.FC = () => {
  const variants = getAnimationVariants();

  return (
    <section
      id="thank-you"
      className="relative w-full py-16 md:py-24 bg-gradient-to-b from-navy to-navy/95 overflow-hidden"
    >
      {/* Decorative glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[36rem] bg-gold/5 rounded-full blur-3xl" />
      </div>

      <Container size="md" className="relative z-10">
        <motion.div
          variants={variants.container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.div variants={variants.item} className="mb-6">
            <span
              className="inline-flex items-center gap-2 rounded-full border border-sky-blue/40 bg-sky-blue/10 px-4 py-1.5 text-xs sm:text-sm font-jetbrains text-sky-blue"
              style={{ borderRadius: borderRadius.full }}
            >
              🐐 A Note to the Captain
            </span>
          </motion.div>

          <motion.h2
            variants={variants.item}
            className="text-3xl sm:text-4xl md:text-5xl font-archivo-black text-off-white mb-6"
          >
            Thank You, Leo
          </motion.h2>

          <motion.blockquote
            variants={variants.item}
            className="relative bg-navy/50 border border-gold/30 rounded-2xl p-6 sm:p-10 mb-6"
            style={{ borderRadius: borderRadius['2xl'] }}
          >
            <span className="absolute -top-4 left-6 text-6xl text-gold/40 font-archivo-black select-none">
              "
            </span>
            <p className="text-base sm:text-lg text-off-white/85 leading-relaxed font-inter italic">
              For eight Ballon d'Ors and twenty-one World Cup goals. For every impossible dribble,
              every last-minute free kick, and every time you made us believe again — even at 2-0
              down with minutes to go. Thank you for staying humble through it all, for wearing the
              shirt with pride, and for never, ever putting your fans to shame.
            </p>
          </motion.blockquote>

          <motion.p
            variants={variants.item}
            className="text-sm sm:text-base text-off-white/60 font-inter max-w-xl mx-auto"
          >
            From every fan who stayed up late, held their breath, and celebrated like it was their
            own goal — gracias, Capitán. 🇦🇷⚽
          </motion.p>
        </motion.div>
      </Container>
    </section>
  );
};

export default ThankYou;
