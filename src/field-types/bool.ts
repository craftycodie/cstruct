import {
  COMPILE,
  type Codec,
  type CompileEnv,
  expected,
  readWith,
  writeWith,
} from "../engine/codec.js";
import type { FieldOptions } from "../field.js";
import { CFieldType, type Endian } from "../field-type.js";

const BOOL_CODEC: Codec<boolean> = {
  read: (ctx, at) => ctx.u8[at] !== 0,
  write: (ctx, at, value) => {
    if (value === undefined || value === null) {
      expected("boolean", value);
    }
    ctx.u8[at] = value ? 1 : 0;
  },
};

/** Single-byte boolean (0 = false, non-zero = true on read; writes 0 or 1). */
export class CBool<const O extends FieldOptions = {}> extends CFieldType<
  boolean,
  O
> {
  getSize(): number {
    return 1;
  }

  read(buffer: Uint8Array, offset: number, endian: Endian): boolean {
    return readWith(this, buffer, offset, endian);
  }

  write(
    buffer: Uint8Array,
    offset: number,
    value: boolean,
    endian: Endian
  ): void {
    writeWith(this, buffer, offset, value, endian);
  }

  [COMPILE](_env: CompileEnv): Codec<boolean> {
    return BOOL_CODEC;
  }
}

export const bool = <const O extends FieldOptions = {}>(options?: O) =>
  new CBool(options);
