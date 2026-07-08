/**
 * Career Legacy Section
 * Messi's career milestones and verified career records
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { Badge } from '../ui';
import { CAREER_MILESTONES, CAREER_RECORDS } from '../../data/careerTimeline';
import { borderRadius } from '../../data/designTokens';
import { getAnimationVariants } from '../../utils/animation';
import careerImage from '../../assets/IMG_5146.JPG';
import extraCareerImage from '../../assets/IMG_5144.JPG';

export const CareerLegacy: React.FC = () => {
  const variants = getAnimationVariants();

  return (
    <section id="career-legacy" className="w-full py-16 md:py-20 bg-navy">
      <Container size="lg">
        {/* Header */}
        <motion.div
          variants={variants.container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <motion.h2
            variants={variants.item}
            className="text-4xl sm:text-5xl font-archivo-black text-off-white mb-3"
          >
            Career Legacy
          </motion.h2>
          <motion.p
            variants={variants.item}
            className="text-base sm:text-lg text-off-white/70 max-w-2xl mx-auto"
          >
            From Barcelona's academy to the world stage — the milestones that define the GOAT.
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
          <div className="overflow-hidden rounded-2xl border-2 border-sky-blue/30 shadow-xl bg-navy">
            <img
              src={careerImage}
              alt="Messi career moment"
              className="w-full max-h-[34rem] sm:max-h-[40rem] object-contain"
              loading="lazy"
            />
          </div>
        </motion.div>

        {/* Additional highlight image */}
        <motion.div
          variants={variants.scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-10"
        >
          <div className="overflow-hidden rounded-2xl border-2 border-sky-blue/30 shadow-xl bg-navy">
            <img
              src={extraCareerImage}
              alt="Career highlight"
              className="w-full max-h-[34rem] sm:max-h-[40rem] object-contain"
              loading="lazy"
            />
          </div>
          <p className="mt-4 text-center text-sm text-off-white/70">
            A second career highlight image celebrating Messi's legacy.
          </p>
        </motion.div>

        {/* Career Timeline — compact grid */}
        <motion.div
          className="mb-12"
          variants={variants.container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-archivo-black text-off-white mb-6">
            Milestones
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CAREER_MILESTONES.map((milestone) => (
              <motion.div
                key={milestone.year}
                variants={variants.item}
                className="bg-navy/50 border border-gold/20 hover:border-gold/50 rounded-lg p-5 transition-colors duration-300"
                style={{ borderRadius: borderRadius.lg }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xl">{milestone.icon}</span>
                  <span className="text-2xl font-archivo-black text-gold leading-none">
                    {milestone.year}
                  </span>
                  <h4 className="text-base font-archivo-black text-off-white">
                    {milestone.title}
                  </h4>
                </div>
                <p className="text-sm text-off-white/70 mb-3 leading-relaxed">
                  {milestone.description}
                </p>
                {milestone.items && (
                  <div className="flex flex-wrap gap-1.5">
                    {milestone.items.map(item => (
                      <Badge key={item} variant="info" className="text-[10px] px-2 py-0.5">
                        {item}
                      </Badge>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Records Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-4"
          variants={variants.container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {CAREER_RECORDS.map((record) => (
            <motion.div
              key={record.title}
              variants={variants.item}
              className="bg-navy/50 border border-gold/30 rounded-lg p-4 sm:p-5"
              style={{ borderRadius: borderRadius.lg }}
            >
              <p className="text-xs font-jetbrains text-sky-blue uppercase tracking-wide mb-1.5">
                {record.title}
              </p>
              <p className="text-3xl sm:text-4xl font-archivo-black text-gold mb-1">
                {record.value}
              </p>
              <p className="text-xs sm:text-sm font-inter text-off-white/60">
                {record.unit}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default CareerLegacy;
