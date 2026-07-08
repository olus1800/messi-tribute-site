/* MESSI TRIBUTE - IMAGE SETUP GUIDE */

This document explains where to place the 4 required images for the tribute site to work properly.

## IMAGE LOCATIONS & SETUP

### 1. FAVICON - public/favicon.png
- **Image**: Argentina flag circle (with sun symbol)
- **Dimensions**: 32x32px (minimum), 512x512px recommended for best quality
- **Location**: `public/favicon.png`
- **Already configured in**: index.html

**To add:**
1. Save the Argentina flag circle image as PNG
2. Place it in: `public/favicon.png`
3. Size: Recommend 512x512px for high-DPI displays

---

### 2. HERO BACKGROUND - src/assets/hero-bg.jpg
- **Image**: Messi on field (aerial view with shadow)
- **Dimensions**: Minimum 1920x1080px (1:1 ratio recommended for full viewport coverage)
- **Location**: `src/assets/hero-bg.jpg`
- **Used in**: Hero section as full-screen background

**To add:**
1. Save the Messi field image as JPG
2. Place it in: `src/assets/hero-bg.jpg`
3. Optimize for web (compress to ~200-400KB)
4. Recommended: 1920x1440px

**Note:** Hero component will apply a dark overlay (rgba(0,0,0,0.6)) for text readability

---

### 3. TROPHY IMAGE - src/assets/messi-trophy.jpg
- **Image**: Messi holding FIFA World Cup trophy
- **Dimensions**: Square format recommended (1000x1000px or larger)
- **Location**: `src/assets/messi-trophy.jpg`
- **Used in**: Career Stats section (beside animated counters)

**To add:**
1. Save the trophy image as JPG
2. Place it in: `src/assets/messi-trophy.jpg`
3. Optimize for web (compress to ~200-300KB)
4. Square ratio works best for the layout

---

### 4. AFA CREST - src/assets/afa-crest.png
- **Image**: Argentina Football Association crest shield
- **Dimensions**: Square format (500x500px minimum)
- **Location**: `src/assets/afa-crest.png`
- **Used in**: Navbar and Footer (scaled to 32-40px display size)

**To add:**
1. Save the AFA crest image as PNG (transparency recommended)
2. Place it in: `src/assets/afa-crest.png`
3. Size: 500x500px or larger
4. Format: PNG with transparency for best navbar/footer integration

---

## FILE STRUCTURE AFTER SETUP

```
messi-tribute/
├── public/
│   ├── favicon.png              ← NEW: Add here
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── hero-bg.jpg          ← NEW: Add here
│   │   ├── messi-trophy.jpg     ← NEW: Add here
│   │   ├── afa-crest.png        ← NEW: Add here
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── MatchHighlights.jsx
│   │   ├── Timeline.jsx
│   │   ├── CareerStats.jsx
│   │   ├── FanReactions.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
└── index.html
```

---

## IMAGE OPTIMIZATION TIPS

### For Best Performance:

1. **Format Choice**:
   - PNG: Use for crisp graphics (afa-crest)
   - JPG: Use for photographs (hero-bg, messi-trophy)

2. **Compression**:
   - Use TinyPNG, ImageOptim, or similar tools
   - Target sizes:
     - favicon.png: < 50KB
     - hero-bg.jpg: 200-400KB (large viewport background)
     - messi-trophy.jpg: 200-300KB
     - afa-crest.png: < 50KB

3. **Dimensions**:
   - favicon.png: 512x512px
   - hero-bg.jpg: 1920x1440px (optimized for desktop + mobile)
   - messi-trophy.jpg: 1000x1000px
   - afa-crest.png: 500x500px

---

## QUICK START

1. Copy the images to their respective locations (see file structure above)
2. Run `npm run dev` to start the development server
3. Images will automatically load in the hero, career stats, navbar, and footer sections
4. If images don't appear, check browser console for 404 errors

---

## FALLBACK BEHAVIOR

If images fail to load:
- Favicon: Browser shows default icon
- Hero background: Solid gradient appears (blue-white-blue)
- Trophy image: Section still displays animated counters
- AFA Crest: Navbar/footer text displays without icon

All sections have error handling to gracefully degrade if images are missing.

---

**Status**: Setup complete! Just add the 4 images to their locations and you're ready to go! 🚀
