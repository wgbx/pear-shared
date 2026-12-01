---
title: numericAddMany
---

# numericAddMany

Uses [currency.js](https://github.com/scurker/currency.js) for precise monetary calculations, avoiding floating-point precision issues.

Batch addition: sum all values in array

**Precision:** 2 decimal places by default

| Param  | Description             | Type                   | Required | Default |
| ------ | ----------------------- | ---------------------- | -------- | ------- |
| values | Array of numbers to add | `(number \| string)[]` | `✅`     | `-`     |

**Returns:** `number` - Sum of all values

## Examples

```ts
import { numericAddMany } from '@bosinc/shared';

numericAddMany([1, 2, 3, 4]); // 10
numericAddMany([100, 50, 25]); // 175
```

**Real-world example - Shopping cart total:**

```ts
import { numericAddMany, numericFormat } from '@bosinc/shared';

const cartItems = [99.99, 49.5, 15.0, 5.5];
const total = numericAddMany(cartItems); // 169.99

console.log(numericFormat(total, { symbol: '¥' })); // "¥169.99"
```
