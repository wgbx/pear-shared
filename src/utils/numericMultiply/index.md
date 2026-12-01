---
title: numericMultiply
---

# numericMultiply

Uses [currency.js](https://github.com/scurker/currency.js) for precise monetary calculations, avoiding floating-point precision issues.

Multiplication: a × b

**Precision:** 2 decimal places by default. Use `{ precision: 4-6 }` for percentage calculations.

| Param | Description         | Type               | Required | Default            |
| ----- | ------------------- | ------------------ | -------- | ------------------ |
| a     | First factor        | `number \| string` | `✅`     | `-`                |
| b     | Second factor       | `number \| string` | `✅`     | `-`                |
| opts  | Currency.js options | `currency.Options` | `-`      | `{ precision: 2 }` |

**Returns:** `number` - Product of a and b

## ⚠️ Precision Notice

**Default precision is 2 decimal places**, optimized for monetary calculations (cents).

This precision is **NOT suitable** for:

- **Percentage calculations** (e.g., commission rates, tax rates) - use `{ precision: 4 }` or higher
- **Exchange rate conversions** - may require 4+ decimal places
- **Interest calculations** - accumulation errors over time
- **Scientific computations** - consider using a dedicated math library

For scenarios requiring higher precision, pass the `precision` option:

```ts
// Percentage calculation (recommended precision: 4-6)
numericMultiply(1000, 0.123456, { precision: 6 }); // 123.456

// Default precision (2 decimal places)
numericMultiply(1000, 0.123456); // 123.46 (loses precision)
```

## Examples

```ts
import { numericMultiply } from '@bosinc/shared';

numericMultiply(100, 0.3); // 30
```

### Real-world example

```ts
import { numericAdd, numericMultiply, numericFormat } from '@bosinc/shared';

// Calculate total price with tax
const price = 100;
const quantity = 3;
const taxRate = 0.1; // 10%

const subtotal = numericMultiply(price, quantity); // 300
const tax = numericMultiply(subtotal, taxRate); // 30
const total = numericAdd(subtotal, tax); // 330

console.log(numericFormat(total)); // "$330.00"
```
