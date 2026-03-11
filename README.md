# Birthday & Proposal — Ishaaaa ❤️

A cinematic romantic proposal and birthday surprise for **Ishaaaa**, built with React and a premium, Apple-style UI.

## Tech stack

- **React** + **Vite**
- **Tailwind CSS** — utility-first styling, glassmorphism, gradients
- **Framer Motion** — section and micro-animations
- **GSAP** + **ScrollTrigger** — scroll-based reveals
- **Lenis** — smooth scrolling
- **React Icons** — UI icons
- **canvas-confetti** — celebration effects

## Run locally

```bash
npm install
npm run dev
```

Open **http://localhost:5173**

## Build

```bash
npm run build
npm run preview
```

## Structure

```
src/
├── components/
│   ├── Hero.jsx        # Fullscreen landing, "Open Your Surprise"
│   ├── Intro.jsx       # Scrolling quote
│   ├── Memories.jsx    # Memory cards
│   ├── Gallery.jsx     # Photo grid + lightbox
│   ├── Reasons.jsx     # "Reasons I like you" cards
│   ├── LoveLetter.jsx  # Typewriter letter
│   ├── Proposal.jsx    # "Will you stay forever?" + Yes/Always
│   ├── Footer.jsx      # Made with ❤️ by Suryakanta
│   ├── HeartCursor.jsx # Heart trail on mouse move
│   ├── MusicToggle.jsx # Background music on/off
│   └── index.js
├── App.jsx
├── main.jsx
└── index.css
```

## Features

- **Landing**: “Happy Birthday Ishaaaa ❤️” + “Open Your Surprise” → reveals rest of site and smooth-scrolls to intro
- **Intro**: GSAP-reveal quote: “Sometimes one person enters your life…”
- **Memories**: Glassmorphism cards with hover
- **Gallery**: Grid with hover zoom; click opens lightbox (replace images in `Gallery.jsx`)
- **Reasons**: Animated list of reasons with heart icons
- **Love letter**: Typewriter effect for the letter to Ishaaaa
- **Proposal**: “Will you stay in my life forever?” with **Yes ❤️** and **Always ❤️** → confetti + hearts + “You just made me the happiest person alive”
- **Footer**: “Made with ❤️ by Suryakanta”
- **Heart cursor**: Trail of hearts on mouse move (desktop)
- **Music**: Bottom-right toggle; set `MUSIC_URL` in `MusicToggle.jsx` to your track

## Customization

- **Photos**: In `Gallery.jsx`, replace the `placeholderImages` array with your image URLs or local paths.
- **Music**: In `MusicToggle.jsx`, set `MUSIC_URL` to a direct MP3 URL (e.g. from your public folder or a CDN).
- **Memories / Reasons**: Edit the arrays in `Memories.jsx` and `Reasons.jsx`.
- **Letter**: Edit the `fullText` string in `LoveLetter.jsx`.

Made with ❤️ by Suryakanta
