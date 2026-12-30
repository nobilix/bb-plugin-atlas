/**
 * The identity of a symbol record. Both packages export `definePlugin`, so a
 * name alone is not enough.
 *
 * Its own module so that the brief renderer, which ships to the browser, does
 * not pull in zod with the schemas.
 */
import type { SymbolRecord } from "./schema.ts";

export function symbolKey(symbol: Pick<SymbolRecord, "name" | "package">): string {
  return symbol.package ? `${symbol.package}#${symbol.name}` : symbol.name;
}
