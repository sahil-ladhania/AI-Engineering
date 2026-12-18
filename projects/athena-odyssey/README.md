# Athena × The5ers — The Trading Odyssey

Event site for Athena, Finovate's student prop-trading championship (Round 2 with The5ers).
Built from the "Athena × The5ers — The Trading Odyssey" design canvas (Home + Registration).

## Frontend (`frontend/athena-client`)

Vite + React 19 + TypeScript + Tailwind v4 + react-router, same setup as `synapse-client`.

```bash
cd frontend/athena-client
npm install
npm run dev
```

| Route | Page |
| --- | --- |
| `/` | Home: hero, partners, format chart, schedule, glossary, prizes, venue, FAQ |
| `/register` | 4-step registration (entry → traders → oath → review) with a live Odyssey Pass |

### Where things live

| Path | What |
| --- | --- |
| `src/index.css` | Design tokens (dark/light via `data-theme`), Tailwind `@theme` mapping, glass buttons, animations |
| `src/data/event.ts` | Event config (scope, Instagram handle), Athena's lines, glossary, FAQs |
| `src/lib/athena.ts` | Ask Athena knowledge base and word-timing for her speech |
| `src/lib/registration.ts` | Registration form state and validation rules |
| `src/hooks/useAthena.ts` | Guide bubble + Ask Athena state |
| `src/hooks/useRunChart.ts` | The interactive Format chart (playback, scrub, hover tooltips) |
| `src/components/home`, `src/components/register` | Page sections |

### Not wired yet (placeholders kept from the design)

- Registration endpoint and payment link: see `INTEGRATION POINT` in `src/pages/RegisterPage.tsx`
- Finovate Instagram handle: `EVENT_CONFIG.instagram` in `src/data/event.ts`
- Event dates, contact details, rulebook / T&C links: bracketed `[...]` text in the sections

### Athena

The design animates a 3D Athena model (three.js). This build uses the design's own poster mode:
the poster lands in the hero with the beam/shockwave effect, Athena docks bottom-right as an avatar,
and her bubble speaks per section. The 3D model file was not available to export.
