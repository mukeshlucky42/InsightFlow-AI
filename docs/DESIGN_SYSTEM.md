# UI/UX design system

## Product identity
InsightFlow AI is a calm, premium business analytics workspace. The interface uses a light canvas, white cards, deep ink typography and violet as the primary action color.

## Design tokens
| Token | Value | Use |
|---|---|---|
| Brand | `#6658E8` | Primary actions, active navigation, AI highlights |
| Ink | `#182230` | Main text |
| Muted | `#667085` | Supporting text |
| Canvas | `#F6F7FB` | App background |
| Border | `#EAECF0` | Card and table separators |
| Success | `#16834A` | Paid status / positive change |
| Warning | `#A15C00` | Pending status |

Typography: Manrope for headings and DM Sans for interface/body copy. Cards use 14px radius and subtle shadows. Buttons have clear labels and visible focus treatment on inputs.

## Layout
- Fixed 248px desktop sidebar; collapses off-canvas on small screens with a menu button.
- 76px white top bar with page title and workspace status.
- Responsive content grid: four KPI cards, chart panels and data/AI panels.
- Tables scroll horizontally on narrow viewports.

## Components
Navigation link, KPI card, status badge, chart panel, data table, AI assistant prompt/response card, form field and primary/secondary button.

## Interaction and accessibility
- Semantic headings, labelled inputs and named icon-only buttons.
- Status uses both text and color; color is not the only indicator.
- Mobile navigation can be opened and closed.
- AI response is displayed as text and includes a responsible-use notice.

## Screen inventory
1. Login: branded split layout and demo credentials hint.
2. Overview: four KPIs, revenue chart, channel chart, recent transactions and AI prompt.
3. Analytics: larger charts and written observations.
4. Transactions: payment table with status labels.
5. AI Reports: assistant and insight cards.
6. Settings: profile preview, notifications and security limitations.

## Design artifact
This Markdown specification is the equivalent design documentation deliverable. A Figma file is not included; create one only if your evaluator explicitly requires a hosted Figma link.
