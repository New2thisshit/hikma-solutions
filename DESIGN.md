# Day and night

The design behind hikmasolutions.co.za (December 2026).

## The idea

**By day I build it. By night I break in.** The company does two things, so the site has two lights. Building
pages sit under a daytime sky and security pages under a night one.

Between them hangs a brass astrolabe. *Hikma* means wisdom, and the astrolabe was the pocket computer of its day:
loose layers on one pin, each with its own job. Scrolling the home page takes it apart, which is what a security
test does to software.

It is accurate. The plate is laid out for Durban (29.86° S), the pointers sit at the positions of real stars, and
the star map opens turned to the sky over Durban at that moment. See `src/lib/sky.ts`.

## Rules

- A section picks its light with `data-tone="day | paper | night"`. Components only use `--fg`, `--bg`,
  `--fg-soft`, `--line`, `--raised` and `--link`, so they work in any of the three.
- Red (`--red`) is for the one main action, the astrolabe's pointer and ticks. Not for decoration.
- Type: Ysabeau for headings, Instrument Sans for text, Reem Kufi for the Arabic name. All self-hosted in
  `src/fonts` under the OFL.
- Voice: first person, no personal name, short sentences, everyday words. Say what happens, not how great it is.
- Only facts that can be checked. No testimonials, client counts or awards that don't exist.

## The astrolabe

- `src/lib/astrolabe.ts` builds it from code with three.js. There is no model file.
- `src/components/stage.tsx` runs it on the home page. three.js loads after the page, only there.
- `public/art/*.webp` are stills of the same model. They show first, and stay if WebGL is missing or the visitor
  has asked for reduced motion. The 3D view measures the still's box, so move the still in CSS and both move.

## Where to edit content

- Prices, offers and work: `src/lib/site.ts`
- Research and case studies: `src/lib/research.ts` (add a case study only when the program's disclosure rules allow it)
- Sample security report: `src/components/sample-report.tsx`
- The shop visitors can break into: `src/components/break-in.tsx`
- CIPC registration number: `registrationNumber` in `src/lib/site.ts`

## Addresses other things depend on

- `/beat-bus/privacy` is linked from the Google Play listing for Beat Bus.
- `/app-ads.txt` is read by AdMob.
- `/.well-known/security.txt`: renew `Expires` before 2027-11-26.
