# Select

A dropdown select component for choosing from a list of options.

## Exports
- `Select` — Root container (manages state)
- `SelectTrigger` — The button that opens the dropdown
- `SelectValue` — Displays the selected value or placeholder
- `SelectContent` — The dropdown panel
- `SelectItem` — Individual selectable option
- `SelectGroup` — Groups related items
- `SelectLabel` — Label for a group
- `SelectSeparator` — Visual divider between groups

## Props

### Select
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | `string` | - | Controlled value |
| defaultValue | `string` | - | Initial value |
| onValueChange | `(value: string) => void` | - | Callback on selection |

### SelectTrigger
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| size | `"sm" \| "default"` | `"default"` | Trigger size |

### SelectItem
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | `string` | required | Item value |

## Usage
```tsx
<Select defaultValue="apple">
  <SelectTrigger><SelectValue placeholder="Pick..." /></SelectTrigger>
  <SelectContent>
    <SelectItem value="apple">Apple</SelectItem>
    <SelectItem value="banana">Banana</SelectItem>
  </SelectContent>
</Select>
```
