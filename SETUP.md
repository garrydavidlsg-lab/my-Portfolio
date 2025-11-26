# Portfolio Setup Guide

## Prerequisites

Before you begin, make sure you have the following installed:
- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Navigate to the PortfolioCombined directory:
```bash
cd PortfolioCombined
```

2. Install dependencies:
```bash
npm install
```

## Development

Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:3000`

## Customization

### 1. Personal Information

Update the following files with your information:

**src/components/Hero.jsx**
- Your name
- Your tagline
- Your description

**src/components/Header.jsx**
- Your initials in the logo (line 32)
- Resume link

**src/components/About.jsx**
- Your bio and story
- Your profile image (replace placeholder URL)
- Technologies you work with

### 2. Experience

**src/components/Experience.jsx**
- Replace company names, job titles, dates, and responsibilities

### 3. Projects

**src/components/Projects.jsx**
- Add your real projects
- Replace placeholder images
- Update GitHub and live demo links
- Modify project descriptions and technologies

### 4. Skills

**src/components/Skills.jsx**
- Update skill categories
- Modify skill levels (0-100)
- Add or remove skills as needed

### 5. Contact

**src/components/Contact.jsx**
- Update your email address

**src/components/Footer.jsx**
- Update social media links (GitHub, LinkedIn, Twitter)
- Update your name in the footer text

### 6. Colors and Styling

Edit CSS variables in **src/styles.css**:
```css
:root {
  --primary-color: #0a192f;
  --secondary-color: #112240;
  --accent-color: #64ffda;
  /* ... other colors */
}
```

### 7. Three.js Background

Customize the particle animation in **src/components/ThreeBackground.jsx**:
- Change particle count (line 11)
- Modify colors (line 31)
- Adjust animation speed (lines 21-22)
- Change particle size (line 32)

## Building for Production

Build the optimized production version:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Deployment

### Option 1: Vercel
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy!

### Option 2: Netlify
1. Build your project: `npm run build`
2. Drag and drop the `dist` folder to [netlify.com](https://netlify.com)

### Option 3: GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "deploy": "vite build && gh-pages -d dist"
   ```
3. Run: `npm run deploy`

## Features Overview

### React Components
- **Header**: Sticky navigation with smooth scroll
- **Hero**: Eye-catching landing section
- **About**: Personal introduction with image
- **Experience**: Tabbed work history
- **Projects**: Featured and grid projects
- **Skills**: Animated skill bars
- **Contact**: Call-to-action section
- **Footer**: Social links and copyright

### Animations
- **Framer Motion**: Smooth page transitions and scroll animations
- **Three.js**: 3D particle background
- **Intersection Observer**: Trigger animations on scroll

### Responsive Design
- Mobile-friendly navigation (hamburger menu)
- Responsive grid layouts
- Optimized for all screen sizes

## Performance Tips

1. **Optimize Images**: Use WebP format and compress images
2. **Lazy Loading**: Images load as needed
3. **Code Splitting**: Vite automatically splits code
4. **Minification**: Production builds are minified

## Troubleshooting

### Port already in use
Change the port in `vite.config.js`:
```javascript
server: {
  port: 3001 // or any available port
}
```

### Dependencies not installing
Try deleting `node_modules` and `package-lock.json`, then run:
```bash
npm install
```

### Build errors
Make sure all placeholder content is replaced with your actual data.

## Support

For issues or questions, please check the documentation for:
- [React](https://react.dev)
- [Vite](https://vitejs.dev)
- [Three.js](https://threejs.org)
- [Framer Motion](https://www.framer.com/motion)

---

**Happy building!** 🚀
