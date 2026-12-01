import { atom, createStore, getDefaultStore, Provider } from 'jotai';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { type UseAtomImperativeReturn, useAtomImperative } from './index';

function renderWithStore(store?: ReturnType<typeof createStore>) {
  let result: UseAtomImperativeReturn | undefined;

  function Probe() {
    result = useAtomImperative();
    return null;
  }

  renderToString(
    store
      ? createElement(Provider, { store }, createElement(Probe))
      : createElement(Probe),
  );

  return result as UseAtomImperativeReturn;
}

describe('useAtomImperative', () => {
  it('reads and writes atoms in the nearest Provider store', () => {
    const store = createStore();
    const countAtom = atom(1);
    const { get, set } = renderWithStore(store);

    expect(get(countAtom)).toBe(1);

    set(countAtom, 5);
    expect(get(countAtom)).toBe(5);
    expect(store.get(countAtom)).toBe(5);

    set(countAtom, (prev) => prev + 1);
    expect(get(countAtom)).toBe(6);
  });

  it('returns the latest value when the store changes after render', () => {
    const store = createStore();
    const countAtom = atom(0);
    const { get } = renderWithStore(store);

    store.set(countAtom, 42);

    expect(get(countAtom)).toBe(42);
  });

  it('does not touch other stores', () => {
    const storeA = createStore();
    const storeB = createStore();
    const countAtom = atom(0);
    const a = renderWithStore(storeA);

    a.set(countAtom, 9);

    expect(storeA.get(countAtom)).toBe(9);
    expect(storeB.get(countAtom)).toBe(0);
  });

  it('falls back to the default store without a Provider', () => {
    const countAtom = atom(3);
    const { get, set } = renderWithStore();

    set(countAtom, 4);

    expect(get(countAtom)).toBe(4);
    expect(getDefaultStore().get(countAtom)).toBe(4);
  });

  it('works with writable derived atoms', () => {
    const baseAtom = atom(2);
    const doubleAtom = atom(
      (get) => get(baseAtom) * 2,
      (_get, set, next: number) => set(baseAtom, next / 2),
    );
    const { get, set } = renderWithStore(createStore());

    expect(get(doubleAtom)).toBe(4);

    set(doubleAtom, 10);
    expect(get(baseAtom)).toBe(5);
  });
});
