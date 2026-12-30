/**
 * `data/symbols.json` — every SDK symbol a surface, slot or namespace names,
 * resolved to the file and line where it is declared at the pinned commit.
 *
 * Anchor by `(path, name)` and resolve the line here: upstream moved 66 of 155
 * exports in `app-contract.ts` within four days, so a stored line is a stale
 * line. An unresolved symbol fails the sync — a docs site that links into thin
 * air is worse than one that refuses to build.
 */
import { contextAt } from "./lib/context.mjs";
import { SymbolsFileSchema } from "../packages/atlas-core/src/schema.ts";
import { symbolKey } from "../packages/atlas-core/src/symbol-key.ts";
import { writeData } from "./lib/write.mjs";
import { build as buildSlots } from "./slots.mjs";
import { build as buildNamespaces } from "./namespaces.mjs";
import { build as buildSurfaces } from "./surfaces.mjs";

/** The symbols a list of surfaces names, each with the package its surface is about. */
export function surfaceSymbols(surfaces) {
  return surfaces.flatMap((surface) =>
    surface.apiSymbols.map((name) => ({ name, ...(surface.package ? { package: surface.package } : {}) })),
  );
}

/** Every symbol referenced anywhere in the generated data, once. */
async function referencedSymbols(commit) {
  const [{ surfaces }, { slots }, { namespaces }] = await Promise.all([
    buildSurfaces(commit),
    buildSlots(commit),
    buildNamespaces(commit),
  ]);
  return uniqueSymbols([
    ...surfaceSymbols(surfaces),
    ...slots.map((slot) => ({ name: slot.registrationType })),
    ...namespaces.map((namespace) => ({ name: namespace.type })),
  ].filter((symbol) => symbol.name));
}

/** Sorted by key: the SDK's names, with the other package's grouped under its own. */
export function uniqueSymbols(symbols) {
  const byKey = new Map(symbols.map((symbol) => [symbolKey(symbol), symbol]));
  return [...byKey.keys()].sort().map((key) => byKey.get(key));
}

/** `{ name, package? }` with its declaration, or null. */
export async function resolveSymbol({ resolverFor }, symbol) {
  const resolved = await resolverFor(symbol.package).resolve(symbol.name);
  return resolved && { ...symbol, ...resolved };
}

export async function build(commit) {
  const context = await contextAt(commit);

  const symbols = [];
  const unresolved = [];
  for (const symbol of await referencedSymbols(commit)) {
    const resolved = await resolveSymbol(context, symbol);
    if (!resolved) {
      unresolved.push(symbolKey(symbol));
      continue;
    }
    const lineCount = context.resolverFor(symbol.package).lineCounts.get(resolved.path);
    if (lineCount !== undefined && resolved.line > lineCount) {
      throw new Error(
        `${symbolKey(symbol)} resolved to ${resolved.path}:${resolved.line}, past the end of the file (${lineCount} lines).`,
      );
    }
    symbols.push(resolved);
  }

  if (unresolved.length > 0) {
    throw new Error(
      `${unresolved.length} symbol(s) did not resolve at ${commit ?? "the pin"}:\n` +
        unresolved.map((name) => `  ${name}`).join("\n"),
    );
  }

  return { meta: context.meta, symbols };
}

export async function run() {
  const file = await build();
  writeData("symbols.json", SymbolsFileSchema, file);
  return file;
}

if (import.meta.url === `file://${process.argv[1]}`) await run();
