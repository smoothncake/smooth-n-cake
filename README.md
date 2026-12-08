# Smooth 'n Cake

The website for Smooth 'n Cake, a boutique cake bakery. It showcases the bakery's signature cakes and past creations and takes custom-order enquiries through WhatsApp. It is not an online shop.

## Requirements

- Node.js 20.9 or later (developed on 22.x)
- npm

## Setup

```bash
npm install
cp .env.example .env.local   # then set NEXT_PUBLIC_WHATSAPP_NUMBER
npx playwright install chromium webkit   # first time only, for e2e tests
npm run dev
```

## Scripts

| Script                            | Purpose                                        |
| --------------------------------- | ---------------------------------------------- |
| `npm run dev`                     | Start the development server                   |
| `npm run build` / `npm start`     | Build for production, then serve the build     |
| `npm run lint`                    | Run ESLint                                     |
| `npm run typecheck`               | Type-check with TypeScript                     |
| `npm run format` / `format:check` | Format with Prettier, or only check formatting |
| `npm run test:e2e`                | Run the Playwright end-to-end tests            |

## Documentation

- [Project overview](docs/PROJECT_OVERVIEW.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Asset inventory](docs/ASSET_INVENTORY.md)
- [Development workflow](docs/DEVELOPMENT_WORKFLOW.md)
- [CLAUDE.md](CLAUDE.md): the authoritative rules for AI-assisted development
