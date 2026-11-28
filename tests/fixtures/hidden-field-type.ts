/**
 * A custom field type whose class is not exported, imported by
 * `public-declarations.ts`.
 */
import { CFieldType } from "@craftycodie/cstruct";

class CHiddenByte extends CFieldType<number> {
  getSize(): number {
    return 1;
  }

  read(bytes: Uint8Array, offset: number): number {
    return bytes[offset] ?? 0;
  }

  write(bytes: Uint8Array, offset: number, value: number): void {
    bytes[offset] = value;
  }
}

export const hiddenByte = () => new CHiddenByte();
