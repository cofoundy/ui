# @cofoundy/ui — Component Catalog

**Last updated:** 2026-10-12 · **Storybook:** [ui.cofoundy.dev](https://ui.cofoundy.dev) · **Total exports:** ~108 (`chat-sim` is a separate subpath, not yet in this count — see its section)

> **For agents:** start at the [Intent Map](#intent-map) below — maps "I need X" → component name + import + story URL. If you don't find your need there, fall through to the [Section tables](#chat) (alphabetical) or run `grep '^export' ~/cofoundy/packages/ui/src/index.ts` for the raw export list. Storybook auto-discovery: `curl -sS https://ui.cofoundy.dev/index.json` returns 598 entries (all stories, parseable JSON).

This file is the **primary discovery surface** for `@cofoundy/ui`. It is hand-curated and complements (does NOT replace) `packages/ui/CLAUDE.md` (which covers setup, theming, transport contracts).

---

## Intent Map

Most common needs first. Story URL pattern: `https://ui.cofoundy.dev/?path=/docs/<slug>--docs`.

| Need | Component | Section | Slug |
|---|---|---|---|
| Build an **embedded chat widget** | `ChatWidget` | Chat | `chat-chatwidget-full` |
| Build a **floating chat bubble** | `ChatWidgetFloating`, `FloatingLauncher`, `FloatingWindow` | Chat | `chat-floating-launcher` |
| Render **streaming LLM markdown** (per-char wave) | `StreamingMarkdown` + `useChatStore` | Messaging | `chat-message`, story `streaming-chunky` |
| Decouple network arrival from visual reveal rate | `useStreamingDrip` (hook) | Hooks | (see [Hooks](#hooks)) |
| Custom message bubble rendering | `MessageBubble`, `MessageContent`, `MessageAvatar`, `MessageTimestamp` | Messaging | `messaging-primitives-*` |
| Compose user input (multi-modal, quick actions, toolbar) | `MessageComposer` | Messaging | `messaging-messagecomposer` |
| Inbox-style message list (Cofoundy Tracta) | `InboxMessage`, `InboxMessageList` | Messaging | `messaging-inboxmessage` |
| Show what an AI **tool call** did (name, summary, status, folded input/output) — one or a turn's group | `ToolInvocation`, `ToolInvocationGroup` | Messaging | `messaging-toolinvocation` |
| KPI metric tile (number / duration / percentage + trend) | `StatCard` | Analytics | `analytics-statcard` |
| Inline mini trend line (fits in StatCard / DataTable) | `SparkLine` | Analytics | `analytics-sparkline` |
| Vertical bar chart (CSS-only, animated) | `BarChart` | Analytics | `analytics-barchart` |
| Horizontal segmented bar (e.g. AI vs Agent) | `StackedBar` | Analytics | `analytics-stackedbar` |
| Horizontal bar breakdown (channel mix) | `HorizontalBar` | Analytics | `analytics-horizontalbar` |
| Donut / ring chart (CSAT, resolution rate) | `DonutChart` | Analytics | `analytics-donutchart` |
| Conversion funnel with dropoff indicators | `FunnelChart` | Analytics | `analytics-funnelchart` |
| Day × hour heatmap (peak hours, GitHub-style) | `Heatmap` | Analytics | `analytics-heatmap` |
| Minimal stats table (best-value highlighting) | `DataTable` | Analytics | `analytics-datatable` |
| Ranked list (podium + bars) | `Leaderboard` | Analytics | `analytics-leaderboard` |
| Timeline of recent events | `ActivityFeed` | Analytics | `analytics-activityfeed` |
| Progress bar with label + target | `ProgressBar` | Analytics | `analytics-progressbar` |
| Empty state (centered + CTA) | `EmptyState` | Analytics | `analytics-emptystate` |
| Time range picker (7d / 30d / 90d) | `TimeRangeSelector` | Analytics | `analytics-timerangeselector` |
| Section title + action slot | `AnalyticsSectionHeader` | Analytics | `analytics-analyticssectionheader` |
| Cal.com booking CTA | `CalBookingButton` (canonical) / `CalendlyButton` (legacy alias) | UI | `ui-calbookingbutton` |
| **Cofoundy branding** (logo, footer attribution) | `Logo` (isologo), `LogoHeader` (isologo + wordmark · `layout="horizontal"` default · `"stacked"` apilado oficial), `Wordmark`, `CofoundyBadge` · `variant`: `color` ↔ `*-color` (default) · `mono` ↔ `*-white` · `flat` ↔ `*-pure-white`. Cuál usar: tabla «Qué variante usar» de `handbook/positioning/BRAND/identity.md` §02 (reflejada en la página Docs de Logo y LogoHeader) | UI | use `/branding` skill (it handles these) |
| 404 / not-found page | `NotFound` | UI | `ui-notfound` |
| Sidebar layout system (composable) | `Sidebar*` (Provider / Content / Header / Footer / Menu / ...) | UI | `ui-sidebar` |
| Dialog / modal | `Dialog` (+ `DialogContent`, `DialogTrigger`, ...) | UI | `ui-dialog` |
| Name of the X in `Dialog`/`Sheet` for screen readers, in the page language | `CloseLabelProvider` (app root; default «Close») | UI | `ui-dialog` |
| Confirm + danger-zone | `ConfirmDialog`, `DangerZone`, `DangerZoneItem` | UI | `ui-confirmdialog` |
| Dropdown menu | `DropdownMenu` (+ subcomponents) | UI | `ui-dropdownmenu` |
| Bottom sheet / side sheet | `Sheet` (+ subcomponents) | UI | `ui-sheet` |
| Select / combobox | `Select` (+ subcomponents) | UI | `ui-select` |
| Tabs (travelling two-edge pill) | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` | UI | `ui-tabs` |
| Tooltip | `Tooltip` (+ `TooltipContent`, `TooltipTrigger`, `TooltipProvider`) | UI | `ui-tooltip` |
| Collapsible | `Collapsible`, `CollapsibleContent`, `CollapsibleTrigger` | UI | `ui-collapsible` |
| Breadcrumb | `Breadcrumb` (+ subcomponents) | UI | `ui-breadcrumb` |
| Avatar | `Avatar`, `AvatarImage`, `AvatarFallback` | UI | `ui-avatar` |
| Badge (channel-aware variants) | `Badge`, `ChannelBadge`, `CofoundyBadge` | UI | `ui-badge`, `ui-channelbadge` |
| Button (CVA variants) | `Button` | UI | `ui-button` |
| Save/submit feedback on the tapped button (loading → saved / error · retry, morph in place) | `Button` with `status` + `statusLabels` | UI | `ui-button--status` |
| Input | `Input` | UI | `ui-input` |
| Spinner / skeleton | `Spinner`, `Skeleton` | UI | `ui-spinner`, `ui-skeleton` |
| Theme toggle | `ThemeSwitcher` | UI | `ui-themeswitcher` |
| Toast notifications (failures / results that live elsewhere — never "saved"; `dock` prop) | `Toaster`, `toast` | UI | `ui-toaster` |
| Switch (two-edge knob, `size="lg"` 48×28) / Separator | `Switch`, `switchVariants`, `Separator` | UI | `ui-switch`, `ui-separator` |
| Logo (3D cube isologo) | `Logo` | UI | `ui-logo` |
| Dropdown nav (mega-menu-lite) | `NavDropdown` | Navigation | `navigation-navdropdown` |
| App rail (icons, traveling active indicator, optional expand-on-hover) | `NavRail`, `NavRailItem`, `NavRailSection` | Navigation | `navigation-navrail` |
| Rail items that don't fit collapse into «+N» | `NavRailOverflow`, `NavRailOverflowRow` | Navigation | `navigation-navrailoverflow` |
| Mobile bottom tab bar (≤5) | `TabBar`, `TabBarItem` | Navigation | `navigation-tabbar` |
| Mobile «Más» bottom sheet | `MoreSheet` | Navigation | `navigation-moresheet` |
| Workspace / tenant switcher (rail + sheet) | `WorkspaceSwitcher`, `WorkspaceMark` | Navigation | `navigation-workspaceswitcher` |
| «New» marker (dot / chip, enters once) | `NewDot`, `NewChip` | Navigation | `navigation-newindicator` |
| Installable plugin card + detail sheet | `PluginCard`, `PluginSheet` | UI | `ui-plugincard` |
| Status dot + label that morphs between states | `StatusPill` | UI | `ui-statuspill` |
| Form generated from JSON Schema + `x-ui` hints | `SchemaForm` | UI | `ui-schemaform` |
| Hero with animated WebGL gradient + poster fallback | `ShaderHero` | Hero | `hero-shaderhero` |
| Transactional email template (rendered server-side) | see [Email](#email) (9 templates) | Email | `email-*` |
| **Docs MDX components** (allowlist for `docs-ai/content/*`) | see [Docs](#docs) (15 components) | Docs | `docs-*` |
| Slot-composable client portal page | `ClientPortalPanel` | Docs | `docs-clientportalpanel` |
| Wikilink hover preview in docs | `LinkPreviewProvider` | Docs | `docs-linkpreview` |
| Deterministic, seeded chat-conversation simulator (WhatsApp/Telegram look, byte-identical screenshots) | `ChatSim` (React), `<cf-chat-sim>` (custom element) | Chat Sim | `chatsim-channels`, `chatsim-states`, `chatsim-tracta-replacement` |

---

## Hooks

| Hook | Description |
|---|---|
| `useChatTransport` | Unified hook over WebSocket + Socket.IO transports (TimelyAI + Tracta). Returns AG-UI event stream. |
| `useWebSocket` | Raw WebSocket hook (TimelyAI). |
| `useAGUI` | AG-UI event protocol consumer. Tool-call lifecycle states. |
| `useChatStore` | Zustand chat store (messages, streaming state, suggested slots, appointment confirmation). |
| `useStreamingDrip` | Decouples network arrival from visual reveal rate. Modes: `adaptive` / `typewriter` / `off`. |
| `useSession` | Session lifecycle helper. |
| `useAutoScroll` | Auto-scroll to bottom on new content, respects user scroll intent. |
| `useIsMobile` | Viewport breakpoint hook. |
| `useAnimatedValue` | Animate a number/value between renders. |
| `useMountTransition` | Mount/unmount transition timing helper. |

---

## Section tables

### Chat

12 stories. Chat widget surface (TimelyAI, landing chat, Tracta shell).

| Component | Description |
|---|---|
| `ChatWidget` | Full embedded widget. Reads chat store + transports, renders header/list/input. |
| `ChatWidgetFloating` / `FloatingChatWidget` | Floating bubble variant. Same store, popup window. |
| `FloatingLauncher` | Just the bubble button (compose your own window). |
| `FloatingWindow` | Just the popup window (compose your own launcher). |
| `ChatHeader` | Brand name + subtitle + connection status. |
| `ChatInput` | Bottom input bar with send button. |
| `Message` | Single message bubble. Auto-uses `StreamingMarkdown` when assistant + active stream. |
| `ConfirmationCard` | Appointment confirmation card (rendered when `schedule_appointment` tool result arrives). |
| `TimeSlotGrid` | Time slot picker (rendered when `check_availability` tool result arrives). |
| `TypingIndicator` | Animated "typing..." indicator. |
| `ToolIndicator` | "AI is checking calendar..." inline tool-execution indicator. |
| `QuickActions` | Inline quick-reply buttons. |

### Chat Sim

Deterministic, seeded chat-conversation simulator — WhatsApp/Telegram bubble geometry, receipts,
reactions, typing indicator, date separators. Byte-identical PNG output for the same
`(script, seed, channel, locale, tz)` (invariant, not a goal — see `capture/**`'s determinism
test). **Subpath export, not the main barrel** — `import { ChatSim, compile, ... } from
'@cofoundy/ui/chat-sim'` (verify what's actually exported: `cat
node_modules/@cofoundy/ui/src/components/chat-sim/index.ts` or, in this repo,
`src/components/chat-sim/index.ts`). `src/index.ts` (the main `@cofoundy/ui` barrel) is
deliberately never touched (api-contract.md §"Árbol"). 3 stories files, `ChatSim/*` in Storybook.

| Component | Description |
|---|---|
| `ChatSim` | React entry point. `mode="demo"` autoplays via the core `Playhead` (visual-only composer, same DOM as `<cf-chat-sim>`); `mode="live"` freezes at the final step and swaps in a real, operable composer (mobile keyboard handling: `visualViewport` + `100dvh` + safe-area + ≥44px targets + ≥16px input). |
| `<cf-chat-sim>` | Custom element (light DOM, no shadow root) — `script`/`channel`/`seed`/`t0`/`locale`/`tz` attributes, `data-step` as the one public reveal knob. Zero framework dependency; needs `styles.css` loaded globally (see `demo/index.html`). |
| `compile()` / `seek()` / `createPlayhead()` | Core pure functions (`@cofoundy/ui/chat-sim`'s `core/**`) — script → `Timeline`, `Timeline` → `SimState` at any tick, and an rAF-driven playhead. `core/` is lint-pure: no `Math.random`/`Date`/`fetch`/`window`/`document`. |
| `getAdapter()` / `validateScript()` | Channel adapters (WhatsApp, Telegram — iMessage has a `ChannelId` member but no adapter this cycle) and the falsifiable script/channel compatibility check. |

**Known issue:** reactions never render via the React path (`<ChatSim>`/`MessageThread.tsx`) on
any channel — an `&&` operator-precedence bug, not a data problem (`SimState` has the reaction;
the JSX just never receives it). Tracked at `.cofoundy/tasks/T-010.md` (role: `app`). Verify:
`grep -n "reactionsInsideBubble = reactionsEl &&" src/components/chat-sim/react/MessageThread.tsx`
— still there means still broken.

### Messaging

Generic messaging primitives (used by Tracta; reusable for any chat surface).

| Component | Description |
|---|---|
| `MessageBubble` | Bubble container with role-based styling. |
| `MessageContent` | Markdown / plain text renderer (fallback path; static, no animation). |
| `MessageAvatar` | Sender avatar with role-aware fallback. |
| `MessageTimestamp` | Timestamp with relative / absolute format. |
| `MessageStatus` | Sent / delivered / read indicator. |
| `MessageContainer` | Layout primitive (flex row + alignment). |
| `MessageMedia` | Media attachment renderer (image / file / audio). |
| **`StreamingMarkdown`** | **NEW (v0.5.1)** — Per-char wave reveal for LLM streaming. Walks hast tree, emits flat spans keyed by source offset. Drops to `<MessageContent>` when content > 5000 chars or `prefers-reduced-motion`. |
| `InboxMessage`, `InboxMessageList` | Composed message list (Tracta). |
| `MessageComposer` | Multi-modal input (text + attachments + toolbar + quick actions). `busy` swaps Send for Stop while an automatic reply is in flight — the textarea stays live. Optional `value`/`onValueChange` make the text controlled; toolbar items take `disabled`, `showLabel`, `className`, `dataAttributes`; `inputContainerClassName`/`textareaClassName` style the box. |
| `AIBadge` | "AI" inline pill (mark AI-generated content). |
| **`ToolInvocation`** | **NEW (2026-10-12)** — Collapsible card for one tool call of an AI turn: `name`, one-line `summary`, `state` (`input-streaming` · `input-available` · `output-available` · `output-error`), `input` (flat object → key/value list, else JSON), `output` (text · JSON string pretty-printed, a truncated one stays text · object · ReactNode), `errorText`, `defaultOpen` (folded by default), `labels` (English defaults, all overridable). Reference: Vercel AI Elements «Tool». Helpers: `ToolInvocationStatus`, `ToolValue`. |
| `ToolInvocationGroup` | Folds several `ToolInvocation` of one turn behind «AI ran N actions» (`labels.title(n)` to localize); flags the error count. |

### Analytics

**Pure CSS / Tailwind — no charting libraries.**

| Component | Description |
|---|---|
| `StatCard` | KPI metric tile (number / duration / percentage + trend arrow). CVA size. |
| `SparkLine` | Inline SVG mini trend line. Fits inside StatCard / DataTable. |
| `BarChart` | Vertical bar chart (CSS, animated). |
| `StackedBar` | Horizontal segmented bar (AI vs Agent breakdown). |
| `HorizontalBar` | Horizontal bars (channel breakdown). |
| `DonutChart` | Circular ring chart (conic-gradient). For CSAT / resolution rate. |
| `FunnelChart` | Conversion funnel with dropoff indicators. |
| `Heatmap` | Day × hour grid (GitHub-style contribution heatmap). |
| `DataTable` | Minimal stats table with best-value highlighting. |
| `Leaderboard` | Ranked list with podium styling + inline bars. |
| `ActivityFeed` | Timeline of recent events with actors. |
| `ProgressBar` | Progress bar with label + target. |
| `EmptyState` | Centered empty state with CTA. |
| `TimeRangeSelector` | Segmented pill control (7d / 30d / 90d). |
| `AnalyticsSectionHeader` | Section title + action slot. |
| `AnimatedNumber` | Count-up animated number (for KPI reveals). |
| `(Dashboard story)` | Composed analytics dashboard (no canonical export — see `Analytics/Dashboard` story for layout). |

### UI

shadcn/ui base, theme-tokenized.

`Button`, `Input`, `Badge`, `ChannelBadge`, `Avatar`, `Spinner`, `Skeleton`, `Switch`, `Separator`, `Tabs`, `Tooltip`, `Collapsible`, `Select`, `DropdownMenu`, `Sheet`, `Dialog`, `Breadcrumb`, `Sidebar` (+ ~20 subcomponents), `Toaster`/`toast`, `ConfirmDialog`, `DangerZone`/`DangerZoneItem`/`DangerZoneHeader`, `RoleChip`, `ActivationNote`, `ComposerQuickAction`, `Logo`, `LogoHeader` (layout horizontal · stacked)/`Wordmark`, `CofoundyBadge`, `ChannelBadge`, `CalBookingButton`/`CalendlyButton` (legacy alias), `NotFound`, `ThemeSwitcher`, `ShimmerText`, `GradientBorder`.


**Command palette** — `CommandPalette` + `CommandPaletteTrigger`: ⌘K-style fuzzy command launcher. Styles eager-inject so the trigger renders styled on first paint.

For **brand identity work** (badge, logo, attribution) use the `/branding` skill — it covers `Logo`, `LogoHeader`, `CofoundyBadge`, `ShimmerText`, `GradientBorder` with brand-aligned variants. `mono` (prop booleano) y `wordmarkOnly`/`isologoOnly` siguen funcionando pero están deprecados: usa `variant="mono"`, `<Wordmark />` y `<Logo />`.

### Foundation

5 design-token stories. **Not importable components** — these document the system.

| Story | What it documents |
|---|---|
| `Foundation/Tokens` | All CSS variables (chat-*, channel-*, status-*, cf-*). |
| `Foundation/Colors` | Brand palette + channel-aware colors. |
| `Foundation/Typography` | Inter / Space Grotesk / JetBrains Mono pairings. |
| `Foundation/Spacing` | Spacing scale (Tailwind-aligned). |
| `Foundation/Animation` | Duration / easing / stagger tokens. |

**Motion (importable):** `SPRINGS` (`snappy` · `smooth` · `gentle`), `springTransition(name)` for framer-motion, `springAt` / `springTrack` (pure functions of time, for seek(t)-style stories), `springToCSSLinear`. CSS: `transition: transform var(--cf-spring-snappy-duration) var(--cf-spring-snappy)`. Tokens are generated — `npm run gen:springs`, drift-checked by `verify:springs` and a test. `--cf-ease-spring` is deprecated (56 % overshoot).

### Hero

| Component | Description |
|---|---|
| `ShaderHero` | Animated WebGL gradient hero (shadergradient.react) + mobile/reduced-motion poster fallback. See `/hero-shader` skill for config conventions. |

### Navigation

| Component | Description |
|---|---|
| `NavDropdown` | Mega-menu-lite dropdown for top nav. |
| `NavRail` / `NavRailItem` / `NavRailSection` | Vertical icon rail; active indicator travels (`layoutId`, edge spring); `expandOnHover` overlays labels, `pinned` reserves width; `isNew`, `badge`. |
| `NavRailOverflow` | Measures available height (ResizeObserver) and folds the rest into «+N»; popover stays inside the viewport. |
| `TabBar` / `TabBarItem` | Mobile bottom bar, two-edge active pill, badge pop, safe-area. |
| `MoreSheet` | Bottom sheet over `Sheet`: optional header, sections with kicker, cascading rows. |
| `WorkspaceSwitcher` / `WorkspaceMark` | Tenant switcher: single-shape mark + solid rotating badge, traveling hover/✓, `onSelect` after the ✓ lands. Variants `rail` / `sheet`. |
| `NewDot` / `NewChip` | «New» marker that enters once and never pulses. |

### Email

Transactional templates (server-side render via `scripts/render-email.ts`).

| Template | Purpose |
|---|---|
| `BienvenidaCliente` | Onboarding email (welcome + next steps). |
| `CotizacionFollowup` | Quote follow-up. |
| `CierreProyecto` | Project close-out. |
| `DevEntrega` | Dev hand-off / delivery. |
| `EnvioContrato` | Contract send (with host logo). |
| `Factura` | Invoice email (itemized, with total). |
| `ReminderPago` | Payment reminder. |
| `PersonalNote` | Markdown-driven personal note (agent writes md → system renders brand). |
| `Email/Primitives` | Building blocks (InfoBox, Header, Footer, etc.). |
| `Reactivacion` | Re-engagement template. |
| `RecuperacionCarrito` | Cart recovery (e-commerce client projects). |

### Docs

15 components for `docs.cofoundy.dev` (MDX-ready). The first 9 are in the **atelier registry** (`src/lib/atelier-registry.ts`) and are auto-allowlisted for agents authoring MDX via `AGENTS.md`.

**Atelier-registered (allowlist for `docs-ai/content/*.mdx`):**

| Component | Description |
|---|---|
| `BuildProgress` | Phased delivery timeline (L0-L9). |
| `ComparisonMatrix` | Trade-off matrix with traffic-light enum per cell. |
| `DesignSystemPanel` | Brand direction sample (colors, typography, spacing). |
| `KPIBoard` | Grid of KPI tiles with trend / target / baseline. |
| `MoodBoard` | Image grid with concept-tag grouping. |
| `PersonaCard` | Target persona (demographics, pains, JTBD). |
| `QuoteCard` | Itemized cotización with milestones + total. |
| `Sitemap` | Hierarchical site map (collapsible tree). |
| `TestimonialCard` | Single client testimonial. |

**Other docs components (NOT in atelier allowlist):**

| Component | Description |
|---|---|
| `AuthorNote` | Inline author note callout. |
| `InfoBox`/`InfoBoxRow` | Generic callout (info / warn / tip variants) + row primitive. |
| `MetadataCard` | Key/value metadata card for doc front-matter display. |
| `ScopeList` | Scoped in/out-of-scope list. |
| `LinkPreviewProvider` | **NEW (v0.5.1)** — wikilink hover preview. Same-origin anchors with `data-link-preview` opt in via event delegation. |
| `ClientPortalPanel` | Slot-composable client portal page (23 slots). For `/client/{slug}/` routes. |
| `NextStepCallout` | Sequenced next-step callout. |

### Effects

| Component | Description |
|---|---|
| `ShimmerText` | Animated gradient text. Used inside `CofoundyBadge` and brand elements. |

---

## Non-component exports (NOT cataloged)

`src/index.ts` also exports transport/infra utilities that are **not visual components** — intentionally absent from the tables above: `AGUIEventType`, `ATELIER_COMPONENTS`, `CircuitBreaker`/`CircuitBreakerOpenError`, `ConnectionMetricsCollector`, `MessageQueue`. These belong to the transport layer (see `CLAUDE.md` Transport Layer API), not the component catalog.

---

## When this file goes stale

This file is **hand-curated**. If you add an export to `src/index.ts` and don't update this file, agents will not discover your component.

**Drift is now auto-detected.** `doc-map.yaml` maps `COMPONENTS.md → src/index.ts`; the cofoundy-toolkit SessionStart drift-detector warns when `src/index.ts` gets commits after this file's last commit. You'll see a 🔴 at session start — reconcile the catalog then. Mechanism: `cofoundy-toolkit/docs/drift-detector.md`.

Before merging a PR that adds an export, search this file for the component name. If absent, add it to the Intent Map + the relevant Section table (or the Non-component list above).
