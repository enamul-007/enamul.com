# 🚀 Quick Setup Guide

## Prerequisites
- Node.js 18.0 or higher installed
- npm or yarn package manager
- Modern web browser (Chrome recommended)
- Code editor (VS Code recommended)

## Step-by-Step Setup

### 1. Extract and Navigate
```bash
# Extract the ZIP file to your desired location
# Open terminal/command prompt and navigate to the folder
cd cosmic-portfolio
```

### 2. Install Dependencies
```bash
# This will install all required packages (Next.js, Framer Motion, Three.js, etc.)
npm install

# Or if you prefer yarn
yarn install
```

### 3. Start Development Server
```bash
npm run dev

# Or with yarn
yarn dev
```

### 4. View in Browser
Open your browser and go to: **http://localhost:3000**

You should see your cosmic portfolio website!

## 🎨 Quick Customization

### Replace Your Information

#### 1. Hero Section
File: `components/Hero.jsx`
- Line 45: Change your name
- Line 60: Update description
- Line 106: Replace profile image

#### 2. About Section
File: `components/About.jsx`
- Line 89: Update your name
- Line 90-100: Modify introduction text
- Line 108-140: Update timeline entries

#### 3. Contact Information
File: `components/Contact.jsx`
- Line 11-35: Replace all contact details
- Line 38-43: Update social media links

### Add Your Profile Image
1. Create folder: `public/images/`
2. Add your image: `public/images/profile.jpg`
3. Update Hero component:
```jsx
// In components/Hero.jsx, replace the emoji with:
<Image
  src="/images/profile.jpg"
  alt="Profile"
  fill
  className="object-cover"
/>
```

### Change Colors
File: `tailwind.config.js`
```javascript
colors: {
  cosmic: {
    black: '#0a0a0a',    // Change background color
    cyan: '#00d4ff',     // Change accent color
    // etc.
  }
}
```

## 📦 Build for Production

```bash
# Build the production version
npm run build

# Start production server
npm start
```

## 🌐 Deploy Online

### Option 1: Vercel (Easiest)
1. Create account at vercel.com
2. Install Vercel CLI: `npm i -g vercel`
3. Run: `vercel`
4. Follow prompts

### Option 2: Netlify
1. Create account at netlify.com
2. Drag and drop the `.next` folder after running `npm run build`

### Option 3: GitHub Pages
1. Push code to GitHub
2. Use Vercel or Netlify GitHub integration

## 🐛 Troubleshooting

### Issue: "Module not found"
**Solution**: Run `npm install` again

### Issue: Port 3000 already in use
**Solution**: Use different port: `npm run dev -- -p 3001`

### Issue: Animations not working
**Solution**: Clear browser cache and hard reload (Ctrl+Shift+R)

### Issue: Three.js not loading
**Solution**: Disable browser extensions and try again

## 💡 Tips

1. **Development Mode**: Use `npm run dev` for hot-reload while editing
2. **Production Mode**: Use `npm run build && npm start` for final version
3. **Performance**: Optimize images before adding to `public/images/`
4. **Testing**: Test on multiple browsers and devices

## 📚 Useful Commands

```bash
# Install dependencies
npm install

# Start development
npm run dev

# Build production
npm run build

# Start production
npm start

# Lint code
npm run lint
```

## 🎯 What's Included

✅ Responsive design for all devices
✅ Custom animated cursor
✅ Three.js universe background
✅ Glassmorphism UI components
✅ Framer Motion animations
✅ SEO optimized
✅ Performance optimized
✅ Accessibility features

## 📞 Need Help?

- Check README.md for detailed documentation
- Review component files for inline comments
- Test each section individually

## 🎉 You're Ready!

Your cosmic portfolio is ready to customize and deploy. Make it yours by:
1. Adding your personal information
2. Uploading your projects
3. Customizing colors and content
4. Deploying to the web

Happy coding! 🚀✨
