# Avatar

A circular image component for representing users.

## Exports
- `Avatar` — Root container
- `AvatarImage` — Image element
- `AvatarFallback` — Fallback when image is unavailable
- `AvatarBadge` — Status indicator badge
- `AvatarGroup` — Overlapping avatar group
- `AvatarGroupCount` — Count indicator for groups

## Props

### Avatar
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| size | `"default" \| "sm" \| "lg"` | `"default"` | Avatar size |

## Usage
```tsx
<Avatar>
  <AvatarImage src="/avatar.jpg" alt="User" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>
```
