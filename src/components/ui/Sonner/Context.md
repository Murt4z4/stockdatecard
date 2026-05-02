# Sonner

Toast notification component powered by the sonner library.

## Exports
- `Toaster` — The toast container component. Place once at the root of your app.

## Props

### Toaster
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| theme | `"light" \| "dark" \| "system"` | `"light"` | Color theme |
| position | `string` | `"bottom-right"` | Toast position on screen |
| richColors | `boolean` | `false` | Enable rich colors for status toasts |
| expand | `boolean` | `false` | Expand toasts by default |
| closeButton | `boolean` | `false` | Show close button on toasts |

## Usage
```tsx
import { Toaster } from "./Sonner";
import { toast } from "sonner";

// Place Toaster at root
<Toaster />

// Trigger toasts
toast("Default message");
toast.success("Success!");
toast.error("Something went wrong");
toast.info("Information");
toast.warning("Warning");
```
