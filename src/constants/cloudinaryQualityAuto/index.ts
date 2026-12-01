/**
 * Cloudinary automatic quality selection (q_auto).
 *
 * Cloudinary's intelligent quality and encoding algorithms analyze each image
 * to find the optimal compression level and encoding settings based on image
 * content and the requesting browser. Using perceptual metrics and heuristics,
 * it automatically balances file size and visual quality in real time, and
 * tunes the quality per format and content. By analyzing each image
 * individually, compression can be dialed in precisely—supplemented with
 * fine-grained encoding tweaks—to significantly reduce file size with no
 * perceptible quality loss.
 *
 * Enable automatic quality selection and encoding tuning by setting the
 * `quality` transformation parameter to `auto` (i.e. `q_auto` in the URL), or
 * by applying one of the auto options as the default image quality for the
 * product environment.
 */
export const CLOUDINARY_QUALITY_AUTO = 'auto' as const;
