---
title: numericFormat
---

# numericFormat

Uses [currency.js](https://github.com/scurker/currency.js) for precise monetary calculations, avoiding floating-point precision issues.

Format as currency with thousand separator. Uses the `$` symbol by default; pass `{ symbol: '' }` to omit it.

| Param | Description                                             | Type                                  | Required | Default                           |
| ----- | ------------------------------------------------------- | ------------------------------------- | -------- | --------------------------------- |
| value | Value to format                                         | `number \| string`                    | `✅`     | `-`                               |
| opts  | Currency.js format options, or a custom format function | `currency.Options \| currency.Format` | `-`      | `{ symbol: '$', separator: ',' }` |

**Returns:** `string` - Formatted currency string

## Examples

```ts
import { numericFormat } from '@bosinc/shared';

// Default: `$` symbol
numericFormat(1234.56); // "$1,234.56"
numericFormat(1000); // "$1,000.00"
numericFormat(-12.5); // "-$12.50"

// With custom symbol
numericFormat(1234.56, { symbol: '¥' }); // "¥1,234.56"
numericFormat(1234.56, { symbol: '€' }); // "€1,234.56"

// Without symbol
numericFormat(1234.56, { symbol: '' }); // "1,234.56"

// Adjust precision
numericFormat(1234, { symbol: '¥', precision: 0 }); // "¥1,234"
numericFormat(1234.567, { precision: 3 }); // "$1,234.567"

// Change decimal and thousand separators
numericFormat(1234.56, { decimal: ',', separator: '.' }); // "$1.234,56"

// Custom format function
numericFormat(1234.56, (value) => `USD ${value?.value}`); // "USD 1234.56"
```
