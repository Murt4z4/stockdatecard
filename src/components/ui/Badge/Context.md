# Badge

A small status indicator component with multiple visual variants.

## Exports
- `Badge` — The badge component
- `badgeVariants` — CVA variant function
- `BadgeProps` — TypeScript interface

## Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | `"default" \| "secondary" \| "destructive" \| "outline"` | `"default"` | Visual variant |
| className | `string` | - | Additional CSS classes |

## Usage
```tsx
import { Badge } from "./Badge";

<Badge>Active</Badge>
<Badge variant="destructive">Error</Badge>
```
