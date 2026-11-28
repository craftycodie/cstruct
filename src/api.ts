import { classImpl, fieldImpl } from "./class.js";
import { setCodegen } from "./engine/codegen.js";
import { enumField } from "./factories.js";
import type { FieldType } from "./field.js";
import { cImpl } from "./impl.js";
import { offsetof, read, sizeof, write } from "./io.js";

export interface ConfigureOptions {
  /**
   * Generate specialized readers and writers with `new Function` (default
   * true). They fall back to closures automatically where code generation is
   * blocked (Content Security Policy, Cloudflare Workers). Applies to
   * schemas first read or written after the call.
   */
  codegen?: boolean;
}

function configure(options: ConfigureOptions): void {
  if (options.codegen !== undefined) {
    setCodegen(options.codegen);
  }
}

export const c = Object.assign(cImpl, {
  configure,
  /**
   * C enum stored as a numeric type. A list of names decodes to the names;
   * an object or TypeScript enum decodes to its member values (zod 4 style).
   */
  enum: enumField,
  field: fieldImpl,
  class: classImpl,
  read,
  write,
  sizeof,
  offsetof,
});
export namespace c {
  export type FieldOptions = cImpl.FieldOptions;
  export type Endian = cImpl.Endian;
  export type StructOptions = import("./options.js").StructOptions;
  export type ReadOptions = import("./options.js").ReadOptions;
  export type WriteOptions = import("./options.js").WriteOptions;
  export type StructFields = cImpl.StructFields;
  export type StructSchemaToTS<F extends StructFields> =
    cImpl.StructSchemaToTS<F>;
  export type infer<T> = cImpl.infer<T>;
  /** Accepted write type: padding omitted; magic, unions and defaults optional. */
  export type input<T> = cImpl.input<T>;
  /** Decoded read type (same as `c.infer`). */
  export type output<T> = cImpl.output<T>;
  export type Array<
    T extends FieldType = FieldType,
    N extends number = number,
  > = cImpl.Array<T, N>;
  export type Struct<F extends StructFields = StructFields> = cImpl.Struct<F>;
  export type StructField = cImpl.StructField;
  export type UnionOf<
    Arms extends readonly import("./unions.js").UnionArmInput[],
  > = cImpl.UnionOf<Arms>;
}
