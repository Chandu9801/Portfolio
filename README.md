# Chandan Kumbhakar — Developer Portfolio

A modern, high-performance developer portfolio engineered for **Chandan Kumbhakar** (B.Tech CSE student specializing in Backend Web Development, REST APIs, and Applied AI/ML).

## 🚀 Tech Stack

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS (Custom Cyber Dark theme, Glow Shadows, Glassmorphism)
- **Animations**: Framer Motion (Page entrance, Staggered reveals, Floating elements)
- **3D Hero Visual**: Three.js WebGL wireframe geometry
- **Particle System**: 2D Ambient Starfield + Floating Parallax Squares Canvas
- **Icons**: Lucide React
- **Confetti**: Canvas Confetti

---

## 🛠️ Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## 🌐 Deployment Guides

### Option 1: Vercel (Recommended - Zero Config)
1. Push this project to GitHub.
2. Import the repository on [Vercel](https://vercel.com).
3. Framework Preset: **Vite**.
4. Click **Deploy**. Done!

### Option 2: Netlify
1. Connect your GitHub repository on [Netlify](https://netlify.com).
2. Build command: `npm run build`
3. Publish directory: `dist`
4. (The included `netlify.toml` handles all SPA routing).

### Option 3: GitHub Pages
1. Push to your GitHub repo's `main` branch.
2. Go to **Settings > Pages > Build and deployment > Source**, select **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` will automatically build and deploy the site!
