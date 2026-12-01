# Design Brief

## Direction

UNIPHAR MRP — A precision industrial console: deep-navy navigation anchoring a cool, dense, data-first workspace for pharmaceutical MRP operations.

## Tone

Industrial/utilitarian refined to enterprise precision — calm, authoritative, zero decoration, every pixel serving information density.

## Differentiation

A navy "instrument panel" sidebar with grouped, collapsible modules paired with razor-thin borders and monospaced codes — reads as a real ERP, not a template.

## Color Palette

| Token      | OKLCH          | Role                              |
| ---------- | -------------- | --------------------------------- |
| background | 0.973 0.004 250 | cool off-white app canvas        |
| foreground | 0.235 0.025 258 | primary text (slate-navy)        |
| card       | 1 0 0           | white surfaces: header, cards    |
| primary    | 0.385 0.135 263 | navy actions, active states      |
| accent     | 0.62 0.11 245   | steel-blue focus/active highlight |
| muted      | 0.955 0.006 255 | table headers, subtle fills      |
| sidebar    | 0.215 0.06 266  | deep navy navigation surface     |
| success    | 0.55 0.135 152  | "Ativo" status pills             |
| warning    | 0.775 0.145 78  | pending/approval states          |
| destructive| 0.545 0.205 27  | delete actions, "Acesso negado"  |

Chart series: `--chart-1` navy `0.385 0.135 263`, `--chart-2` steel `0.62 0.115 245`, `--chart-3` teal `0.66 0.13 195`, `--chart-4` amber `0.74 0.14 78`, `--chart-5` clay `0.58 0.16 20`. Navy scale `--navy-50..900` available for tints.

## Typography

- Display: Space Grotesk — page titles, section headings, card labels, logo wordmark
- Body: DM Sans — body copy, table cells, forms, navigation
- Mono: JetBrains Mono — codes (PRD-0012), quantities, CNPJ, numeric columns
- Scale: page title `text-2xl font-semibold tracking-tight`, card title `text-sm font-semibold`, label `text-[11px] font-semibold uppercase tracking-wider text-muted-foreground`, body `text-sm`

## Elevation & Depth

Flat and precise: white cards on off-white canvas with 1px `border-border` and `shadow-subtle`; only drawers/popovers use `shadow-elevated`. No glow, no gradients except the sidebar's subtle vertical navy wash.

## Structural Zones

| Zone        | Background              | Border                  | Notes                                              |
| ----------- | ----------------------- | ----------------------- | -------------------------------------------------- |
| Sidebar     | `bg-gradient-sidebar` navy | `border-sidebar-border` | Fixed 264px; grouped sections; active = accent pill |
| Header      | `bg-card` white         | `border-b border-border`| 64px; search left; bell + dept chip + avatar right |
| Content     | `bg-background`         | —                       | max-w-[1440px], px-6 lg:px-8, py-6                 |
| Footer      | none (no page footer)   | —                       | —                                                  |

## Spacing & Rhythm

Page header (title + description + action) → 24px gap → filter bar card → 16px → table card. Card padding 20–24px; table row height 52px; field gap 16px; sidebar item height 36px.

## Component Patterns

- Buttons: 6px radius; primary navy filled (`bg-primary`), secondary white + border, ghost icon buttons; destructive text-danger on hover. Height 36px (sm 32px).
- Cards: white, 6px radius, 1px border, `shadow-subtle`, 20–24px padding.
- Badges: pill, soft tinted bg (`success/12` + `text-success`), 11px uppercase tracking-wide; unit tags neutral `bg-muted`.
- Tables: header row `bg-muted` uppercase 11px labels; rows `border-b`, hover `bg-muted/50`; right-aligned numeric/mono columns; row actions as ghost icon buttons.
- Forms: right slide-over drawer 400px (create/edit) with sticky footer (Cancelar outline / Salvar navy); or centered dialog for small confirms.
- Empty state: centered icon in muted circle, title + description + primary CTA.

## Motion

- Entrance: content fades/translates up 4px, 200ms ease-out; drawer slides from right 240ms.
- Hover: rows/buttons shift bg only, 150ms; nav active pill instant.
- Decorative: none — motion is functional only.

## Constraints

- Desktop-first; responsive to tablets (≥768px) — sidebar collapses to icon rail below lg.
- All copy in Brazilian Portuguese; codes in mono.
- Discreet corporate palette: navy, white, cool grey only; no purple, no playful gradients.
- Data starts empty — empty states are first-class, never demo data.

## Signature Detail

The navy instrument-panel sidebar with monospaced section eyebrows ("CADASTROS") and a steel-blue active indicator bar — instantly reads as a serious industrial ERP.

## Screens

- **Sign-in**: split layout — left navy panel with logo mark, product name, tagline and a faint blueprint grid; right white card with "Entrar com Internet Identity" primary button.
- **Aguardando aprovação**: centered card, warning-tinted icon, title, explanatory text, department hint, "Verificar novamente" secondary + "Sair".
- **Acesso negado**: same shell, destructive-tinted icon, "Acesso negado" title, support note, "Sair".
- **Cadastros list**: page header + filter bar (search, unit/status selects, Limpar) + table card + right drawer form. Produtos: Código, Descrição, Unidade, Status. Insumos: + Estoque mínimo. Fornecedores: Razão social, CNPJ (mono), Contato. Linhas: Código, Descrição. Calendários: Nome, Dias úteis, Horas/dia.
- **Estruturas BOM**: product selector at top; component table (Insumo, Unidade, Quantidade, Ações) with "Adicionar insumo" row and sticky "Salvar estrutura" action.
