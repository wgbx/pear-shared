---
title: optimizeImageUrl
---

# optimizeImageUrl

Single entry point. Without dimensions, uses `c_scale` at `C_DEFAULT_SCALE_WIDTH` (1024). Small dimensions (≤ `C_FIT_MAX_DIMENSION`) use `c_fit` with retina DPR; larger explicit sizes apply format + quality only to avoid soft images with CSS `object-fit: cover`.

```ts
import {
  CLOUDINARY_QUALITY_MODE,
  C_DEFAULT_SCALE_WIDTH,
  C_FIT_MAX_DIMENSION,
  optimizeImageUrl,
} from '@bosinc/shared';

// c_scale w_1024 (default when no dimensions)
optimizeImageUrl(src);

// Thumbnail @2x DPR
optimizeImageUrl(src, {
  width: C_FIT_MAX_DIMENSION,
  quality: CLOUDINARY_QUALITY_MODE.GOOD,
});

// Large image — skips w_/h_ automatically
optimizeImageUrl(src, { width: 640 });

// Original URL unchanged
optimizeImageUrl(src, { disabled: true });

// Large preview with explicit scale
optimizeImageUrl(src, { width: 4096, strategy: 'scale' });
```

## Options

| Field      | Type                | Default     | Description                       |
| ---------- | ------------------- | ----------- | --------------------------------- |
| `width`    | `number`            | —           | Target CSS width                  |
| `height`   | `number`            | —           | Target CSS height                 |
| `quality`  | `CloudinaryQuality` | `auto:best` | Cloudinary `q_auto` mode          |
| `disabled` | `boolean`           | `false`     | Return original URL               |
| `strategy` | `'fit' \| 'scale'`  | `'fit'`     | Resize crop when dimensions apply |

## Constants

See [`CLOUDINARY_QUALITY_MODE`](/constants/cloudinary-quality-mode), [`C_DEFAULT_SCALE_WIDTH`](/constants/c-default-scale-width), [`C_FIT_MAX_DIMENSION`](/constants/c-fit-max-dimension), [`C_FIT_RETINA_DPR`](/constants/c-fit-retina-dpr), [`CLOUDINARY_IMAGE_UPLOAD_PATH_PART`](/constants/cloudinary-image-upload-path-part), and [`CLOUDINARY_VIDEO_UPLOAD_PATH_PART`](/constants/cloudinary-video-upload-path-part).
