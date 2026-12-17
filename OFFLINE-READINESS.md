# Offline readiness — AAWAL86 Dashboard

## Implemented on this feature branch
- Versioned app-shell cache for the dashboard and its embedded app entry pages.
- Navigation requests use network-first with a cached-page fallback.
- Same-origin static assets are cached at runtime.
- Google Apps Script / Google APIs and API-style requests are deliberately excluded from caching.
- Cache cleanup is scoped to this dashboard's own cache namespace; other applications' caches are preserved.
- A small Online / Offline indicator is included.

## Offline behavior and limits
- The dashboard shell and previously cached embedded app pages can open offline after they have been visited or precached.
- LocalStorage-based app data remains on this device and can be used by the app's own offline-capable screens.
- CFA public/admin data that comes from Google Sheets / Apps Script still needs an internet connection for fresh reads and writes. Cached pages are not a substitute for live financial data.
- This branch does not yet implement cloud synchronization or queued remote writes. No financial/API responses are cached.

## Test checklist before merge
1. Open each embedded app once while online.
2. Reload each page, then enable airplane mode and reopen it.
3. Confirm the dashboard shell and cached page render.
4. Confirm CFA/API-dependent screens clearly remain unavailable without internet.
5. Confirm LocalStorage data remains after reload and that unrelated browser caches are not deleted.
