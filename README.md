# Cinematic Ethereal 3D Parallax Website

An immersive, high-performance interactive parallax landing page built using **React**, **TypeScript**, **Vite**, and **Tailwind CSS**. The website features a beautifully coordinated two-scene scroll-driven story, smooth mouse parallax dampening, dynamic cloud and starry portal backgrounds, and a mathematically projected circular card slider.

---

## 🌟 Key Features

### 🎬 Two-Scene Parallax Architecture
- **Lock-in Viewport**: Anchored inside a sticky 100vh stage driven by standard browser scrolling across a 480vh viewport height.
- **Smooth Fades**: The Scene 1 UI and headings fade away gracefully during the first 22% of scrolling, clearing the frame for the transition.
- **Portal Scaling**: The central portal scales up dynamically by **7.5x** and fades out between 65% and 85% scroll progress, transporting the user through the archway.
- **Scene 2 Reveal**: The Scene 2 headings and arc slider sweep into position with elegant opacities rising between 68% and 84% scroll progress.

### 🍃 Symmetrical Tree Curtain Framing
- **Mount Entrance Animation**: Framing left and right tree curtains slide open outwards on load using a 1.8s cubic-bezier curve transition.
- **Instant Parallax Track**: Instantly transitions to smooth, manual mouse-coordinates and scroll-offset tracking once the entrance finishes.
- **Perfect Alignment**: Symmetrical tree trunk alignment (left tree shifted to `-8%` and right tree to `15%`) keeps the purple-toned woodland scenery visible and correctly aligned at the far corners of any screen resolution.

### ⚡ High-Performance Interpolation Loops
- **Direct DOM Manipulation**: Bypasses React's reconciliation overhead by updating element transform matrices directly on DOM element refs.
- **Interpolated Mouse Motion**: A continuous `requestAnimationFrame` loop dampens raw mouse movement at an interpolation speed of `0.07` using linear interpolation (`lerp`), creating an elegant, delayed gliding parallax effect.

### 📐 Mathematical Arc Card Slider
- **Dynamic Circle Projections**: Arranges 9 customized cards along the circumference of a giant circular path.
- **Scroll Sweep**: Transforms the card list dynamically as you scroll, utilizing exact trigonometric coordinates `(x, y)` and rotation angles:
  ```typescript
  const baseDeg = (i - centerIndex) * cardSpacingDeg;
  const deg = baseDeg - rotationOffset + (centerIndex * cardSpacingDeg);
  const rad = (deg * Math.PI) / 180;
  const x = Math.sin(rad) * arcRadius;
  const y = arcRadius - Math.cos(rad) * arcRadius;
  ```
- **Aesthetic Cards**: Stylized with unique indices, custom headings, pastel backgrounds, and drop shadows.

### 📱 Responsive Layouts
- **Mobile Viewports**: Optimized layouts featuring a single responsive reel card, hidden desktop cues, and inline SVG central `StarLogo` navigation.
- **Tablet Viewports**: Coordinated horizontally arrayed card decks with backdrop blur glassmorphic overlays.
- **Desktop Viewports**: Large-screen blocks including a bold drop-shadow heading and custom scroll chevron controls.

---

## 🛠️ Tech Stack
- **Core**: React 19, TypeScript, HTML5
- **Styling**: Tailwind CSS v3, PostCSS, CSS3
- **Build System**: Vite v8
- **Icons**: Lucide React

---

## 🚀 Getting Started

### 1. Installation
Clone the repository and install the dependencies:
```bash
git clone https://github.com/Menuka-Irindu/Cinematic-Ethereal-3D-Website.git
cd Cinematic-Ethereal-3D-Website
npm install
```

### 2. Development
Run the local Vite development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build
Compile the project for production:
```bash
npm run build
```
The compiled output will be generated inside the `dist` directory.
