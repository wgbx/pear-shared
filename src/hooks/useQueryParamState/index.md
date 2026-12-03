---
title: useQueryParamState
---

# useQueryParamState

Syncs a URL query parameter with a string enum or an `as const` object of allowed
string values. A missing or invalid value falls back to the supplied default.
Setting the default clears the parameter. By default, updates replace the
current history entry.

## Example

Switch tabs and watch the URL change. Refresh the page to keep the selected
tab, or switch back to Overview to clear `?tab=`.

```tsx
import { Tabs, useQueryParamState } from '@bosinc/shared';

const tabs = {
  Overview: 'overview',
  Details: 'details',
  Settings: 'settings',
} as const;

const items = Object.entries(tabs).map(([label, value]) => ({ label, value }));

export default function QueryTabs() {
  const [tab, setTab] = useQueryParamState('tab', tabs, tabs.Overview);

  function handleTabChange(value: string) {
    const selected = items.find((item) => item.value === value);
    if (selected) void setTab(selected.value);
  }

  return <Tabs items={items} value={tab} onChange={handleTabChange} />;
}
```
