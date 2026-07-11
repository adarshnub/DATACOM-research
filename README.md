# Datacom Next.js 3D Rebuild

Premium Next.js rebuild for Datacom's public marketing and catalog website, with a client-only React Three Fiber 3D experience, typed local content, SEO metadata, and a contact API stub ready for provider integration.

## Commands

```bash
npm install
npm run dev
npm run build
npm run typecheck
```

## Contact API

`POST /api/contact` validates lead fields and returns a queued response. Set these optional environment variables when wiring a real provider:

- `CONTACT_PROVIDER`
- `CONTACT_TO`
- `CONTACT_FROM`

## 3D Asset Path

The current build uses procedural product-inspired WebGL models so the site is functional without external GLB files. Replace model groups in `src/components/three/DatacomScene.tsx` with optimized GLB assets when approved product-inspired models are available.
