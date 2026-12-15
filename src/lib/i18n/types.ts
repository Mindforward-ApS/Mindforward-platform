// Dictionary typing. The Danish dictionaries are `as const`; every other language must have exactly the same shape
// (same keys, same tuple lengths) but any string values. A missing or extra key in en*.ts fails the typecheck.
export type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly unknown[]
        ? { readonly [K in keyof T]: Widen<T[K]> }
        : T extends object
          ? { readonly [K in keyof T]: Widen<T[K]> }
          : T;
