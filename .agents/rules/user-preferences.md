# User Design & Architecture Preferences

Always adhere strictly to these visual design and architectural rules for all web application projects built for this user:

## 1. Canvas & Color Palette (Clean Light Vercel/Stripe Style)
- **Background Canvas**: Pure crisp white `#FFFFFF` with subtle `#FAFAFA` section contrast and soft `1px` borders (`#E4E4E7`).
- **Typography Ink**: Deep obsidian text `#09090B` with high contrast (`Plus Jakarta Sans` or `Inter`).
- **No Heavy Dark Blobs or Neon Gradients**: Avoid loud multi-color rainbow gradients (`from-emerald-400 via-cyan-300 to-violet-300`), green outline glows, or cheap AI HUD dark templates.

## 2. Hero Headlines & Typography
- **Crisp Static Typography**: Main headlines (e.g., *"Teach what you know. Learn what you don't."*) must remain **crisp, clean, static HTML text** (`font-extrabold text-zinc-900 leading-[1.08]`).
- **No Text Warp Shaders**: Do NOT warp or distort main reading text with WebGL canvas shaders.

## 3. Buttons & Navigation UI
- **Solid Understated CTAs**: Use clean solid black pill buttons (`bg-zinc-900 text-white rounded-full font-semibold hover:bg-black`) or clean white buttons with subtle borders.
- **Natural Nav Links**: Use clean sans-serif navigation links (`text-zinc-600 hover:text-zinc-900 font-medium`). Avoid crammed uppercase monospace text in main navbar navigation.

## 4. Animation & Interactive Components
- **Tasteful Micro-Animations**: Use smooth Motion stagger reveals (`opacity: 0 ➔ 1`, `y: 15px ➔ 0`), spring hover lifts, and active press scale feedback.
- **Dedicated 3D Feature Components**: Integrate high-end React Bits components (such as `<OptionWheel />` for category wheels and `<DriftWall />` for 3D showcase walls) in dedicated, spacious sections.
