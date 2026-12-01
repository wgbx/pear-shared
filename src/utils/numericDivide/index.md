---
title: numericDivide
---

# numericDivide

Uses [currency.js](https://github.com/scurker/currency.js) for precise monetary calculations, avoiding floating-point precision issues.

Division: a ÷ b

**Precision:** 2 decimal places by default. Use `{ precision: 4-6 }` for percentage calculations.

| Param | Description         | Type               | Required | Default            |
| ----- | ------------------- | ------------------ | -------- | ------------------ |
| a     | Dividend            | `number \| string` | `✅`     | `-`                |
| b     | Divisor             | `number \| string` | `✅`     | `-`                |
| opts  | Currency.js options | `currency.Options` | `-`      | `{ precision: 2 }` |

**Returns:** `number` - Quotient of a and b

## Examples

```ts
import { numericDivide } from '@bosinc/shared';

numericDivide(100, 4); // 25
```

### Percentage calculation (higher precision)

See the precision notice on [numericMultiply](/utils/numeric-multiply).

```ts
import { numericMultiply, numericDivide } from '@bosinc/shared';

// ❌ Not recommended: the rate is rounded to 2 decimals too early
const roughRate = numericDivide(1, 3); // 0.33
numericMultiply(1000, roughRate); // 330

// ✅ Recommended: specify higher precision for intermediate values
const rate = numericDivide(1, 3, { precision: 6 }); // 0.333333
const commission = numericMultiply(1000, rate, { precision: 6 }); // 333.333

// Final result: round to 2 decimal places
const finalCommission = numericMultiply(commission, 1); // 333.33
```
