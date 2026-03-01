# 🚀 Pitta Sri Charan — AI/ML Portfolio

> **IIT Madras i-Summit 2026 Startup Competition Winner** | ElderAI Swarm Founder

A dark, futuristic, AI-themed developer portfolio built with React, Three.js, and Framer Motion. Features a 3D neural network hero, hexagonal skill grid, interactive project cards, glowing timeline, magnetic cursor, and a cinematic loading screen.

**Live:** Deployed on [Kuberns AI](https://kuberns.com) ☁️

---

## ✨ Highlights

- 🏆 IIT Madras i-Summit 2026 Winner
- 🚀 StartupVisors Virtual Incubation
- 💼 Top Performer at Kuberns AI Hackathon
- 🤖 ElderAI Swarm — Multi-Agent AI for Elderly Care

---

## 🛠️ Tech Stack

| Layer        | Technologies                                          |
| ------------ | ----------------------------------------------------- |
| **Frontend** | React 18, TypeScript, Vite 7                          |
| **Styling**  | Tailwind CSS v3, Framer Motion                        |
| **3D**       | Three.js, React Three Fiber, Drei                     |
| **Icons**    | Lucide React                                          |
| **Email**    | EmailJS                                               |
| **Deploy**   | Docker, Nginx, Kuberns AI                             |

---

## 📦 Local Setup

```bash
# 1. Clone the repo
git clone https://github.com/Sri-Charan-3-1-6/sri-charan-portfolio.git
cd sri-charan-portfolio

# 2. Install dependencies
npm install --legacy-peer-deps

# 3. Start dev server
npm run dev
# → http://localhost:3000
```

### Environment Variables (optional)

Create a `.env` file in the project root:

```env
VITE_EMAILJS_KEY=your_emailjs_public_key
```

---

## 🐳 Docker

```bash
# Build and run with Docker Compose
docker-compose up --build

# → http://localhost:3000
```

Or manually:

```bash
docker build -t sri-charan-portfolio .
docker run -p 3000:80 sri-charan-portfolio
```

---

## ☁️ Kuberns Deployment

1. Push this repo to GitHub
2. Go to [kuberns.com](https://kuberns.com) → Dashboard
3. **New Project** → Connect your GitHub repo
4. Select **Dockerfile** as the build method
5. Set port to **80**
6. Click **Deploy** 🚀

The platform will auto-build the Docker image and deploy it to a live URL.

---

## 📸 Screenshots

<!-- Add screenshots here -->

| Loading Screen | Hero + 3D Neural Network |
| :---: | :---: |
| ![Loading](screenshots/loading.png) | ![Hero](screenshots/hero.png) |

| Projects | Skills Hex Grid |
| :---: | :---: |
| ![Projects](screenshots/projects.png) | ![Skills](screenshots/skills.png) |

---

## 📂 Project Structure

```
src/
├── components/
│   ├── 3d/              # Three.js neural network
│   ├── sections/         # Navbar, Hero, About, Skills, Projects,
│   │                     # Experience, Achievements, Contact, Footer
│   └── ui/               # LoadingScreen, ScrollProgress,
│                         # BackToTop, FloatingResume
├── data/                 # Project data
├── hooks/                # useCountUp
├── index.css             # Tailwind + custom animations
├── App.tsx               # Root layout + magnetic cursor
└── main.tsx              # Entry point
```

---

## 📄 License

© 2026 Pitta Sri Charan. All rights reserved.

---

<p align="center">
  Built with ❤️ and AI — Deployed on <strong>Kuberns AI</strong> ☁️
</p>
