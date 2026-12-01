---
title: numericAdd
---

# numericAdd

Uses [currency.js](https://github.com/scurker/currency.js) for precise monetary calculations, avoiding floating-point precision issues.

Addition: a + b

**Precision:** 2 decimal places by default

| Param | Description          | Type               | Required | Default |
| ----- | -------------------- | ------------------ | -------- | ------- |
| a     | First number         | `number \| string` | `✅`     | `-`     |
| b     | Second number to add | `number \| string` | `✅`     | `-`     |

**Returns:** `number` - Sum of a and b

## Examples

```ts
import { numericAdd } from '@bosinc/shared';

numericAdd(100, 50); // 150
numericAdd('99.99', '0.01'); // 100
```
