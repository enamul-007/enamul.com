# 🌌 Cosmic Portfolio Website

A stunning, fully responsive personal portfolio website featuring a cosmic/universe theme with advanced animations, Three.js effects, and glassmorphism design.

## ✨ Features

- **Universe Theme**: Real cosmic background with stars, nebula, and space effects
- **Custom Cursor**: Interactive cursor with particle trail effects
- **Glassmorphism UI**: Modern frosted glass design elements
- **Smooth Animations**: Powered by Framer Motion for buttery-smooth transitions
- **Three.js Integration**: 3D background with parallax effects
- **Typing Animation**: Dynamic hero text with realistic typing effect
- **Responsive Design**: Fully optimized for all devices and screen sizes
- **Galaxy Spinner**: Rotating cosmic rings around profile image
- **Floating Cards**: Interactive service and project cards with hover effects
- **Orbital Skills**: Planet-like skill visualization
- **SEO Optimized**: Meta tags and semantic HTML
- **Performance**: Lazy loading and optimized assets

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, @react-three/fiber, @react-three/drei
- **Fonts**: Google Fonts (Permanent Marker, Rethink Sans)

## 📦 Installation

1. **Extract the ZIP file**

2. **Navigate to the project directory**
   ```bash
   cd cosmic-portfolio
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🛠️ Customization Guide

### 1. Update Personal Information

**Hero Section** (`components/Hero.jsx`):
- Change name and description
- Update typing animation text
- Replace profile image (add your image to `public/images/`)

**About Section** (`components/About.jsx`):
- Update biography text
- Modify timeline entries
- Change expertise list
- Update languages and certifications

**Contact Section** (`components/Contact.jsx`):
- Replace contact information
- Update social media links
- Modify email and phone numbers

### 2. Customize Colors

Edit `tailwind.config.js` to change the cosmic color palette:
```javascript
cosmic: {
  black: '#0a0a0a',    // Main background
  blue: '#1a1a3e',     // Deep space blue
  purple: '#4a148c',   // Cosmic purple
  cyan: '#00d4ff',     // Accent cyan
  violet: '#b388ff',   // Accent violet
}
```

### 3. Update Projects

Edit the `projects` array in `components/Portfolio.jsx`:
```javascript
{
  title: 'Your Project Name',
  category: 'Project Category',
  description: 'Project description',
  tech: ['Tech', 'Stack', 'Used'],
  gradient: 'from-cosmic-cyan to-cosmic-blue'
}
```

### 4. Modify Services

Update services in `components/Services.jsx`:
```javascript
{
  icon: '🎨',
  title: 'Service Name',
  description: 'Service description'
}
```

### 5. Adjust Skills

Edit skills in `components/Skills.jsx`:
```javascript
{ name: 'Skill Name', level: 95 } // level 0-100
```

## 📁 Project Structure

```
cosmic-portfolio/
├── app/
│   ├── layout.jsx         # Root layout
│   ├── page.jsx           # Main page
│   └── globals.css        # Global styles
├── components/
│   ├── About.jsx          # About section
│   ├── Contact.jsx        # Contact section
│   ├── CustomCursor.jsx   # Custom cursor component
│   ├── Footer.jsx         # Footer component
│   ├── Hero.jsx           # Hero section
│   ├── Navbar.jsx         # Navigation bar
│   ├── Portfolio.jsx      # Projects section
│   ├── Services.jsx       # Services section
│   ├── Skills.jsx         # Skills section
│   └── UniverseBackground.jsx # Three.js background
├── public/
│   └── images/            # Static images
├── package.json
├── tailwind.config.js
└── README.md
```

## 🎨 Design Features

### Custom Cursor
- Smooth following animation
- Glowing particle trail
- Reactive to mouse movement

### Universe Background
- 3000+ animated stars
- Nebula cloud effects
- Mouse parallax interaction
- Rotating cosmic elements

### Glassmorphism
- Frosted glass effect
- Backdrop blur
- Subtle borders and shadows

### Animations
- Typing effect in hero
- Floating cards
- Smooth scroll transitions
- Hover effects
- Page load animations

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Import repository in Vercel
3. Deploy automatically

### Deploy to Netlify
1. Push your code to GitHub
2. Connect repository in Netlify
3. Build command: `npm run build`
4. Publish directory: `.next`

## 🎯 Performance Optimization

- ✅ Lazy loading for heavy components
- ✅ Dynamic imports for Three.js
- ✅ Optimized images
- ✅ Minimal dependencies
- ✅ CSS animations over JavaScript when possible
- ✅ Efficient re-renders with React hooks

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🌟 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Support

For issues or questions, please open an issue in the repository.

## 🎉 Credits

- **Design & Development**: MD. Enamul Houque
- **Fonts**: Google Fonts
- **Icons**: Emoji Unicode
- **Animations**: Framer Motion
- **3D Graphics**: Three.js

---

Built with 💜 in the digital universe
