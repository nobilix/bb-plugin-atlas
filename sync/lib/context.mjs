/**
 * What every sync step shares: the pin, the upstream modules imported straight
 * from the pinned tree, and one symbol resolver per package and commit.
 */
import { materializeAll, pin, show } from "./upstream.mjs";
import { importUpstream } from "./ts-loader.mjs";
import { SymbolResolver } from "./symbol-resolver.mjs";

const SURFACES = "plugins/plugin-api-docs/src/surfaces.ts";
const CHANGELOG_PARSER = "changelog-parser.ts";
const CHANGELOG_METADATA = "changelog-metadata.ts";

const IMPORTABLE = [SURFACES, CHANGELOG_PARSER, CHANGELOG_METADATA];

export function metaFor(commit = pin.upstream.commit) {
  const isPin = commit === pin.upstream.commit;
  return {
    repo: pin.upstream.repo,
    url: pin.upstream.url,
    tag: isPin ? pin.upstream.tag : pin.watch.branch,
    commit,
    commitDate: pin.upstream.commitDate,
    bbVersion: pin.upstream.bbVersion,
    sdkVersion: pin.upstream.sdkVersion,
    permalinkBase: isPin
      ? pin.permalinkBase
      : `${pin.upstream.url}/blob/${commit}/`,
  };
}

function memoize(create) {
  const made = new Map();
  return (key) => {
    if (!made.has(key)) made.set(key, create(key));
    return made.get(key);
  };
}

const cache = new Map();

/** Everything a sync step needs at one commit, loaded once. */
export async function contextAt(commit = pin.upstream.commit) {
  if (cache.has(commit)) return cache.get(commit);

  const root = materializeAll(commit, IMPORTABLE);
  const [surfaces, changelogParser, changelogMetadata] = await Promise.all(
    IMPORTABLE.map((path) => importUpstream(`${root}/${path}`)),
  );

  const context = {
    commit,
    pin,
    meta: metaFor(commit),
    paths: { SURFACES, CHANGELOG_PARSER, CHANGELOG_METADATA },
    surfaces,
    changelogParser,
    changelogMetadata,
    surfacesSource: show(commit, SURFACES),
    resolverFor: memoize((packageName) => new SymbolResolver(commit, packageName)),
  };
  cache.set(commit, context);
  return context;
}
