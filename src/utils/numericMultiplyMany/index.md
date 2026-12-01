---
title: numericMultiplyMany
---

# numericMultiplyMany

Uses [currency.js](https://github.com/scurker/currency.js) for precise monetary calculations, avoiding floating-point precision issues.

Batch multiplication: multiply all values in array

**Precision:** Only the final product is rounded to 2 decimal places. Inputs keep up to 6 decimal places, so `[0.004, 1000]` returns `4`.

| Param  | Description                  | Type                   | Required | Default |
| ------ | ---------------------------- | ---------------------- | -------- | ------- |
| values | Array of numbers to multiply | `(number \| string)[]` | `✅`     | `-`     |

**Returns:** `number` - Product of all values

## Examples

```ts
import { numericMultiplyMany } from '@bosinc/shared';

numericMultiplyMany([2, 3, 4]); // 24
numericMultiplyMany([100, 0.5, 0.1]); // 5
numericMultiplyMany([0.004, 1000]); // 4
```
