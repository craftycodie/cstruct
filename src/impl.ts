// biome-ignore-all lint/performance/noNamespaceImport: cImpl wires struct and factory modules via export import
import { type CArray, CArray as CArrayClass } from "./array.js";
import { installChain } from "./chain.js";
import { setStructFactory } from "./class.js";
import * as fieldFactories from "./factories.js";
import {
  CAnnotatedField,
  CClassField,
  CStructField,
  type FieldType,
  type FieldOptions as IFieldOptions,
} from "./field.js";
import { CFieldType, type Endian as EndianType } from "./field-type.js";
import * as structCore from "./struct.js";
import { CDiscriminatedUnion } from "./unions.js";

export namespace cImpl {
  export type FieldOptions = IFieldOptions;
  export type Endian = EndianType;

  export import Struct = structCore.Struct;
  export import struct = structCore.struct;
  export type StructFields = structCore.StructFields;
  export type StructSchemaToTS<F extends StructFields> =
    structCore.StructSchemaToTS<F>;
  export type infer<T> = structCore.infer<T>;
  export type input<T> = structCore.input<T>;
  export type output<T> = structCore.output<T>;
  export type UnionOf<
    Arms extends readonly import("./unions.js").UnionArmInput[],
  > = structCore.UnionOf<Arms>;
  export type StructField = structCore.StructField;

  export import endian = fieldFactories.endian;
  export import array = fieldFactories.array;
  export import string = fieldFactories.string;
  export import wstring = fieldFactories.wstring;
  export import String = fieldFactories.String;
  export import WString = fieldFactories.WString;
  export import Time64 = fieldFactories.Time64;
  export import bits = fieldFactories.bits;
  export import bool = fieldFactories.bool;
  export import bytes = fieldFactories.bytes;
  export import MagicNumber = fieldFactories.MagicNumber;
  export import MagicString = fieldFactories.MagicString;
  export import union = fieldFactories.union;
  export import Bitfield = fieldFactories.Bitfield;
  export import Enum = fieldFactories.Enum;
  export import Union = fieldFactories.Union;
  export import discriminatedUnion = fieldFactories.discriminatedUnion;
  export import match = fieldFactories.match;
  export import arm = fieldFactories.arm;
  export import when = fieldFactories.when;
  export import u8 = fieldFactories.u8;
  export import u16 = fieldFactories.u16;
  export import u32 = fieldFactories.u32;
  export import u64 = fieldFactories.u64;
  export import i8 = fieldFactories.i8;
  export import i16 = fieldFactories.i16;
  export import i32 = fieldFactories.i32;
  export import i64 = fieldFactories.i64;
  export import f32 = fieldFactories.f32;
  export import f64 = fieldFactories.f64;
  export import pad = fieldFactories.pad;
  export import Pad = fieldFactories.Pad;

  export type Array<
    T extends FieldType = FieldType,
    N extends number = number,
  > = CArray<T, N>;
}

setStructFactory((fields, options, ctor) =>
  cImpl.struct(fields, options).bindClass(ctor)
);

installChain(
  CFieldType.prototype,
  structCore.Struct.prototype,
  CArrayClass.prototype,
  CDiscriminatedUnion.prototype,
  CStructField.prototype,
  CClassField.prototype,
  CAnnotatedField.prototype
);
