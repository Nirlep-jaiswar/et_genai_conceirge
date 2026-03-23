# ET Concierge — Angular 19 Frontend

> Premium AI-powered financial intelligence layer for the Economic Times ecosystem.
> Built with Angular 19 standalone components, signals, and the new `@if`/`@for` control flow.

---

## 🚀 Quick Start

```bash
npm install
ng serve
# Opens at http://localhost:4200
```

## 🏗️ Build for Production

```bash
ng build
# Output in dist/et-concierge/
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── models/
│   │   └── index.ts                  # All TypeScript interfaces
│   ├── services/
│   │   ├── user-profile.service.ts   # User state (signals)
│   │   ├── chat.service.ts           # Chat + AI responses
│   │   ├── portfolio.service.ts      # Portfolio, opportunities, journey
│   │   └── anthropic.service.ts      # Real AI via Anthropic API
│   ├── features/
│   │   ├── header/                   # Sticky header + live ticker
│   │   ├── sidebar/                  # Profile, nav, discovery score
│   │   ├── chat/                     # Main conversation panel
│   │   ├── right-panel/              # Portfolio, opportunities, journey
│   │   └── profiling/                # 5-step onboarding modal
│   ├── app.component.ts              # Root layout
│   ├── app.config.ts                 # Application config
│   └── app.routes.ts                 # Router config
├── styles/
│   └── global.scss                   # Design tokens + base styles
└── index.html
```

---

## 🧩 Angular 19 Features Used

| Feature | Where Used |
|---|---|
| **Standalone Components** | All components — no NgModule |
| **Signals** (`signal`, `computed`) | UserProfileService, ChatService |
| **`@if` / `@for` control flow** | All templates (new built-in syntax) |
| **`inject()`** | All services injected with `inject()` |
| **`provideAnimationsAsync()`** | app.config.ts |

---

## 🤖 Enabling Real AI Responses

By default, the app uses a deterministic response engine in `ChatService`.

To enable live Claude responses:

1. Open `src/app/services/chat.service.ts`
2. Import and inject `AnthropicService`
3. Replace `generateReply()` with a call to `anthropicSvc.getResponse(text, history)`

**Important:** For production, proxy API calls through your own backend  
(never expose your Anthropic API key in the frontend bundle).

---

## 🎨 Design System

All design tokens are CSS variables defined in `src/styles/global.scss`:

```scss
--bg, --bg2, --bg3, --bg4     // Background layers (darkest → mid)
--gold, --gold2, --gold3      // ET brand gold palette
--gold-dim, --gold-dim2       // Gold transparency fills
--text, --text2, --text3      // Text hierarchy
--green, --red, --blue        // Semantic colors
--font-display                // Playfair Display (serif)
--font-body                   // DM Sans (sans-serif)
--font-mono                   // DM Mono (monospace)
```

---

## 📦 Key Dependencies

```json
{
  "@angular/core": "^19.0.0",
  "@angular/animations": "^19.0.0",
  "rxjs": "~7.8.0",
  "zone.js": "~0.15.0"
}
```

No third-party UI libraries — 100% custom components.

---

## 🗺️ All 4 Product Modules Implemented

| Module | Component | Service |
|---|---|---|
| ET Welcome Concierge | `ProfilingModalComponent` | `UserProfileService` |
| Financial Life Navigator | `ChatComponent` | `ChatService` |
| ET Ecosystem Cross-Sell Engine | `RightPanelComponent` | `PortfolioService` |
| ET Services Marketplace Agent | `RightPanelComponent` (Services Hub) | `PortfolioService` |
