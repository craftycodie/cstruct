export * from "./api.js";
export type { CArray } from "./array.js";
export { type ClassCtor, isClassCtor } from "./class.js";
export {
  CStructError,
  type CStructOperation,
  type CStructPathSegment,
} from "./errors.js";
export {
  type CAnnotatedField,
  CClassField,
  CStructField,
  type FieldOptions,
  type FieldType,
  isCClassField,
  isCStructField,
  type StructFieldType,
  type StructFieldValue,
} from "./field.js";
export {
  CBigint,
  CBitfield,
  CBits,
  CBool,
  CBytes,
  CEnum,
  CFieldType,
  CMagicNumber,
  CMagicString,
  CNumber,
  CPadding,
  CString,
  CWString,
  type EnumLike,
  isCFieldType,
  type StringEncoding,
} from "./field-types/index.js";
export { time64_t } from "./field-types/time.js";
export {
  CMatch,
  type MatchArm,
  type MatchArms,
  type MatchOptions,
} from "./match.js";
export type { OptionalInput } from "./modifiers.js";
export type { CNullable } from "./nullable.js";
// input/output are exported so declaration files that inline chain methods
// (.assert, .default, .nullable, .transform) can name them through the package.
export type {
  input,
  output,
  Struct,
  StructFields,
  StructInput,
} from "./struct.js";
export type { CTransform } from "./transform.js";
export type {
  CDiscriminatedUnion,
  CUnion,
  UnionArmInput,
  UnionArmSchema,
  UnionArmType,
  UnionWhen,
} from "./unions.js";
export { FlattenIntersection, Tuple, UnionToIntersection } from "./utils.js";
