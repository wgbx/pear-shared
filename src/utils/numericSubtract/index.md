---
title: numericSubtract
---

# numericSubtract

Uses [currency.js](https://github.com/scurker/currency.js) for precise monetary calculations, avoiding floating-point precision issues.

Subtraction: a - b

**Precision:** 2 decimal places by default

| Param | Description | Type               | Required | Default |
| ----- | ----------- | ------------------ | -------- | ------- |
| a     | Minuend     | `number \| string` | `✅`     | `-`     |
| b     | Subtrahend  | `number \| string` | `✅`     | `-`     |

**Returns:** `number` - Difference of a and b

## Examples

```ts
import { numericSubtract } from '@bosinc/shared';

numericSubtract(100, 30); // 70
```
