# 🎨 Theme & Mouse Effects Guide

## ✨ New Features Added

### 1. **Light/Dark Theme Toggle**
- Toggle button in the header (sun/moon icon)
- Smooth transitions between themes
- Theme preference saved in localStorage
- Persists across browser sessions

### 2. **Interactive Mouse Cursor**
- Custom animated cursor with trailing effect
- Expands when hovering over clickable elements
- Smooth trail that follows mouse movement
- Only visible on desktop (hidden on mobile/touch devices)

### 3. **Enhanced Three.js Background**
- **Mouse-following particle trail**: Particles follow your mouse cursor
- **Floating geometric shape**: Wireframe torus knot that rotates continuously
- **Ambient particles**: 100 floating particles in the background
- **Theme-aware colors**: Changes color based on light/dark theme

---

## 🎨 Theme Colors

### Dark Theme (Default)
```css
Background:     #0a192f (Deep Navy)
Secondary:      #112240 (Lighter Navy)
Accent:         #64ffda (Mint Green)
Text Primary:   #ccd6f6 (Light Blue)
Text Secondary: #8892b0 (Slate Gray)
```

### Light Theme
```css
Background:     #ffffff (White)
Secondary:      #f8f9fa (Light Gray)
Accent:         #0066cc (Blue)
Text Primary:   #2d3748 (Dark Gray)
Text Secondary: #4a5568 (Medium Gray)
```

---

## 🖱️ Mouse Cursor Features

### Components
1. **Main Cursor**: Small dot that follows mouse position exactly
2. **Cursor Ring**: Larger ring that lags slightly behind cursor
3. **Trail Effect**: Up to 20 fading particles that trail behind

### Behaviors
- **Normal State**: Small dot + ring
- **Hover Over Links/Buttons**: Expands and brightens
- **Trail**: Fades out gradually (50% opacity to 0)
- **Mobile**: Automatically hidden (uses default cursor)

### Customization
Edit `MouseCursor.css` to change:
```css
/* Cursor size */
.custom-cursor { width: 10px; height: 10px; }
.cursor-ring { width: 40px; height: 40px; }

/* Colors */
background-color: var(--accent-color);

/* Trail length */
// In MouseCursor.jsx line 19
return newTrail.slice(-20)  // Change 20 to desired length
```

---

## 🎭 Three.js Mouse Effects

### Mouse Trail Particles
- **Following**: Particles spawn at mouse position
- **Lifetime**: Each particle lives for ~1 second
- **Max Trail**: Limited to 50 particles
- **Fade Out**: Opacity decreases over lifetime
- **3D Position**: Maps 2D mouse to 3D space

### Floating Geometry
- **Shape**: Torus knot (can be changed)
- **Rotation**: Continuous slow rotation
- **Wireframe**: Semi-transparent for subtlety
- **Theme Colors**: Adapts to current theme

### Ambient Particles
- **Count**: 100 particles
- **Movement**: Slow rotation
- **Distribution**: Random 3D positions
- **Size**: Small (0.05 units)

---

## 🔧 Customization Options

### Change Theme Colors
Edit `src/styles.css`:
```css
[data-theme="light"] {
  --primary-color: #ffffff;    /* Background */
  --accent-color: #0066cc;     /* Accent color */
  /* ... other colors */
}
```

### Change 3D Shape
Edit `src/components/ThreeBackground.jsx`:
```jsx
// Replace torusKnotGeometry with:
<boxGeometry args={[1, 1, 1]} />
<sphereGeometry args={[1, 32, 32]} />
<octahedronGeometry args={[1, 0]} />
<icosahedronGeometry args={[1, 0]} />
```

### Adjust Mouse Trail Settings
```jsx
// In ThreeBackground.jsx

// Trail length (line 40)
if (trailRef.current.length > 50) { // Change 50

// Trail fade speed (line 45)
point.life -= 0.02  // Lower = slower fade

// Trail particle size (line 78)
<sphereGeometry args={[0.05, 16, 16]} /> // Change 0.05
```

### Adjust Cursor Trail
```jsx
// In MouseCursor.jsx

// Trail length (line 19)
return newTrail.slice(-20) // Change 20

// Trail opacity (line 67)
opacity: (index / trail.length) * 0.5 // Change 0.5

// Cursor size when hovering (line 10)
transform: scale(1.5) // Change 1.5
```

---

## 🎯 Theme Toggle Usage

### For Users
- Click sun/moon icon in header
- Theme switches instantly
- Preference saved automatically
- Works on all pages

### For Developers
Check current theme:
```javascript
const theme = localStorage.getItem('theme') || 'dark'
```

Manually set theme:
```javascript
document.documentElement.setAttribute('data-theme', 'light')
localStorage.setItem('theme', 'light')
```

Listen for theme changes:
```javascript
const observer = new MutationObserver(() => {
  const theme = document.documentElement.getAttribute('data-theme')
  // Do something with theme
})

observer.observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['data-theme']
})
```

---

## 🚀 Performance Considerations

### Three.js Optimization
- Limited to 150 total objects (50 trail + 100 ambient)
- Uses bufferGeometry for efficiency
- Transparent materials are lightweight
- Frame rate capped at 60fps

### Cursor Trail Optimization
- Trail limited to 20 points
- Uses CSS transforms (GPU accelerated)
- Automatically hidden on mobile
- Minimal JavaScript calculations

### Theme Switching
- CSS variables for instant switching
- No page reload required
- Smooth transitions (0.3s)

---

## 📱 Responsive Behavior

### Desktop
✅ Custom cursor with trail  
✅ Full Three.js effects  
✅ Mouse-following particles  
✅ Theme toggle visible  

### Mobile/Tablet
✅ Default cursor (custom hidden)  
✅ Simplified Three.js (ambient only)  
✅ Touch-optimized theme toggle  
✅ Same theme switching  

---

## 🎨 Visual Effects Summary

| Effect | Desktop | Mobile | Theme-Aware |
|--------|---------|--------|-------------|
| Custom Cursor | ✅ | ❌ | ✅ |
| Cursor Trail | ✅ | ❌ | ✅ |
| Mouse Trail 3D | ✅ | ❌ | ✅ |
| Floating Shape | ✅ | ✅ | ✅ |
| Ambient Particles | ✅ | ✅ | ✅ |
| Theme Toggle | ✅ | ✅ | N/A |

---

## 💡 Pro Tips

1. **Cursor Performance**: Keep trail length under 30 for smooth performance
2. **Theme Colors**: Use high contrast for accessibility
3. **3D Effects**: Test on different devices for performance
4. **Mobile**: Always test touch interactions separately
5. **Accessibility**: Ensure cursor doesn't interfere with screen readers

---

## 🐛 Troubleshooting

### Cursor Not Showing
- Check if on desktop (hidden on mobile)
- Verify `MouseCursor.css` is imported
- Check browser console for errors

### Theme Not Switching
- Clear localStorage: `localStorage.clear()`
- Check browser console for errors
- Verify theme toggle button is working

### Three.js Not Rendering
- Check WebGL support in browser
- Verify Three.js dependencies installed
- Check browser console for errors
- Reduce particle count if slow

### Trail Too Long/Short
- Adjust `slice(-20)` value in `MouseCursor.jsx`
- Adjust `length > 50` in `ThreeBackground.jsx`

---

## 🎉 Summary

Your portfolio now features:
- ✨ **Dual themes**: Light and dark with smooth transitions
- ✨ **Custom cursor**: With trailing effect and hover states
- ✨ **Interactive 3D**: Mouse-following particles in Three.js
- ✨ **Floating geometry**: Animated wireframe shapes
- ✨ **Theme persistence**: Saves user preference
- ✨ **Fully responsive**: Adapts to mobile/desktop

The combination creates a modern, engaging user experience! 🚀
