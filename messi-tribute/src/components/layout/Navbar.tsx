/**
 * Navbar Component
 * Fixed navigation with links to all sections
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { NAV_LINKS } from '../../data/constants';
import { colors, zIndex } from '../../data/designTokens';
import crestImage from '../../assets/IMG_5144.JPG';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-navy/95 backdrop-blur border-b border-sky-blue/20 shadow-lg'
          : 'bg-transparent'
      }`}
      style={{ zIndex: zIndex.modal }}
    >
      <Container size="lg" className="py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 cursor-pointer"
        >
          <img
            src={crestImage}
            alt="Argentina Crest"
            className="w-10 h-10 rounded-full object-cover"
            loading="lazy"
          />
          <h1 className="font-archivo-black text-xl text-off-white hidden sm:block">
            MESSI
          </h1>
        </motion.div>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-8">
          {NAV_LINKS.map((link, idx) => (
            <motion.a
              key={link.label}
              href={link.href}
              whileHover={{ color: colors.primary.gold }}
              className="font-inter font-semibold text-off-white/80 hover:text-gold transition-colors text-sm"
            >
              {link.label}
            </motion.a>
          ))}
        </div>

        {/* Mobile indicator */}
        <div className="md:hidden text-sky-blue font-archivo-black text-lg">
          ⚽
        </div>
      </Container>
    </motion.nav>
  );
};

export default Navbar;
