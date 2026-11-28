import { asCStructError } from "../errors.js";
import type { ResolvedWrite } from "../options.js";
import { type Codec, NO_PARENT } from "./codec.js";
import { type BytesLike, checkRange, createCtx } from "./ctx.js";

/** Top-level read: bounds check once, wrap errors as CStructError. */
export function runRead<T>(
  codec: Codec<T>,
  size: number,
  buffer: BytesLike,
  offset: number
): T {
  try {
    const ctx = createCtx(buffer);
    checkRange(ctx.u8, offset, size);
    return codec.read(ctx, offset, NO_PARENT);
  } catch (error) {
    throw asCStructError(error, "read");
  }
}

/** Top-level write into fresh bytes or a zeroed range of `into`. */
export function runWrite(
  codec: Codec,
  size: number,
  data: unknown,
  { into, offset }: ResolvedWrite
): Uint8Array {
  const target = into ?? new Uint8Array(size);
  const at = into ? offset : 0;
  try {
    const ctx = createCtx(target);
    if (into) {
      checkRange(ctx.u8, at, size);
      ctx.u8.fill(0, at, at + size);
    }
    codec.write(ctx, at, data, NO_PARENT);
  } catch (error) {
    throw asCStructError(error, "write");
  }
  return target;
}
