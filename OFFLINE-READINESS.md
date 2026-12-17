# AAWAL86 Dashboard — Offline Architecture

## Implemented in this feature branch
- Root Dashboard and all seven embedded apps register the same root-scoped service worker.
- Embedded apps show a shared Online / Offline indicator.
- Versioned app-shell cache includes Dashboard and embedded app entry pages.
- Navigation uses network-first and falls back to the exact cached page, then its `index.html` route.
- Same-origin static assets use network-first caching with offline fallback.
- API, Google Apps Script and Google API requests are not intercepted or cached.
- Cache cleanup is limited to the Dashboard's own cache namespace. It does not delete Finance Manager or Portfolio caches.
- Existing localStorage data formats and app logic are unchanged.

## App-by-app offline expectations
| App | Offline capability | Internet-dependent parts |
|---|---|---|
| My Economy | Existing localStorage-based figures and settings | Weather/location widgets |
| Home Finance | Existing localStorage transaction list and local entry flow | Google Sheets POST; current source contains a placeholder Apps Script URL, so cloud sync is not configured here |
| Mosque | Existing localStorage records, editing and local reports | Any externally hosted fonts/assets may not be available on a first offline visit |
| CFA Website | Previously cached public data can be displayed with its existing cached-data notice | Fresh Central Database reads and all Google Sheets/API writes |
| Portfolio | Cached page/content | External links, remote images/fonts not already cached |
| Apostille | Cached static page | External destination links |
| CFA Admin | Cached application shell/login page only | Authentication, financial data reads, all financial writes and receipt data require live API access |

## Important data-integrity boundaries
- CFA financial information remains governed by the Google Sheets API as the Source of Truth.
- No financial API response is stored by the service worker and no stale balance is presented as fresh live data.
- No CFA Admin transaction is queued for later automatic submission. Offline admin writes must wait until connectivity is restored and the user can verify the current database state.
- Existing localStorage remains device-local. It is not automatically synchronized across devices.
- Home Finance's current Apps Script endpoint is a placeholder. No remote sync is claimed.

## Manual release test checklist
1. Visit the Dashboard and each embedded app once while online so the app shell/static resources can be cached.
2. Reload each app, enable airplane mode, and reopen it from the Dashboard.
3. Verify local My Economy, Home Finance and Mosque data remains visible and local entry/edit flows still work.
4. Verify CFA Website clearly labels cached data and does not claim it is live.
5. Verify CFA Admin authentication and financial actions fail safely offline; no write is silently queued or duplicated.
6. Restore internet and verify normal online refresh.
7. Test Android Chrome installation and launch from the home screen.

Automated source checks in this branch: service worker JavaScript syntax passed for all three repositories; embedded app registration/indicator tags were verified; all inline scripts except CFA Admin's existing nested/HTML-generated script blocks passed a basic parser check. Browser/airplane-mode testing has not yet been performed.
