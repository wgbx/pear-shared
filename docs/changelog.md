---
title: Changelog
order: 2
---

# Changelog

## [0.2.5](https://github.com/bosinc/pear-shared/compare/0.2.4...0.2.5) (2026-12-25)

### Bug Fixes

- **icons:** import mingcute icons by subpath ([afe6be2](https://github.com/bosinc/pear-shared/commit/afe6be2821f287663230664ef50b490c4f1a5d67))

## [0.2.4](https://github.com/bosinc/pear-shared/compare/0.2.3...0.2.4) (2026-12-24)

### Features

- **MenuItem:** render href items with the theme link component ([098e808](https://github.com/bosinc/pear-shared/commit/098e808c42975525706499b06e8a9366b4ca9215))

## [0.2.3](https://github.com/bosinc/pear-shared/compare/0.2.0...0.2.3) (2026-12-24)

### Features

- **MenuItem:** add href and LinkComponent for navigation items ([806cf55](https://github.com/bosinc/pear-shared/commit/806cf5567d87991bd486f8c339f96626ff200561))
- **text:** add animation opt-out ([54b91b0](https://github.com/bosinc/pear-shared/commit/54b91b099abdb54284300e42ad54dadb9b0ecb67))
- **text:** add TextCollapse component ([14062ae](https://github.com/bosinc/pear-shared/commit/14062aee3c9772075965bf3c659c8a1b1a20105f))
- **text:** animate collapse chevron ([86b78f1](https://github.com/bosinc/pear-shared/commit/86b78f1e31e2f388651b34bc284eca0a09f1c9df))
- **text:** animate TextCollapse transitions ([3f74c9a](https://github.com/bosinc/pear-shared/commit/3f74c9a0af4d9ad3a9a1322655e84f2f6e597d9f))
- **text:** customize collapse icon ([54c5c63](https://github.com/bosinc/pear-shared/commit/54c5c63f31b3a20560a9046e2cd029e188a818ad))

# [0.2.2](https://github.com/bosinc/pear-shared/compare/0.2.1...0.2.2) (2026-12-24)

### Features

- **TextCollapse:** animate expand and collapse transitions

# [0.2.1](https://github.com/bosinc/pear-shared/compare/0.2.0...0.2.1) (2026-12-23)

### Features

- **TextCollapse:** add a text expand/collapse component

# [0.2.0](https://github.com/bosinc/pear-shared/compare/0.1.34...0.2.0) (2026-12-17)

- feat(formatDateTimeDisplay)!: add full/short variants ([93b0bb6](https://github.com/bosinc/pear-shared/commit/93b0bb682391ed3bb095e9163a6c97cfdd1e05b6))

### BREAKING CHANGES

- default output format of formatDateTimeDisplay changed.

## [0.1.34](https://github.com/bosinc/pear-shared/compare/0.1.33...0.1.34) (2026-12-10)

### Features

- **StepProgress:** add step progress header component ([822bc74](https://github.com/bosinc/pear-shared/commit/822bc740eb503c267a3b5747eadea67bf7a39922))

## [0.1.33](https://github.com/bosinc/pear-shared/compare/0.1.32...0.1.33) (2026-12-04)

### Bug Fixes

- **Button:** keep MainButton accessible name while loading ([38ee593](https://github.com/bosinc/pear-shared/commit/38ee59333a6b16601852aa937b8667303afe92f6))

## [0.1.32](https://github.com/bosinc/pear-shared/compare/0.1.31...0.1.32) (2026-12-04)

### Features

- **Button:** default MainButton isAsync to true ([9f2d52a](https://github.com/bosinc/pear-shared/commit/9f2d52ab031268c3d75b4f909facabcdec7d0698))
- **Button:** use rem glyph sizes and visible focus rings ([8bb1aa0](https://github.com/bosinc/pear-shared/commit/8bb1aa0b07b54a2c038faadd1718accbae20c69f))
- **hooks:** add useQueryParamState ([ca49395](https://github.com/bosinc/pear-shared/commit/ca4939535af1f531b6594812963e7eff3084fc94))

## [0.1.31](https://github.com/bosinc/pear-shared/compare/0.1.30...0.1.31) (2026-12-02)

### Bug Fixes

- **tabs:** import Tabs from its file to break an import cycle ([d7fa103](https://github.com/bosinc/pear-shared/commit/d7fa103671df9bd8c7fa7683ba9531578a1ed3e1))

### Features

- **components:** add BottomSafeArea ([cb072cf](https://github.com/bosinc/pear-shared/commit/cb072cf39a50accea0ac6b5f96e3a444e0111242))
- **components:** add RemountOnReveal ([ed42a8e](https://github.com/bosinc/pear-shared/commit/ed42a8ebe94003969e574b80d3597971ccbf966b))
- **hooks:** add useAtomImperative ([794d4f6](https://github.com/bosinc/pear-shared/commit/794d4f6d49bc775ebb3b6aab82cca21248dfc395))
- **sortable:** add Sortable component built on @dnd-kit/react ([d935357](https://github.com/bosinc/pear-shared/commit/d93535790b266907dfb985c09265f2166f82ca49))
- **utils:** add stopEvent ([6c128eb](https://github.com/bosinc/pear-shared/commit/6c128eb9a72337f1e411082122e0540a0a5dd796))

## [0.1.30](https://github.com/bosinc/pear-shared/compare/0.1.29...0.1.30) (2026-10-28)

### Bug Fixes

- **release:** generate canonical GitHub changelog links ([728a9e0](https://github.com/bosinc/pear-shared/commit/728a9e08cc90bdf35c538d637569eb2b3bcee6de))
- **tooltip:** set bubble width to 240px on xs and 320px on md ([f33decd](https://github.com/bosinc/pear-shared/commit/f33decdc73279f107e95050cebb2d28496ae123a))
- **tooltip:** size bubble to content with a 240/320 max width ([b03fcaf](https://github.com/bosinc/pear-shared/commit/b03fcafdbb6dbcb61fe2e01003166c4890712040))

## [0.1.29](https://github.com/bosinc/pear-shared/compare/0.1.28...0.1.29) (2026-10-20)

### Bug Fixes

- **date:** default formatDateTimeDisplay timeZone to DEFAULT_TIMEZONE ([c317c57](https://github.com/bosinc/pear-shared/commit/c317c572becc717701dfa27ee16fbc778a492345))
- **numeric:** make numericFormat precision work and round numericMultiplyMany once ([0d7c891](https://github.com/bosinc/pear-shared/commit/0d7c89175b86a3ac9f9a07d725165496fe4a9b64))

### Features

- **SelectDropdown:** align menu to the right of anchor by default ([322d61e](https://github.com/bosinc/pear-shared/commit/322d61ebba1263a5db34230708dfc62b50cd4091))
- **utils:** add isInIframe device util ([7cb7aa2](https://github.com/bosinc/pear-shared/commit/7cb7aa25ce2a870b6a37668b896f077c24640519))

## [0.1.28](https://github-work/bosinc/pear-shared/compare/0.1.27...0.1.28) (2026-09-29)

### Features

- **hooks:** use 744px viewport threshold for useIsDesktop and useIsMobile ([712b2c9](https://github-work/bosinc/pear-shared/commit/712b2c9e043c8968b9b8d47b313b0fe81e5a4253))

## [0.1.27](https://github-work/bosinc/pear-shared/compare/0.1.26...0.1.27) (2026-09-16)

### Features

- **Drawer:** add styleType for MainButton footer ([9405a16](https://github-work/bosinc/pear-shared/commit/9405a166b21f12dbd3cb8678fa670f37a5eb29eb))

## [0.1.26](https://github-work/bosinc/pear-shared/compare/0.1.25...0.1.26) (2026-09-10)

### Bug Fixes

- **ErrorBoundary:** export as ComponentClass for cross-package JSX types ([6930c47](https://github-work/bosinc/pear-shared/commit/6930c476395846ba3723bc681ec485a6c6f46e05))

### Features

- **ErrorBoundary:** add ErrorBoundary component with docs ([9bb9986](https://github-work/bosinc/pear-shared/commit/9bb9986ada5384772687cdc25b0e79e474b6cea3))
- **function:** add isEmail helper with shared plausible domain check ([bcebebc](https://github-work/bosinc/pear-shared/commit/bcebebcacaf03df2d67c7687b7b732c49a45a10a))

## [0.1.25](https://github-work/bosinc/pear-shared/compare/0.1.24...0.1.25) (2026-09-08)

### Bug Fixes

- **Button:** update Button component documentation to use constants for appearance and size properties, ensuring consistency and clarity in examples ([c01e3e8](https://github-work/bosinc/pear-shared/commit/c01e3e815a72f537e198b735eff8a36a797ccebe))

### Features

- **Button:** add color property to Button component and update styles for hover and focus states to enhance visual feedback ([9330fbb](https://github-work/bosinc/pear-shared/commit/9330fbbfebb3caf66fc738332e5d32491fb44fe4))
- **Button:** add isAsync for automatic loading on Promise onClick ([03f575a](https://github-work/bosinc/pear-shared/commit/03f575a9bafab02413b285bd294ad1aca5555236))
- **function:** add isUrl helper for http(s)/mailto with domain checks ([984019d](https://github-work/bosinc/pear-shared/commit/984019d141270d75214d44a88c384e6507d00477))
- **IconButton:** implement icon and label API, add size configuration for improved accessibility and usability ([e4ac949](https://github-work/bosinc/pear-shared/commit/e4ac94931935d441c3a1ec7dd56d34991013d810))

## [0.1.24](https://github-work/bosinc/pear-shared/compare/0.1.23...0.1.24) (2026-09-02)

### Features

- **Button:** enhance Button component with new appearance and size options, introduce LegacyButton for backward compatibility, and update documentation for improved usage examples ([a5c2c70](https://github-work/bosinc/pear-shared/commit/a5c2c70fe170cf23e5eea3d7d16abd851777f979))

## [0.1.23](https://github-work/bosinc/pear-shared/compare/0.1.22...0.1.23) (2026-08-25)

### Features

- **date:** add formatDateTimeDisplay function for formatting date and time with timezone support, update constants and documentation ([636e575](https://github-work/bosinc/pear-shared/commit/636e5752ca3b64c835639ca0cca64c022035d80c))
- **date:** introduce DATE_FORMAT and TIMEZONE_MAP constants, along with DEFAULT_TIMEZONE; update documentation and refactor date utilities for improved timezone handling ([fd17676](https://github-work/bosinc/pear-shared/commit/fd17676e57e36cc557a2c2b48e2ca9825d3f113a))
- **IconButton:** introduce IconButton component with customizable aria-label and enhanced padding for better accessibility, including comprehensive documentation ([5679a28](https://github-work/bosinc/pear-shared/commit/5679a288e4dd02471c5ed6a87d49d9d1e5908fea))

## [0.1.22](https://github-work/bosinc/pear-shared/compare/0.1.21...0.1.22) (2026-08-03)

### Features

- **link-local-to-katana:** add documentation for syncing local shared with katana-web for debugging ([7d3ba1a](https://github-work/bosinc/pear-shared/commit/7d3ba1a55fae370d80baa4305ca7d2380b9f25b4))

## [0.1.21](https://github-work/bosinc/pear-shared/compare/0.1.20...0.1.21) (2026-08-03)

### Features

- **BackToTop:** add BackToTop component for smooth scrolling to top functionality and update documentation ([7b75aad](https://github-work/bosinc/pear-shared/commit/7b75aadc114da33bd76b7a473af86a63d484ba8e))
- **Drawer:** introduce FullDrawer component for full-height layout and update documentation ([daf0c08](https://github-work/bosinc/pear-shared/commit/daf0c0842339e7990a912e25eacb655ad85cc9c1))
- **SelectDropdown:** add SelectDropdown component with hooks for state management and update documentation ([3dc8e12](https://github-work/bosinc/pear-shared/commit/3dc8e121afacf76d63eab9816dcb8324ff656936))
- **styles:** add shared style helpers including thin scrollbar styles and update SelectDropdown documentation ([c760d64](https://github-work/bosinc/pear-shared/commit/c760d6468c7b5a4666d755d7b700d91dde992b0b))

## [0.1.20](https://github-work/bosinc/pear-shared/compare/0.1.19...0.1.20) (2026-07-28)

### Bug Fixes

- **Drawer:** adjust maxHeight from 100dvh to 90dvh for improved layout ([606a86d](https://github-work/bosinc/pear-shared/commit/606a86dd671353022b1c0d8754264759d4ad4666))

### Features

- **Drawer:** add stableHeight prop for fixed height layout option ([4dafc48](https://github-work/bosinc/pear-shared/commit/4dafc48a7595a015ad5cb540b3f75001e1c9a4b1))

## [0.1.19](https://github-work/bosinc/pear-shared/compare/0.1.18...0.1.19) (2026-07-23)

### Features

- **Tooltip:** enhance EllipsisTooltip with improved truncation handling and update documentation ([2762ddb](https://github-work/bosinc/pear-shared/commit/2762ddbaa6b977a878d02b6283cfb9484be774f6))

## [0.1.18](https://github-work/bosinc/pear-shared/compare/0.1.17...0.1.18) (2026-07-22)

### Bug Fixes

- **Drawer:** make 'heading' prop optional in PromptDrawerProps interface ([706f0ec](https://github-work/bosinc/pear-shared/commit/706f0ec8b5e9d7a34ff2828271a45b260f5b1996))
- **Drawer:** set default value for 'open' prop to true in Drawer components ([d25f4cc](https://github-work/bosinc/pear-shared/commit/d25f4ccfb832a789fc366741dbb3eec28e93f757))

### Features

- **Drawer:** introduce ActionDrawer component with actions support ([bf026bc](https://github-work/bosinc/pear-shared/commit/bf026bc584af08cf84134dcae69c72c675a5b95e))
- **Flex:** introduce Flex component with layout-friendly defaults and documentation ([ec38023](https://github-work/bosinc/pear-shared/commit/ec380239f26e05820141dc52dd8b459d4aa37d49))
- **Row:** add Row and Col components for 24-column layout system ([09e981c](https://github-work/bosinc/pear-shared/commit/09e981ce31ef35c72e806768ccb5f888c0c0e897))
- **Tooltip:** add EllipsisTooltip component for text truncation with tooltip support ([ba67e8d](https://github-work/bosinc/pear-shared/commit/ba67e8d3eb05fc07fa89fdb0f62006f9ddaf30c4))

## [0.1.17](https://github.com/bosinc/pear-shared/compare/0.1.16...0.1.17) (2026-07-20)

### Features

- **Tooltip:** default to click trigger and add InfoTooltip
- add date formatting utilities with date-fns and date-fns-tz support
- add `SLASH_DATE_WITH_TZ` format and update date formatting docs
- add device detection utilities and update exports
- add global styles for API tables and update documentation

### Code Refactoring

- **MenuDropdown:** adjust menu item width for better layout consistency
- **ImageGroup:** enhance image handling and update props types
- **Alert:** remove `info` severity and update related components
- **date:** update date formatting constants and remove `formatLocalizedDateInTimeZone`

### Documentation

- update useCopyToClipboard documentation for clarity and formatting

### Chores

- update tsconfig.json ignoreDeprecations for TypeScript 5.x
- update `.npmrc` and README for publish authentication configuration
- upgrade dumi to 2.4.44; update `.dumirc.ts` and ignore `.turbopack`
- update package.json scripts for prepublish and remove start script

## [0.1.16](https://github.com/bosinc/pear-shared/compare/0.1.15...0.1.16) (2026-07-08)

### Features

- update Cloudinary image optimization constants and documentation

## [0.1.15](https://github.com/bosinc/pear-shared/compare/v0.1.14...0.1.15) (2026-07-07)

### Features

- add Image component with fallback support and documentation
