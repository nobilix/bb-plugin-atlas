# Claims checked against the pinned release

Checked on 2026-09-22 against `e865697` (tag `desktop-v0.43.3`, bb 0.43.3, SDK 0.4.104). Each row is a claim that looked newer than 0.43.3 and was settled by reading the pinned tree.

| Claim | Verdict | Evidence |
|---|---|---|
| `experimental_useSidebarThreadSplit`, `experimental_useCodeTheme`, `experimental_useBranches`, `experimental_useCheckoutState` | **present at the release** | all four appear in `packages/plugin-sdk/src/app-contract.ts` at the pin. Absence from the changelog is normal for `experimental_` members and is not evidence of absence from the release. |
| `/host` exports: `experimental_nativeRootsHostContract`, `experimental_killProcessesWithCwdUnder`, `experimental_spawnPortableOutputProcess`, `experimental_resolveVendorPluginRoots` | **present at the release** | all four appear in `packages/plugin-sdk/src/host.ts` at the pin. |
| Scaffold pins SDK `0.6.132` (0.49.0) | **correct** | `packages/domain/src/plugin-sdk-version.ts` at `7b26cae` is `PLUGIN_SDK_VERSION = "0.6.132"`, so `PLUGIN_SDK_MAJOR` is still 0 and `artifactFormatVersion` is still 1 (`packages/plugin-build/src/plugin-artifact-meta.ts`). `plugin-scaffold.ts` writes `engines.bbPluginSdk` from that constant. At 0.43.3 it was `0.4.104`. |
| "32 `app.slots.*` methods" (0.49.0; 22 at 0.43.3) | **correct** | `interface PluginAppSlots` at `7b26cae` has 32 method names (33 signatures: `experimental_tab` has two overloads), counting `internal_DO_NOT_USE_setupGuideSection`. Gone since 0.43.3: `threadPanelAction` (→ `experimental_tab`), `experimental_threadHeaderAction` (→ `experimental_threadAction` with `placement: "header"`). New: `experimental_tab`, `experimental_threadContextSegment`, `experimental_threadRowMetadata`, `experimental_threadInfoRow`, `experimental_threadInfoSection`, `experimental_threadContextCardRow`, `experimental_threadContextCardSection`, `experimental_threadAction`, `experimental_composer`, `experimental_codeFenceRenderer`, `experimental_messageMetadata`, `internal_DO_NOT_USE_setupGuideSection`. The generated Frontend slots page prints "Slot methods (32)". **Wording rule:** "32 slot methods, plus five builder regions"; never a single summed "slots" number. |
| `BbPluginApi` member count (0.49.0) | **25** | 22 readonly fields (`pluginId` … `sdk`) + `internal_DO_NOT_USE_recordPluginUse`, `onDispose`, `onInstall`; `data/namespaces.json` has 25 rows. Still exactly five root fields with the `experimental_` prefix. |
| ACP dialects and the five shipped agents (0.49.0) | **correct** | `packages/plugin-sdk/src/provider-bridge-acp.ts` at `7b26cae` names five dialects (`acp`, `cursor`, `grok`, `omp`, `opencode`) and exports `experimental_registerAcpDialect`, so the dialect registry is now public. `plugins/provider-acp/src/known-agents.ts` registers the five agents and launch specs the page lists. The "not verified" label was removed. |
| `experimental_desktopBrowsers` member list (0.49.0) | **correct, 12 members** | `interface ExperimentalDesktopBrowsersArea` in `packages/sdk/src/areas/desktop-browsers.ts` at `7b26cae`: the same 12 methods. The `subscribe` quote is gone from `surfaces.ts`; the page now states the behavior (a 2000 ms `listTabs` poll) without quoting. `acquireControl` no longer takes `allowPersonal`; the snippet follows `plugins/browser-automation/server.ts`. |
| AI services (0.49.0, `/advanced/ai-services/`) | **rewritten** | `experimental_aiServicesHostContract` and `BB_INFERENCE`/`BB_TRANSCRIPTION` are gone. `PluginAiServiceDeclaration` in `backend-contract.ts` runs `complete`/`transcribe`/`status` in the server process; selection per task is in `docs/configuration.md` "AI services". |
| Numeric limits (0.49.0, Backend intro) | **changed** | `PLUGIN_CLI_OUTPUT_MAX_BYTES` is 32 MiB (was 1 MiB); `PLUGIN_INTERACTION_MAX_TIMEOUT_MS` is 7 days; dynamic instructions (`configure`, `contributeInstructions`) are cut at `PLUGIN_DYNAMIC_INSTRUCTIONS_MAX_CHARS` = 32,768, while a tool's own `instructions` stay at 4096. |
| Contract line counts, `bundled-types` size | **dropped, correctly** | they were measured at `main`. If wanted, regenerate from the pin; never restate by hand. |
| Server entry loading at 0.49.0 (`/runtime/`, `/trust/`, `/package/`, `/start/`) | **changed: jiti is gone** | `apps/server/src/services/plugins/plugin-runtime.ts` at `7b26cae`: `resolveServerEntry` builds path installs with `buildCachedPluginServer` (`plugin-server-cache.ts`, cjs under `<dataDir>/plugins/runtime/server/`) and loads them with `require`; a compatible ESM `dist/server.js` loads by `import()`. `moduleCache`, `rollbackGeneration`, `discardCandidateHandle` no longer exist; the rollback is `rollbackGenerations` + `discardCandidate`. Dispose gained `waitForWebSocketsClosed`; `loadOne` gained safe mode and a hung-service `degraded` gate; pre-factory failures on reload now keep the old instance (`failBeforeFactory`). |
| Testing harness at 0.49.0 (`/testing/`) | **changed** | `packages/plugin-sdk/src/testing/app.tsx`: `sidebarPullRequests`, `openThreadPanel`, `experimental_openFixedTab` left `RenderSlotOptions`; `navigateCalls` covers 8 `BbNavigate` methods; `experimental_invalidateRpc` and `experimental_panelCalls` added. `plugins/tasks/app.test.tsx` now tests `experimental_useBadge` with RPC invalidation. The fake host no longer refuses AI services without `bb.host`, only providers. |
| Trust quotes at 0.49.0 (`/trust/`) | **moved** | "including other plugins' secrets" is no longer in `docs/configuration.md`; it is the install prompt in `apps/cli/src/commands/plugin.ts`. `docs/plugin-marketplace-plan.md` is gone, so the "Sandboxed install check" line was dropped. The panel `params` quote was replaced by the authoring skill's "Treat frontend parameters and persisted values as untrusted input". |

## Checked at 0.52.1

Checked on 2026-12-30 against `8b63983` (tag `desktop-v0.52.1`, bb 0.52.1, SDK 0.6.343), page by page against the source.

| Claim | Verdict | Evidence |
|---|---|---|
| Which API a new plugin uses | **`@get-bb/plugin-sdk`** | `docs/plugin-sdk-framework/compatibility.md` and the authoring skill call it V1 and the default; `@get-bb/plugin` 1.0.0-rc.2 is a preview behind `--preview-api`. Every plugin under `plugins/` is written on the preview, every one under `examples/plugins/` on V1. |
| `BbPluginApi` members | **29** | `backend-contract.ts`: 22 public fields, `experimental_experiment`, `onDispose`, `onInstall`, 4 `internal_DO_NOT_USE_*`. |
| Load order | **changed** | `plugin-runtime.ts`: the server entry is built or imported before `createPluginApi`; `activate()` runs before `loaded.set`. |
| Environment provider contract | **v2** | `environment-provider.ts`: `branchName()`, `setup(path)`, `locate()`, adopt and hold; v1 providers keep working. |
| Machine cleanup retries | **1, 2, 4, 8 minutes, then hourly** | `persisted-retry.ts`; the skill's `backend-machines.md` still says every minute. |
| AI service timeouts | **8 s, 70 s for voice** | `plugins/ai-services/tasks.ts`. |
| ACP agents | **six dialects, Cursor gone** | `dialect.ts`, `known-agents.ts`. |
| Exclusive slots | **eight, plus picks per key** | `exclusive-slots.md` in the authoring skill. |
| Reserved plugin ids | **`npm`, `cache`, `runtime`, `snapshots`** | `packages/domain/src/plugin-id.ts`. |
| Getting listed | **self-service** | the `publish-a-plugin` skill, `apps/cli/src/plugin-publish/check.ts`. |

Not verified: the literal `app.asar.unpacked` path; npm dropping `dist/` through `.gitignore` (npm's behavior, not in bb's tree). The start tutorial was not run again on 0.52.1; `EVIDENCE-TUTORIAL.md` records the 0.43.3 run.

Rule this establishes: absence from the changelog is not evidence that an API is unreleased. Check the pinned tree.

## Arbitration: six, five, thirty-nine, forty-four

Checked at `8b63983` (0.52.1): `interface PluginAppBuilder` has **exactly six members** — `slots`, `commands`, `composer`, `contentScripts`, `experimental_icons`, `experimental_sidebarFooter`. `interface PluginAppSlots` has **39 method names** (32 at 0.49.0, 22 at 0.43.3).

Both earlier numbers were right about different things, so the site fixes the vocabulary once:

- **`PluginAppBuilder` has six members.** Prose may say "the builder gives you six registration surfaces" — that is correct and stays.
- **One of the six is `slots`**, the container for the 39 slot methods.
- **The other five are builder regions**, which is what `data/slots.json` counts beside the methods.
- **44 registration points** = 39 slot methods + 5 builder regions. Never a summed "slots" number, never "six builder regions".

Where a page prints counts, read them off the data and never sum them into a single unlabelled number.
