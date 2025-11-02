
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model PageAccessCounter
 * 
 */
export type PageAccessCounter = $Result.DefaultSelection<Prisma.$PageAccessCounterPayload>
/**
 * Model ForgottenCart
 * 
 */
export type ForgottenCart = $Result.DefaultSelection<Prisma.$ForgottenCartPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more PageAccessCounters
 * const pageAccessCounters = await prisma.pageAccessCounter.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more PageAccessCounters
   * const pageAccessCounters = await prisma.pageAccessCounter.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P]): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number }): $Utils.JsPromise<R>

  /**
   * Executes a raw MongoDB command and returns the result of it.
   * @example
   * ```
   * const user = await prisma.$runCommandRaw({
   *   aggregate: 'User',
   *   pipeline: [{ $match: { name: 'Bob' } }, { $project: { email: true, _id: false } }],
   *   explain: false,
   * })
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $runCommandRaw(command: Prisma.InputJsonObject): Prisma.PrismaPromise<Prisma.JsonObject>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.pageAccessCounter`: Exposes CRUD operations for the **PageAccessCounter** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PageAccessCounters
    * const pageAccessCounters = await prisma.pageAccessCounter.findMany()
    * ```
    */
  get pageAccessCounter(): Prisma.PageAccessCounterDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.forgottenCart`: Exposes CRUD operations for the **ForgottenCart** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ForgottenCarts
    * const forgottenCarts = await prisma.forgottenCart.findMany()
    * ```
    */
  get forgottenCart(): Prisma.ForgottenCartDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.18.0
   * Query Engine version: 34b5a692b7bd79939a9a2c3ef97d816e749cda2f
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    PageAccessCounter: 'PageAccessCounter',
    ForgottenCart: 'ForgottenCart'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "pageAccessCounter" | "forgottenCart"
      txIsolationLevel: never
    }
    model: {
      PageAccessCounter: {
        payload: Prisma.$PageAccessCounterPayload<ExtArgs>
        fields: Prisma.PageAccessCounterFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PageAccessCounterFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PageAccessCounterPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PageAccessCounterFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PageAccessCounterPayload>
          }
          findFirst: {
            args: Prisma.PageAccessCounterFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PageAccessCounterPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PageAccessCounterFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PageAccessCounterPayload>
          }
          findMany: {
            args: Prisma.PageAccessCounterFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PageAccessCounterPayload>[]
          }
          create: {
            args: Prisma.PageAccessCounterCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PageAccessCounterPayload>
          }
          createMany: {
            args: Prisma.PageAccessCounterCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.PageAccessCounterDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PageAccessCounterPayload>
          }
          update: {
            args: Prisma.PageAccessCounterUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PageAccessCounterPayload>
          }
          deleteMany: {
            args: Prisma.PageAccessCounterDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PageAccessCounterUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PageAccessCounterUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PageAccessCounterPayload>
          }
          aggregate: {
            args: Prisma.PageAccessCounterAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePageAccessCounter>
          }
          groupBy: {
            args: Prisma.PageAccessCounterGroupByArgs<ExtArgs>
            result: $Utils.Optional<PageAccessCounterGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.PageAccessCounterFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.PageAccessCounterAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.PageAccessCounterCountArgs<ExtArgs>
            result: $Utils.Optional<PageAccessCounterCountAggregateOutputType> | number
          }
        }
      }
      ForgottenCart: {
        payload: Prisma.$ForgottenCartPayload<ExtArgs>
        fields: Prisma.ForgottenCartFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ForgottenCartFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ForgottenCartPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ForgottenCartFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ForgottenCartPayload>
          }
          findFirst: {
            args: Prisma.ForgottenCartFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ForgottenCartPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ForgottenCartFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ForgottenCartPayload>
          }
          findMany: {
            args: Prisma.ForgottenCartFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ForgottenCartPayload>[]
          }
          create: {
            args: Prisma.ForgottenCartCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ForgottenCartPayload>
          }
          createMany: {
            args: Prisma.ForgottenCartCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.ForgottenCartDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ForgottenCartPayload>
          }
          update: {
            args: Prisma.ForgottenCartUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ForgottenCartPayload>
          }
          deleteMany: {
            args: Prisma.ForgottenCartDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ForgottenCartUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ForgottenCartUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ForgottenCartPayload>
          }
          aggregate: {
            args: Prisma.ForgottenCartAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateForgottenCart>
          }
          groupBy: {
            args: Prisma.ForgottenCartGroupByArgs<ExtArgs>
            result: $Utils.Optional<ForgottenCartGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.ForgottenCartFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.ForgottenCartAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.ForgottenCartCountArgs<ExtArgs>
            result: $Utils.Optional<ForgottenCartCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $runCommandRaw: {
          args: Prisma.InputJsonObject,
          result: Prisma.JsonObject
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    pageAccessCounter?: PageAccessCounterOmit
    forgottenCart?: ForgottenCartOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */



  /**
   * Models
   */

  /**
   * Model PageAccessCounter
   */

  export type AggregatePageAccessCounter = {
    _count: PageAccessCounterCountAggregateOutputType | null
    _min: PageAccessCounterMinAggregateOutputType | null
    _max: PageAccessCounterMaxAggregateOutputType | null
  }

  export type PageAccessCounterMinAggregateOutputType = {
    id: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type PageAccessCounterMaxAggregateOutputType = {
    id: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type PageAccessCounterCountAggregateOutputType = {
    id: number
    metadata: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type PageAccessCounterMinAggregateInputType = {
    id?: true
    created_at?: true
    updated_at?: true
  }

  export type PageAccessCounterMaxAggregateInputType = {
    id?: true
    created_at?: true
    updated_at?: true
  }

  export type PageAccessCounterCountAggregateInputType = {
    id?: true
    metadata?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type PageAccessCounterAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PageAccessCounter to aggregate.
     */
    where?: PageAccessCounterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PageAccessCounters to fetch.
     */
    orderBy?: PageAccessCounterOrderByWithRelationInput | PageAccessCounterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PageAccessCounterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PageAccessCounters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PageAccessCounters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PageAccessCounters
    **/
    _count?: true | PageAccessCounterCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PageAccessCounterMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PageAccessCounterMaxAggregateInputType
  }

  export type GetPageAccessCounterAggregateType<T extends PageAccessCounterAggregateArgs> = {
        [P in keyof T & keyof AggregatePageAccessCounter]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePageAccessCounter[P]>
      : GetScalarType<T[P], AggregatePageAccessCounter[P]>
  }




  export type PageAccessCounterGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PageAccessCounterWhereInput
    orderBy?: PageAccessCounterOrderByWithAggregationInput | PageAccessCounterOrderByWithAggregationInput[]
    by: PageAccessCounterScalarFieldEnum[] | PageAccessCounterScalarFieldEnum
    having?: PageAccessCounterScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PageAccessCounterCountAggregateInputType | true
    _min?: PageAccessCounterMinAggregateInputType
    _max?: PageAccessCounterMaxAggregateInputType
  }

  export type PageAccessCounterGroupByOutputType = {
    id: string
    metadata: JsonValue
    created_at: Date
    updated_at: Date
    _count: PageAccessCounterCountAggregateOutputType | null
    _min: PageAccessCounterMinAggregateOutputType | null
    _max: PageAccessCounterMaxAggregateOutputType | null
  }

  type GetPageAccessCounterGroupByPayload<T extends PageAccessCounterGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PageAccessCounterGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PageAccessCounterGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PageAccessCounterGroupByOutputType[P]>
            : GetScalarType<T[P], PageAccessCounterGroupByOutputType[P]>
        }
      >
    >


  export type PageAccessCounterSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    metadata?: boolean
    created_at?: boolean
    updated_at?: boolean
  }, ExtArgs["result"]["pageAccessCounter"]>



  export type PageAccessCounterSelectScalar = {
    id?: boolean
    metadata?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type PageAccessCounterOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "metadata" | "created_at" | "updated_at", ExtArgs["result"]["pageAccessCounter"]>

  export type $PageAccessCounterPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PageAccessCounter"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      metadata: Prisma.JsonValue
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["pageAccessCounter"]>
    composites: {}
  }

  type PageAccessCounterGetPayload<S extends boolean | null | undefined | PageAccessCounterDefaultArgs> = $Result.GetResult<Prisma.$PageAccessCounterPayload, S>

  type PageAccessCounterCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PageAccessCounterFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PageAccessCounterCountAggregateInputType | true
    }

  export interface PageAccessCounterDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PageAccessCounter'], meta: { name: 'PageAccessCounter' } }
    /**
     * Find zero or one PageAccessCounter that matches the filter.
     * @param {PageAccessCounterFindUniqueArgs} args - Arguments to find a PageAccessCounter
     * @example
     * // Get one PageAccessCounter
     * const pageAccessCounter = await prisma.pageAccessCounter.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PageAccessCounterFindUniqueArgs>(args: SelectSubset<T, PageAccessCounterFindUniqueArgs<ExtArgs>>): Prisma__PageAccessCounterClient<$Result.GetResult<Prisma.$PageAccessCounterPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PageAccessCounter that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PageAccessCounterFindUniqueOrThrowArgs} args - Arguments to find a PageAccessCounter
     * @example
     * // Get one PageAccessCounter
     * const pageAccessCounter = await prisma.pageAccessCounter.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PageAccessCounterFindUniqueOrThrowArgs>(args: SelectSubset<T, PageAccessCounterFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PageAccessCounterClient<$Result.GetResult<Prisma.$PageAccessCounterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PageAccessCounter that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PageAccessCounterFindFirstArgs} args - Arguments to find a PageAccessCounter
     * @example
     * // Get one PageAccessCounter
     * const pageAccessCounter = await prisma.pageAccessCounter.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PageAccessCounterFindFirstArgs>(args?: SelectSubset<T, PageAccessCounterFindFirstArgs<ExtArgs>>): Prisma__PageAccessCounterClient<$Result.GetResult<Prisma.$PageAccessCounterPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PageAccessCounter that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PageAccessCounterFindFirstOrThrowArgs} args - Arguments to find a PageAccessCounter
     * @example
     * // Get one PageAccessCounter
     * const pageAccessCounter = await prisma.pageAccessCounter.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PageAccessCounterFindFirstOrThrowArgs>(args?: SelectSubset<T, PageAccessCounterFindFirstOrThrowArgs<ExtArgs>>): Prisma__PageAccessCounterClient<$Result.GetResult<Prisma.$PageAccessCounterPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PageAccessCounters that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PageAccessCounterFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PageAccessCounters
     * const pageAccessCounters = await prisma.pageAccessCounter.findMany()
     * 
     * // Get first 10 PageAccessCounters
     * const pageAccessCounters = await prisma.pageAccessCounter.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const pageAccessCounterWithIdOnly = await prisma.pageAccessCounter.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PageAccessCounterFindManyArgs>(args?: SelectSubset<T, PageAccessCounterFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PageAccessCounterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PageAccessCounter.
     * @param {PageAccessCounterCreateArgs} args - Arguments to create a PageAccessCounter.
     * @example
     * // Create one PageAccessCounter
     * const PageAccessCounter = await prisma.pageAccessCounter.create({
     *   data: {
     *     // ... data to create a PageAccessCounter
     *   }
     * })
     * 
     */
    create<T extends PageAccessCounterCreateArgs>(args: SelectSubset<T, PageAccessCounterCreateArgs<ExtArgs>>): Prisma__PageAccessCounterClient<$Result.GetResult<Prisma.$PageAccessCounterPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PageAccessCounters.
     * @param {PageAccessCounterCreateManyArgs} args - Arguments to create many PageAccessCounters.
     * @example
     * // Create many PageAccessCounters
     * const pageAccessCounter = await prisma.pageAccessCounter.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PageAccessCounterCreateManyArgs>(args?: SelectSubset<T, PageAccessCounterCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a PageAccessCounter.
     * @param {PageAccessCounterDeleteArgs} args - Arguments to delete one PageAccessCounter.
     * @example
     * // Delete one PageAccessCounter
     * const PageAccessCounter = await prisma.pageAccessCounter.delete({
     *   where: {
     *     // ... filter to delete one PageAccessCounter
     *   }
     * })
     * 
     */
    delete<T extends PageAccessCounterDeleteArgs>(args: SelectSubset<T, PageAccessCounterDeleteArgs<ExtArgs>>): Prisma__PageAccessCounterClient<$Result.GetResult<Prisma.$PageAccessCounterPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PageAccessCounter.
     * @param {PageAccessCounterUpdateArgs} args - Arguments to update one PageAccessCounter.
     * @example
     * // Update one PageAccessCounter
     * const pageAccessCounter = await prisma.pageAccessCounter.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PageAccessCounterUpdateArgs>(args: SelectSubset<T, PageAccessCounterUpdateArgs<ExtArgs>>): Prisma__PageAccessCounterClient<$Result.GetResult<Prisma.$PageAccessCounterPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PageAccessCounters.
     * @param {PageAccessCounterDeleteManyArgs} args - Arguments to filter PageAccessCounters to delete.
     * @example
     * // Delete a few PageAccessCounters
     * const { count } = await prisma.pageAccessCounter.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PageAccessCounterDeleteManyArgs>(args?: SelectSubset<T, PageAccessCounterDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PageAccessCounters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PageAccessCounterUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PageAccessCounters
     * const pageAccessCounter = await prisma.pageAccessCounter.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PageAccessCounterUpdateManyArgs>(args: SelectSubset<T, PageAccessCounterUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PageAccessCounter.
     * @param {PageAccessCounterUpsertArgs} args - Arguments to update or create a PageAccessCounter.
     * @example
     * // Update or create a PageAccessCounter
     * const pageAccessCounter = await prisma.pageAccessCounter.upsert({
     *   create: {
     *     // ... data to create a PageAccessCounter
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PageAccessCounter we want to update
     *   }
     * })
     */
    upsert<T extends PageAccessCounterUpsertArgs>(args: SelectSubset<T, PageAccessCounterUpsertArgs<ExtArgs>>): Prisma__PageAccessCounterClient<$Result.GetResult<Prisma.$PageAccessCounterPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PageAccessCounters that matches the filter.
     * @param {PageAccessCounterFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const pageAccessCounter = await prisma.pageAccessCounter.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: PageAccessCounterFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a PageAccessCounter.
     * @param {PageAccessCounterAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const pageAccessCounter = await prisma.pageAccessCounter.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: PageAccessCounterAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of PageAccessCounters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PageAccessCounterCountArgs} args - Arguments to filter PageAccessCounters to count.
     * @example
     * // Count the number of PageAccessCounters
     * const count = await prisma.pageAccessCounter.count({
     *   where: {
     *     // ... the filter for the PageAccessCounters we want to count
     *   }
     * })
    **/
    count<T extends PageAccessCounterCountArgs>(
      args?: Subset<T, PageAccessCounterCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PageAccessCounterCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PageAccessCounter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PageAccessCounterAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PageAccessCounterAggregateArgs>(args: Subset<T, PageAccessCounterAggregateArgs>): Prisma.PrismaPromise<GetPageAccessCounterAggregateType<T>>

    /**
     * Group by PageAccessCounter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PageAccessCounterGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PageAccessCounterGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PageAccessCounterGroupByArgs['orderBy'] }
        : { orderBy?: PageAccessCounterGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PageAccessCounterGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPageAccessCounterGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PageAccessCounter model
   */
  readonly fields: PageAccessCounterFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PageAccessCounter.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PageAccessCounterClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PageAccessCounter model
   */
  interface PageAccessCounterFieldRefs {
    readonly id: FieldRef<"PageAccessCounter", 'String'>
    readonly metadata: FieldRef<"PageAccessCounter", 'Json'>
    readonly created_at: FieldRef<"PageAccessCounter", 'DateTime'>
    readonly updated_at: FieldRef<"PageAccessCounter", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PageAccessCounter findUnique
   */
  export type PageAccessCounterFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PageAccessCounter
     */
    select?: PageAccessCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PageAccessCounter
     */
    omit?: PageAccessCounterOmit<ExtArgs> | null
    /**
     * Filter, which PageAccessCounter to fetch.
     */
    where: PageAccessCounterWhereUniqueInput
  }

  /**
   * PageAccessCounter findUniqueOrThrow
   */
  export type PageAccessCounterFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PageAccessCounter
     */
    select?: PageAccessCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PageAccessCounter
     */
    omit?: PageAccessCounterOmit<ExtArgs> | null
    /**
     * Filter, which PageAccessCounter to fetch.
     */
    where: PageAccessCounterWhereUniqueInput
  }

  /**
   * PageAccessCounter findFirst
   */
  export type PageAccessCounterFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PageAccessCounter
     */
    select?: PageAccessCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PageAccessCounter
     */
    omit?: PageAccessCounterOmit<ExtArgs> | null
    /**
     * Filter, which PageAccessCounter to fetch.
     */
    where?: PageAccessCounterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PageAccessCounters to fetch.
     */
    orderBy?: PageAccessCounterOrderByWithRelationInput | PageAccessCounterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PageAccessCounters.
     */
    cursor?: PageAccessCounterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PageAccessCounters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PageAccessCounters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PageAccessCounters.
     */
    distinct?: PageAccessCounterScalarFieldEnum | PageAccessCounterScalarFieldEnum[]
  }

  /**
   * PageAccessCounter findFirstOrThrow
   */
  export type PageAccessCounterFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PageAccessCounter
     */
    select?: PageAccessCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PageAccessCounter
     */
    omit?: PageAccessCounterOmit<ExtArgs> | null
    /**
     * Filter, which PageAccessCounter to fetch.
     */
    where?: PageAccessCounterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PageAccessCounters to fetch.
     */
    orderBy?: PageAccessCounterOrderByWithRelationInput | PageAccessCounterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PageAccessCounters.
     */
    cursor?: PageAccessCounterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PageAccessCounters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PageAccessCounters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PageAccessCounters.
     */
    distinct?: PageAccessCounterScalarFieldEnum | PageAccessCounterScalarFieldEnum[]
  }

  /**
   * PageAccessCounter findMany
   */
  export type PageAccessCounterFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PageAccessCounter
     */
    select?: PageAccessCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PageAccessCounter
     */
    omit?: PageAccessCounterOmit<ExtArgs> | null
    /**
     * Filter, which PageAccessCounters to fetch.
     */
    where?: PageAccessCounterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PageAccessCounters to fetch.
     */
    orderBy?: PageAccessCounterOrderByWithRelationInput | PageAccessCounterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PageAccessCounters.
     */
    cursor?: PageAccessCounterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PageAccessCounters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PageAccessCounters.
     */
    skip?: number
    distinct?: PageAccessCounterScalarFieldEnum | PageAccessCounterScalarFieldEnum[]
  }

  /**
   * PageAccessCounter create
   */
  export type PageAccessCounterCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PageAccessCounter
     */
    select?: PageAccessCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PageAccessCounter
     */
    omit?: PageAccessCounterOmit<ExtArgs> | null
    /**
     * The data needed to create a PageAccessCounter.
     */
    data: XOR<PageAccessCounterCreateInput, PageAccessCounterUncheckedCreateInput>
  }

  /**
   * PageAccessCounter createMany
   */
  export type PageAccessCounterCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PageAccessCounters.
     */
    data: PageAccessCounterCreateManyInput | PageAccessCounterCreateManyInput[]
  }

  /**
   * PageAccessCounter update
   */
  export type PageAccessCounterUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PageAccessCounter
     */
    select?: PageAccessCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PageAccessCounter
     */
    omit?: PageAccessCounterOmit<ExtArgs> | null
    /**
     * The data needed to update a PageAccessCounter.
     */
    data: XOR<PageAccessCounterUpdateInput, PageAccessCounterUncheckedUpdateInput>
    /**
     * Choose, which PageAccessCounter to update.
     */
    where: PageAccessCounterWhereUniqueInput
  }

  /**
   * PageAccessCounter updateMany
   */
  export type PageAccessCounterUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PageAccessCounters.
     */
    data: XOR<PageAccessCounterUpdateManyMutationInput, PageAccessCounterUncheckedUpdateManyInput>
    /**
     * Filter which PageAccessCounters to update
     */
    where?: PageAccessCounterWhereInput
    /**
     * Limit how many PageAccessCounters to update.
     */
    limit?: number
  }

  /**
   * PageAccessCounter upsert
   */
  export type PageAccessCounterUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PageAccessCounter
     */
    select?: PageAccessCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PageAccessCounter
     */
    omit?: PageAccessCounterOmit<ExtArgs> | null
    /**
     * The filter to search for the PageAccessCounter to update in case it exists.
     */
    where: PageAccessCounterWhereUniqueInput
    /**
     * In case the PageAccessCounter found by the `where` argument doesn't exist, create a new PageAccessCounter with this data.
     */
    create: XOR<PageAccessCounterCreateInput, PageAccessCounterUncheckedCreateInput>
    /**
     * In case the PageAccessCounter was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PageAccessCounterUpdateInput, PageAccessCounterUncheckedUpdateInput>
  }

  /**
   * PageAccessCounter delete
   */
  export type PageAccessCounterDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PageAccessCounter
     */
    select?: PageAccessCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PageAccessCounter
     */
    omit?: PageAccessCounterOmit<ExtArgs> | null
    /**
     * Filter which PageAccessCounter to delete.
     */
    where: PageAccessCounterWhereUniqueInput
  }

  /**
   * PageAccessCounter deleteMany
   */
  export type PageAccessCounterDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PageAccessCounters to delete
     */
    where?: PageAccessCounterWhereInput
    /**
     * Limit how many PageAccessCounters to delete.
     */
    limit?: number
  }

  /**
   * PageAccessCounter findRaw
   */
  export type PageAccessCounterFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * PageAccessCounter aggregateRaw
   */
  export type PageAccessCounterAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * PageAccessCounter without action
   */
  export type PageAccessCounterDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PageAccessCounter
     */
    select?: PageAccessCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PageAccessCounter
     */
    omit?: PageAccessCounterOmit<ExtArgs> | null
  }


  /**
   * Model ForgottenCart
   */

  export type AggregateForgottenCart = {
    _count: ForgottenCartCountAggregateOutputType | null
    _avg: ForgottenCartAvgAggregateOutputType | null
    _sum: ForgottenCartSumAggregateOutputType | null
    _min: ForgottenCartMinAggregateOutputType | null
    _max: ForgottenCartMaxAggregateOutputType | null
  }

  export type ForgottenCartAvgAggregateOutputType = {
    amount: number | null
  }

  export type ForgottenCartSumAggregateOutputType = {
    amount: number | null
  }

  export type ForgottenCartMinAggregateOutputType = {
    id: string | null
    created_at: Date | null
    updated_at: Date | null
    user_id: string | null
    aggregation_product_id: string | null
    guarantee_id: string | null
    amount: number | null
  }

  export type ForgottenCartMaxAggregateOutputType = {
    id: string | null
    created_at: Date | null
    updated_at: Date | null
    user_id: string | null
    aggregation_product_id: string | null
    guarantee_id: string | null
    amount: number | null
  }

  export type ForgottenCartCountAggregateOutputType = {
    id: number
    created_at: number
    updated_at: number
    user_id: number
    aggregation_product_id: number
    guarantee_id: number
    amount: number
    _all: number
  }


  export type ForgottenCartAvgAggregateInputType = {
    amount?: true
  }

  export type ForgottenCartSumAggregateInputType = {
    amount?: true
  }

  export type ForgottenCartMinAggregateInputType = {
    id?: true
    created_at?: true
    updated_at?: true
    user_id?: true
    aggregation_product_id?: true
    guarantee_id?: true
    amount?: true
  }

  export type ForgottenCartMaxAggregateInputType = {
    id?: true
    created_at?: true
    updated_at?: true
    user_id?: true
    aggregation_product_id?: true
    guarantee_id?: true
    amount?: true
  }

  export type ForgottenCartCountAggregateInputType = {
    id?: true
    created_at?: true
    updated_at?: true
    user_id?: true
    aggregation_product_id?: true
    guarantee_id?: true
    amount?: true
    _all?: true
  }

  export type ForgottenCartAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ForgottenCart to aggregate.
     */
    where?: ForgottenCartWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ForgottenCarts to fetch.
     */
    orderBy?: ForgottenCartOrderByWithRelationInput | ForgottenCartOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ForgottenCartWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ForgottenCarts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ForgottenCarts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ForgottenCarts
    **/
    _count?: true | ForgottenCartCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ForgottenCartAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ForgottenCartSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ForgottenCartMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ForgottenCartMaxAggregateInputType
  }

  export type GetForgottenCartAggregateType<T extends ForgottenCartAggregateArgs> = {
        [P in keyof T & keyof AggregateForgottenCart]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateForgottenCart[P]>
      : GetScalarType<T[P], AggregateForgottenCart[P]>
  }




  export type ForgottenCartGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ForgottenCartWhereInput
    orderBy?: ForgottenCartOrderByWithAggregationInput | ForgottenCartOrderByWithAggregationInput[]
    by: ForgottenCartScalarFieldEnum[] | ForgottenCartScalarFieldEnum
    having?: ForgottenCartScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ForgottenCartCountAggregateInputType | true
    _avg?: ForgottenCartAvgAggregateInputType
    _sum?: ForgottenCartSumAggregateInputType
    _min?: ForgottenCartMinAggregateInputType
    _max?: ForgottenCartMaxAggregateInputType
  }

  export type ForgottenCartGroupByOutputType = {
    id: string
    created_at: Date
    updated_at: Date
    user_id: string
    aggregation_product_id: string
    guarantee_id: string | null
    amount: number
    _count: ForgottenCartCountAggregateOutputType | null
    _avg: ForgottenCartAvgAggregateOutputType | null
    _sum: ForgottenCartSumAggregateOutputType | null
    _min: ForgottenCartMinAggregateOutputType | null
    _max: ForgottenCartMaxAggregateOutputType | null
  }

  type GetForgottenCartGroupByPayload<T extends ForgottenCartGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ForgottenCartGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ForgottenCartGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ForgottenCartGroupByOutputType[P]>
            : GetScalarType<T[P], ForgottenCartGroupByOutputType[P]>
        }
      >
    >


  export type ForgottenCartSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    created_at?: boolean
    updated_at?: boolean
    user_id?: boolean
    aggregation_product_id?: boolean
    guarantee_id?: boolean
    amount?: boolean
  }, ExtArgs["result"]["forgottenCart"]>



  export type ForgottenCartSelectScalar = {
    id?: boolean
    created_at?: boolean
    updated_at?: boolean
    user_id?: boolean
    aggregation_product_id?: boolean
    guarantee_id?: boolean
    amount?: boolean
  }

  export type ForgottenCartOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "created_at" | "updated_at" | "user_id" | "aggregation_product_id" | "guarantee_id" | "amount", ExtArgs["result"]["forgottenCart"]>

  export type $ForgottenCartPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ForgottenCart"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      created_at: Date
      updated_at: Date
      user_id: string
      aggregation_product_id: string
      guarantee_id: string | null
      amount: number
    }, ExtArgs["result"]["forgottenCart"]>
    composites: {}
  }

  type ForgottenCartGetPayload<S extends boolean | null | undefined | ForgottenCartDefaultArgs> = $Result.GetResult<Prisma.$ForgottenCartPayload, S>

  type ForgottenCartCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ForgottenCartFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ForgottenCartCountAggregateInputType | true
    }

  export interface ForgottenCartDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ForgottenCart'], meta: { name: 'ForgottenCart' } }
    /**
     * Find zero or one ForgottenCart that matches the filter.
     * @param {ForgottenCartFindUniqueArgs} args - Arguments to find a ForgottenCart
     * @example
     * // Get one ForgottenCart
     * const forgottenCart = await prisma.forgottenCart.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ForgottenCartFindUniqueArgs>(args: SelectSubset<T, ForgottenCartFindUniqueArgs<ExtArgs>>): Prisma__ForgottenCartClient<$Result.GetResult<Prisma.$ForgottenCartPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ForgottenCart that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ForgottenCartFindUniqueOrThrowArgs} args - Arguments to find a ForgottenCart
     * @example
     * // Get one ForgottenCart
     * const forgottenCart = await prisma.forgottenCart.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ForgottenCartFindUniqueOrThrowArgs>(args: SelectSubset<T, ForgottenCartFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ForgottenCartClient<$Result.GetResult<Prisma.$ForgottenCartPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ForgottenCart that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ForgottenCartFindFirstArgs} args - Arguments to find a ForgottenCart
     * @example
     * // Get one ForgottenCart
     * const forgottenCart = await prisma.forgottenCart.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ForgottenCartFindFirstArgs>(args?: SelectSubset<T, ForgottenCartFindFirstArgs<ExtArgs>>): Prisma__ForgottenCartClient<$Result.GetResult<Prisma.$ForgottenCartPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ForgottenCart that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ForgottenCartFindFirstOrThrowArgs} args - Arguments to find a ForgottenCart
     * @example
     * // Get one ForgottenCart
     * const forgottenCart = await prisma.forgottenCart.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ForgottenCartFindFirstOrThrowArgs>(args?: SelectSubset<T, ForgottenCartFindFirstOrThrowArgs<ExtArgs>>): Prisma__ForgottenCartClient<$Result.GetResult<Prisma.$ForgottenCartPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ForgottenCarts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ForgottenCartFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ForgottenCarts
     * const forgottenCarts = await prisma.forgottenCart.findMany()
     * 
     * // Get first 10 ForgottenCarts
     * const forgottenCarts = await prisma.forgottenCart.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const forgottenCartWithIdOnly = await prisma.forgottenCart.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ForgottenCartFindManyArgs>(args?: SelectSubset<T, ForgottenCartFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ForgottenCartPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ForgottenCart.
     * @param {ForgottenCartCreateArgs} args - Arguments to create a ForgottenCart.
     * @example
     * // Create one ForgottenCart
     * const ForgottenCart = await prisma.forgottenCart.create({
     *   data: {
     *     // ... data to create a ForgottenCart
     *   }
     * })
     * 
     */
    create<T extends ForgottenCartCreateArgs>(args: SelectSubset<T, ForgottenCartCreateArgs<ExtArgs>>): Prisma__ForgottenCartClient<$Result.GetResult<Prisma.$ForgottenCartPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ForgottenCarts.
     * @param {ForgottenCartCreateManyArgs} args - Arguments to create many ForgottenCarts.
     * @example
     * // Create many ForgottenCarts
     * const forgottenCart = await prisma.forgottenCart.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ForgottenCartCreateManyArgs>(args?: SelectSubset<T, ForgottenCartCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a ForgottenCart.
     * @param {ForgottenCartDeleteArgs} args - Arguments to delete one ForgottenCart.
     * @example
     * // Delete one ForgottenCart
     * const ForgottenCart = await prisma.forgottenCart.delete({
     *   where: {
     *     // ... filter to delete one ForgottenCart
     *   }
     * })
     * 
     */
    delete<T extends ForgottenCartDeleteArgs>(args: SelectSubset<T, ForgottenCartDeleteArgs<ExtArgs>>): Prisma__ForgottenCartClient<$Result.GetResult<Prisma.$ForgottenCartPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ForgottenCart.
     * @param {ForgottenCartUpdateArgs} args - Arguments to update one ForgottenCart.
     * @example
     * // Update one ForgottenCart
     * const forgottenCart = await prisma.forgottenCart.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ForgottenCartUpdateArgs>(args: SelectSubset<T, ForgottenCartUpdateArgs<ExtArgs>>): Prisma__ForgottenCartClient<$Result.GetResult<Prisma.$ForgottenCartPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ForgottenCarts.
     * @param {ForgottenCartDeleteManyArgs} args - Arguments to filter ForgottenCarts to delete.
     * @example
     * // Delete a few ForgottenCarts
     * const { count } = await prisma.forgottenCart.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ForgottenCartDeleteManyArgs>(args?: SelectSubset<T, ForgottenCartDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ForgottenCarts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ForgottenCartUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ForgottenCarts
     * const forgottenCart = await prisma.forgottenCart.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ForgottenCartUpdateManyArgs>(args: SelectSubset<T, ForgottenCartUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ForgottenCart.
     * @param {ForgottenCartUpsertArgs} args - Arguments to update or create a ForgottenCart.
     * @example
     * // Update or create a ForgottenCart
     * const forgottenCart = await prisma.forgottenCart.upsert({
     *   create: {
     *     // ... data to create a ForgottenCart
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ForgottenCart we want to update
     *   }
     * })
     */
    upsert<T extends ForgottenCartUpsertArgs>(args: SelectSubset<T, ForgottenCartUpsertArgs<ExtArgs>>): Prisma__ForgottenCartClient<$Result.GetResult<Prisma.$ForgottenCartPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ForgottenCarts that matches the filter.
     * @param {ForgottenCartFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const forgottenCart = await prisma.forgottenCart.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: ForgottenCartFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a ForgottenCart.
     * @param {ForgottenCartAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const forgottenCart = await prisma.forgottenCart.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: ForgottenCartAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of ForgottenCarts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ForgottenCartCountArgs} args - Arguments to filter ForgottenCarts to count.
     * @example
     * // Count the number of ForgottenCarts
     * const count = await prisma.forgottenCart.count({
     *   where: {
     *     // ... the filter for the ForgottenCarts we want to count
     *   }
     * })
    **/
    count<T extends ForgottenCartCountArgs>(
      args?: Subset<T, ForgottenCartCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ForgottenCartCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ForgottenCart.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ForgottenCartAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ForgottenCartAggregateArgs>(args: Subset<T, ForgottenCartAggregateArgs>): Prisma.PrismaPromise<GetForgottenCartAggregateType<T>>

    /**
     * Group by ForgottenCart.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ForgottenCartGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ForgottenCartGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ForgottenCartGroupByArgs['orderBy'] }
        : { orderBy?: ForgottenCartGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ForgottenCartGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetForgottenCartGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ForgottenCart model
   */
  readonly fields: ForgottenCartFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ForgottenCart.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ForgottenCartClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ForgottenCart model
   */
  interface ForgottenCartFieldRefs {
    readonly id: FieldRef<"ForgottenCart", 'String'>
    readonly created_at: FieldRef<"ForgottenCart", 'DateTime'>
    readonly updated_at: FieldRef<"ForgottenCart", 'DateTime'>
    readonly user_id: FieldRef<"ForgottenCart", 'String'>
    readonly aggregation_product_id: FieldRef<"ForgottenCart", 'String'>
    readonly guarantee_id: FieldRef<"ForgottenCart", 'String'>
    readonly amount: FieldRef<"ForgottenCart", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * ForgottenCart findUnique
   */
  export type ForgottenCartFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ForgottenCart
     */
    select?: ForgottenCartSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ForgottenCart
     */
    omit?: ForgottenCartOmit<ExtArgs> | null
    /**
     * Filter, which ForgottenCart to fetch.
     */
    where: ForgottenCartWhereUniqueInput
  }

  /**
   * ForgottenCart findUniqueOrThrow
   */
  export type ForgottenCartFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ForgottenCart
     */
    select?: ForgottenCartSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ForgottenCart
     */
    omit?: ForgottenCartOmit<ExtArgs> | null
    /**
     * Filter, which ForgottenCart to fetch.
     */
    where: ForgottenCartWhereUniqueInput
  }

  /**
   * ForgottenCart findFirst
   */
  export type ForgottenCartFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ForgottenCart
     */
    select?: ForgottenCartSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ForgottenCart
     */
    omit?: ForgottenCartOmit<ExtArgs> | null
    /**
     * Filter, which ForgottenCart to fetch.
     */
    where?: ForgottenCartWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ForgottenCarts to fetch.
     */
    orderBy?: ForgottenCartOrderByWithRelationInput | ForgottenCartOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ForgottenCarts.
     */
    cursor?: ForgottenCartWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ForgottenCarts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ForgottenCarts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ForgottenCarts.
     */
    distinct?: ForgottenCartScalarFieldEnum | ForgottenCartScalarFieldEnum[]
  }

  /**
   * ForgottenCart findFirstOrThrow
   */
  export type ForgottenCartFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ForgottenCart
     */
    select?: ForgottenCartSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ForgottenCart
     */
    omit?: ForgottenCartOmit<ExtArgs> | null
    /**
     * Filter, which ForgottenCart to fetch.
     */
    where?: ForgottenCartWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ForgottenCarts to fetch.
     */
    orderBy?: ForgottenCartOrderByWithRelationInput | ForgottenCartOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ForgottenCarts.
     */
    cursor?: ForgottenCartWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ForgottenCarts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ForgottenCarts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ForgottenCarts.
     */
    distinct?: ForgottenCartScalarFieldEnum | ForgottenCartScalarFieldEnum[]
  }

  /**
   * ForgottenCart findMany
   */
  export type ForgottenCartFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ForgottenCart
     */
    select?: ForgottenCartSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ForgottenCart
     */
    omit?: ForgottenCartOmit<ExtArgs> | null
    /**
     * Filter, which ForgottenCarts to fetch.
     */
    where?: ForgottenCartWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ForgottenCarts to fetch.
     */
    orderBy?: ForgottenCartOrderByWithRelationInput | ForgottenCartOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ForgottenCarts.
     */
    cursor?: ForgottenCartWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ForgottenCarts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ForgottenCarts.
     */
    skip?: number
    distinct?: ForgottenCartScalarFieldEnum | ForgottenCartScalarFieldEnum[]
  }

  /**
   * ForgottenCart create
   */
  export type ForgottenCartCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ForgottenCart
     */
    select?: ForgottenCartSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ForgottenCart
     */
    omit?: ForgottenCartOmit<ExtArgs> | null
    /**
     * The data needed to create a ForgottenCart.
     */
    data: XOR<ForgottenCartCreateInput, ForgottenCartUncheckedCreateInput>
  }

  /**
   * ForgottenCart createMany
   */
  export type ForgottenCartCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ForgottenCarts.
     */
    data: ForgottenCartCreateManyInput | ForgottenCartCreateManyInput[]
  }

  /**
   * ForgottenCart update
   */
  export type ForgottenCartUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ForgottenCart
     */
    select?: ForgottenCartSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ForgottenCart
     */
    omit?: ForgottenCartOmit<ExtArgs> | null
    /**
     * The data needed to update a ForgottenCart.
     */
    data: XOR<ForgottenCartUpdateInput, ForgottenCartUncheckedUpdateInput>
    /**
     * Choose, which ForgottenCart to update.
     */
    where: ForgottenCartWhereUniqueInput
  }

  /**
   * ForgottenCart updateMany
   */
  export type ForgottenCartUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ForgottenCarts.
     */
    data: XOR<ForgottenCartUpdateManyMutationInput, ForgottenCartUncheckedUpdateManyInput>
    /**
     * Filter which ForgottenCarts to update
     */
    where?: ForgottenCartWhereInput
    /**
     * Limit how many ForgottenCarts to update.
     */
    limit?: number
  }

  /**
   * ForgottenCart upsert
   */
  export type ForgottenCartUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ForgottenCart
     */
    select?: ForgottenCartSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ForgottenCart
     */
    omit?: ForgottenCartOmit<ExtArgs> | null
    /**
     * The filter to search for the ForgottenCart to update in case it exists.
     */
    where: ForgottenCartWhereUniqueInput
    /**
     * In case the ForgottenCart found by the `where` argument doesn't exist, create a new ForgottenCart with this data.
     */
    create: XOR<ForgottenCartCreateInput, ForgottenCartUncheckedCreateInput>
    /**
     * In case the ForgottenCart was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ForgottenCartUpdateInput, ForgottenCartUncheckedUpdateInput>
  }

  /**
   * ForgottenCart delete
   */
  export type ForgottenCartDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ForgottenCart
     */
    select?: ForgottenCartSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ForgottenCart
     */
    omit?: ForgottenCartOmit<ExtArgs> | null
    /**
     * Filter which ForgottenCart to delete.
     */
    where: ForgottenCartWhereUniqueInput
  }

  /**
   * ForgottenCart deleteMany
   */
  export type ForgottenCartDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ForgottenCarts to delete
     */
    where?: ForgottenCartWhereInput
    /**
     * Limit how many ForgottenCarts to delete.
     */
    limit?: number
  }

  /**
   * ForgottenCart findRaw
   */
  export type ForgottenCartFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * ForgottenCart aggregateRaw
   */
  export type ForgottenCartAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * ForgottenCart without action
   */
  export type ForgottenCartDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ForgottenCart
     */
    select?: ForgottenCartSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ForgottenCart
     */
    omit?: ForgottenCartOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const PageAccessCounterScalarFieldEnum: {
    id: 'id',
    metadata: 'metadata',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type PageAccessCounterScalarFieldEnum = (typeof PageAccessCounterScalarFieldEnum)[keyof typeof PageAccessCounterScalarFieldEnum]


  export const ForgottenCartScalarFieldEnum: {
    id: 'id',
    created_at: 'created_at',
    updated_at: 'updated_at',
    user_id: 'user_id',
    aggregation_product_id: 'aggregation_product_id',
    guarantee_id: 'guarantee_id',
    amount: 'amount'
  };

  export type ForgottenCartScalarFieldEnum = (typeof ForgottenCartScalarFieldEnum)[keyof typeof ForgottenCartScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type PageAccessCounterWhereInput = {
    AND?: PageAccessCounterWhereInput | PageAccessCounterWhereInput[]
    OR?: PageAccessCounterWhereInput[]
    NOT?: PageAccessCounterWhereInput | PageAccessCounterWhereInput[]
    id?: StringFilter<"PageAccessCounter"> | string
    metadata?: JsonFilter<"PageAccessCounter">
    created_at?: DateTimeFilter<"PageAccessCounter"> | Date | string
    updated_at?: DateTimeFilter<"PageAccessCounter"> | Date | string
  }

  export type PageAccessCounterOrderByWithRelationInput = {
    id?: SortOrder
    metadata?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type PageAccessCounterWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PageAccessCounterWhereInput | PageAccessCounterWhereInput[]
    OR?: PageAccessCounterWhereInput[]
    NOT?: PageAccessCounterWhereInput | PageAccessCounterWhereInput[]
    metadata?: JsonFilter<"PageAccessCounter">
    created_at?: DateTimeFilter<"PageAccessCounter"> | Date | string
    updated_at?: DateTimeFilter<"PageAccessCounter"> | Date | string
  }, "id">

  export type PageAccessCounterOrderByWithAggregationInput = {
    id?: SortOrder
    metadata?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: PageAccessCounterCountOrderByAggregateInput
    _max?: PageAccessCounterMaxOrderByAggregateInput
    _min?: PageAccessCounterMinOrderByAggregateInput
  }

  export type PageAccessCounterScalarWhereWithAggregatesInput = {
    AND?: PageAccessCounterScalarWhereWithAggregatesInput | PageAccessCounterScalarWhereWithAggregatesInput[]
    OR?: PageAccessCounterScalarWhereWithAggregatesInput[]
    NOT?: PageAccessCounterScalarWhereWithAggregatesInput | PageAccessCounterScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PageAccessCounter"> | string
    metadata?: JsonWithAggregatesFilter<"PageAccessCounter">
    created_at?: DateTimeWithAggregatesFilter<"PageAccessCounter"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"PageAccessCounter"> | Date | string
  }

  export type ForgottenCartWhereInput = {
    AND?: ForgottenCartWhereInput | ForgottenCartWhereInput[]
    OR?: ForgottenCartWhereInput[]
    NOT?: ForgottenCartWhereInput | ForgottenCartWhereInput[]
    id?: StringFilter<"ForgottenCart"> | string
    created_at?: DateTimeFilter<"ForgottenCart"> | Date | string
    updated_at?: DateTimeFilter<"ForgottenCart"> | Date | string
    user_id?: StringFilter<"ForgottenCart"> | string
    aggregation_product_id?: StringFilter<"ForgottenCart"> | string
    guarantee_id?: StringNullableFilter<"ForgottenCart"> | string | null
    amount?: IntFilter<"ForgottenCart"> | number
  }

  export type ForgottenCartOrderByWithRelationInput = {
    id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    user_id?: SortOrder
    aggregation_product_id?: SortOrder
    guarantee_id?: SortOrder
    amount?: SortOrder
  }

  export type ForgottenCartWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ForgottenCartWhereInput | ForgottenCartWhereInput[]
    OR?: ForgottenCartWhereInput[]
    NOT?: ForgottenCartWhereInput | ForgottenCartWhereInput[]
    created_at?: DateTimeFilter<"ForgottenCart"> | Date | string
    updated_at?: DateTimeFilter<"ForgottenCart"> | Date | string
    user_id?: StringFilter<"ForgottenCart"> | string
    aggregation_product_id?: StringFilter<"ForgottenCart"> | string
    guarantee_id?: StringNullableFilter<"ForgottenCart"> | string | null
    amount?: IntFilter<"ForgottenCart"> | number
  }, "id">

  export type ForgottenCartOrderByWithAggregationInput = {
    id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    user_id?: SortOrder
    aggregation_product_id?: SortOrder
    guarantee_id?: SortOrder
    amount?: SortOrder
    _count?: ForgottenCartCountOrderByAggregateInput
    _avg?: ForgottenCartAvgOrderByAggregateInput
    _max?: ForgottenCartMaxOrderByAggregateInput
    _min?: ForgottenCartMinOrderByAggregateInput
    _sum?: ForgottenCartSumOrderByAggregateInput
  }

  export type ForgottenCartScalarWhereWithAggregatesInput = {
    AND?: ForgottenCartScalarWhereWithAggregatesInput | ForgottenCartScalarWhereWithAggregatesInput[]
    OR?: ForgottenCartScalarWhereWithAggregatesInput[]
    NOT?: ForgottenCartScalarWhereWithAggregatesInput | ForgottenCartScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ForgottenCart"> | string
    created_at?: DateTimeWithAggregatesFilter<"ForgottenCart"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"ForgottenCart"> | Date | string
    user_id?: StringWithAggregatesFilter<"ForgottenCart"> | string
    aggregation_product_id?: StringWithAggregatesFilter<"ForgottenCart"> | string
    guarantee_id?: StringNullableWithAggregatesFilter<"ForgottenCart"> | string | null
    amount?: IntWithAggregatesFilter<"ForgottenCart"> | number
  }

  export type PageAccessCounterCreateInput = {
    id?: string
    metadata: InputJsonValue
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type PageAccessCounterUncheckedCreateInput = {
    id?: string
    metadata: InputJsonValue
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type PageAccessCounterUpdateInput = {
    metadata?: InputJsonValue | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PageAccessCounterUncheckedUpdateInput = {
    metadata?: InputJsonValue | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PageAccessCounterCreateManyInput = {
    id?: string
    metadata: InputJsonValue
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type PageAccessCounterUpdateManyMutationInput = {
    metadata?: InputJsonValue | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PageAccessCounterUncheckedUpdateManyInput = {
    metadata?: InputJsonValue | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ForgottenCartCreateInput = {
    id?: string
    created_at?: Date | string
    updated_at?: Date | string
    user_id: string
    aggregation_product_id: string
    guarantee_id?: string | null
    amount: number
  }

  export type ForgottenCartUncheckedCreateInput = {
    id?: string
    created_at?: Date | string
    updated_at?: Date | string
    user_id: string
    aggregation_product_id: string
    guarantee_id?: string | null
    amount: number
  }

  export type ForgottenCartUpdateInput = {
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user_id?: StringFieldUpdateOperationsInput | string
    aggregation_product_id?: StringFieldUpdateOperationsInput | string
    guarantee_id?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: IntFieldUpdateOperationsInput | number
  }

  export type ForgottenCartUncheckedUpdateInput = {
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user_id?: StringFieldUpdateOperationsInput | string
    aggregation_product_id?: StringFieldUpdateOperationsInput | string
    guarantee_id?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: IntFieldUpdateOperationsInput | number
  }

  export type ForgottenCartCreateManyInput = {
    id?: string
    created_at?: Date | string
    updated_at?: Date | string
    user_id: string
    aggregation_product_id: string
    guarantee_id?: string | null
    amount: number
  }

  export type ForgottenCartUpdateManyMutationInput = {
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user_id?: StringFieldUpdateOperationsInput | string
    aggregation_product_id?: StringFieldUpdateOperationsInput | string
    guarantee_id?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: IntFieldUpdateOperationsInput | number
  }

  export type ForgottenCartUncheckedUpdateManyInput = {
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    user_id?: StringFieldUpdateOperationsInput | string
    aggregation_product_id?: StringFieldUpdateOperationsInput | string
    guarantee_id?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: IntFieldUpdateOperationsInput | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type PageAccessCounterCountOrderByAggregateInput = {
    id?: SortOrder
    metadata?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type PageAccessCounterMaxOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type PageAccessCounterMinOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
    isSet?: boolean
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type ForgottenCartCountOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    user_id?: SortOrder
    aggregation_product_id?: SortOrder
    guarantee_id?: SortOrder
    amount?: SortOrder
  }

  export type ForgottenCartAvgOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type ForgottenCartMaxOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    user_id?: SortOrder
    aggregation_product_id?: SortOrder
    guarantee_id?: SortOrder
    amount?: SortOrder
  }

  export type ForgottenCartMinOrderByAggregateInput = {
    id?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    user_id?: SortOrder
    aggregation_product_id?: SortOrder
    guarantee_id?: SortOrder
    amount?: SortOrder
  }

  export type ForgottenCartSumOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
    isSet?: boolean
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
    unset?: boolean
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
    isSet?: boolean
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
    isSet?: boolean
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
    isSet?: boolean
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}