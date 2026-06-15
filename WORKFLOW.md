# QuickPage Studio — Code Workflow

## Branch Strategy
- `main` — production-ready code (deployed live)
- Feature branches (`feat/description`) — for new work

## Delivery Process
1. Work in feature branches
2. Push code, create PRs
3. Lead reviews and merges

## Deployment
- Studio website + client sites deployed via Cloudflare Pages
- Build command: `npm run build`
- Output directory: `dist`
