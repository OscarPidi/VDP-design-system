# Design tokens

Fuente oficial: [`tokens.json`](tokens.json). Las variables CSS equivalentes están en [`../css/tokens.css`](../css/tokens.css).

Las tablas de abajo se generaron a partir de `tokens.json` el 2026-12-02. Si alguna vez difieren, **manda `tokens.json`**.

## Estructura del archivo

`tokens.json` usa la forma de listas que lee el artefacto de claude.ai (no el formato W3C/DTCG):

```json
{"name": "VDP System", "version": 1, "meta": {…},
 "color": {"themes": [{"id": "light"}, {"id": "dark"}], "tokens": [{"name", "value": {"light", "dark"}, "usage"}]},
 "type": {"fonts": [], "families": {"sans", "mono"}, "groups": [{"name", "family", "styles": [{"name", "fontSize", "lineHeight", "fontWeight"}]}]},
 "spacing" | "radius" | "shadow" | "controlHeight" | "borderWidth": {"tokens": [{"name", "value", "usage"}]}}
```

- Un valor de color entre llaves (`{neutral-950}`) es un alias de otro token de color.
- Un token sin valor para un tema hereda el del primero (`light`).
- Cada nombre de token es único entre todas las familias (salvo los estilos de texto).
- En CSS cada token es `--<nombre>`; un punto se escapa: `--space-2\.5`.

## Reglas de uso

- Usa los tokens **semánticos** de color (`background`, `primary`, `muted-foreground`…). Los pasos de paleta (`neutral-*`, `radix-*`, `white`, `black`) existen solo para que los semánticos apunten a ellos.
- No añadas ni cambies tokens sin un PR aprobado (ver `../CONTRIBUTING.md`).
- Lo que el archivo de Figma tiene y aquí no está se lista en [`../guidelines/not-synced.md`](../guidelines/not-synced.md).

## Color (55)

### Semánticos (39)

| Token | Light | Dark | Uso |
|---|---|---|---|
| `background` | `{white}` | `{neutral-950}` | Page and app background. |
| `foreground` | `{neutral-950}` | `{neutral-50}` | Default text and icons on background. |
| `card` | `{white}` | `{neutral-900}` | Card, alert and attachment surfaces. |
| `card-foreground` | `{neutral-950}` | `{neutral-50}` | Text on card. |
| `popover` | `{white}` | `{neutral-800}` | Popover, dropdown, toast and menu surfaces. |
| `popover-foreground` | `{neutral-950}` | `{neutral-50}` | Text on popover. |
| `primary` | `{neutral-900}` | `{neutral-200}` | Default buttons, checked controls, tooltips, primary badges. |
| `primary-foreground` | `{neutral-50}` | `{neutral-900}` | Text and icons on primary. |
| `secondary` | `{neutral-100}` | `{neutral-800}` | Secondary buttons and badges; secondary and muted chat bubbles. |
| `secondary-foreground` | `{neutral-950}` | `{neutral-50}` | Text on secondary. |
| `muted` | `{neutral-100}` | `{neutral-800}` | Quiet fills: Kbd, card footer, attachment media, reactions. |
| `muted-foreground` | `{neutral-500}` | `{neutral-400}` | Descriptions, placeholders, helper text, inactive tabs. Only 4.3:1 on muted: keep it on background or card for body text. |
| `accent` | `{neutral-100}` | `{neutral-700}` | Hover fill for ghost/outline buttons, menu items; skeleton fill. |
| `accent-foreground` | `{neutral-900}` | `{neutral-50}` | Text on accent. |
| `destructive` | `#e7000b` | `#ff7f6e` | Destructive solid fill. |
| `destructive-subtle` | `#e7000b1a` | `#ff7f6e33` | Destructive button, badge and bubble background (10% light / 20% dark). text-destructive on it is 4.0:1 in light (passes only at 3:1 sizes): flagged. |
| `text-destructive` | `#e7000b` | `#ff7f6e` | Destructive text, invalid borders and destructive-ghost text. |
| `border` | `{neutral-200}` | `{neutral-700}` | Hairlines, outline buttons, card and input borders. |
| `input` | `{neutral-200}` | `{neutral-900}` | Unchecked switch track; dark-mode input fill. |
| `ring` | `{neutral-500}` | `{neutral-500}` | Focus ring colour (shown as a 3px 50% ring; see shadow focus-ring). |
| `chart-1` | `{radix-blue-8}` | `{radix-blue-8}` | Chart series 1. |
| `chart-2` | `{radix-blue-9}` | `{radix-blue-9}` | Chart series 2. |
| `chart-3` | `{radix-blue-10}` | `{radix-blue-10}` | Chart series 3. |
| `chart-4` | `{radix-blue-11}` | `{radix-blue-11}` | Chart series 4. |
| `chart-5` | `{radix-blue-12}` | `{radix-blue-12}` | Chart series 5. |
| `sidebar` | `{neutral-50}` | `{neutral-900}` | Sidebar surface. |
| `sidebar-foreground` | `{neutral-950}` | `{neutral-50}` | Sidebar text. |
| `sidebar-primary` | `{neutral-900}` | `{radix-blue-10}` | Active sidebar item fill. In dark it is radix blue 10 under near-white text at 2.7:1. Flagged: kept as the file has it. |
| `sidebar-primary-foreground` | `{neutral-50}` | `{neutral-50}` | Text on sidebar-primary. |
| `sidebar-accent` | `{neutral-100}` | `{neutral-800}` | Sidebar item hover. |
| `sidebar-accent-foreground` | `{neutral-900}` | `{neutral-50}` | Text on sidebar-accent. |
| `sidebar-border` | `{neutral-200}` | `{neutral-700}` | Sidebar dividers. |
| `sidebar-ring` | `{neutral-500}` | `{neutral-500}` | Sidebar focus ring. |
| `background-color` | `{radix-black-5}` | `{radix-black-5}` | Modal / sheet / drawer overlay scrim (black 30%). |
| `semantic-background` | `#696867` | `#272625` | Inverse status surface (e.g. code-block/trace dark chips). |
| `semantic-border` | `#898887` | `#535151` | Border on semantic-background. |
| `semantic-foreground` | `{white}` | `{white}` | Text on semantic-background. |
| `bubble-primary` | `#1447e6` | `#1447e6` | Primary chat Bubble fill. A literal in the file (not a variable), the same in both modes. Text is primary-foreground: 6.6:1 in light, but only 2.6:1 in dark where primary-foreground turns near-black. Flagged: kept as the file has it. |
| `bubble-tinted` | `#c7e8ff` | `#c7e8ff` | Tinted chat Bubble fill, a softer tint of the primary. A literal in the file, the same in both modes. Text is foreground: 15:1 in light, 1.2:1 in dark. Flagged: kept as the file has it. |

### Paleta (16)

| Token | Light | Dark |
|---|---|---|
| `neutral-50` | `#fafafa` | `#fafafa` |
| `neutral-100` | `#f5f5f5` | `#f5f5f5` |
| `neutral-200` | `#e5e5e5` | `#e5e5e5` |
| `neutral-400` | `#a3a3a3` | `#a3a3a3` |
| `neutral-500` | `#737373` | `#737373` |
| `neutral-700` | `#404040` | `#404040` |
| `neutral-800` | `#262626` | `#262626` |
| `neutral-900` | `#171717` | `#171717` |
| `neutral-950` | `#0a0a0a` | `#0a0a0a` |
| `radix-black-5` | `#0000004d` | `#0000004d` |
| `radix-blue-8` | `#5eb1ef` | `#5eb1ef` |
| `radix-blue-9` | `#0090ff` | `#0090ff` |
| `radix-blue-10` | `#0588f0` | `#0588f0` |
| `radix-blue-11` | `#0d74ce` | `#0d74ce` |
| `radix-blue-12` | `#113264` | `#113264` |
| `white` | `#ffffff` | `#ffffff` |

## Tipografía

| Familia | Pila |
|---|---|
| `sans` | `"Inter", ui-sans-serif, system-ui, sans-serif` |
| `mono` | `"Geist Mono", ui-monospace, SFMono-Regular, monospace` |

Archivos de fuente: ninguno (Inter y Geist Mono se cargan desde Google Fonts).

### Text (familia `sans`, 39 estilos)

| Estilo | Tamaño | Interlineado | Peso | Uso |
|---|---|---|---|---|
| `text-xs-regular` | 12px | 16px | 400 |  |
| `text-xs-medium` | 12px | 16px | 500 |  |
| `text-xs-semibold` | 12px | 16px | 600 |  |
| `text-sm-regular` | 14px | 20px | 400 |  |
| `text-sm-medium` | 14px | 20px | 500 |  |
| `text-sm-semibold` | 14px | 20px | 600 |  |
| `text-base-regular` | 16px | 24px | 400 |  |
| `text-base-medium` | 16px | 24px | 500 |  |
| `text-base-semibold` | 16px | 24px | 600 |  |
| `text-lg-regular` | 18px | 28px | 400 |  |
| `text-lg-medium` | 18px | 28px | 500 |  |
| `text-lg-semibold` | 18px | 28px | 600 |  |
| `text-xl-regular` | 20px | 28px | 400 |  |
| `text-xl-medium` | 20px | 28px | 500 |  |
| `text-xl-semibold` | 20px | 28px | 600 |  |
| `text-2xl-regular` | 24px | 32px | 400 |  |
| `text-2xl-semibold` | 24px | 32px | 600 |  |
| `text-2xl-bold` | 24px | 32px | 700 |  |
| `text-3xl-regular` | 30px | 36px | 400 |  |
| `text-3xl-semibold` | 30px | 36px | 600 |  |
| `text-3xl-bold` | 30px | 36px | 700 |  |
| `text-4xl-regular` | 36px | 40px | 400 |  |
| `text-4xl-semibold` | 36px | 40px | 600 |  |
| `text-4xl-bold` | 36px | 40px | 700 |  |
| `text-5xl-regular` | 48px | 48px | 400 |  |
| `text-5xl-semibold` | 48px | 48px | 600 |  |
| `text-5xl-bold` | 48px | 48px | 700 |  |
| `text-6xl-regular` | 60px | 60px | 400 |  |
| `text-6xl-semibold` | 60px | 60px | 600 |  |
| `text-6xl-bold` | 60px | 60px | 700 |  |
| `text-7xl-regular` | 72px | 72px | 400 |  |
| `text-7xl-semibold` | 72px | 72px | 600 |  |
| `text-7xl-bold` | 72px | 72px | 700 |  |
| `text-8xl-regular` | 96px | 96px | 400 |  |
| `text-8xl-semibold` | 96px | 96px | 600 |  |
| `text-8xl-bold` | 96px | 96px | 700 |  |
| `text-9xl-regular` | 128px | 128px | 400 |  |
| `text-9xl-semibold` | 128px | 128px | 600 |  |
| `text-9xl-bold` | 128px | 128px | 700 |  |

### Mono (familia `mono`, 2 estilos)

| Estilo | Tamaño | Interlineado | Peso | Uso |
|---|---|---|---|---|
| `mono-sm` | 14px | 20px | 400 | Code blocks and traces. |
| `mono-xs` | 12px | 16px | 400 | Line numbers, inline code. |

## Espaciado — `spacing` (32)

| Token | Valor | Uso |
|---|---|---|
| `space-0` | `0px` | Tailwind step 0 (p-0, gap-0). |
| `space-px` | `1px` | Tailwind step px (p-px, gap-px). |
| `space-0.5` | `2px` | Tailwind step 0.5 (p-0.5, gap-0.5). |
| `space-1` | `4px` | Tailwind step 1 (p-1, gap-1). Button icon gap, badge gap. |
| `space-1.5` | `6px` | Tailwind step 1.5 (p-1.5, gap-1.5). |
| `space-2` | `8px` | Tailwind step 2 (p-2, gap-2). Input/alert gap, xs button padding. |
| `space-2.5` | `10px` | Tailwind step 2.5 (p-2.5, gap-2.5). Button and input horizontal padding (px-2.5). |
| `space-3` | `12px` | Tailwind step 3 (p-3, gap-3). Bubble and item horizontal padding. |
| `space-3.5` | `14px` | Tailwind step 3.5 (p-3.5, gap-3.5). |
| `space-4` | `16px` | Tailwind step 4 (p-4, gap-4). Card, dialog and toast padding (p-4). |
| `space-5` | `20px` | Tailwind step 5 (p-5, gap-5). |
| `space-6` | `24px` | Tailwind step 6 (p-6, gap-6). |
| `space-7` | `28px` | Tailwind step 7 (p-7, gap-7). |
| `space-8` | `32px` | Tailwind step 8 (p-8, gap-8). |
| `space-9` | `36px` | Tailwind step 9 (p-9, gap-9). |
| `space-10` | `40px` | Tailwind step 10 (p-10, gap-10). |
| `space-11` | `44px` | Tailwind step 11 (p-11, gap-11). |
| `space-12` | `48px` | Tailwind step 12 (p-12, gap-12). |
| `space-14` | `56px` | Tailwind step 14 (p-14, gap-14). |
| `space-16` | `64px` | Tailwind step 16 (p-16, gap-16). |
| `space-20` | `80px` | Tailwind step 20 (p-20, gap-20). |
| `space-24` | `96px` | Tailwind step 24 (p-24, gap-24). |
| `space-28` | `112px` | Tailwind step 28 (p-28, gap-28). |
| `space-32` | `128px` | Tailwind step 32 (p-32, gap-32). |
| `space-36` | `144px` | Tailwind step 36 (p-36, gap-36). |
| `space-40` | `160px` | Tailwind step 40 (p-40, gap-40). |
| `space-48` | `192px` | Tailwind step 48 (p-48, gap-48). |
| `space-56` | `224px` | Tailwind step 56 (p-56, gap-56). |
| `space-64` | `256px` | Tailwind step 64 (p-64, gap-64). |
| `space-72` | `288px` | Tailwind step 72 (p-72, gap-72). |
| `space-80` | `320px` | Tailwind step 80 (p-80, gap-80). |
| `space-96` | `384px` | Tailwind step 96 (p-96, gap-96). |

## Radios — `radius` (10)

| Token | Valor | Uso |
|---|---|---|
| `radius-none` | `0px` | Square edges. |
| `radius-xs` | `2px` | Hairline rounding. |
| `radius-sm` | `6px` | xs/sm buttons, Kbd, icon buttons sm. |
| `radius-md` | `8px` | Tabs, native select, skeleton cards. |
| `radius-lg` | `10px` | Default/lg buttons, inputs, textareas, alerts, items. |
| `radius-xl` | `14px` | Cards, dialogs, alert dialogs, sheet footers. |
| `radius-2xl` | `18px` | Attachments, toasts. |
| `radius-3xl` | `22px` | Chat bubbles. |
| `radius-4xl` | `26px` | Badges (pill). |
| `radius-full` | `9999px` | Avatars, switches, radios, Rounded buttons (rounded-full). |

## Sombras — `shadow` (11)

| Token | Valor | Uso |
|---|---|---|
| `shadow-2xs` | `0 1px 0 0 rgba(0,0,0,0.05)` | Tailwind shadow-2xs (Box Shadow effect style). |
| `shadow-xs` | `0 1px 2px 0 rgba(0,0,0,0.1)` | Native select, inputs at rest. |
| `shadow-sm` | `0 1px 3px 0 rgba(0,0,0,0.1)` | Active tab pill. |
| `shadow` | `0 1px 2px 0 rgba(0,0,0,0.06), 0 1px 3px 0 rgba(0,0,0,0.1)` | Tailwind shadow (Box Shadow effect style). |
| `shadow-md` | `0 2px 4px -2px rgba(0,0,0,0.1), 0 4px 6px -1px rgba(0,0,0,0.1)` | Tailwind shadow-md (Box Shadow effect style). |
| `shadow-lg` | `0 4px 6px -4px rgba(0,0,0,0.1), 0 10px 15px -3px rgba(0,0,0,0.1)` | Toasts, popovers, menus. |
| `shadow-xl` | `0 8px 10px -6px rgba(0,0,0,0.1), 0 20px 25px -5px rgba(0,0,0,0.1)` | Tailwind shadow-xl (Box Shadow effect style). |
| `shadow-2xl` | `0 25px 50px -12px rgba(0,0,0,0.25)` | Tailwind shadow-2xl (Box Shadow effect style). |
| `shadow-inner` | `inset 0 2px 4px 0 rgba(0,0,0,0.06)` | Tailwind shadow-inner (Box Shadow effect style). |
| `focus-ring` | `0 0 0 3px rgba(161,161,161,0.5)` | Focus state of every control: 3px ring, neutral 400 at 50%. |
| `focus-ring-destructive` | `0 0 0 3px rgba(220,38,38,0.2)` | Invalid controls: 3px ring, red 20%. |

## Alturas de control — `controlHeight` (4)

| Token | Valor | Uso |
|---|---|---|
| `control-xs` | `24px` | Button/toggle xs (h-6). |
| `control-sm` | `28px` | Button sm, icon button sm (h-7). |
| `control-default` | `32px` | Default button, input, icon button (h-8). |
| `control-lg` | `36px` | Button lg, native select (h-9). |

## Grosores de borde — `borderWidth` (2)

| Token | Valor | Uso |
|---|---|---|
| `border-width` | `1px` | Every hairline and control border. |
| `stroke-width` | `2px` | Icon stroke (Lucide default). |

## Origen

`meta`: {"source": "figma", "file": "https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System", "via": ".fig export (VDP _ System.fig, exported 2026-12-01)", "synced": "2026-12-01"}
