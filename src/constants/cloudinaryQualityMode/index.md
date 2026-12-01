---
title: CLOUDINARY_QUALITY_MODE
---

# CLOUDINARY_QUALITY_MODE

Fine-tuning options for automatic quality selection:

| Key  | Value       | Description                                                                                                                                           | Target audience example                                   |
| ---- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| AUTO | `auto`      | Optimal balance between file size and visual quality. Defaults to the same as `GOOD`, but may automatically switch to the more aggressive `ECO` mode. | General                                                   |
| BEST | `auto:best` | Less aggressive algorithm. Produces larger files but better visual quality.                                                                           | Photography sites showcasing high-quality images          |
| GOOD | `auto:good` | Relatively small file size while maintaining good visual quality.                                                                                     | General                                                   |
| ECO  | `auto:eco`  | More aggressive algorithm. Produces smaller files with slightly reduced visual quality.                                                               | High-traffic sites and social networks                    |
| LOW  | `auto:low`  | Most aggressive algorithm. Produces the smallest files with lower visual quality.                                                                     | Sites using thumbnails that link to higher-quality images |
