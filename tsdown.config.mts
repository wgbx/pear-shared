import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'tsdown';

const tsgoPath = fileURLToPath(
  new URL('./bin/tsc', import.meta.resolve('@typescript/native/package.json')),
);

const MINGCUTE = '@mingcute/react';
const MINGCUTE_IMPORT_RE =
  /import\s*\{([^}]*)\}\s*from\s*(['"])@mingcute\/react\2;?/g;
const MINGCUTE_EXPORT_RE =
  /export\s*\{([^}]+)\}\s*from\s*['"]\.\/icons\/(.+?)\.js['"]/g;

// Maps each icon name to the file under `@mingcute/react/<file>` that exports it.
function readMingcuteIconFiles(): Map<string, string> {
  // The "." export only has an `import` condition, so resolve it like ESM does.
  const entry = fileURLToPath(import.meta.resolve(MINGCUTE));
  const source = readFileSync(entry, 'utf8');
  const files = new Map<string, string>();
  for (const [, names, file] of source.matchAll(MINGCUTE_EXPORT_RE)) {
    for (const name of names.split(',')) {
      files.set(name.trim(), file);
    }
  }
  return files;
}

/**
 * Rewrites `import { CloseLine } from '@mingcute/react'` into
 * `import { CloseLine } from '@mingcute/react/close'` in the published output.
 *
 * The root entry re-exports every icon module. Consumers that do not
 * tree-shake (Vitest, Node) would load all of them, so the package ships
 * per-icon imports while the source keeps the short form.
 */
function mingcuteSubpathImports() {
  let iconFiles: Map<string, string> | undefined;

  return {
    name: 'mingcute-subpath-imports',
    transform(code: string, id: string) {
      if (!code.includes(MINGCUTE)) {
        return null;
      }

      iconFiles ??= readMingcuteIconFiles();
      const files = iconFiles;

      const next = code.replace(
        MINGCUTE_IMPORT_RE,
        (_match, specifiers: string) => {
          const byFile = new Map<string, string[]>();

          for (const raw of specifiers.split(',')) {
            const specifier = raw.trim();
            if (!specifier) {
              continue;
            }
            const [imported] = specifier.split(/\s+as\s+/);
            const file = files.get(imported);
            if (specifier.startsWith('type ') || !file) {
              throw new Error(
                `[mingcute-subpath-imports] Cannot map "${specifier}" from ${MINGCUTE} in ${id}`,
              );
            }
            byFile.set(file, [...(byFile.get(file) ?? []), specifier]);
          }

          return [...byFile]
            .map(
              ([file, names]) =>
                `import { ${names.join(', ')} } from '${MINGCUTE}/${file}';`,
            )
            .join('\n');
        },
      );

      // Any other form of root import (export-from, namespace, side effect)
      // would silently keep loading every icon, so fail the build instead.
      if (next.includes(`'${MINGCUTE}'`) || next.includes(`"${MINGCUTE}"`)) {
        throw new Error(
          `[mingcute-subpath-imports] Unsupported import of ${MINGCUTE} in ${id}; use named imports.`,
        );
      }

      return next === code ? null : { code: next, map: null };
    },
  };
}

export default defineConfig({
  entry: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/*.{test,spec,e2e}.{ts,tsx}',
    '!src/**/{demos,fixtures,__test,__tests,__tests__,__snapshots__}/**',
  ],
  root: 'src',
  outDir: 'dist',
  format: 'esm',
  platform: 'neutral',
  target: 'es2015',
  // Preserve module boundaries and their 'use client' directives.
  unbundle: true,
  checks: { moduleLevelDirective: false },
  tsconfig: 'tsconfig.build.json',
  plugins: [mingcuteSubpathImports()],
  dts: {
    generator: 'tsgo',
    tsgo: { path: tsgoPath },
  },
  deps: {
    // Keep SVG component imports for the consuming application's SVGR loader.
    neverBundle: [/\.svg$/i],
    onlyBundle: [],
  },
  copy: {
    from: ['src/**/*.svg', 'src/**/*.d.ts'],
    to: 'dist',
    flatten: false,
  },
  report: { summary: true },
});
