# Frontend Testing Guide - Pastebin-Lite

This comprehensive guide will help you test the frontend of your Pastebin-Lite application effectively.

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Development Server Testing](#development-server-testing)
3. [Manual Testing Checklist](#manual-testing-checklist)
4. [Feature-Specific Testing](#feature-specific-testing)
5. [Browser Compatibility Testing](#browser-compatibility-testing)
6. [Performance Testing](#performance-testing)
7. [Build & Production Testing](#build--production-testing)
8. [Common Issues & Troubleshooting](#common-issues--troubleshooting)

---

## Prerequisites

Before testing, ensure you have the following installed and configured:

- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager
- **Backend API** running (if testing API integration)
- Modern web browser (Chrome, Firefox, Edge, Safari)

### Environment Setup

1. Navigate to the frontend directory:
```bash
cd e:\Pastebi-Lite_App\frontend
```

2. Verify environment variables are configured:
```bash
# Check if .env file exists
type .env
```

3. Install dependencies (if not already done):
```bash
npm install
```

---

## Development Server Testing

### Step 1: Start the Development Server

```bash
npm run dev
```

**Expected Output:**
```
VITE v7.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
➜  press h + enter to show help
```

### Step 2: Access the Application

1. Open your browser and navigate to `http://localhost:5173/`
2. The app should load without errors
3. Check the browser console (F12) for any JavaScript errors

### Step 3: Hot Module Replacement (HMR) Testing

1. Open any component file (e.g., `src/App.tsx`)
2. Make a small change (e.g., modify text)
3. Save the file
4. **Verify:** Browser should auto-refresh showing changes instantly

---

## Manual Testing Checklist

### ✅ Visual & Layout Testing

- [ ] **Responsive Design**
  - Test on mobile view (375px width)
  - Test on tablet view (768px width)
  - Test on desktop view (1920px width)
  - Use browser DevTools (F12) → Device Toolbar (Ctrl+Shift+M)

- [ ] **CSS & Styling**
  - All styles load correctly
  - Tailwind CSS classes are applied
  - Dark mode toggle works (if applicable)
  - Hover effects and animations work smoothly
  - No console warnings about missing CSS

- [ ] **Typography & Icons**
  - Fonts render correctly
  - Icons display properly
  - Text is readable and properly aligned

### ✅ Component Testing

Test each major component individually:

#### Navigation/Header
- [ ] Logo displays correctly
- [ ] Navigation links are clickable
- [ ] Mobile menu toggle works
- [ ] Active route is highlighted

#### Paste Creation Page
- [ ] Text area accepts input
- [ ] Character count updates in real-time
- [ ] Syntax highlighting selector works
- [ ] "Create Paste" button is functional
- [ ] Form validation works
- [ ] Loading states display correctly

#### Paste View Page
- [ ] Paste content displays correctly
- [ ] Syntax highlighting renders properly
- [ ] Copy button works
- [ ] QR code generates correctly
- [ ] Raw view toggle works
- [ ] Share functionality works

---

## Feature-Specific Testing

### 1. Syntax Highlighting (Prism.js)

**Test Steps:**
1. Create a new paste with code
2. Select a language (e.g., JavaScript, Python)
3. Save the paste
4. View the paste

**Verify:**
- [ ] Code is properly highlighted
- [ ] Colors match the selected theme
- [ ] Line numbers appear (if enabled)
- [ ] All supported languages work

### 2. QR Code Generation

**Test Steps:**
1. Create and save a paste
2. Navigate to the paste view page
3. Check for QR code element

**Verify:**
- [ ] QR code is visible
- [ ] QR code is scannable (use phone to test)
- [ ] QR code links to the correct paste URL

### 3. Copy to Clipboard

**Test Steps:**
1. View any paste
2. Click the "Copy" button

**Verify:**
- [ ] Content is copied to clipboard
- [ ] Success notification appears
- [ ] Pasted content matches original

### 4. Raw View Toggle

**Test Steps:**
1. View a paste with syntax highlighting
2. Toggle "Raw View" button

**Verify:**
- [ ] Raw view shows plain text
- [ ] Toggle back shows syntax highlighting
- [ ] No data loss during toggle

### 5. API Integration

**Test Steps:**
1. Ensure backend is running
2. Create a new paste
3. Submit the form

**Verify:**
- [ ] Request is sent to backend
- [ ] Loading state shows during request
- [ ] Success response redirects to paste view
- [ ] Error handling works (stop backend to test)
- [ ] Error messages are user-friendly

---

## Browser Compatibility Testing

Test the application in multiple browsers:

### Desktop Browsers
- [ ] **Google Chrome** (latest version)
- [ ] **Mozilla Firefox** (latest version)
- [ ] **Microsoft Edge** (latest version)
- [ ] **Safari** (latest version, if on Mac)

### Mobile Browsers
- [ ] **Chrome Mobile** (Android)
- [ ] **Safari Mobile** (iOS)
- [ ] **Firefox Mobile**

### Testing Checklist for Each Browser
- [ ] Page loads without errors
- [ ] All features work correctly
- [ ] No visual glitches
- [ ] No console errors specific to browser

---

## Performance Testing

### 1. Network Performance

**Using Browser DevTools (F12 → Network Tab):**

- [ ] Check initial load time
  - **Good:** < 3 seconds
  - **Acceptable:** 3-5 seconds
  - **Poor:** > 5 seconds

- [ ] Verify resource sizes:
  - Check bundle size: JavaScript files
  - Check CSS file sizes
  - Check image optimization

### 2. Lighthouse Audit

**Run Lighthouse Test:**
1. Open Chrome DevTools (F12)
2. Go to "Lighthouse" tab
3. Select "Desktop" or "Mobile"
4. Click "Analyze page load"

**Target Scores:**
- [ ] Performance: > 90
- [ ] Accessibility: > 90
- [ ] Best Practices: > 90
- [ ] SEO: > 80

### 3. Memory Leaks

**Test Steps:**
1. Open DevTools → Performance tab
2. Start recording
3. Navigate through the app multiple times
4. Stop recording
5. Check memory usage over time

**Verify:**
- [ ] Memory doesn't continuously increase
- [ ] No memory warnings in console

---

## Build & Production Testing

### Step 1: Create Production Build

```bash
npm run build
```

**Expected Output:**
```
vite v7.x.x building for production...
✓ built in xxx ms
dist/index.html                   x.xx kB
dist/assets/index-xxxxx.css       xx.xx kB │ gzip: xx.xx kB
dist/assets/index-xxxxx.js        xxx.xx kB │ gzip: xx.xx kB
```

**Verify:**
- [ ] Build completes without errors
- [ ] `dist` folder is created
- [ ] All assets are in `dist/assets/`

### Step 2: Preview Production Build

```bash
npm run preview
```

**Expected Output:**
```
➜  Local:   http://localhost:4173/
➜  Network: use --host to expose
```

### Step 3: Test Production Build

1. Open `http://localhost:4173/`
2. Test all features again (use checklist above)
3. Check console for errors

**Verify:**
- [ ] All features work in production mode
- [ ] Assets load correctly
- [ ] No 404 errors for resources
- [ ] CSS is properly minified
- [ ] JavaScript is properly minified

### Step 4: TypeScript Type Checking

```bash
npx tsc --noEmit
```

**Verify:**
- [ ] No TypeScript errors
- [ ] All types are correctly defined

### Step 5: ESLint Code Quality

```bash
npm run lint
```

**Verify:**
- [ ] No linting errors
- [ ] Code follows style guidelines
- [ ] No unused imports/variables

---

## Common Issues & Troubleshooting

### Issue 1: Blank/White Screen

**Possible Causes:**
- JavaScript error on load
- Routing configuration issue
- Missing dependencies

**Debugging Steps:**
1. Open browser console (F12)
2. Check for error messages
3. Verify all dependencies are installed: `npm install`
4. Clear browser cache (Ctrl+Shift+Delete)
5. Check `main.tsx` and `App.tsx` for errors

### Issue 2: Styles Not Loading

**Possible Causes:**
- Tailwind CSS not configured
- PostCSS configuration missing
- CSS import missing

**Debugging Steps:**
1. Verify `tailwind.config.js` exists
2. Check `postcss.config.js` configuration
3. Ensure `index.css` imports Tailwind:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```
4. Restart dev server: `npm run dev`

### Issue 3: API Calls Failing

**Possible Causes:**
- Backend not running
- CORS issues
- Wrong API endpoint

**Debugging Steps:**
1. Verify backend is running:
   ```bash
   # Check if backend is accessible
   curl http://localhost:3000/health
   ```
2. Check `.env` file for correct API URL
3. Open Network tab (F12) and inspect failed requests
4. Verify CORS is enabled on backend

### Issue 4: Hot Module Replacement Not Working

**Possible Causes:**
- File watcher issues
- Editor configuration

**Debugging Steps:**
1. Restart dev server
2. Check `vite.config.ts` configuration
3. Try hard refresh: Ctrl+Shift+R
4. Check if file is being saved properly

### Issue 5: TypeScript Errors

**Debugging Steps:**
1. Run type check: `npx tsc --noEmit`
2. Check `tsconfig.json` configuration
3. Verify type definitions are installed: `npm install --save-dev @types/react @types/react-dom`
4. Restart VSCode or your IDE

---

## Testing Best Practices

### 1. Test in Clean Environment
- Use incognito/private browsing mode
- Clear browser cache regularly
- Test with browser extensions disabled

### 2. Document Issues
- Take screenshots of bugs
- Note browser version and OS
- Record steps to reproduce

### 3. Test Edge Cases
- Empty form submissions
- Very long paste content
- Special characters and emojis
- Network offline scenarios

### 4. User Experience Testing
- Test keyboard navigation (Tab key)
- Test screen reader compatibility
- Test with slow network (DevTools → Network → Throttling)

---

## Quick Test Commands Reference

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint

# Type check
npx tsc --noEmit

# Install dependencies
npm install

# Clear cache and reinstall
rm -rf node_modules package-lock.json && npm install
```

---

## Summary Checklist

Before considering testing complete, verify:

- [x] Development server runs without errors
- [x] All pages load correctly
- [x] All features work as expected
- [x] Responsive design works on all screen sizes
- [x] API integration functions properly
- [x] Production build succeeds
- [x] No console errors or warnings
- [x] Browser compatibility verified
- [x] Performance metrics are acceptable
- [x] TypeScript and ESLint pass

---

## Additional Resources

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Chrome DevTools Documentation](https://developer.chrome.com/docs/devtools/)

---

**Happy Testing! 🚀**
