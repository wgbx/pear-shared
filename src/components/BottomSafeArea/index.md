---
title: BottomSafeArea
---

# BottomSafeArea

A box that adds `padding-bottom` equal to the device's bottom safe-area inset, so content pinned to the bottom of the screen is not covered by the iPhone home indicator or the Android gesture bar. It applies `env(safe-area-inset-bottom)`, and adds nothing on devices without an inset.

`Drawer` uses it for its footer.

> **Requires `viewport-fit=cover`.** Add it to the page's viewport meta tag. Without it, iOS reports an inset of `0` and the component has no effect.
>
> ```html
> <meta
>   name="viewport"
>   content="width=device-width, initial-scale=1, viewport-fit=cover"
> />
> ```

The effect only shows on a device with a bottom inset, so the examples below are code only.

## Examples

### Wrap bottom content

```tsx | pure
import { BottomSafeArea, Button } from '@bosinc/shared';

<BottomSafeArea>
  <Button onClick={onConfirm}>Confirm</Button>
</BottomSafeArea>;
```

### As a spacer

Without children it only reserves the inset height.

```tsx | pure
import { BottomSafeArea } from '@bosinc/shared';

<Stack>
  <Content />
  <BottomSafeArea />
</Stack>;
```

### Add other styles

`sx` is merged after the safe-area padding. Other styles are added; setting `pb` or `paddingBottom` replaces the safe-area padding.

```tsx | pure
import { BottomSafeArea } from '@bosinc/shared';

<BottomSafeArea sx={{ px: 2, pt: 1.5 }}>{children}</BottomSafeArea>;
```

## API

### BottomSafeAreaProps

Same as MUI `Box` props. The `ref` is forwarded to the root `div`.

| Property | Description                                               | Type        | Required | Default |
| -------- | --------------------------------------------------------- | ----------- | -------- | ------- |
| sx       | Extra styles, merged after the safe-area `padding-bottom` | `SxProps`   | `-`      | `-`     |
| children | Content to pad. Omit it to use the component as a spacer  | `ReactNode` | `-`      | `-`     |
