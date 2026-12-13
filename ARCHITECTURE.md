# Abdul Awal Personal Dashboard

## Architecture

- `index.html` is the central dashboard shell and app launcher.
- Each embedded system is maintained as a standalone same-origin page under `apps/<app-name>/index.html`.
- The dashboard loads these pages in iframes. They remain on the same GitHub Pages origin, preserving access to existing browser LocalStorage keys.
- `sw.js` pre-caches the central shell and all seven app pages for offline launch.

## Applications

| App | Source |
|---|---|
| My Economy | `apps/my-economy/index.html` |
| Home Finance | `apps/home-finance/index.html` |
| Mosque | `apps/mosque/index.html` |
| CFA Website | `apps/cfa-website/index.html` |
| Portfolio | `apps/portfolio/index.html` |
| Apostille | `apps/apostille/index.html` |
| CFA Admin | `apps/cfa-admin/index.html` |

## Data boundaries

- My Economy keeps `abdul_fin_v22` and `abdul_theme`.
- Home Finance keeps `operational_expenses_data` and `family_theme`.
- Mosque keeps `payment_records_data`, `date_fixed_v3`, and `mosque_lang`.
- CFA financial records remain in the existing Google Sheets API/backend. The browser cache is not a financial source of truth.
- CFA Admin continues to use the existing CFA backend. No API endpoint, credential, or financial data migration is performed by this source-layout refactor.

## Development workflow

Create an app-specific feature branch from the current `main`, make changes only to that app's folder (plus shared shell files only when necessary), test it, and open a pull request into `main`. Do not deploy unreviewed app branches directly. Keep the central dashboard shell and service worker in sync with app paths.
