> **מוסכמות הקוד של המפתחים.** התקבל מהם ב-22.12.2026. הקומפוננטות באתר ובאתר הסקירה נכתבות לפיו, כדי שיהיו קרובות ככל האפשר לקוד שלהם. לא לערוך כאן: כשהמוסכמות משתנות, מבקשים מהם גרסה חדשה.

# Code Conventions

How we write UI code. Written for designers prototyping on shadcn/ui who want their code close to ours.

## 1. shadcn setup

Versions: Tailwind 4.1, React 19.2, shadcn CLI 4.0, `radix-ui` 1.4 (single package), `class-variance-authority` 0.7, `lucide-react`, `tw-animate-css`.

`components.json`:

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "radix-nova",
  "rsc": false,
  "tsx": true,
  "tailwind": { "config": "", "css": "src/styles.css", "baseColor": "zinc", "cssVariables": true, "prefix": "" },
  "iconLibrary": "lucide",
  "rtl": true,
  "aliases": {
    "components": "src/components",
    "utils": "src/lib/utils",
    "ui": "src/components/ui",
    "lib": "src/lib",
    "hooks": "src/hooks"
  },
  "menuColor": "default",
  "menuAccent": "bold",
  "registries": {}
}
```

Main CSS (`src/styles.css`) starts with:

```css
@import "tailwindcss/theme.css";
@import "tailwindcss/preflight.css";
@import "tailwindcss/utilities.css";
@import "tw-animate-css";
@import "shadcn/tailwind.css";
```

Theme tokens (shadcn tokens only; the file also holds app-specific tokens that are omitted here). `--radius: 0.625rem`.

```css
:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.14 0 0);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.14 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.14 0 0);
  --primary: oklch(59.95% 0.22 277.99);
  --primary-foreground: #f8f9fc;
  --secondary: oklch(0.97 0 0);
  --secondary-foreground: oklch(0.2 0 0);
  --muted: oklch(0.97 0 0);
  --muted-foreground: oklch(0.56 0 0);
  --accent: oklch(0.97 0 0);
  --accent-foreground: oklch(0.2 0 0);
  --destructive: oklch(0.58 0.24 28.48);
  --border: oklch(0.92 0 0);
  --input: oklch(0.92 0 0);
  --ring: oklch(0.71 0 0);
  --chart-1: oklch(0.65 0.22 36.85);
  --chart-2: oklch(0.6 0.11 184.15);
  --chart-3: oklch(0.4 0.07 227.18);
  --chart-4: oklch(0.83 0.17 81.03);
  --chart-5: oklch(0.77 0.17 65.36);
  --sidebar: oklch(0.99 0 0);
  --sidebar-foreground: oklch(0.14 0 0);
  --sidebar-primary: oklch(0.2 0 0);
  --sidebar-primary-foreground: oklch(0.99 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.2 0 0);
  --sidebar-border: oklch(0.92 0 0);
  --sidebar-ring: oklch(0.708 0 0);
}

.dark {
  --background: oklch(0.14 0 0);
  --foreground: oklch(0.99 0 0);
  --card: oklch(0.2 0 0);
  --card-foreground: oklch(0.99 0 0);
  --popover: oklch(0.2 0 0);
  --popover-foreground: oklch(0.99 0 0);
  --primary: oklch(0.92 0 0);
  --primary-foreground: oklch(0.2 0 0);
  --secondary: oklch(0.27 0 0);
  --secondary-foreground: oklch(0.99 0 0);
  --muted: oklch(0.27 0 0);
  --muted-foreground: oklch(0.71 0 0);
  --accent: oklch(0.27 0 0);
  --accent-foreground: oklch(0.99 0 0);
  --destructive: oklch(0.7 0.19 22.23);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(1 0 0 / 15%);
  --ring: oklch(0.56 0 0);
  --chart-1: oklch(0.49 0.24 264.4);
  --chart-2: oklch(0.7 0.16 160.43);
  --chart-3: oklch(0.77 0.17 65.36);
  --chart-4: oklch(0.62 0.26 305.32);
  --chart-5: oklch(0.64 0.25 16.51);
  --sidebar: oklch(0.2 0 0);
  --sidebar-foreground: oklch(0.99 0 0);
  --sidebar-primary: oklch(0.49 0.24 264.4);
  --sidebar-primary-foreground: oklch(0.99 0 0);
  --sidebar-accent: oklch(0.27 0 0);
  --sidebar-accent-foreground: oklch(0.99 0 0);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.56 0 0);
}
```

## 2. Folder structure

```
src/components/
  ui/          shadcn components (installed via the CLI, lightly edited, see section 7)
  shared/      our own reusable components built on top of ui/
  [Feature]/   feature folders; child components used only there live next to their parent
src/lib/       pure helpers (utils.ts exports `cn`)
src/hooks/     custom hooks
```

Rule: `ui/` holds only shadcn primitives. Anything we compose or invent goes in `shared/` or a feature folder, never in `ui/`.

## 3. Variants

Variants use `cva` with `variants` and `defaultVariants`. Adding a variant or size means adding a key to the object. Real example, `Button` (base classes shortened):

```tsx
const buttonVariants = cva("inline-flex shrink-0 items-center justify-center rounded-lg ...", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
      gradient: "bg-primary-gradient text-primary-foreground [a]:hover:bg-primary/80", // added by us
      outline: "border-border bg-background hover:bg-muted ...",
      secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 ...",
      ghost: "hover:bg-muted hover:text-foreground ...",
      destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20 ...",
      link: "text-primary underline-offset-4 hover:underline",
    },
    size: {
      default: "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",
      xs: "h-6 gap-1 px-2 text-xs ...",
      sm: "h-7 gap-1 px-2.5 ...",
      lg: "h-9 gap-1.5 px-2.5 ...",
      icon: "size-8",
      "icon-xs": "size-6 ...",
      "icon-sm": "size-7 ...",
      "icon-lg": "size-9",
    },
  },
  defaultVariants: { variant: "default", size: "default" },
})
```

`gradient` is a normal variant whose background comes from a `--primary-gradient` token in the CSS (a utility class `bg-primary-gradient`), so the variant stays a one-line class string.

Outside `ui/`, our own feature code styles with `@emotion/styled` and transient `$props`, and does not use `className` or `cn()`. Variants for design-system components belong in `ui/` with cva, as above.

## 4. Naming

- Component files: `PascalCase.tsx` (feature and `shared/` components). shadcn files in `ui/` keep the CLI's `kebab-case.tsx`.
- Route and utility files: `kebab-case.ts(x)`. Variables and functions: `camelCase`.
- One component per file. Each props shape gets its own named `interface`, not an inline type.
- Props: `variant`, `size`, `asChild` follow shadcn. Boolean props read as `isX` / `hasX`. Style-only props on Emotion components are transient (`$active`).
- Data fields are `camelCase`.
- CSS variables: shadcn semantic names (`--primary`, `--muted-foreground`, `--border`). Pair every surface token with a `-foreground` token. Other tokens use `--kebab-case` with a role prefix (`--status-done`, `--z-dropdown`). Never hardcode hex or z-index numbers in components.
- Imports: relative or aliased paths per the existing files; order external, then internal, then types.

## 5. RTL

- `"rtl": true` in `components.json`, so the CLI generates logical classes.
- `dir="rtl"` is set on `<html>`. `DirectionProvider` (`ui/direction.tsx`) wraps Radix's provider so portaled Radix content (dropdowns, popovers) gets the same direction.
- Always logical properties: Tailwind `ms-` / `me-` / `ps-` / `pe-` / `start-` / `end-`, never `ml-` / `pl-` / `left-`. In Emotion, `margin-inline-start`, `inset-inline-start`, `text-align: end`.
- Flex and grid reverse automatically. Do not reverse the DOM order; if an order must differ per direction, reverse the data array.
- Not flipped automatically: directional icons (chevrons, arrows). Flip them with `rtl:rotate-180` (or `rtl:-scale-x-100`). Also check translate and rotate animations, absolute-positioned arrows and anything using `left`/`right`.
- Check every new component in both directions before merging.

## 6. Companion libraries

- Icons: `lucide-react`, with `size={16}` on the icon. No width/height classes.
- Forms and validation: no form library is installed. Forms use plain controlled state, and `ui/field.tsx` for layout and labels.
- Dates: `date-fns` for formatting and `react-day-picker` (via `ui/calendar.tsx`) for pickers.
- Tables: `@tanstack/react-table` (see `ui/data-table*.tsx`).
- Other: `sonner` for toasts, `@mantine/hooks` for small hooks such as `useDisclosure`.

## 7. Changes to shadcn components

Not audited file by file against the registry. Known changes:

- `button.tsx`: added the `gradient` variant.
- `calendar.tsx`: customized for our date-picker.
- `direction.tsx`: wrapper that accepts `direction` as an alias for `dir`.
- `data-table.tsx`, `data-table-body.tsx`, `data-table-row.tsx`, `content-loader.tsx`, `portal-container-context.tsx`: not shadcn components, added by us. They are the exception to the "only shadcn in `ui/`" rule above.

When editing a `ui/` file, keep the change small and note it here.

## Moving from radix-nova to radix-vega

Both are shadcn styles, and the style is applied when a component is installed (`shadcn add`). It is not a runtime setting, so changing `"style"` in `components.json` changes nothing on its own. Existing `ui/` files keep their nova classes until they are re-added.

- What changes: the class strings inside each `ui/` component (spacing, heights, radii, font sizes). Nova is the denser one; vega is roomier. Component APIs and variant names stay the same, so no call sites should need changes.
- What doesn't: tokens in the CSS file and anything styled outside `ui/`.
- Work: re-add each component with `shadcn add <name> --overwrite` and re-apply our edits from section 7. That's small for most files and a bit more for `button`, `calendar` and the data-table files. The real cost is a visual pass over every screen, because sizes shift (for example the default button is `h-8` in nova).
- Suggested approach: switch the style, re-add components one at a time, and check each before moving on.
