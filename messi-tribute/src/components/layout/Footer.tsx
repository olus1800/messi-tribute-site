/**
 * Footer Component
 * Site footer with links, social, and legal information
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { FOOTER_LINKS, SOCIAL_LINKS } from '../../data/constants';
import { borderRadius } from '../../data/designTokens';
import { getAnimationVariants } from '../../utils/animation';

export const Footer: React.FC = () => {
  const variants = getAnimationVariants();

  return (
    <footer className="w-full bg-navy border-t border-sky-blue/20">
      {/* Main footer content */}
      <Container size="lg" className="py-16">
        {/* Big signature credit — front and center */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-6xl sm:text-7xl md:text-8xl lg:text-[6rem] font-archivo-black text-gold leading-none tracking-[0.2em] uppercase">
            TIKO
          </p>
          <p className="mt-4 text-xs font-jetbrains uppercase tracking-[0.3em] text-off-white/40">
            This tribute was crafted by
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12"

          variants={variants.container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* About */}
          <motion.div variants={variants.item}>
            <h3 className="font-archivo-black text-lg text-off-white mb-4">
              About
            </h3>
            <p className="text-off-white/70 font-inter leading-relaxed">
              A tribute to Lionel Messi's legendary career, featuring verified career statistics, 
              World Cup highlights, and the greatest comeback ever played.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={variants.item}>
            <h3 className="font-archivo-black text-lg text-off-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-off-white/70 hover:text-gold font-inter transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={variants.item}>
            <h3 className="font-archivo-black text-lg text-off-white mb-4">
              Follow
            </h3>
            <div className="flex gap-4">
              {SOCIAL_LINKS.map(link => (
                <motion.a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-full bg-sky-blue/10 border border-sky-blue/30 flex items-center justify-center text-sky-blue hover:bg-gold/10 hover:border-gold hover:text-gold transition-all"
                  style={{ borderRadius: borderRadius.full }}
                  title={link.label}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-sky-blue/20 pt-12">
          {/* Disclaimer */}
          <motion.div
            className="mb-8 p-4 rounded-lg bg-navy/50 border border-slate/20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            style={{ borderRadius: borderRadius.lg }}
          >
            <p className="text-xs font-jetbrains text-slate mb-2 uppercase tracking-wide">
              ⚠️ Data Disclaimer
            </p>
            <p className="text-sm text-off-white/70 font-inter">
              Career statistics (goals, caps, Ballon d'Ors) are accurate as of July 2026. 
              Career goals and international caps change regularly—verify official sources before publishing. 
              This site is a tribute and not an official record.
            </p>
          </motion.div>

          {/* Copyright */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <p className="text-off-white/50 font-inter text-sm">
              © 2026 Messi Tribute. All rights reserved. Argentina 🇦🇷
            </p>
            <div className="flex gap-6 text-off-white/50 font-inter text-sm">
              <a href="#" className="hover:text-gold transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-gold transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-gold transition-colors">
                Contact
              </a>
            </div>
          </div>

          {/* Credit */}
          <p className="mt-6 text-center text-off-white/40 font-jetbrains text-xs tracking-wide">
            Made with ⚽ & ❤️
          </p>
        </div>
      </Container>

      {/* Background accent */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-gradient-to-t from-navy via-navy/95 to-transparent pointer-events-none" />
    </footer>
  );
};

export default Footer;
