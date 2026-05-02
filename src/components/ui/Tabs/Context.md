# Tabs

A tabbed interface for organizing content into panels.

## Exports
- `Tabs` — Root container
- `TabsList` — Container for tab triggers
- `TabsTrigger` — Clickable tab button
- `TabsContent` — Content panel associated with a tab

## Props

### Tabs
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| defaultValue | `string` | - | Initially active tab |
| value | `string` | - | Controlled active tab |
| onValueChange | `(value: string) => void` | - | Callback on tab change |

### TabsList
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | `"default" \| "line"` | `"default"` | Visual variant |

### TabsTrigger / TabsContent
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | `string` | required | Tab identifier |

## Usage
```tsx
<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
</Tabs>
```
