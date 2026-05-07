
# Cinematic Birthday Web App for Rohini 💖

A premium, GSAP-animated, page-based birthday experience with a dreamy pink aesthetic, continuous magical effects, music, and an emotional teddy-bouquet finale.

## Tech & Setup
- TanStack Start (existing) + Tailwind v4
- GSAP for cinematic timelines (countdown, fireworks, teddy run, page transitions)
- Framer Motion already implicit via shadcn — but all custom animation will use GSAP per your choice
- `canvas-confetti` for confetti/poppers
- Web Audio for SFX, single `<audio>` element for background music persisted across routes

## Design System
- Palette in `src/styles.css` (oklch): soft pink, rose, light purple, white glow, pastel cream
- Glassmorphism cards, glowing borders, rounded-3xl, soft shadows
- Display font: "Cormorant Garamond" / "Playfair"; Body: "Quicksand"; Handwriting (letter): "Caveat"

## Global Layer (every page)
- `<MagicalBackground/>` — animated pink/lavender gradient
- `<Butterflies/>` — ~8 SVG butterflies floating with GSAP
- `<Particles/>` — glowing dust + floating hearts
- `<MusicPlayer/>` — persistent audio in `__root.tsx`, mute toggle, starts after fireworks
- `<PageTransition/>` — fade + soft scale wrap around `<Outlet/>`

## Routes (full-screen pages, cinematic transitions)
```
src/routes/
  __root.tsx            global bg, butterflies, music
  index.tsx             /            Dark intro + 3-2-1 countdown
  fireworks.tsx         /fireworks   Rockets + "Happy Birthday Rohini 💖"
  wish.tsx              /wish        Profile photo + heartfelt line
  cake.tsx              /cake        Tap-to-blow candles + poppers
  gift.tsx              /gift        Glowing gift box opens → memories
  memory/video.tsx      /memory/video    Book-style video card + download
  memory/letter.tsx     /memory/letter   Envelope opens, handwritten letter
  memory/photo.tsx      /memory/photo    Glowing framed photo + download
  surprise.tsx          /surprise    "One More Surprise" shaking gift
  teddy.tsx             /teddy       White teddy runs in with bouquet
  finale.tsx            /finale      Heart explosion, hug, thank-you
```
Each route has its own `head()` meta. Continue button on every page advances the flow.

## Page-by-Page Animations (GSAP)
1. **Intro**: black → particles fade in → glowing 3,2,1 with shake + bass thump + particle burst → route push
2. **Fireworks**: rocket trails up canvas, burst into confetti; reveal text scales in with shimmer; music starts here
3. **Wish**: circular glowing photo, floating hearts orbit, soft zoom-in
4. **Cake**: SVG cake, flickering candle flames; tap → flames blow + smoke + confetti + sound → auto-route to /gift
5. **Gift**: bouncing box, ribbon wiggle; click → lid flies, golden light beam, route to /memory/video
6. **Memory video**: book opens (rotateY), video player, paragraph, Download button (`<a download>`)
7. **Memory letter**: envelope flap rotates open, paper slides up with handwriting font; paper-rustle sfx
8. **Memory photo**: framed photo glows, sparkle shine sweep, Download button
9. **Surprise**: gift box shakes (gsap timeline), gold glow leaks; click → /teddy
10. **Teddy**: dreamy pink scene; teddy SVG starts tiny in BG, scales + translates forward with bounce; bouquet stretches forward; hearts burst; "These flowers are for you 🌹" + Accept button
11. **Finale**: heart explosion, teddy hug pose, soft thank-you message

## Media Slots (clearly editable)
- `src/assets/media/song.mp3`
- `src/assets/media/profile.jpg`
- `src/assets/media/memory-video.mp4`
- `src/assets/media/memory-photo.jpg`
- `src/assets/media/sfx/{countdown,firework,gift,sparkle,paper,teddy-step,popper}.mp3`
- `src/content/letter.ts` — letter text (heartfelt placeholder)
- `src/content/config.ts` — name="Rohini", wish lines

After scaffolding I'll prompt you to upload your photo/video/song; you can drop them into `src/assets/media/` (filenames are pre-wired).

## Sound
- Background music autoplays after fireworks (browsers require user gesture; the countdown tap/click satisfies it)
- SFX preloaded; mute button top-right always visible

## Downloads
- Native `<a href="..." download>` for video and photo — works on desktop & mobile

## Mobile
- Mobile-first layout, touch targets ≥44px, viewport set to mobile preview while building

## Out of Scope
- No backend / Cloud needed (pure frontend experience)
- No accounts, no DB

After you approve, I'll build the scaffold, then you can upload her photo, video, and song into `src/assets/media/` to replace the placeholders.
