# Testing and quality assurance report

## Automated checks
Run `npm run typecheck`, `npm test`, `npx playwright install chromium`, `npm run test:e2e` and `npm run build` after installing dependencies.

## Manual test plan
| ID | Test | Expected result | Evidence to capture |
|---|---|---|---|
| T01 | Open `/` while signed out | Redirects to login | Login page screenshot |
| T02 | Login with demo email and non-empty password | Opens Overview | Dashboard screenshot |
| T03 | Use another email | Clear login error | Login error screenshot |
| T04 | Open Analytics | Both charts render | Analytics screenshot |
| T05 | Open Transactions | Sample records and statuses visible | Transactions screenshot |
| T06 | Ask AI a question without key | Labelled demo answer appears | AI response screenshot |
| T07 | Sign out, then request transactions API | HTTP 401 | Browser/API evidence |
| T08 | Resize to mobile width | Navigation and cards adapt | Mobile screenshot |
| T09 | Run production build | Build succeeds | Terminal screenshot |

## Results template
Do not mark tests as passed until you actually run them. Record date, environment, command, pass/fail and any defect fixed. Attach screenshots captured from your own running application.

## Known limitations
The current implementation uses fictional static records, demo-only authentication and non-persistent settings. The Playwright test is a smoke test; it is not a full security, load or accessibility audit.
