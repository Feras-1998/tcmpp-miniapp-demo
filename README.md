# Mini Shop: a TypeScript demo miniapp for TCSAS (formerly TCMPP)

A small shop that shows the basics of a Tencent Cloud miniapp, written in TypeScript:
tab bar and page navigation, custom components, calls to an external REST API,
shared state, and the app and page lifecycles.

The backend is [DummyJSON](https://dummyjson.com/docs), a free fake REST API, so there is no server to run.

## Run it

1. Open **TCSAS-devTools** and import this folder (Projects → Import).
2. Press **Compile** (Ctrl+B). The compiled `.js` files are already here, so it runs right away.
3. To log in, use the DummyJSON demo account. It is filled in for you: `emilys` / `emilyspass`.

## Working in TypeScript

Edit the `.ts` files only. TypeScript compiles each one to a `.js` file next to it, and the IDE runs the `.js`.
Never edit a generated `.js` file: the next build overwrites it.

```bash
npm install        # once: installs TypeScript and the mini program typings (needs Node.js 18+)
npm run watch      # leave running while you work: recompiles every .ts file you save
npm run build      # compile once
npm run typecheck  # check types without writing files
```

With `npm run watch` running, save a `.ts` file and the IDE picks up the new `.js` and recompiles.

## Where each concept lives

| Concept | Files |
| --- | --- |
| App lifecycle and `globalData` | `app.ts` |
| Page lifecycle (every hook, logged on screen) | `pages/basics/basics.ts` |
| Rendering: `{{ }}` binding, `setData`, `wx:if`, `hidden`, `wx:for`, events | `pages/basics/`, `pages/index/index.wxml` |
| Tab bar and its badge | `app.json` (`tabBar`), `utils/tabbar.ts` |
| `navigateTo` with URL parameters | `pages/index/index.ts` → `pages/detail/detail.ts` |
| Sending a result back (`EventChannel`) | `pages/index/index.ts` → `pages/categories/categories.ts` |
| `redirectTo`, `navigateBack`, `switchTab`, `reLaunch` | `pages/basics/`, `pages/detail/`, `pages/profile/` |
| Custom components: properties, events, slot | `components/` |
| External API calls (`wx.request`) | `utils/request.ts`, `services/` |
| Shared state, persisted to local storage | `store/` |
| Super-app host bridge (`wx.invokeNativePlugin`) | `services/host.ts`, Profile tab |
| Global types (`IAppOption`, TCSAS-only APIs) | `typings/index.d.ts` |

## Folder layout

```
app.ts / app.json / app.wxss   App entry, global config (pages, window, tabBar), global styles
config.ts                      API base URL, page size, demo account
pages/                         index (Home tab), cart (tab), profile (tab), detail, categories, login, basics
components/                    product-card, quantity-stepper, empty-state, load-more
services/                      One function per API endpoint, plus response types
store/                         Shared state: store, actions, selectors, connect() for pages
utils/                         request wrapper, formatting, tab badge, lifecycle log, toasts
typings/                       Global TypeScript declarations
assets/tabbar/                 Tab bar icons (81 × 81 PNG)
```

## Before running on a real device

- Add `https://dummyjson.com` to the miniapp's request domain allow-list in the TCSAS console.
  `urlCheck: false` in `project.config.json` only turns that check off inside DevTools.
- Put your miniapp's real AppID in `project.config.json`.

## Your earlier files

The starter files you had before this demo are in `_backup/starter/`. They are not part of the build or the upload.
Delete that folder when you no longer need it.
