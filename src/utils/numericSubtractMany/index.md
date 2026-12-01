---
title: numericSubtractMany
---

# numericSubtractMany

Uses [currency.js](https://github.com/scurker/currency.js) for precise monetary calculations, avoiding floating-point precision issues.

Batch subtraction: subtract all values from first value

**Precision:** 2 decimal places by default

| Param  | Description                                        | Type                   | Required | Default |
| ------ | -------------------------------------------------- | ---------------------- | -------- | ------- |
| values | Array where first is minuend, rest are subtrahends | `(number \| string)[]` | `✅`     | `-`     |

**Returns:** `number` - Result after subtracting all values from first

## Examples

```ts
import { numericSubtractMany } from '@bosinc/shared';

numericSubtractMany([100, 20, 5]); // 75 (100 - 20 - 5)
numericSubtractMany([1000, 100, 50]); // 850
```

**Real-world example - Calculating discount:**

```ts
import { numericSubtractMany, numericFormat } from '@bosinc/shared';

const price = 1000;
const discounts = [50, 20, 10]; // Multiple discounts
const finalPrice = numericSubtractMany([price, ...discounts]); // 920

console.log(numericFormat(finalPrice)); // "$920.00"
```
