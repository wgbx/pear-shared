---
title: numeric
---

# numeric

Uses [currency.js](https://github.com/scurker/currency.js) for precise monetary calculations, avoiding floating-point precision issues.

Object containing all numeric utilities

| Property     | Description             | Type                                                                              |
| ------------ | ----------------------- | --------------------------------------------------------------------------------- |
| add          | Addition function       | `(a: number \| string, b: number \| string) => number`                            |
| subtract     | Subtraction function    | `(a: number \| string, b: number \| string) => number`                            |
| multiply     | Multiplication function | `(a: number \| string, b: number \| string, opts?: currency.Options) => number`   |
| divide       | Division function       | `(a: number \| string, b: number \| string, opts?: currency.Options) => number`   |
| format       | Format function         | `(value: number \| string, opts?: currency.Options \| currency.Format) => string` |
| addMany      | Batch addition          | `(values: (number \| string)[]) => number`                                        |
| subtractMany | Batch subtraction       | `(values: (number \| string)[]) => number`                                        |
| multiplyMany | Batch multiplication    | `(values: (number \| string)[]) => number`                                        |

## Examples

```ts
import { numeric } from '@bosinc/shared';

numeric.add(100, 50); // 150
numeric.subtract(100, 30); // 70
numeric.multiply(100, 0.3); // 30
numeric.divide(100, 4); // 25
numeric.format(1234.56); // "$1,234.56"
```
