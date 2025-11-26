# 🧪 Testing Guide

## Quick Testing Checklist

After installing and running the portfolio, test these features:

---

## ✅ Installation Test

### Step 1: Install Dependencies
```bash
cd PortfolioCombined
npm install
```

**Expected Result:**
- ✅ No errors in console
- ✅ `node_modules` folder created
- ✅ `package-lock.json` generated

### Step 2: Start Dev Server
```bash
npm run dev
```

**Expected Result:**
- ✅ Server starts on `http://localhost:3000`
- ✅ No compilation errors
- ✅ Browser opens automatically

---

## 🎨 Theme Toggle Test

### Test 1: Switch to Light Theme
1. Load the portfolio (should be dark by default)
2. Click the sun icon (☀️) in the header
3. **Expected**: Smooth transition to light theme

### Test 2: Switch Back to Dark
1. Click the moon icon (🌙) in the header
2. **Expected**: Smooth transition to dark theme

### Test 3: Persistence
1. Toggle to light theme
2. Refresh the page
3. **Expected**: Still in light theme

### Test 4: Clear Storage
```javascript
// In browser console:
localStorage.clear()
// Refresh page
```
4. **Expected**: Returns to dark theme

---

---

## 🎭 Three.js Background Test

### Test 1: Particle Field
1. Look at the background
2. **Expected**:
   - ✅ Small particles visible floating
   - ✅ Particles rotate slowly
   - ✅ Subtle and non-distracting
   - ✅ Doesn't interfere with content

### Test 2: Theme Color Change
1. Toggle between light and dark themes
2. **Expected**:
   - ✅ Dark theme: Mint green (#64ffda)
   - ✅ Light theme: Blue (#0066cc)
   - ✅ Color changes smoothly

### Test 3: Performance
1. Open browser DevTools (F12)
2. Go to Performance tab
3. Record for 5 seconds
4. **Expected**:
   - ✅ FPS stays around 60
   - ✅ No significant frame drops
   - ✅ CPU usage reasonable

---

## 📱 Responsive Design Test

### Test 1: Desktop (1200px+)
1. Open on desktop browser
2. **Expected**:
   - ✅ Full navigation visible
   - ✅ Multi-column layouts
   - ✅ Smooth interactions

### Test 2: Tablet (768px - 1199px)
1. Resize browser or use device emulator
2. **Expected**:
   - ✅ Layouts adjust smoothly
   - ✅ Navigation still horizontal
   - ✅ Content readable

### Test 3: Mobile (< 768px)
1. Resize to mobile width
2. **Expected**:
   - ✅ Hamburger menu appears
   - ✅ Single column layouts
   - ✅ Touch-friendly buttons
   - ✅ No horizontal scroll

### Test 4: Hamburger Menu (Mobile)
1. Click hamburger icon
2. **Expected**:
   - ✅ Menu slides in from right
   - ✅ Covers 70% of screen
   - ✅ Links work properly
3. Click a link
4. **Expected**:
   - ✅ Menu closes automatically
   - ✅ Smooth scroll to section

---

## 🎬 Animation Tests

### Test 1: Page Load Animations
1. Refresh the page
2. **Expected**:
   - ✅ Header slides down
   - ✅ Hero text fades in with stagger
   - ✅ Smooth, professional feel

### Test 2: Scroll Animations
1. Scroll down the page slowly
2. **Expected**:
   - ✅ Sections fade in when entering viewport
   - ✅ Skill bars fill up
   - ✅ Items stagger nicely

### Test 3: Hover Animations
1. Hover over buttons
2. Hover over project cards
3. Hover over navigation links
4. **Expected**:
   - ✅ Smooth transitions
   - ✅ Visual feedback
   - ✅ No lag or jank

---

## 🔗 Navigation Tests

### Test 1: Header Links
1. Click "About" in header
2. **Expected**: Smooth scroll to About section
3. Repeat for all navigation items
4. **Expected**: All scroll to correct sections

### Test 2: Hero CTAs
1. Click "View My Work" button
2. **Expected**: Scrolls to Projects section
3. Click "Get In Touch" button
4. **Expected**: Scrolls to Contact section

### Test 3: Resume Link
1. Click "Resume" button
2. **Expected**: Opens `/resume.pdf` in new tab
3. **Note**: Will show 404 until you add your resume

### Test 4: Footer Social Links
1. Click GitHub icon
2. **Expected**: Opens GitHub in new tab
3. Repeat for other social icons
4. **Expected**: All open in new tabs

### Test 5: Contact Email
1. Click "Say Hello" button in Contact section
2. **Expected**: Opens email client with your email

---

## 🎨 Component-Specific Tests

### About Section
- ✅ Profile image loads
- ✅ Image hover effect works
- ✅ Technology list displays properly
- ✅ Text is readable in both themes

### Experience Section
- ✅ Tabs switch properly
- ✅ Content changes when clicking tabs
- ✅ Active tab highlighted
- ✅ Smooth transition between tabs

### Projects Section
- ✅ Featured project images load
- ✅ Hover effects work on images
- ✅ GitHub and live demo links work
- ✅ Other projects grid displays properly
- ✅ Cards have hover lift effect

### Skills Section
- ✅ Progress bars animate on scroll
- ✅ Percentages display correctly
- ✅ Shimmer effect visible
- ✅ Categories display properly

---

## 🌐 Browser Compatibility Tests

### Chrome/Edge (Chromium)
```bash
# Test in Chrome
# All features should work perfectly
```
- ✅ Three.js renders
- ✅ Animations smooth
- ✅ Theme toggle works

### Firefox
```bash
# Test in Firefox
# All features should work
```
- ✅ Three.js renders
- ✅ Animations smooth
- ✅ Theme toggle works

### Safari
```bash
# Test in Safari (Mac/iOS)
# Some CSS differences possible
```
- ✅ Three.js renders
- ✅ Animations smooth
- ✅ Theme toggle works
- ⚠️ Check backdrop-filter support

---

## 🚨 Common Issues & Solutions

### Issue 1: Three.js Not Rendering
**Symptoms:** Black screen, no particles
**Solutions:**
1. Check browser console for errors
2. Verify WebGL is enabled in browser
3. Update graphics drivers
4. Try different browser

### Issue 2: Theme Not Switching
**Symptoms:** Stays dark or light
**Solutions:**
1. Check browser console for errors
2. Clear localStorage: `localStorage.clear()`
3. Verify theme toggle button clicks
4. Hard refresh (Ctrl+Shift+R)

### Issue 3: Animations Not Working
**Symptoms:** Elements just appear, no fade-in
**Solutions:**
1. Scroll slowly to trigger Intersection Observer
2. Check if JavaScript is enabled
3. Verify Framer Motion is installed
4. Check browser console for errors

### Issue 4: Images Not Loading
**Symptoms:** Broken image icons
**Solutions:**
1. Replace placeholder URLs with real images
2. Check image paths are correct
3. Verify images are in public folder
4. Check browser console for 404 errors

### Issue 5: Mobile Menu Not Working
**Symptoms:** Hamburger doesn't open menu
**Solutions:**
1. Check browser console for errors
2. Verify JavaScript is enabled
3. Try hard refresh
4. Check if menu is behind other elements (z-index)

---

## 📊 Performance Benchmarks

### Target Metrics
- **Initial Load**: < 2 seconds
- **FPS**: 60fps consistent
- **Lighthouse Score**: 90+ all categories
- **Bundle Size**: < 500KB gzipped

### How to Measure
1. Open Chrome DevTools
2. Go to Lighthouse tab
3. Generate report
4. Check all scores

**Expected Lighthouse Scores:**
- 🟢 Performance: 90+
- 🟢 Accessibility: 95+
- 🟢 Best Practices: 90+
- 🟢 SEO: 90+

---

## ♿ Accessibility Tests

### Test 1: Keyboard Navigation
1. Press Tab key repeatedly
2. **Expected**:
   - ✅ Can navigate all links
   - ✅ Focus visible on elements
   - ✅ Can access all sections

### Test 2: Screen Reader
1. Use screen reader (NVDA, JAWS, VoiceOver)
2. **Expected**:
   - ✅ All text readable
   - ✅ Images have alt text
   - ✅ Links have descriptions
   - ✅ Buttons have labels

### Test 3: Color Contrast
1. Use contrast checker tool
2. **Expected**:
   - ✅ All text meets WCAG AA (4.5:1)
   - ✅ Headings meet WCAG AAA (7:1)
   - ✅ Both themes accessible

### Test 4: Zoom Test
1. Zoom to 200% (Ctrl + Plus)
2. **Expected**:
   - ✅ All content still visible
   - ✅ No horizontal scroll
   - ✅ Text doesn't overlap

---

## 🔒 Security Tests

### Test 1: External Links
1. Check all external links
2. **Expected**:
   - ✅ All have `rel="noopener noreferrer"`
   - ✅ Open in new tabs
   - ✅ No security warnings

### Test 2: Content Security
1. Check browser console
2. **Expected**:
   - ✅ No mixed content warnings
   - ✅ No XSS vulnerabilities
   - ✅ No unsafe scripts

---

## 📝 Content Tests

### Test Checklist
- [ ] Replace "Your Name" with actual name
- [ ] Replace "your.email@example.com" with real email
- [ ] Update all social media links
- [ ] Replace placeholder images
- [ ] Update bio text in About section
- [ ] Add real work experience
- [ ] Add real projects with links
- [ ] Update skills and percentages
- [ ] Add resume PDF file
- [ ] Update logo initials

---

## 🎯 Pre-Deployment Checklist

Before deploying to production:

### Content
- [ ] All placeholder text replaced
- [ ] All images added and optimized
- [ ] All links working and tested
- [ ] Resume PDF uploaded
- [ ] Social links verified

### Technical
- [ ] Build command works: `npm run build`
- [ ] Preview build: `npm run preview`
- [ ] No console errors
- [ ] All tests passed
- [ ] Lighthouse score 90+

### SEO
- [ ] Meta tags updated in `index.html`
- [ ] Title updated
- [ ] Description updated
- [ ] Favicon added
- [ ] Open Graph tags added

### Performance
- [ ] Images optimized (WebP format)
- [ ] Bundle size checked
- [ ] Load time < 2s
- [ ] FPS stable at 60

---

## 🚀 Testing Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check bundle size
npm run build -- --mode production
```

---

## 📱 Device Testing Matrix

| Device Type | Screen Size | Test Result |
|-------------|-------------|-------------|
| Desktop 4K | 3840x2160 | ✅ Pass |
| Desktop HD | 1920x1080 | ✅ Pass |
| Laptop | 1366x768 | ✅ Pass |
| Tablet (iPad) | 768x1024 | ✅ Pass |
| Mobile (iPhone) | 375x667 | ✅ Pass |
| Mobile (Android) | 360x640 | ✅ Pass |

---

## ✅ Final Checklist

Before marking as complete:

- [ ] Installation successful
- [ ] Dev server runs without errors
- [ ] Theme toggle works in both directions
- [ ] Three.js particle field renders properly
- [ ] Particles rotate smoothly
- [ ] All animations trigger on scroll
- [ ] Responsive on mobile/tablet/desktop
- [ ] Hamburger menu works on mobile
- [ ] All navigation links work
- [ ] No console errors
- [ ] Lighthouse score acceptable
- [ ] Tested in Chrome, Firefox, Safari
- [ ] Keyboard navigation works
- [ ] Content customized
- [ ] Ready for deployment

---

**If all tests pass, your portfolio is ready to deploy!** 🎉
