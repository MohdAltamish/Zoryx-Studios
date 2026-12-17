# SPEC — Zoryx Studios Website Intro (Exioraa System Palette & 1-of-1 `intro.mov`)

GOAL:    Viewer feels crisp, editorial confidence as Zoryx Studios' craft pillars morph seamlessly into the Exioraa-system Hero stage.
OUTPUT:  HyperFrames, 1920 x 1080, 60 fps
TIME:    9.00 s x 60 fps = 540 frames
LOOK:    ground #0B0B0B (deep obsidian) with centered crimson ambient glow (rgba(214,40,47,0.16)) and 1.5% subtle grain;
         surfaces #181818 (pill navbar), #222222 (secondary CTA), #2C2C2C (1px outlines);
         ink #FFFFFF (primary), #CFCFCF (secondary), #9B9B9B (muted);
         accent #D6282F (Exioraa crimson) on square word periods, icon accents, emblem orbit/Z, active nav item, primary CTA, and 3D particle sphere;
         display & body font Geist (400/500/600, -0.04em display tracking); metadata font Geist Mono (400/500, +0.22em tracking).
OBJECTS:
  1. Five 108x108 px SVG line-art icons (#FFFFFF primary strokes + #D6282F accent strokes).
  2. Zoryx vector emblem (#D6282F orbit & Z + #FFFFFF 4-pointed star) + "ZORYX | STUDIOS" lockup.
  3. Floating pill navbar (#181818, 1px #2C2C2C border, radius 9999px).
  4. Hero 3D particle sphere (1,550 deterministic Fibonacci dots in #D6282F & #FFFFFF) + faint orbital arcs.
MOTION:  enter expo.out; word-swap stagger power3.out / power3.in (0.24s, 0.018s char stagger);
         dissolve blur(0->14px) 0.28s power2.in; logo-to-nav flight 0.58s power3.inOut; sphere orbit linear.
SHOTS:
  - 0.00s-3.35s: Preloader swaps (brands. -> websites. -> stores. -> campaigns. -> growth.) with #D6282F square periods.
  - 3.35s-3.63s: Stack blur-dissolves out (14 px).
  - 3.60s-4.62s: Zoryx emblem + "ZORYX | STUDIOS" lockup reveals centered.
  - 4.63s-5.22s: Curtain fades; logo glides up-left (scale 0.46) into pill navbar; Geist hero headline, CTAs & 3D crimson sphere settle.
  - 5.22s-9.00s: Ambient 3D crimson/white sphere & orbital rotation hold.
BANNED:  champagne gold, serif headings, neon/purple gradients, unseeded Math.random(), // separators.
QA:      Verify t=0.40s, 1.05s, 2.35s, 4.35s, 4.90s, 6.80s, 8.75s.
