# Viralyticx — Image Guide

## Concept
AI Social Scheduling & Growth Engine — builds a weekly content queue, auto-publishes
across platforms, and surfaces growth insights. Visual language: **dark** background with
**amber + coral** glow accents only — no purple or blue anywhere. Abstract calendar,
queue, and chart motifs rendered as glowing flat-vector shapes. No literal brand logos,
no readable text baked into artwork.

## Local Images (generated, compressed, committed to `public/images/`)
| File | Purpose |
|------|---------|
| `images/hero/growth-scheduling-studio.jpg` | Home hero — dark laptop dashboard with glowing amber/coral content calendar and floating AI card |
| `images/features/smart-scheduling.jpg` | Smart Scheduling — glowing calendar grid with lit weekly slots + clock |
| `images/features/auto-publish.jpg` | Auto-Publish — glowing upload cloud branching to platform badges |
| `images/features/growth-insights.jpg` | Growth Insights — glowing upward trend line with rising bars |
| `images/features/cross-post.jpg` | Cross-Post — central sparkle orbited by three platform badges |
| `images/features/content-queue.jpg` | Content Queue — stacked queue of glowing content cards with forward arrow |
| `images/features/best-time-ai.jpg` | Best-Time AI — glowing clock face with sparkle center and signal rings |

All images were generated locally, resized, and compressed to JPEG (30–94 KB range)
before committing — no remote hotlinking in production.

## Palette Discipline
Every generated image uses **only** amber (`#f59e0b`-ish) and coral (`#f75c4c`-ish) tones
against near-black backgrounds. No purple, indigo, or blue hues appear in any hero or
feature artwork, matching the brand's dark amber/coral identity.

## Regeneration Prompts (Midjourney / DALL-E / SDXL)

### Hero
"Dark, moody premium fintech-style UI mockup of an AI social scheduling dashboard on a
laptop screen at a slight angle, dark content calendar grid with glowing amber and coral
post blocks, abstract platform badges, floating glassmorphism AI card with a sparkle icon,
warm dark background, moody studio lighting --ar 16:9. No readable text or logos."

### Feature Cards
1. **Smart Scheduling** — "Glowing calendar grid icon with amber and coral lit squares and
   a clock hand overlay, dark background, flat vector style --ar 4:3. No text."
2. **Auto-Publish** — "Glowing upload cloud with an arrow, dotted lines branching to three
   abstract platform badges, amber and coral gradient, dark background --ar 4:3. No text."
3. **Growth Insights** — "Glowing upward trending line chart with rising bar chart bars,
   amber and coral gradient, dark background, flat vector style --ar 4:3. No text."
4. **Cross-Post** — "Central glowing coral sparkle orbited by three abstract platform
   badges connected by thin amber lines, dark background --ar 4:3. No text."
5. **Content Queue** — "Glowing calendar feeding into a stacked queue of content cards
   with a forward arrow, amber and coral gradient, dark background --ar 4:3. No text."
6. **Best-Time AI** — "Glowing clock face with a sparkle star center and radiating signal
   rings, amber and coral gradient, dark background --ar 4:3. No text."

## Testimonial & Team Avatars
DiceBear "notionists" style (clean professional line-art), seeded by name:
```
https://api.dicebear.com/7.x/notionists/svg?seed={FullName}
```

## Notes
- No text sentences or marketing copy are baked into any generated artwork.
- Strictly no purple/blue accents — amber and coral only, per brand spec.
- Feature and hero images live under `public/images/` — run
  `node scripts/check-images.mjs` to verify all required local images are present before
  deploying.
