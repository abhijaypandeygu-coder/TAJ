# Incredible India - UI Showcase

Welcome to the **Incredible India** project! This is a premium, highly interactive frontend experience designed to celebrate the beautiful heritage, monuments, and soul of India.

## Features

- **Stunning Vintage Hero Section**: A meticulously crafted landing page featuring deep red bevel text, golden patterns, a beautiful Taj Mahal etching, and elegant typography.
- **Interactive Full-Screen Menu**: A gorgeous off-canvas navigation overlay with smooth sliding animations, matching the vintage-modern aesthetic.
- **Scroll-Triggered Animations**: Smooth staggered fade-up and slide-in animations as you scroll through the Heritage section.
- **Immersive Interactive Gallery**: An accordion-style image reveal in the "Soul of India" section, and an incredible 3D scattered gallery transition in the final section.
- **3D React Carousel Integration**: The "EXPLORE HERITAGE" button links seamlessly into a stunning, interactive 3D monument carousel built with React and Framer Motion.

## Project Structure

This primary directory contains the beautiful Vanilla HTML/CSS/JS landing page:
- `index.html`: The core structure and interactions.
- `style.css`: All the custom styling, media queries, and animations.

Additionally, this repository contains React-based sub-projects:
- `try 2`: Contains the interactive 3D monument carousel (React + Vite).
- `AGRA`: Contains a modern, component-based Tourism Page application (React + Vite).

## How to Run

### Main Landing Page
1. Open a terminal in this root directory (`OPEN_AI`).
2. Run a local development server. If you have Node installed, you can use:
   ```bash
   npx http-server
   ```
3. Open the provided `localhost` link in your browser.

### React Sub-projects (`try 2` & `AGRA`)
To run either of the React projects (e.g., to test the 3D Carousel linkage in `try 2` or the Tourism Page in `AGRA`):
1. Navigate into the respective directory:
   ```bash
   cd "try 2" # or cd AGRA
   ```
2. Install dependencies if you haven't already:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. The React app will typically run on `http://localhost:5173`. Make sure it's running simultaneously if the main landing page links to it.

---
*Built with passion for celebrating India's rich and vibrant culture.*
