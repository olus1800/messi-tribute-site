# 🐐 Messi Tribute Website

A stunning, fully responsive single-page tribute celebrating Messi's latest match win with smooth animations, dynamic components, and engaging visual storytelling.

## 🚀 Features

✨ **Hero Section** - Bold headline with animated Argentina-themed gradient and confetti animation  
⚽ **Match Highlights** - Stats cards showing goals, assists, man of match, and more  
📅 **Match Timeline** - Vertical timeline of key match moments  
🏆 **Career Stats** - Animated counters showing World Cups, Ballon d'Or awards, career goals  
💬 **Fan Reactions** - Quote-style cards with community reactions  
📱 **Fully Responsive** - Mobile-first design that works on all devices  
🎨 **Beautiful Animations** - Smooth scroll animations with Framer Motion  

## 🛠 Tech Stack

- **React 19** - Component-based UI
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations and transitions
- **Vite** - Lightning-fast build tool

## ⚙️ Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Add Images
You need to add 4 images to complete the setup:

**Images needed:**
1. `public/favicon.png` - Argentina flag circle
2. `src/assets/hero-bg.jpg` - Messi on field aerial view
3. `src/assets/messi-trophy.jpg` - Messi holding World Cup trophy
4. `src/assets/afa-crest.png` - AFA shield crest

See `IMAGE_SETUP.md` for detailed instructions.

### 3. Run Development Server
```bash
npm run dev
```

## 📝 Quick Customization

### Edit Match Stats (MatchHighlights.jsx)
```jsx
const stats = [
  { icon: '⚽', label: 'Goals', value: '2', ... },  // Change numbers
  { icon: '👟', label: 'Assists', value: '1', ... },
];
```

### Update Timeline Events (Timeline.jsx)
Add your actual match moments to the `moments` array.

### Modify Career Stats (CareerStats.jsx)
```jsx
const stats = [
  { target: 8, label: 'World Cups', ... },
  { target: 8, label: 'Ballon d\'Or', ... },
];
```

### Add Fan Reactions (FanReactions.jsx)
Replace placeholder reactions with real fan quotes.

## 🎨 Design System

### Colors (Argentina Theme)
- Primary Blue: `#75AADB`
- White: `#FFFFFF`
- Gold: `#D4AF37`

### Typography
- Headlines: Montserrat (weights: 400, 700, 900)
- Body: Poppins (weights: 400, 600, 700)

## 🚀 Build for Production

```bash
npm run build
```

Optimized production build created in `dist/` folder.

## 📚 Project Structure

```
src/
├── components/
│   ├── Hero.jsx              # Hero with gradient & confetti
│   ├── MatchHighlights.jsx   # Stats cards
│   ├── Timeline.jsx          # Match timeline
│   ├── CareerStats.jsx       # Animated counters
│   ├── FanReactions.jsx      # Fan quotes
│   └── Footer.jsx            # Footer with links
├── App.jsx                   # Main component
├── App.css                   # Global styles
├── index.css                 # Tailwind + fonts
└── main.jsx                  # Entry point
```

## ✨ Key Features

- **Smooth Scroll Animations** - Components animate as they come into view
- **Confetti Effect** - Celebratory animation on hero load
- **Responsive Design** - Works perfectly on mobile, tablet, desktop
- **Animated Counters** - Numbers count up to target values
- **Hover Effects** - Interactive cards with smooth transitions
- **Mobile Navigation** - Fixed navbar with smooth scrolling

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (http://localhost:5173) |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run linter (oxlint) |

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎯 Sections Overview

1. **Hero** - Full viewport with background image, gradient overlay, confetti animation
2. **Match Highlights** - 4 stat cards in responsive grid
3. **Timeline** - 7 key match moments in vertical timeline
4. **Career Stats** - Animated counters + featured trophy image
5. **Fan Reactions** - 6 social media style quote cards
6. **Footer** - Navigation links, social sharing, scroll-to-top

## 🐛 Troubleshooting

**Images not showing?**
- Check `IMAGE_SETUP.md` for file locations
- Verify exact file names (case-sensitive)
- Check browser console for 404 errors

**Animations not working?**
- Ensure Framer Motion installed: `npm list framer-motion`
- Restart dev server: `npm run dev`

**Tailwind styles missing?**
- Run `npm install` again
- Restart dev server
- Check `tailwind.config.js` paths

---

**Ready to celebrate the GOAT? Let's go!** 🎉
