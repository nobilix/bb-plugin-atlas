/**
 * Curated annotations: the facts about a surface that upstream's own data does
 * not carry.
 *
 * `surfaces.ts` says what a surface is and which symbols it names. It does not
 * say which manifest entry registers it, what the registration call looks like,
 * whether a second plugin can share the slot, or how you know you are done.
 * Those were established by reading the repository and its first-party plugins,
 * and they live here as data so the brief generator stays a renderer and a test
 * can assert every rule id and plugin id still resolves.
 *
 * Titles, summaries, bullets, first-party names and symbol lists for surfaces
 * are deliberately not here: those come from `data/`, read out of upstream at
 * the pinned commit.
 */

export interface AnnotationReference {
  plugin: string;
  file: string;
  note: string;
}

export interface AnnotationPlugin {
  name: string;
  id: string | null;
}

export type AnnotationKind = "surface" | "slot" | "namespace" | "advanced";

export interface Annotation {
  kind: AnnotationKind;
  id: string;
  title?: string;
  summary?: string;
  entry: "app" | "server" | "host";
  manifestEntry: string;
  registration: string;
  propsType: string | null;
  slotKind: "additive" | "replacement" | "exclusive" | null;
  stability: "stable" | "experimental" | "mixed" | "preview";
  symbols?: readonly string[];
  firstParty: readonly AnnotationPlugin[];
  reference: readonly AnnotationReference[];
  rules: readonly string[];
  doneWhen: readonly string[];
  surfaces: readonly string[];
  guideAnchor: string | null;
  mockupHash: string | null;
}

/** One entry per surface in `data/surfaces.json`. */
export const SURFACE_ANNOTATIONS: Readonly<Record<string, Annotation>> = Object.freeze({
  "sidebar-navigation": {
    "kind": "surface",
    "id": "sidebar-navigation",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_sidebarNavigation({ id, title, description?, placement?, component, headerComponent? })",
    "propsType": "ExperimentalSidebarNavigationProps",
    "slotKind": "exclusive",
    "stability": "experimental",
    "firstParty": [],
    "reference": [
      {
        "plugin": "navigation",
        "file": "plugins/navigation/app.tsx",
        "note": "bb's own Rail and Top list: two registrations with placement \"rail\" and \"list\", the Rail adding a headerComponent for New thread."
      }
    ],
    "rules": [
      "frontend-no-network",
      "shims-devdeps",
      "exclusive-slot",
      "crash-boundary",
      "icons-hugeicons",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Settings → Appearance → Navigation lists your plugin and selecting it replaces bb's Rail or Top list with your component",
      "Activating an item through experimental_useSidebarNavigation().actions.activate(id, { target }) opens the same destination bb would have opened, including split placement",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-sidebar-navigation",
    "mockupHash": "shell,surface=sidebar-navigation"
  },
  "nav-panel": {
    "kind": "surface",
    "id": "nav-panel",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.navPanel({ id, title, icon, path, component, experimental_sidebar?, experimental_usePageTitle?, experimental_useBadge?, experimental_headerTitle?, experimental_hideFromNavigation?, headerContent? })",
    "propsType": "PluginNavPanelProps",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Skills",
        "id": "bb--skills"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Theme Preview",
        "id": "theme-preview"
      }
    ],
    "reference": [
      {
        "plugin": "tasks",
        "file": "plugins/tasks/app.tsx",
        "note": "Adds a navigation panel with a useBadge hook, plus a fixed navigation tab for that page and a thread action tab."
      },
      {
        "plugin": "github",
        "file": "plugins/github/app.tsx",
        "note": "Uses headerContent to put controls into the shared app title bar."
      }
    ],
    "rules": [
      "frontend-no-network",
      "shims-devdeps",
      "css-scope",
      "icons-hugeicons",
      "crash-boundary",
      "panel-params-untrusted"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "A navigation rail destination with your icon and title appears and opens /plugins/<plugin-id>/<path>",
      "Deep links into the page work: navigating to /plugins/<plugin-id>/<path>/foo hands your component subPath = \"foo\"",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-nav-panel",
    "mockupHash": "shell,surface=nav-panel"
  },
  "thread-row-status": {
    "kind": "surface",
    "id": "thread-row-status",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.contentScripts.register({ id, mount(context) }) → context.experimental_setThreadRowStatus(threadId, status)",
    "propsType": "PluginComposerThreadRowStatus",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [],
    "reference": [
      {
        "plugin": "content-script-example",
        "file": "examples/plugins/content-script/app.ts",
        "note": "A complete content script with cleanup. It does not set a row status, and no bundled plugin does; call context.experimental_setThreadRowStatus from the same mount function."
      }
    ],
    "rules": [
      "content-script-trust",
      "frontend-no-network",
      "experimental-churn",
      "dispose-lifo"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "The thread row shows your icon and label, and tone \"running\" shimmers on its own",
      "Clearing the status with null restores bb's own row rendering",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-thread-row-status",
    "mockupHash": "shell,surface=thread-row-status"
  },
  "thread-list": {
    "kind": "surface",
    "id": "thread-list",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadList({ id, title, description, component })",
    "propsType": "PluginThreadListProps",
    "slotKind": "exclusive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "Thread list",
        "id": "thread-list"
      }
    ],
    "reference": [
      {
        "plugin": "thread-list",
        "file": "plugins/thread-list/app.tsx",
        "note": "bb's own sidebar thread list, registered through this slot; a forkable starting point."
      },
      {
        "plugin": "replacement-lab-alpha",
        "file": "examples/plugins/replacement-lab-alpha/app.tsx",
        "note": "A small replacement list with a Crash button that shows what bb does when it throws. Install it with replacement-lab-beta to see two plugins contend for the same slot."
      }
    ],
    "rules": [
      "exclusive-slot",
      "frontend-no-network",
      "thread-list-keyboard",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Settings → Appearance → Sidebar thread list lets the user pick your list, and the sidebar scroll area renders it",
      "Rows carry data-sidebar-thread-shortcut-target and data-sidebar-thread-id so thread.next / thread.previous keep working",
      "When your list crashes, bb shows its bundled list in its place with a Reload action",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-thread-list",
    "mockupHash": "shell,surface=thread-list"
  },
  "sidebar-footer": {
    "kind": "surface",
    "id": "sidebar-footer",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.experimental_sidebarFooter.register({ kind: \"action\", id, label, icon, onActivate } | { kind: \"disclosure\", id, label, icon, component })",
    "propsType": "ExperimentalSidebarFooterDisclosureProps",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "Provider usage",
        "id": "bb--provider-usage"
      },
      {
        "name": "Server switcher",
        "id": "bb--server-switcher"
      }
    ],
    "reference": [
      {
        "plugin": "bb--provider-usage",
        "file": "plugins/provider-usage/app.tsx",
        "note": "Adds a footer disclosure beside a settings section, and keeps its data fresh from ctx.effect."
      }
    ],
    "rules": [
      "frontend-no-network",
      "shims-devdeps",
      "icons-hugeicons",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your item appears in the sidebar footer, before Report a bug by default, and the user can reorder or hide it",
      "A disclosure opens above the footer row and closes when another plugin's disclosure opens",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-sidebar-footer",
    "mockupHash": "shell,surface=sidebar-footer"
  },
  "thread-header-title": {
    "kind": "surface",
    "id": "thread-header-title",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadHeaderTitle({ id, component })",
    "propsType": "ExperimentalThreadHeaderTitleProps",
    "slotKind": "exclusive",
    "stability": "experimental",
    "firstParty": [],
    "reference": [
      {
        "plugin": "conductor",
        "file": "plugins/conductor/app.tsx",
        "note": "Replaces the title with a breadcrumb of the project and the workspace, beside a header row that shows the threads as tabs."
      }
    ],
    "rules": [
      "exclusive-slot",
      "split-instances",
      "frontend-no-network",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Settings → Appearance → Thread header title lists your plugin, and picking it draws your component where the thread title was in every pane",
      "The thread menu, header buttons and pane controls stay in place, and renaming the thread still shows bb's rename field",
      "A crash shows bb's own title for that thread",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-thread-header-title",
    "mockupHash": "shell,surface=thread-header-title"
  },
  "thread-header": {
    "kind": "surface",
    "id": "thread-header",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadAction({ id, title, icon, group, placement: \"header\", useData?, item })",
    "propsType": "PluginThreadActionItemInput → PluginThreadAction",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "Git",
        "id": "bb--git"
      }
    ],
    "reference": [
      {
        "plugin": "bb--git",
        "file": "plugins/git/ui/commit/commit-action.ts",
        "note": "bb's Commit button: a header thread action whose item returns null unless the thread's environment has uncommitted changes."
      }
    ],
    "rules": [
      "frontend-no-network",
      "header-geometry",
      "icons-hugeicons",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "An open thread your item applies to shows a button labelled with your action's label after the folder's Open button; other threads show none",
      "At phone width or in a narrow split pane the button folds into the thread menu as a row at its top",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-thread-header",
    "mockupHash": "shell,surface=thread-header"
  },
  "browser-toolbar": {
    "kind": "surface",
    "id": "browser-toolbar",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_browserToolbarAction({ id, title, component })",
    "propsType": "ExperimentalPluginBrowserToolbarActionProps",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "Agent Annotations",
        "id": "agent-annotations"
      }
    ],
    "reference": [
      {
        "plugin": "agent-annotations",
        "file": "plugins/agent-annotations/app.tsx",
        "note": "Adds an Annotate button beside the address bar, drives the page with page.evaluate and page.onMessage, and disables itself when the page is null."
      }
    ],
    "rules": [
      "frontend-no-network",
      "browser-page-null",
      "shims-devdeps",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "The control appears beside the address bar of every built-in Browser tab",
      "Outside the desktop app experimental_page is null and your component still renders without throwing",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-browser-toolbar",
    "mockupHash": "shell,surface=browser-toolbar"
  },
  "timeline-renderers": {
    "kind": "surface",
    "id": "timeline-renderers",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_timelineRenderer({ kind, ownsTool?, component })",
    "propsType": "PluginTimelineRendererProps",
    "slotKind": "replacement",
    "stability": "experimental",
    "firstParty": [],
    "reference": [
      {
        "plugin": "bb--mcp-gateway",
        "file": "plugins/mcp-gateway/app.tsx",
        "note": "Registers kind \"tool\" with ownsTool, so the rows of its own agent tools render its component in any provider's thread."
      }
    ],
    "rules": [
      "timeline-kind-ownership",
      "replacement-original",
      "frontend-no-network",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Rows whose kind is \"<plugin-id>/<name>\", \"tool\" rows of your own provider, or with ownsTool the rows of your own agent tools in any thread, render your body while bb keeps the row header",
      "Removing the renderer falls back to the declarative base rendering instead of a blank row",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-timeline-renderers",
    "mockupHash": "shell,surface=timeline-renderers"
  },
  "message-directives": {
    "kind": "surface",
    "id": "message-directives",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.messageDirective({ id, component })",
    "propsType": "PluginMessageDirectiveProps",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Browser Automation",
        "id": "browser-automation"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "Inline visualizations",
        "id": "inline-vis"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "inline-vis",
        "file": "plugins/inline-vis/app.tsx",
        "note": "Renders workspace or thread-storage HTML and Markdown inline in assistant messages. The same entry also registers a file opener and a code fence renderer."
      },
      {
        "plugin": "workflows",
        "file": "plugins/workflows/src/app.tsx",
        "note": "Renders ::workflow-preview. The run tool in src/server.ts returns the directive text as previewDirective for the agent to put in its reply."
      }
    ],
    "rules": [
      "directive-attrs-untrusted",
      "frontend-no-network",
      "css-scope",
      "crash-boundary"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "An assistant message containing ::<your-id>{…} renders your component instead of the literal text",
      "Malformed attributes fall back to the original source text rather than throwing",
      "When another plugin claims the same directive name, bb shows a plugin picker with the source text until the user picks one",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-message-directives",
    "mockupHash": "shell,surface=message-directives"
  },
  "message-actions": {
    "kind": "surface",
    "id": "message-actions",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.messageAction({ id, title, icon?, run } | { id, title, icon?, experimental_item?, experimental_selectionItem?, experimental_useData?, experimental_surfaces?, experimental_placement?, experimental_group?, experimental_order? })",
    "propsType": "PluginMessageActionContext · ExperimentalMessageActionItemInput",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Side chat",
        "id": "side-chat"
      }
    ],
    "reference": [
      {
        "plugin": "side-chat",
        "file": "plugins/side-chat/app.tsx",
        "note": "Uses the item form: item for messages and selectionItem for selected text, limited to the thread view through surfaces. Both open a side chat about that message."
      },
      {
        "plugin": "thread-chat-demo",
        "file": "examples/plugins/thread-chat-demo/app.tsx",
        "note": "The run form: one messageAction that opens a panel tab for the message."
      }
    ],
    "rules": [
      "frontend-no-network",
      "message-reference",
      "icons-hugeicons",
      "crash-boundary"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your action shows as an icon button in the action row of the messages it applies to, or only in the overflow menu with experimental_placement \"menu\"",
      "Selecting text in an assistant message offers your action too: run receives selectedText, and the item form uses experimental_selectionItem",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-message-actions",
    "mockupHash": "shell,surface=message-actions"
  },
  "pending-interaction": {
    "kind": "surface",
    "id": "pending-interaction",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.pendingInteraction({ id, component }) paired with bb.ui.requestInput({ rendererId: id, … })",
    "propsType": "PluginPendingInteractionProps",
    "slotKind": "replacement",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Ask User Question",
        "id": "ask-user-question"
      },
      {
        "name": "Claude Code provider",
        "id": "provider-claude-code"
      },
      {
        "name": "Codex provider",
        "id": "provider-codex"
      },
      {
        "name": "Pi provider",
        "id": "provider-pi"
      },
      {
        "name": "Secrets",
        "id": "secrets"
      }
    ],
    "reference": [
      {
        "plugin": "ask-user-question",
        "file": "plugins/ask-user-question/src/server.ts",
        "note": "The tool asks a multiple-choice question with interactions.request and waits for the answer. The plugin's app entry renders the form."
      },
      {
        "plugin": "secrets",
        "file": "plugins/secrets/src/server.ts",
        "note": "Asks for credentials from a CLI command and reconciles them into a dotenv file."
      }
    ],
    "rules": [
      "interaction-detached",
      "interaction-limits",
      "secrets-agent-reach",
      "frontend-no-network",
      "crash-boundary"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "While the interaction is pending your form replaces the composer, and submit or cancel resolves the backend promise. The form also works from a parent thread's Active child threads card",
      "Every cancellation reason is handled: user, request-aborted, thread-stopped, thread-deleted, plugin-disposed, server-restarted, timeout",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-pending-interaction",
    "mockupHash": "shell,surface=pending-interaction"
  },
  "code-renderers": {
    "kind": "surface",
    "id": "code-renderers",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_sourceCodeRenderer({ id, title, description?, component }) · app.slots.experimental_diffRenderer({ … }) · app.slots.experimental_terminalRenderer({ id, title, description?, component, preload? })",
    "propsType": "PluginSourceCodeRendererProps · PluginDiffRendererProps · ExperimentalTerminalRendererProps",
    "slotKind": "exclusive",
    "stability": "experimental",
    "firstParty": [],
    "reference": [
      {
        "plugin": "bb--terminals",
        "file": "plugins/terminals/app.tsx",
        "note": "bb's own terminal renderer: one registration with a preload that loads the terminal modules before the panel opens."
      }
    ],
    "rules": [
      "exclusive-slot",
      "replacement-original",
      "diff-patch-complete",
      "frontend-no-network",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Source or diff surfaces across bb — the Diff tab, file previews, timeline diffs — render through your component",
      "Delegating to Original for the cases you do not handle produces bb's own rendering, not an error",
      "A terminal renderer calls connect for its session and hands unhandled app shortcuts to dispatchAppCommandKey; if it crashes, bb draws its own terminal",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-code-renderers",
    "mockupHash": "shell,surface=code-renderers"
  },
  "thread-panel": {
    "kind": "surface",
    "id": "thread-panel",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_tab({ id, title, icon, tooltip?, layout?, context: { kind: \"thread\" } | { kind: \"nav-panel\", panelId } | { kind: \"panel\" }, availability: \"fixed\" | \"action\", useVisible?, component, run?, params?, launcher?, usePresentation?, onClose?, experimental_target? })",
    "propsType": "ExperimentalThreadTabProps",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "Git",
        "id": "bb--git"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Side chat",
        "id": "side-chat"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "side-chat",
        "file": "plugins/side-chat/app.tsx",
        "note": "A thread action tab with layout \"flush\" whose run opens a side chat through context.panel. Its message action opens the same tab."
      },
      {
        "plugin": "bb--git",
        "file": "plugins/git/app.tsx",
        "note": "The Diff tab: a fixed thread tab with useVisible and a target, toggled by a Mod+D command through context.panel."
      },
      {
        "plugin": "thread-chat-demo",
        "file": "examples/plugins/thread-chat-demo/app.tsx",
        "note": "Registers side panel tabs with experimental_tab and opens them from its own page and message action."
      }
    ],
    "rules": [
      "frontend-no-network",
      "panel-params-untrusted",
      "icons-hugeicons",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "An action tab is listed under the side panel's + button and opens a closable tab; a fixed tab sits pinned in the tab strip while useVisible returns true",
      "Re-opening an action tab from persisted params re-fetches by id instead of trusting the stored payload",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-thread-panel",
    "mockupHash": "shell,surface=thread-panel"
  },
  "file-opener": {
    "kind": "surface",
    "id": "file-opener",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.fileOpener({ id, title, extensions, experimental_filenames?, component })",
    "propsType": "PluginFileOpenerProps",
    "slotKind": "replacement",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "File Editor",
        "id": "monaco-editor"
      },
      {
        "name": "PDF preview",
        "id": "pdf-preview"
      }
    ],
    "reference": [
      {
        "plugin": "pdf-preview",
        "file": "plugins/pdf-preview/app.tsx",
        "note": "Minimal file viewer: one fileOpener registration and nothing else."
      },
      {
        "plugin": "monaco-editor",
        "file": "plugins/monaco-editor/app.tsx",
        "note": "A full editor that claims file extensions and whole file names, and adds one command per editor action."
      },
      {
        "plugin": "replacement-lab-alpha",
        "file": "examples/plugins/replacement-lab-alpha/app.tsx",
        "note": "Claims md and mdx, and has a checkbox that renders Original inside its own viewer."
      }
    ],
    "rules": [
      "replacement-original",
      "file-source-kinds",
      "frontend-no-network",
      "crash-boundary"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Opening a file with one of your extensions renders your viewer in the file tab",
      "Settings → Files → File openers lets the user pick another opener for an extension or file name, and yours steps aside",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-file-opener",
    "mockupHash": "shell,surface=file-opener"
  },
  "app-overlay": {
    "kind": "surface",
    "id": "app-overlay",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_appOverlay({ id, component })",
    "propsType": "ExperimentalAppOverlayProps",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "Browser Automation",
        "id": "browser-automation"
      },
      {
        "name": "Push notifications",
        "id": "push-notifications"
      }
    ],
    "reference": [
      {
        "plugin": "push-notifications",
        "file": "plugins/push-notifications/app.tsx",
        "note": "Mounts a delivery overlay once per app window."
      },
      {
        "plugin": "browser-automation",
        "file": "plugins/browser-automation/app.tsx",
        "note": "Mounts a preview lightbox outside the layout regions."
      }
    ],
    "rules": [
      "overlay-owns-chrome",
      "frontend-no-network",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your overlay mounts once per app window and survives route changes",
      "It positions and hides itself: bb supplies no chrome, no placement and no visibility",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-app-overlay",
    "mockupHash": "shell,surface=app-overlay"
  },
  "content-scripts": {
    "kind": "surface",
    "id": "content-scripts",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.contentScripts.register({ id, mount(context) })",
    "propsType": "PluginContentScriptContext",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Provider usage",
        "id": "bb--provider-usage"
      }
    ],
    "reference": [
      {
        "plugin": "content-script-example",
        "file": "examples/plugins/content-script/app.ts",
        "note": "Cleanup-complete reference: adds a focus ring, releases it on the abort signal and returns a disposer."
      },
      {
        "plugin": "bb--provider-usage",
        "file": "plugins/provider-usage/app.tsx",
        "note": "The same idea without a content script: ctx.effect refreshes usage around visibility, focus and blur, and returns a cleanup."
      }
    ],
    "rules": [
      "content-script-trust",
      "mount-timeout",
      "frontend-no-network",
      "dispose-lifo"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "The script mounts once per window, tab and remote client, and its disposer plus the abort signal both release everything",
      "A reload of the plugin disposes the previous generation before the new one mounts — no duplicated listeners",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-content-scripts",
    "mockupHash": "shell,surface=content-scripts"
  },
  "command-palette-actions": {
    "kind": "surface",
    "id": "command-palette-actions",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.commands.register({ id, title, defaultShortcut?, experimental_keyScope?, isAvailable?, run })",
    "propsType": "PluginCommandContext",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "File Editor",
        "id": "monaco-editor"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      }
    ],
    "reference": [
      {
        "plugin": "monaco-editor",
        "file": "plugins/monaco-editor/app.tsx",
        "note": "Registers one command per editor action with isAvailable gating."
      },
      {
        "plugin": "bb--git",
        "file": "plugins/git/app.tsx",
        "note": "Toggle diff: a Mod+D defaultShortcut, isAvailable on threadId, and run toggling a fixed tab through context.panel."
      },
      {
        "plugin": "tasks",
        "file": "plugins/tasks/app.tsx",
        "note": "New task: a bare \"c\" shortcut that works only on the plugin's own page, through keyScope \"pluginPage\"."
      }
    ],
    "rules": [
      "command-shortcuts",
      "command-isavailable",
      "frontend-no-network",
      "engines-gate"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your command appears in the quick palette (Mod+Shift+P) under the Plugins bucket with your plugin's name",
      "A declared defaultShortcut fires, and the user can rebind it under plugin:<plugin-id>/<command-id>",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-command-palette-actions",
    "mockupHash": "palette,surface=command-palette-actions"
  },
  "composer-banners": {
    "kind": "surface",
    "id": "composer-banners",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.composer.customize({ id, scopes?, banners: [{ id, chrome?, component }] })",
    "propsType": "ComposerCustomization",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Send later",
        "id": "scheduled-send"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      },
      {
        "name": "GitHub PR Status",
        "id": "bb--github-pr-status"
      },
      {
        "name": "Codex provider",
        "id": "provider-codex"
      }
    ],
    "reference": [
      {
        "plugin": "workflows",
        "file": "plugins/workflows/src/app.tsx",
        "note": "Uses a bare banner as an always-mounted status strip."
      },
      {
        "plugin": "scheduled-send",
        "file": "plugins/scheduled-send/app.tsx",
        "note": "Uses a bare banner purely as a mount point for a portalled dialog."
      }
    ],
    "rules": [
      "composer-scopes",
      "frontend-no-network",
      "css-scope",
      "crash-boundary"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "The banner appears above the prompt box only in the scopes you declared",
      "chrome: \"bare\" renders with no card, and the composer keeps its own layout",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-composer-banners",
    "mockupHash": "composer,surface=composer-banners"
  },
  "mention-provider": {
    "kind": "surface",
    "id": "mention-provider",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.ui.registerMentionProvider({ id, label, triggers?, search, resolve })",
    "propsType": "PluginMentionProviderRegistration",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Agent Annotations",
        "id": "agent-annotations"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      }
    ],
    "reference": [
      {
        "plugin": "github",
        "file": "plugins/github/server.ts",
        "note": "Two providers (issues and pull requests) answering @ and # with resolve() building the agent context."
      },
      {
        "plugin": "tasks",
        "file": "plugins/tasks/mentions/index.ts",
        "note": "Searches its own SQLite store and resolves an item into task context."
      }
    ],
    "rules": [
      "mention-search-timebox",
      "mention-resolve-blocks",
      "mention-images-untrusted",
      "backend-full-trust"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Typing your trigger shows your section in the mention menu within the 2 s search box",
      "Sending the message attaches resolve()'s context to the prompt, visible to the agent and hidden from the user",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-mention-provider",
    "mockupHash": "composer,surface=mention-provider"
  },
  "composer-rich-text": {
    "kind": "surface",
    "id": "composer-rich-text",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.composer.customize({ id, richText: { effects } })",
    "propsType": "ComposerRichTextSpec",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [],
    "reference": [
      {
        "plugin": "composer-customization",
        "file": "examples/plugins/composer-customization/app.tsx",
        "note": "Reference implementation of richText effects painting TODO matches over the structured draft."
      }
    ],
    "rules": [
      "richtext-paint-only",
      "composer-scopes",
      "frontend-no-network"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your matches paint over the draft text and never mutate it",
      "Offsets stay correct after the user edits around a mention",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-composer-rich-text",
    "mockupHash": "composer,surface=composer-rich-text"
  },
  "composer-state": {
    "kind": "surface",
    "id": "composer-state",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "useComposer() / useComposers() inside a composer customization or slot",
    "propsType": "PluginComposerApi",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Agent Annotations",
        "id": "agent-annotations"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "Send later",
        "id": "scheduled-send"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "drafts",
        "file": "plugins/drafts/app.tsx",
        "note": "Checks composer.isEmpty and isSubmittingBlocked from its send-menu row and saves through composer.submit."
      }
    ],
    "rules": [
      "composer-write-target",
      "composer-scoped-effects",
      "frontend-no-network"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your reads and writes land in the composer that mounted your slot (thread draft, queued-message editor, new thread or several threads)",
      "setTextEffect and setInputLock release automatically when your slot unmounts",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-composer-state",
    "mockupHash": "composer,surface=composer-state"
  },
  "composer-plus-menu": {
    "kind": "surface",
    "id": "composer-plus-menu",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.composer.customize({ id, plusMenu?: [{ id, label, icon?, description?, disabled?, run }], sendMenu?: [{ id, label, icon?, description?, disabled?, run }] })",
    "propsType": "ComposerPlusMenuItem · ComposerSendMenuItem",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "BB guide",
        "id": "bb-guide"
      },
      {
        "name": "Drafts",
        "id": "drafts"
      },
      {
        "name": "Send later",
        "id": "scheduled-send"
      }
    ],
    "reference": [
      {
        "plugin": "drafts",
        "file": "plugins/drafts/app.tsx",
        "note": "Adds a send-menu row that submits the draft with plugin data. The dispatch hook in server.ts keeps that message queued."
      },
      {
        "plugin": "scheduled-send",
        "file": "plugins/scheduled-send/app.tsx",
        "note": "Adds a send-menu row that opens a time picker and submits the draft with sendAt."
      }
    ],
    "rules": [
      "composer-submit-pipeline",
      "composer-scopes",
      "icons-hugeicons",
      "frontend-no-network"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your row appears in the + menu, or with sendMenu in the menu beside the send button",
      "run() submits through composer.submit so attachments, mentions and picker selections travel with the message",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-composer-plus-menu",
    "mockupHash": "composer,surface=composer-plus-menu"
  },
  "provider-picker": {
    "kind": "surface",
    "id": "provider-picker",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.providers.register(declaration), with a bb.host entry unless experimental_placement is \"server\" with experimental_serverBridge; optional app.slots.experimental_providerIcon({ providerKind, providerId, icon })",
    "propsType": "PluginProviderDeclaration",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "ACP providers",
        "id": "provider-acp"
      },
      {
        "name": "Claude Code provider",
        "id": "provider-claude-code"
      },
      {
        "name": "Codex provider",
        "id": "provider-codex"
      },
      {
        "name": "Pi provider",
        "id": "provider-pi"
      }
    ],
    "reference": [
      {
        "plugin": "echo-provider",
        "file": "examples/plugins/echo-provider/server.ts",
        "note": "Registers one provider with bb.providers.register and pairs it with the bridge exported from host.ts."
      },
      {
        "plugin": "provider-acp",
        "file": "plugins/provider-acp/src/declaration.ts",
        "note": "Builds one declaration per ACP agent from its agent definition."
      },
      {
        "plugin": "echo-provider",
        "file": "examples/plugins/echo-provider/src/provider-bridge.ts",
        "note": "Smallest complete bridge: handshake, a session start and the minimal turn loop."
      }
    ],
    "rules": [
      "provider-needs-host",
      "provider-id-immutable",
      "provider-derive-sync",
      "bridge-grammar-v3",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your provider appears in the composer's provider/model picker with its mark and models",
      "A thread runs end to end on it: input.accepted → turn.open → item deltas → turn.boundary",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-provider-picker",
    "mockupHash": "composer,surface=provider-picker"
  },
  "composer-actions": {
    "kind": "surface",
    "id": "composer-actions",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.composer.customize({ id, actions: [{ id, component }] })",
    "propsType": "ComposerCustomization",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [],
    "reference": [
      {
        "plugin": "composer-customization",
        "file": "examples/plugins/composer-customization/app.tsx",
        "note": "Registers an inline action beside the native controls."
      }
    ],
    "rules": [
      "composer-inline-cap",
      "composer-scopes",
      "frontend-no-network",
      "crash-boundary"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your button renders at the right end of the control row, before the mic and send buttons",
      "With three other plugins ahead of yours, your button moves into the More plugin actions menu instead of breaking the row",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-composer-actions",
    "mockupHash": "composer,surface=composer-actions"
  },
  "homepage-section": {
    "kind": "surface",
    "id": "homepage-section",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.homepageSection({ id, title, component })",
    "propsType": "PluginHomepageSectionProps",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [],
    "reference": [],
    "rules": [
      "frontend-no-network",
      "no-worker-pool",
      "css-scope",
      "crash-boundary"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your section renders full width under the new-thread prompt box, after bb's own content",
      "projectId === null (no project selected) renders something sensible rather than throwing",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-homepage-section",
    "mockupHash": "home,surface=homepage-section"
  },
  "new-thread-panel": {
    "kind": "surface",
    "id": "new-thread-panel",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_newThreadPanelAction({ id, title, icon?, component, layout?, run? })",
    "propsType": "PluginNewThreadPanelProps",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [],
    "reference": [],
    "rules": [
      "frontend-no-network",
      "panel-params-untrusted",
      "icons-hugeicons",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your row appears in the home screen's Actions list after Open browser and Start terminal",
      "run() opens your tab with the params you pass and projectId may be null",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-new-thread-panel",
    "mockupHash": "home,surface=new-thread-panel"
  },
  "declarative-settings": {
    "kind": "surface",
    "id": "declarative-settings",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.settings.define({ <key>: { type, label, description?, default?, secret?, experimental_multiline?, experimental_schema? } })",
    "propsType": "PluginSettingDescriptor",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "ACP providers",
        "id": "provider-acp"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "BB guide",
        "id": "bb-guide"
      },
      {
        "name": "Claude Code provider",
        "id": "provider-claude-code"
      },
      {
        "name": "Codex provider",
        "id": "provider-codex"
      },
      {
        "name": "Custom instructions",
        "id": "custom-instructions"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Modal Sandbox [Experimental]",
        "id": "environment-modal-sandbox"
      },
      {
        "name": "Provider retry",
        "id": "provider-retry"
      },
      {
        "name": "Push notifications",
        "id": "push-notifications"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "custom-instructions",
        "file": "plugins/custom-instructions/server.ts",
        "note": "Declares one multiline setting with a length schema that takes effect live, and moves a legacy kv value into it with saveSettings."
      },
      {
        "plugin": "github",
        "file": "plugins/github/server.ts",
        "note": "Validates a string setting with a zod superRefine that names every invalid entry."
      }
    ],
    "rules": [
      "settings-load-once",
      "settings-secrets",
      "backend-full-trust",
      "dispose-lifo"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "bb renders your fields on the plugin's settings page and bb plugin config <id> set … writes them",
      "A secret: true field never reaches useSettings() and lives as a 0600 file, not in the database",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-declarative-settings",
    "mockupHash": "settings,surface=declarative-settings"
  },
  "settings-section": {
    "kind": "surface",
    "id": "settings-section",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.settingsSection({ id, title?, description?, component })",
    "propsType": "PluginSettingsSectionProps",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Account Pooler [Experimental]",
        "id": "account-pool"
      },
      {
        "name": "bb account",
        "id": "bb-account"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "Concurrency limit",
        "id": "concurrency-limit"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Memory",
        "id": "memory"
      },
      {
        "name": "Modal Sandbox [Experimental]",
        "id": "environment-modal-sandbox"
      },
      {
        "name": "Provider usage",
        "id": "bb--provider-usage"
      },
      {
        "name": "Push notifications",
        "id": "push-notifications"
      }
    ],
    "reference": [
      {
        "plugin": "connect",
        "file": "plugins/connect/app.tsx",
        "note": "Registers remote access on the plugin's settings page and a pairing section on the Mobile page. Both load their code lazily."
      },
      {
        "plugin": "keep-awake",
        "file": "plugins/keep-awake/app.tsx",
        "note": "Renders a switch and a machine picker backed by a service the plugin's server entry provides."
      }
    ],
    "rules": [
      "frontend-no-network",
      "no-worker-pool",
      "css-scope",
      "crash-boundary"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your component renders directly below the generated Configuration card",
      "The plugin appears in the settings sidebar even with no declared settings, because the section alone qualifies it",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-settings-section",
    "mockupHash": "settings,surface=settings-section"
  },
  "plugin-status": {
    "kind": "surface",
    "id": "plugin-status",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.status.needsConfiguration(message)",
    "propsType": "PluginStatusApi",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Account Pooler [Experimental]",
        "id": "account-pool"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Modal Sandbox [Experimental]",
        "id": "environment-modal-sandbox"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "github",
        "file": "plugins/github/server.ts",
        "note": "A background service throws a NeedsConfigurationError when gh is missing or signed out, and bb marks the plugin instead of restarting the service."
      },
      {
        "plugin": "slack-bot",
        "file": "examples/plugins/slack-bot/server.ts",
        "note": "Calls bb.status.needsConfiguration from the factory while its tokens are missing."
      }
    ],
    "rules": [
      "status-cleared-on-load",
      "needs-configuration-error",
      "backend-full-trust"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "`bb plugin list` shows your message for an unconfigured plugin. The plugin's page shows it only when the plugin has no settings, and links to them otherwise",
      "After the user saves the missing setting, bb retries the load and the state clears",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-plugin-status",
    "mockupHash": "plugins,surface=plugin-status"
  },
  "plugin-management": {
    "kind": "surface",
    "id": "plugin-management",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "useBbNavigate().experimental_toPluginManagement(pluginId)",
    "propsType": null,
    "slotKind": null,
    "stability": "experimental",
    "firstParty": [],
    "reference": [],
    "rules": [
      "frontend-no-network",
      "shims-devdeps",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Calling it with an id from useSdk().plugins.list() opens the page the user gets by selecting that plugin in the installed list",
      "You pass the installed id, not a package name or marketplace key; a malformed id throws before navigating",
      "Your own plugin's settings form opens through experimental_toSettings() instead",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-plugin-management",
    "mockupHash": "plugins,surface=plugin-management"
  },
  "cli": {
    "kind": "surface",
    "id": "cli",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.cli.register(defineCli({ name, summary, commands }))",
    "propsType": "PluginCliRegistration",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Account Pooler [Experimental]",
        "id": "account-pool"
      },
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "bb account",
        "id": "bb-account"
      },
      {
        "name": "bb cloud AI",
        "id": "bb-ai"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "Browser Automation",
        "id": "browser-automation"
      },
      {
        "name": "Concurrency limit",
        "id": "concurrency-limit"
      },
      {
        "name": "Custom instructions",
        "id": "custom-instructions"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Memory",
        "id": "memory"
      },
      {
        "name": "Modal Sandbox [Experimental]",
        "id": "environment-modal-sandbox"
      },
      {
        "name": "Provider retry",
        "id": "provider-retry"
      },
      {
        "name": "Push notifications",
        "id": "push-notifications"
      },
      {
        "name": "Secrets",
        "id": "secrets"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Thread list",
        "id": "thread-list"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "concurrency-limit",
        "file": "plugins/concurrency-limit/server.ts",
        "note": "defineCli and cliCommand with typed options, and a CliError whose hint names the command to run next."
      },
      {
        "plugin": "tasks",
        "file": "plugins/tasks/cli/index.ts",
        "note": "Grouped command paths such as \"project create\"."
      }
    ],
    "rules": [
      "cli-runs-on-server",
      "cli-output-cap",
      "cli-argv",
      "backend-full-trust"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "With defineCli, bb <name> --help and bb <name> <command> --help print your options, and bb <name> <command> returns your exit code",
      "Output stays under PLUGIN_CLI_OUTPUT_MAX_BYTES; the host rejects an oversized result atomically",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-cli",
    "mockupHash": "headless,surface=cli"
  },
  "agent-tools": {
    "kind": "surface",
    "id": "agent-tools",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.agents.registerTool({ name, description, parameters, execute }) · bb.agents.configure(provider) · bb.agents.contributeInstructions(provider)",
    "propsType": "PluginAgentToolContext",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Account Pooler [Experimental]",
        "id": "account-pool"
      },
      {
        "name": "ACP providers",
        "id": "provider-acp"
      },
      {
        "name": "Agent Annotations",
        "id": "agent-annotations"
      },
      {
        "name": "Ask User Question",
        "id": "ask-user-question"
      },
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "bb account",
        "id": "bb-account"
      },
      {
        "name": "bb cloud AI",
        "id": "bb-ai"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "BB guide",
        "id": "bb-guide"
      },
      {
        "name": "Browser Automation",
        "id": "browser-automation"
      },
      {
        "name": "Claude Code provider",
        "id": "provider-claude-code"
      },
      {
        "name": "Codex provider",
        "id": "provider-codex"
      },
      {
        "name": "Concurrency limit",
        "id": "concurrency-limit"
      },
      {
        "name": "Custom instructions",
        "id": "custom-instructions"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "Inline visualizations",
        "id": "inline-vis"
      },
      {
        "name": "Memory",
        "id": "memory"
      },
      {
        "name": "Modal Sandbox [Experimental]",
        "id": "environment-modal-sandbox"
      },
      {
        "name": "Pi provider",
        "id": "provider-pi"
      },
      {
        "name": "Provider retry",
        "id": "provider-retry"
      },
      {
        "name": "Secrets",
        "id": "secrets"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Theme Preview",
        "id": "theme-preview"
      },
      {
        "name": "Thread list",
        "id": "thread-list"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "workflows",
        "file": "plugins/workflows/src/server.ts",
        "note": "Registers a run tool and a result tool, and narrows the result tool's parameters when bb asks for the session's configuration."
      },
      {
        "plugin": "ask-user-question",
        "file": "plugins/ask-user-question/src/server.ts",
        "note": "Leaves its tool out when the provider supports user questions natively."
      },
      {
        "plugin": "agent-enrichment",
        "file": "examples/plugins/agent-enrichment/server.ts",
        "note": "bb.agents.registerTool with a bb.agents.configure callback that selects tools per session."
      }
    ],
    "rules": [
      "tools-next-session",
      "tool-name-global",
      "tool-output-bounded",
      "instructions-cap",
      "backend-full-trust"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "A new thread on a provider that selects your tool lists it and executes it with validated parameters",
      "Changing the tool set takes effect on the next session start, not mid-session",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-agent-tools",
    "mockupHash": "headless,surface=agent-tools"
  },
  "background": {
    "kind": "surface",
    "id": "background",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.background.service(name, { start(signal) }) · bb.background.schedule(name, cron, fn)",
    "propsType": "PluginBackground",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Account Pooler [Experimental]",
        "id": "account-pool"
      },
      {
        "name": "ACP providers",
        "id": "provider-acp"
      },
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "bb account",
        "id": "bb-account"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "Concurrency limit",
        "id": "concurrency-limit"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Modal Sandbox [Experimental]",
        "id": "environment-modal-sandbox"
      },
      {
        "name": "Push notifications",
        "id": "push-notifications"
      },
      {
        "name": "Side chat",
        "id": "side-chat"
      },
      {
        "name": "Theme Preview",
        "id": "theme-preview"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "automations",
        "file": "plugins/automations/src/server.ts",
        "note": "A sweep service that reconciles running automations, then sleeps until the next sweep or until it is stopped."
      },
      {
        "plugin": "environment-modal-sandbox",
        "file": "plugins/environment-modal-sandbox/server.ts",
        "note": "A one-minute schedule that suspends idle machines."
      }
    ],
    "rules": [
      "service-abort-sleep",
      "schedule-only-while-loaded",
      "needs-configuration-error",
      "dispose-lifo"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your service starts after the factory and resolves when its signal aborts; bb plugin list shows it running",
      "Reload stops it within the 5 s window — no \"degraded (service did not stop)\"",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-background",
    "mockupHash": "headless,surface=background"
  },
  "wire": {
    "kind": "surface",
    "id": "wire",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.rpc.register(contract, handlers, options?) · bb.http.route(method, path, handler, { auth?, experimental_oauthScope? }) · bb.realtime.publish(channel, payload)",
    "propsType": "PluginRpcContract · PluginHttpHandler",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Account Pooler [Experimental]",
        "id": "account-pool"
      },
      {
        "name": "ACP providers",
        "id": "provider-acp"
      },
      {
        "name": "Agent Annotations",
        "id": "agent-annotations"
      },
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "bb account",
        "id": "bb-account"
      },
      {
        "name": "bb cloud AI",
        "id": "bb-ai"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "Browser Automation",
        "id": "browser-automation"
      },
      {
        "name": "Claude Code provider",
        "id": "provider-claude-code"
      },
      {
        "name": "Codex provider",
        "id": "provider-codex"
      },
      {
        "name": "Concurrency limit",
        "id": "concurrency-limit"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "File Editor",
        "id": "monaco-editor"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "GitHub PR Status",
        "id": "bb--github-pr-status"
      },
      {
        "name": "Inline visualizations",
        "id": "inline-vis"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Memory",
        "id": "memory"
      },
      {
        "name": "Modal Sandbox [Experimental]",
        "id": "environment-modal-sandbox"
      },
      {
        "name": "Provider usage",
        "id": "bb--provider-usage"
      },
      {
        "name": "Push notifications",
        "id": "push-notifications"
      },
      {
        "name": "Side chat",
        "id": "side-chat"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Theme Preview",
        "id": "theme-preview"
      },
      {
        "name": "Thread list",
        "id": "thread-list"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      },
      {
        "name": "Worktree",
        "id": "environment-git-worktree"
      }
    ],
    "reference": [
      {
        "plugin": "tasks",
        "file": "plugins/tasks/attachments/index.ts",
        "note": "Upload, download and delete routes. Only the upload route takes a token; the other two keep the default local auth."
      },
      {
        "plugin": "slack-bot",
        "file": "examples/plugins/slack-bot/server.ts",
        "note": "auth: \"none\" webhook that verifies the Slack signature inside the handler."
      }
    ],
    "rules": [
      "frontend-no-network",
      "rpc-strict-json",
      "http-exact-match",
      "realtime-broadcast",
      "backend-full-trust"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "useRpc().call(...) from app.tsx reaches your handler and returns typed, strict-JSON output",
      "A realtime publish reaches every open window and your UI reconciles on the next connected transition",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-wire",
    "mockupHash": "headless,surface=wire"
  },
  "thread-events": {
    "kind": "surface",
    "id": "thread-events",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.events.on(event, handler)",
    "propsType": "PluginThreadEventPayloads",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "Browser Automation",
        "id": "browser-automation"
      },
      {
        "name": "Concurrency limit",
        "id": "concurrency-limit"
      },
      {
        "name": "Modal Sandbox [Experimental]",
        "id": "environment-modal-sandbox"
      },
      {
        "name": "Provider retry",
        "id": "provider-retry"
      },
      {
        "name": "Provider usage",
        "id": "bb--provider-usage"
      },
      {
        "name": "Push notifications",
        "id": "push-notifications"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "provider-retry",
        "file": "plugins/provider-retry/server.ts",
        "note": "Listens for a failed turn and retries it by reference: threads.retry with the failed request's id, a send time and a reason."
      },
      {
        "plugin": "tasks",
        "file": "plugins/tasks/lifecycle/index.ts",
        "note": "Follows created, active and settled events to update the task linked to a thread."
      },
      {
        "plugin": "slack-bot",
        "file": "examples/plugins/slack-bot/server.ts",
        "note": "bb.events.on(\"thread.idle\") posts the agent's last reply back to Slack."
      }
    ],
    "rules": [
      "events-are-announcements",
      "events-see-everything",
      "message-cancelled-only-signal",
      "backend-full-trust"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your handler runs on the real transitions (thread.active / thread.idle / thread.failed) and its return value is ignored",
      "Queue events are filtered to your own rows through entry.waitingOn.pluginId",
      "Per-run records close from `experimental_thread.settled`, which reports one outcome: completed, failed, archived, deleted or cancelled",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-thread-events",
    "mockupHash": "headless,surface=thread-events"
  },
  "dispatch-hook": {
    "kind": "surface",
    "id": "dispatch-hook",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.experimental_hooks.on(\"message.dispatch\", handler) · bb.experimental_hooks.recheck(\"message.dispatch\")",
    "propsType": "MessageDispatchHookContext → MessageDispatchHookDecision",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "Concurrency limit",
        "id": "concurrency-limit"
      },
      {
        "name": "Drafts",
        "id": "drafts"
      }
    ],
    "reference": [
      {
        "plugin": "drafts",
        "file": "plugins/drafts/server.ts",
        "note": "The shortest complete hook: waits on its own submissions until the user presses Send now."
      },
      {
        "plugin": "concurrency-limit",
        "file": "plugins/concurrency-limit/server.ts",
        "note": "Counts running threads, waits with a reason, and asks for a recheck when capacity frees up."
      }
    ],
    "rules": [
      "hook-fail-closed",
      "hook-idempotent",
      "hook-no-amendment",
      "send-now-bypass",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "A message that should wait shows your reason on the queued card above the composer and a clock in the sidebar row",
      "Deciding takes milliseconds: a handler that throws or exceeds the 10 s box fails the attempt with your plugin named",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-dispatch-hook",
    "mockupHash": "headless,surface=dispatch-hook"
  },
  "delete-finalize-hook": {
    "kind": "surface",
    "id": "delete-finalize-hook",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.experimental_hooks.on(\"thread.delete_finalize\", handler)",
    "propsType": "ThreadDeleteFinalizeHookContext → ThreadDeleteFinalizeHookDecision",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "Storage & retention [Experimental]",
        "id": "bb--storage-retention"
      }
    ],
    "reference": [
      {
        "plugin": "bb--storage-retention",
        "file": "plugins/storage-retention/src/cold-storage.ts",
        "note": "beforeDeleteFinalize answers wait while a compressed copy is being written in the background, and proceed once the copy is stored. src/server.ts registers it."
      }
    ],
    "rules": [
      "events-are-announcements",
      "sdk-bind-gated",
      "backend-full-trust",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Deleting a thread asks your handler before bb removes its rows, and { action: \"wait\" } keeps them; bb asks again about every 10 seconds and after a restart",
      "The handler answers in milliseconds and exports in the background with bb.sdk.threads.experimental_export, then answers { action: \"proceed\" }",
      "A throw or timeout counts as wait, so an export that keeps failing does not lose the thread",
      "bb.sdk.threads.experimental_import brings a removed thread back from the copy",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-delete-finalize-hook",
    "mockupHash": "headless,surface=delete-finalize-hook"
  },
  "environment-providers": {
    "kind": "surface",
    "id": "environment-providers",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.experimental_environments.register({ apiVersion: 2, id, displayName, description, icon, requires?, inputs?, policy?, locate?, validate?, create, restore?, remove } | composition)",
    "propsType": "PluginEnvironmentProviderDefinition",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "Modal Sandbox [Experimental]",
        "id": "environment-modal-sandbox"
      },
      {
        "name": "Personal folder",
        "id": "environment-personal-workspace"
      },
      {
        "name": "Project checkout",
        "id": "environment-project-checkout"
      },
      {
        "name": "Worktree",
        "id": "environment-git-worktree"
      }
    ],
    "reference": [
      {
        "plugin": "environment-personal-workspace",
        "file": "plugins/environment-personal-workspace/server.ts",
        "note": "The smallest provider: requires projectless, one host call to create the folder and one to remove it."
      },
      {
        "plugin": "environment-git-worktree",
        "file": "plugins/environment-git-worktree/server.ts",
        "note": "Per-attempt path keys, locate() for an existing worktree, adopt() for a prebuilt one, and setup(path) before the branch is named."
      }
    ],
    "rules": [
      "env-create-idempotent",
      "env-failure-terminal",
      "env-inputs-public",
      "env-hooks-owned-by-core",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your provider appears in the New Thread environment picker and creates a workspace a thread can run in",
      "create() called twice with the same pathKey and attempt converges instead of allocating twice",
      "create() takes the branch name from `await branchName()` and starts setup with `setup(path)` when it needs setup to run early",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-environment-providers",
    "mockupHash": "headless,surface=environment-providers"
  },
  "machine-providers": {
    "kind": "surface",
    "id": "machine-providers",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.experimental_machines.register(declaration) + bb.experimental_machines.bootstrap({ key, executor, report, signal })",
    "propsType": "PluginMachineProviderDefinition",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "Modal Sandbox [Experimental]",
        "id": "environment-modal-sandbox"
      }
    ],
    "reference": [
      {
        "plugin": "environment-modal-sandbox",
        "file": "plugins/environment-modal-sandbox/providers/register.ts",
        "note": "The only bundled machine provider. create allocates a sandbox and bootstraps its daemon; suspend, resume, remove and reconcileCleanup sit beside it, with the composition that puts it in the environment picker."
      }
    ],
    "rules": [
      "machine-checkpoint",
      "machine-needs-composition",
      "machine-resource-public",
      "machine-idle-is-yours",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Creating a machine enrolls a host daemon that connects back and appears in bb machine list",
      "Removal cleans up by durable key even when no checkpoint was ever written",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-machine-providers",
    "mockupHash": "headless,surface=machine-providers"
  },
  "server-access": {
    "kind": "surface",
    "id": "server-access",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.experimental_serverAccess.register({ id, displayName, description, routeKind, availability, acquire, release }) · listenOn(addresses)",
    "propsType": "ServerAccessProviderDeclaration",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "bb connect",
        "id": "connect"
      }
    ],
    "reference": [
      {
        "plugin": "connect",
        "file": "plugins/connect/src/server-access.ts",
        "note": "Stores the machine code as an intent in kv before redeeming it, so release can settle or revoke an acquisition that was interrupted."
      },
      {
        "plugin": "bb--tailscale",
        "file": "plugins/tailscale/src/plugin.ts",
        "note": "Registers the tailnet as a second route, next to connect and the Local network plugin."
      }
    ],
    "rules": [
      "access-acquire-idempotent",
      "access-release-null-grant",
      "machine-resource-public",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "A new machine reaches the server through your grant: serverUrl plus headers are used for enrolment and runtime",
      "release() reconciles by key and hostId even when grantId is null",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-server-access",
    "mockupHash": "headless,surface=server-access"
  },
  "host-workers": {
    "kind": "surface",
    "id": "host-workers",
    "entry": "host",
    "manifestEntry": "bb.host",
    "registration": "bb.hosts.experimental_client({ contract, experimental_signals }) on the server + experimental_defineHostEntry({ contract, handlers, dispose }) in bb.host",
    "propsType": "ExperimentalHostRpcContext",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "ACP providers",
        "id": "provider-acp"
      },
      {
        "name": "Browser Automation",
        "id": "browser-automation"
      },
      {
        "name": "Claude Code provider",
        "id": "provider-claude-code"
      },
      {
        "name": "Codex provider",
        "id": "provider-codex"
      },
      {
        "name": "Concurrency limit",
        "id": "concurrency-limit"
      },
      {
        "name": "GitHub PR Status",
        "id": "bb--github-pr-status"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Personal folder",
        "id": "environment-personal-workspace"
      },
      {
        "name": "Pi provider",
        "id": "provider-pi"
      },
      {
        "name": "Project checkout",
        "id": "environment-project-checkout"
      },
      {
        "name": "Worktree",
        "id": "environment-git-worktree"
      }
    ],
    "reference": [
      {
        "plugin": "keep-awake",
        "file": "plugins/keep-awake/server.ts",
        "note": "Calls its machine service on every connected host to hold a wake lock, and retries when that worker exits unexpectedly."
      },
      {
        "plugin": "environment-git-worktree",
        "file": "plugins/environment-git-worktree/host.ts",
        "note": "Streams progress back to the server entry as progress events that carry an operationId."
      },
      {
        "plugin": "echo-provider",
        "file": "examples/plugins/echo-provider/host.ts",
        "note": "A host entry built with experimental_defineHostEntry, next to an exported provider bridge."
      }
    ],
    "rules": [
      "host-call-not-in-factory",
      "host-no-private-imports",
      "host-limits",
      "host-worker-exit",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "bb plugin build emits dist/host.js and the daemon runs it after verifying its sha256 digest",
      "A call from an RPC handler or service reaches the worker; calls made during the factory are rejected",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-host-workers",
    "mockupHash": "headless,surface=host-workers"
  },
  "storage": {
    "kind": "surface",
    "id": "storage",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.storage.kv.{get,set,delete,list} · bb.storage.database() · bb.storage.migrate(db, statements) · bb.storage.experimental_directory()",
    "propsType": "PluginStorage",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Account Pooler [Experimental]",
        "id": "account-pool"
      },
      {
        "name": "Agent Annotations",
        "id": "agent-annotations"
      },
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "bb account",
        "id": "bb-account"
      },
      {
        "name": "bb cloud AI",
        "id": "bb-ai"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "Browser Automation",
        "id": "browser-automation"
      },
      {
        "name": "Concurrency limit",
        "id": "concurrency-limit"
      },
      {
        "name": "Custom instructions",
        "id": "custom-instructions"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Memory",
        "id": "memory"
      },
      {
        "name": "Modal Sandbox [Experimental]",
        "id": "environment-modal-sandbox"
      },
      {
        "name": "Push notifications",
        "id": "push-notifications"
      },
      {
        "name": "Side chat",
        "id": "side-chat"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Thread list",
        "id": "thread-list"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "memory",
        "file": "plugins/memory/server.ts",
        "note": "Owns a SQLite schema through migrate() and queries it directly."
      },
      {
        "plugin": "side-chat",
        "file": "plugins/side-chat/server.ts",
        "note": "A small SQLite table plus kv keys under one prefix, which it lists to drop the stale ones."
      }
    ],
    "rules": [
      "kv-value-cap",
      "migrations-append-only",
      "storage-not-a-boundary",
      "backend-full-trust"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your data survives a plugin reload and a bb restart",
      "Adding a migration appends a new statement instead of editing an applied one",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-storage",
    "mockupHash": "headless,surface=storage"
  },
  "exclusive-slots": {
    "kind": "surface",
    "id": "exclusive-slots",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.sdk.system.uiPreferences.{list,set,reset}(...), for example set({ key: \"sidebar.threadListProvider\", value: \"<pluginId>/<registrationId>\", expectedRevision })",
    "propsType": null,
    "slotKind": null,
    "stability": "experimental",
    "firstParty": [],
    "reference": [
      {
        "plugin": "replacement-lab-alpha",
        "file": "examples/plugins/replacement-lab-alpha/app.tsx",
        "note": "Claims the thread list and the md and mdx file openers."
      },
      {
        "plugin": "replacement-lab-beta",
        "file": "examples/plugins/replacement-lab-beta/app.tsx",
        "note": "Claims the same slots, so installing both shows how bb picks one and where the user switches."
      }
    ],
    "rules": [
      "exclusive-slot",
      "on-install-once",
      "sdk-bind-gated",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "With two plugins on one slot, the user's pick wins, and Automatic takes the first plugin the user installed before bb's own",
      "Your plugin sets a pick only when the current value is `__automatic__` or the user asked for it, and passes the expectedRevision it read",
      "A key missing from uiPreferences.list() is treated as unavailable in this bb version",
      "Picking another plugin in Settings, or with `bb settings ui set <key> <value>`, takes effect and yours steps aside",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-exclusive-slots",
    "mockupHash": "headless,surface=exclusive-slots"
  },
  "bb-sdk": {
    "kind": "surface",
    "id": "bb-sdk",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.sdk.<area>.<method>(...) — threads, projects, environments, hosts, files, terminals, skills, plugins, theme, system",
    "propsType": "PluginBbSdk",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Account Pooler [Experimental]",
        "id": "account-pool"
      },
      {
        "name": "ACP providers",
        "id": "provider-acp"
      },
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "bb cloud AI",
        "id": "bb-ai"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "Browser Automation",
        "id": "browser-automation"
      },
      {
        "name": "Claude Code provider",
        "id": "provider-claude-code"
      },
      {
        "name": "Codex provider",
        "id": "provider-codex"
      },
      {
        "name": "Concurrency limit",
        "id": "concurrency-limit"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "File Editor",
        "id": "monaco-editor"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Inline visualizations",
        "id": "inline-vis"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Modal Sandbox [Experimental]",
        "id": "environment-modal-sandbox"
      },
      {
        "name": "Project checkout",
        "id": "environment-project-checkout"
      },
      {
        "name": "Provider retry",
        "id": "provider-retry"
      },
      {
        "name": "Provider usage",
        "id": "bb--provider-usage"
      },
      {
        "name": "Push notifications",
        "id": "push-notifications"
      },
      {
        "name": "Secrets",
        "id": "secrets"
      },
      {
        "name": "Side chat",
        "id": "side-chat"
      },
      {
        "name": "Storage & retention [Experimental]",
        "id": "bb--storage-retention"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Theme Preview",
        "id": "theme-preview"
      },
      {
        "name": "Thread list",
        "id": "thread-list"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      },
      {
        "name": "Worktree",
        "id": "environment-git-worktree"
      }
    ],
    "reference": [
      {
        "plugin": "side-chat",
        "file": "plugins/side-chat/server.ts",
        "note": "Forks hidden threads and lists them back by originPluginId."
      },
      {
        "plugin": "concurrency-limit",
        "file": "plugins/concurrency-limit/server.ts",
        "note": "Reads the running threads with listRunning() and listens for host changes."
      }
    ],
    "rules": [
      "sdk-bind-gated",
      "sdk-hidden-threads",
      "sdk-attribution",
      "backend-full-trust"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your call runs from a handler, service or timer (not from the factory in a harness) and returns real data",
      "Every hidden thread you spawn is stopped and archived in a finally block",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-bb-sdk",
    "mockupHash": "headless,surface=bb-sdk"
  },
  "thread-plugin-metadata": {
    "kind": "surface",
    "id": "thread-plugin-metadata",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.sdk.threads.getPluginMetadata({ threadId }) · bb.sdk.threads.updatePluginMetadata({ threadId, set, remove })",
    "propsType": "ThreadPluginMetadataResult",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Push notifications",
        "id": "push-notifications"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [],
    "rules": [
      "metadata-untrusted",
      "metadata-size",
      "metadata-frozen-in-configure",
      "backend-full-trust"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your namespace travels with the thread and is readable from bb.agents.configure as a frozen snapshot",
      "An oversized patch fails with 413 and leaves the previous value intact",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-thread-plugin-metadata",
    "mockupHash": "headless,surface=thread-plugin-metadata"
  },
  "desktop-browsers": {
    "kind": "surface",
    "id": "desktop-browsers",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.sdk.experimental_desktopBrowsers.{listInstances,createTab,acquireControl,openConnection,releaseControl,closeTab,…}",
    "propsType": "ExperimentalDesktopBrowsersArea",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "Browser Automation",
        "id": "browser-automation"
      }
    ],
    "reference": [
      {
        "plugin": "browser-automation",
        "file": "plugins/browser-automation/server.ts",
        "note": "The only consumer: scope → createTab → acquireControl → openConnection, with min() over every expiry."
      }
    ],
    "rules": [
      "browser-lease-ttl",
      "browser-host-match",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your automation drives a real desktop tab through the scoped CDP endpoint",
      "Releasing control and closing only the tabs you created leaves the user's own tabs and logins intact",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-desktop-browsers",
    "mockupHash": "headless,surface=desktop-browsers"
  },
  "ai-services": {
    "kind": "surface",
    "id": "ai-services",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.experimental_aiServices.register({ id, displayName, complete?, transcribe?, status? })",
    "propsType": "PluginAiServiceDeclaration",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "bb cloud AI",
        "id": "bb-ai"
      },
      {
        "name": "Codex provider",
        "id": "provider-codex"
      }
    ],
    "reference": [
      {
        "plugin": "provider-codex",
        "file": "plugins/provider-codex/src/ai-service.ts",
        "note": "Registers complete and transcribe, each reaching the machine through its host client and throwing on failure."
      },
      {
        "plugin": "bb-ai",
        "file": "plugins/bb-ai/src/server.ts",
        "note": "Registers complete, transcribe and status for bb cloud."
      }
    ],
    "rules": [
      "ai-failures-rejected",
      "ai-signal-timeout",
      "ai-reserved-ids",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Settings → AI services (or `bb settings ai-services set`) lists your service, and thread titles and commit messages run through it when picked",
      "Failures reject the promise, and a call stops when its signal aborts",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-ai-services",
    "mockupHash": "headless,surface=ai-services"
  },
  "host-components": {
    "kind": "surface",
    "id": "host-components",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "import { ThreadChat, Markdown, experimental_SourceCode, experimental_Diff, experimental_Icon, … } from \"@get-bb/plugin-sdk/app\"",
    "propsType": "ThreadChatProps · MarkdownProps",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Account Pooler [Experimental]",
        "id": "account-pool"
      },
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "bb account",
        "id": "bb-account"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "File Editor",
        "id": "monaco-editor"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Inline visualizations",
        "id": "inline-vis"
      },
      {
        "name": "Provider usage",
        "id": "bb--provider-usage"
      },
      {
        "name": "Side chat",
        "id": "side-chat"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Thread list",
        "id": "thread-list"
      }
    ],
    "reference": [
      {
        "plugin": "side-chat",
        "file": "plugins/side-chat/app.tsx",
        "note": "Embeds ThreadChat in compact mode with its own experimental_messageActions."
      },
      {
        "plugin": "thread-chat-demo",
        "file": "examples/plugins/thread-chat-demo/app.tsx",
        "note": "Demonstrates ThreadChat plus targeted fixed tabs."
      }
    ],
    "rules": [
      "jsx-alias-experimental",
      "threadchat-owns-thread",
      "no-worker-pool",
      "shims-devdeps"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your panel renders a live thread through ThreadChat instead of proxying thread data through your own RPC",
      "experimental_* components are imported under an aliased capitalised name so JSX compiles",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-host-components",
    "mockupHash": "headless,surface=host-components"
  },
  "lazy-components": {
    "kind": "surface",
    "id": "lazy-components",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "const Panel = experimental_lazy(() => import(\"./Panel.js\")), passed straight to a slot's component",
    "propsType": "ExperimentalLazyComponent",
    "slotKind": null,
    "stability": "experimental",
    "firstParty": [
      {
        "name": "Account Pooler [Experimental]",
        "id": "account-pool"
      },
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "Git",
        "id": "bb--git"
      }
    ],
    "reference": [
      {
        "plugin": "bb--core",
        "file": "apps/app/src/core-contributions/thread-outline.tsx",
        "note": "bb's own outline: experimental_threadRailOutline with a component loaded through experimental_lazy."
      },
      {
        "plugin": "connect",
        "file": "plugins/connect/app.tsx",
        "note": "Two settings sections and a setup guide row, all loaded from one sections.js chunk."
      },
      {
        "plugin": "automations",
        "file": "plugins/automations/app.tsx",
        "note": "The page and the Info tab section share one panel chunk, while the page title hook stays in the entry."
      }
    ],
    "rules": [
      "shims-devdeps",
      "crash-boundary",
      "frontend-no-network",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "`bb plugin build` writes the lazy code to dist/chunks/, and dist/app.js no longer contains it",
      "experimental_lazy is called once at module scope and its result goes straight to the slot, not through a wrapper component",
      "Hooks bb calls outside render, such as useVisible, and their imports stay out of the lazy module",
      "A chunk that fails to load crashes only its own slot",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-lazy-components",
    "mockupHash": "headless,surface=lazy-components"
  },
  "testing": {
    "kind": "surface",
    "id": "testing",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "createFakePluginHost(options) · loadPluginApp(() => import(\"./app\")) + renderSlot(...) · createFakeSdk(...) · experimental_createHostEntryHarness(entry)",
    "propsType": "FakePluginHost · CapturedPluginApp",
    "slotKind": "additive",
    "stability": "stable",
    "firstParty": [
      {
        "name": "Account Pooler [Experimental]",
        "id": "account-pool"
      },
      {
        "name": "ACP providers",
        "id": "provider-acp"
      },
      {
        "name": "Agent Annotations",
        "id": "agent-annotations"
      },
      {
        "name": "Ask User Question",
        "id": "ask-user-question"
      },
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "bb account",
        "id": "bb-account"
      },
      {
        "name": "bb cloud AI",
        "id": "bb-ai"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "BB guide",
        "id": "bb-guide"
      },
      {
        "name": "Browser Automation",
        "id": "browser-automation"
      },
      {
        "name": "Claude Code provider",
        "id": "provider-claude-code"
      },
      {
        "name": "Codex provider",
        "id": "provider-codex"
      },
      {
        "name": "Concurrency limit",
        "id": "concurrency-limit"
      },
      {
        "name": "Custom instructions",
        "id": "custom-instructions"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "Drafts",
        "id": "drafts"
      },
      {
        "name": "File Editor",
        "id": "monaco-editor"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Inline visualizations",
        "id": "inline-vis"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Memory",
        "id": "memory"
      },
      {
        "name": "Modal Sandbox [Experimental]",
        "id": "environment-modal-sandbox"
      },
      {
        "name": "PDF preview",
        "id": "pdf-preview"
      },
      {
        "name": "Personal folder",
        "id": "environment-personal-workspace"
      },
      {
        "name": "Pi provider",
        "id": "provider-pi"
      },
      {
        "name": "Project checkout",
        "id": "environment-project-checkout"
      },
      {
        "name": "Provider retry",
        "id": "provider-retry"
      },
      {
        "name": "Provider usage",
        "id": "bb--provider-usage"
      },
      {
        "name": "Push notifications",
        "id": "push-notifications"
      },
      {
        "name": "Secrets",
        "id": "secrets"
      },
      {
        "name": "Send later",
        "id": "scheduled-send"
      },
      {
        "name": "Side chat",
        "id": "side-chat"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Theme Preview",
        "id": "theme-preview"
      },
      {
        "name": "Thread list",
        "id": "thread-list"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      },
      {
        "name": "Worktree",
        "id": "environment-git-worktree"
      }
    ],
    "reference": [
      {
        "plugin": "tasks",
        "file": "plugins/tasks/app.test.tsx",
        "note": "Renders the app with the frontend harness and asserts on the recorded RPC calls."
      },
      {
        "plugin": "echo-provider",
        "file": "examples/plugins/echo-provider/provider-bridge.conformance.test.ts",
        "note": "Bridge conformance, parity and stream tests against recordings."
      }
    ],
    "rules": [
      "harness-same-collector",
      "harness-stubs",
      "dispose-lifo"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your surfaces are exercised without a running bb: RPC, CLI, services and slots all covered",
      "The harness disposes cleanly in a finally block so temporary storage is removed",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-testing",
    "mockupHash": "headless,surface=testing"
  },
  "server-entry": {
    "kind": "surface",
    "id": "server-entry",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "export default definePlugin({ inject: [Threads, Storage], optional?, provides?, settings?, apply(ctx) { … } }) from \"@get-bb/plugin/server\"",
    "propsType": "ServerContext",
    "slotKind": null,
    "stability": "preview",
    "firstParty": [
      {
        "name": "Provider retry",
        "id": "provider-retry"
      },
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "Push notifications",
        "id": "push-notifications"
      },
      {
        "name": "Provider usage",
        "id": "bb--provider-usage"
      },
      {
        "name": "Git",
        "id": "bb--git"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      }
    ],
    "reference": [
      {
        "plugin": "drafts",
        "file": "plugins/drafts/server.ts",
        "note": "The smallest server entry: injects Threads and answers one hook with ctx.on."
      },
      {
        "plugin": "provider-retry",
        "file": "plugins/provider-retry/server.ts",
        "note": "Declares a select setting, reads it from ctx.settings, provides a service and retries failed turns from an event."
      }
    ],
    "rules": [
      "backend-full-trust",
      "tools-next-session",
      "cli-runs-on-server",
      "http-exact-match"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "`bb plugin new <name> --preview-api` scaffolds the entry, and `@get-bb/plugin` is listed under dependencies",
      "ctx holds only the services in inject, and the plugin waits while a required one is missing",
      "Changing a setting applies the plugin again with the new value in ctx.settings, unless the setting is live",
      "Work started in ctx.effect returns a cleanup, and a reload leaves nothing from the previous version running",
      "`startPlugin` from `@get-bb/plugin/testing` runs the entry in a test without bb",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-server-entry",
    "mockupHash": "headless,surface=server-entry"
  },
  "shared-services": {
    "kind": "surface",
    "id": "shared-services",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "export const Notes = defineService(\"<plugin-id>\", { list: state(…), write: method(…), written: event(…) }, { on?, description? }) + ctx.provide(Notes, implementation)",
    "propsType": "Service",
    "slotKind": null,
    "stability": "preview",
    "firstParty": [
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Git",
        "id": "bb--git"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      },
      {
        "name": "Provider retry",
        "id": "provider-retry"
      }
    ],
    "reference": [
      {
        "plugin": "provider-retry",
        "file": "plugins/provider-retry/contract.ts",
        "note": "A contract with one method and one hook. server.ts provides it and asks the hook which account can retry."
      },
      {
        "plugin": "keep-awake",
        "file": "plugins/keep-awake/contract.ts",
        "note": "A machine service, { on: \"host\" }: one method that server.ts calls with a machine id first."
      }
    ],
    "rules": [
      "backend-full-trust",
      "host-limits",
      "host-no-private-imports"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "`bb plugin services` lists your service with its members and provider, and `bb plugin call <service> <member>` returns a value",
      "Another plugin that imports the contract and lists it in inject calls it on ctx, and waits while your plugin is not running",
      "After a write you call refresh for the state that changed, and components that observe it draw the new value",
      "When two plugins provide the same contract, `bb plugin use <service> <plugin-id>` chooses between them",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-shared-services",
    "mockupHash": "headless,surface=shared-services"
  },
  "app-entry": {
    "kind": "surface",
    "id": "app-entry",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "export default definePlugin({ inject: [Shell], apply(ctx) { ctx.shell.navPanel.add({ id, title, icon, path, component }) } }) from \"@get-bb/plugin/app\"",
    "propsType": "AppContext",
    "slotKind": null,
    "stability": "preview",
    "firstParty": [
      {
        "name": "Git",
        "id": "bb--git"
      },
      {
        "name": "GitHub PR Status",
        "id": "bb--github-pr-status"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      }
    ],
    "reference": [
      {
        "plugin": "tasks",
        "file": "plugins/tasks/app.tsx",
        "note": "A page with a badge, two side panel tabs, a page-only command and a message directive, plus an app service other plugins can call."
      },
      {
        "plugin": "keep-awake",
        "file": "plugins/keep-awake/app.tsx",
        "note": "One settings section that observes a model built on the plugin's own service."
      }
    ],
    "rules": [
      "css-scope",
      "icons-hugeicons",
      "crash-boundary",
      "split-instances"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your page, tab or settings section appears from ctx.shell, and thread UI from ctx.threadsView",
      "useObserve(useService(Notes).list()) draws loading, ready and error states, and draws again when the server entry refreshes that state",
      "A useMutation with an optimistic update shows the new value at once and rolls back when the call fails",
      "An Outlet for your own slot draws what another plugin adds to it",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-app-entry",
    "mockupHash": "headless,surface=app-entry"
  },
  "thread-row-metadata": {
    "kind": "surface",
    "id": "thread-row-metadata",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadRowMetadata({ id, order?, useData?, component })",
    "propsType": "ExperimentalThreadRowMetadataProps",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "GitHub PR Status",
        "id": "bb--github-pr-status"
      }
    ],
    "reference": [
      {
        "plugin": "bb--github-pr-status",
        "file": "plugins/github-pr-status/app.tsx",
        "note": "Registers the pull request badge with a useData hook that reads the pull requests of all listed threads in one keyed read."
      },
      {
        "plugin": "thread-list",
        "file": "plugins/thread-list/app/rows/ThreadRow.tsx",
        "note": "bb's own sidebar row drawing ThreadRowMetadata under the title, the same call a plugin-built list makes."
      }
    ],
    "rules": [
      "usedata-once-per-app",
      "frontend-no-network",
      "icons-hugeicons",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "With Organize → Rows → Metadata turned on, your item shows on the line under the title of the rows it applies to",
      "useData loads every thread it receives in one batched request, and rows keep their height as they scroll into view",
      "Rows your component renders null for stay on one line",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-thread-row-metadata",
    "mockupHash": "shell,surface=thread-row-metadata"
  },
  "thread-actions": {
    "kind": "surface",
    "id": "thread-actions",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadAction({ id, title, icon, group, order?, placement?, useData?, item, experimental_bulkItem? })",
    "propsType": "PluginThreadActionItemInput",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "Push notifications",
        "id": "push-notifications"
      },
      {
        "name": "Thread list",
        "id": "thread-list"
      }
    ],
    "reference": [
      {
        "plugin": "push-notifications",
        "file": "plugins/push-notifications/notificationsAction.ts",
        "note": "A choice list for the notification level, backed by one keyed read over useData's threadIds, with a bulk item for selections."
      },
      {
        "plugin": "thread-list",
        "file": "plugins/thread-list/app/rows/moveThreadAction.ts",
        "note": "Move to section: derives its choices from app-wide sidebar state in useData and acts on the topmost selected threads in experimental_bulkItem."
      }
    ],
    "rules": [
      "usedata-once-per-app",
      "frontend-no-network",
      "icons-hugeicons",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your action appears in the thread header menu, the sidebar row's menu and right-click menu, and the compact long-press drawer, in its group",
      "item returns null for threads the action does not apply to, and a throw from item or run leaves the rest of the menu working",
      "With experimental_bulkItem, selecting two or more threads shows one entry that acts on all of them",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-thread-actions",
    "mockupHash": "shell,surface=thread-actions"
  },
  "thread-header-row": {
    "kind": "surface",
    "id": "thread-header-row",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadHeaderRow({ id, order?, component })",
    "propsType": "ExperimentalThreadHeaderRowProps",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [],
    "reference": [
      {
        "plugin": "conductor",
        "file": "plugins/conductor/app.tsx",
        "note": "Adds a row of tabs, one per thread that shares the workspace."
      }
    ],
    "rules": [
      "split-instances",
      "frontend-no-network",
      "css-scope",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your row spans the pane under the thread header and above the timeline, sorted by order with other plugins' rows",
      "Returning null takes no space, and with a split layout each pane's row shows its own thread",
      "A crash removes only your row for that thread",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-thread-header-row",
    "mockupHash": "shell,surface=thread-header-row"
  },
  "thread-context-card": {
    "kind": "surface",
    "id": "thread-context-card",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadContextItem({ id, title, group, order?, banner?, card? }) · app.slots.experimental_threadContextCardRow({ id, group, order?, component }) · app.slots.experimental_threadContextCardSection({ id, group, order?, component })",
    "propsType": "ExperimentalThreadContextCardProps",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "Git",
        "id": "bb--git"
      },
      {
        "name": "GitHub PR Status",
        "id": "bb--github-pr-status"
      }
    ],
    "reference": [
      {
        "plugin": "bb--git",
        "file": "plugins/git/ui/context-card/GitChangesContextCardRow.tsx",
        "note": "The changes row, drawn with ThreadContextCardRow: line counts as the trailing part and an onClick that opens the Diff tab. plugins/git/app.tsx registers it as the card part of a context item."
      },
      {
        "plugin": "bb--github-pr-status",
        "file": "plugins/github-pr-status/app.tsx",
        "note": "Registers the pull request as one context item with a banner part and a card part, and again as an Info tab row in the same group."
      }
    ],
    "rules": [
      "split-instances",
      "frontend-no-network",
      "icons-hugeicons",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "In a pane wide enough for the card, your row sits among bb's rows in its group and order, drawn with experimental_ThreadContextCardRow",
      "In a narrower pane the same row appears in the popover the header button opens",
      "Returning null for a thread leaves no gap in the card, and with a split layout each pane's card shows its own thread",
      "With experimental_threadContextItem, a pane shows either the banner part above the composer or the card part, never both",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-thread-context-card",
    "mockupHash": "shell,surface=thread-context-card"
  },
  "thread-rail": {
    "kind": "surface",
    "id": "thread-rail",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadRailOutline({ id, component }) · app.slots.experimental_threadRail({ id, order?, component })",
    "propsType": "ExperimentalThreadRailOutlineProps · ExperimentalThreadRailProps",
    "slotKind": "exclusive",
    "stability": "experimental",
    "firstParty": [],
    "reference": [
      {
        "plugin": "bb--core",
        "file": "apps/app/src/core-contributions/thread-outline.tsx",
        "note": "bb's own outline: experimental_threadRailOutline with a component loaded through experimental_lazy."
      },
      {
        "plugin": "bb--core",
        "file": "apps/app/src/core-contributions/components/ThreadOutline.tsx",
        "note": "The outline component: reads the conversation outline and the messages in view, and jumps to a message on click."
      }
    ],
    "rules": [
      "exclusive-slot",
      "split-instances",
      "frontend-no-network",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Settings → Appearance → Thread outline lists your plugin, and picking it draws your outline beside the conversation",
      "Marks follow the messages in view, and clicking one calls navigate.toThread with its messageSeq to reveal it in place",
      "A crash shows bb's own outline",
      "Your rail item stacks under the outline in its order, and a crash removes only that item",
      "While the pane is too narrow for the rail your component stays mounted with visible false, and it stops its reads",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-thread-rail",
    "mockupHash": "shell,surface=thread-rail"
  },
  "code-fence-renderers": {
    "kind": "surface",
    "id": "code-fence-renderers",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_codeFenceRenderer({ id, languages, component })",
    "propsType": "ExperimentalCodeFenceRendererProps",
    "slotKind": "exclusive",
    "stability": "experimental",
    "firstParty": [],
    "reference": [
      {
        "plugin": "inline-vis",
        "file": "plugins/inline-vis/app.tsx",
        "note": "InlineVisFence claims the inline-vis language, shows a status line while the fence streams, renders Original for an unclosed or empty fence, and has a Show source button."
      }
    ],
    "rules": [
      "code-fence-claims",
      "fence-streaming",
      "replacement-original",
      "frontend-no-network",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "An assistant reply with a fence in your language renders your component, and the same instance keeps its state from the first streamed line to the end of the reply",
      "A fence that is still streaming, cut off (status \"unclosed\") or unparseable renders a placeholder or Original instead of throwing",
      "The same fence in a user message or a file preview still renders as bb's code block",
      "When another plugin claims the same language, Settings → Appearance lets the user pick which one renders it",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-code-fence-renderers",
    "mockupHash": "shell,surface=code-fence-renderers"
  },
  "message-metadata": {
    "kind": "surface",
    "id": "message-metadata",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_messageMetadata({ id, placement?: \"above\" | \"actionRow\", component })",
    "propsType": "ExperimentalMessageMetadataProps",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [],
    "reference": [
      {
        "plugin": "bb--core",
        "file": "apps/app/src/core-contributions/message-time.tsx",
        "note": "bb's own message time: an actionRow registration that returns null on touch screens."
      }
    ],
    "rules": [
      "metadata-realized-only",
      "frontend-no-network",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your metadata renders above the messages it applies to, or in their hover action row with placement \"actionRow\", and the component returns null for the rest",
      "A streaming reply does not change your component's props, and scrolling a long thread does not send one request per message",
      "Effects and timers you start are cleaned up when a message scrolls out of the rendered window",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-message-metadata",
    "mockupHash": "shell,surface=message-metadata"
  },
  "thread-info": {
    "kind": "surface",
    "id": "thread-info",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadInfoRow({ id, group, order?, component }) · app.slots.experimental_threadInfoSection({ id, group, order?, component })",
    "propsType": "ExperimentalThreadInfoProps",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "GitHub PR Status",
        "id": "bb--github-pr-status"
      }
    ],
    "reference": [
      {
        "plugin": "bb--git",
        "file": "plugins/git/app.tsx",
        "note": "Three rows in the git group, two sections in the changes group and a worktrees section in the related group, ordered in tens."
      },
      {
        "plugin": "automations",
        "file": "plugins/automations/app.tsx",
        "note": "Registers the Automations section first in the related group with order 0."
      }
    ],
    "rules": [
      "split-instances",
      "frontend-no-network",
      "icons-hugeicons",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your row renders with experimental_DetailRow in the Info tab's details block at the position its group and order give it",
      "Your section renders with experimental_InfoSection below the details block and keeps its collapsed state across reloads",
      "Returning null hides the row or section for that thread, and with a split layout each pane's Info tab shows its own thread",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-thread-info",
    "mockupHash": "shell,surface=thread-info"
  },
  "composer-replacement": {
    "kind": "surface",
    "id": "composer-replacement",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_composer({ id, title, description?, component }) + experimental_useComposerRenderer() inside the component",
    "propsType": "ExperimentalComposerRendererApi",
    "slotKind": "exclusive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "Composer",
        "id": "bb--composer"
      }
    ],
    "reference": [
      {
        "plugin": "bb--composer",
        "file": "plugins/composer/app.tsx",
        "note": "bb's own composer, built on this slot: reads its input from the composer renderer hook and hands it to the prompt box."
      },
      {
        "plugin": "bb--composer",
        "file": "plugins/composer/src/PromptBoxInternal.tsx",
        "note": "The full box: editor, mention and command menus, attachments, voice, and other plugins' contributions."
      }
    ],
    "rules": [
      "exclusive-slot",
      "composer-host-owned",
      "composer-root-wiring",
      "frontend-no-network",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Settings → Appearance → Composer lists your composer, and selecting it draws your box in a thread, on the New thread screen and in queued and sent message editors",
      "Enter, @-mentions, slash commands and attachments go through the host: input.submission runs send, queue or steer, and the message arrives with its mentions",
      "Other plugins' inline actions, + and send menu items and popups still appear inside your box, and bb's keyboard shortcuts work while the editor has focus",
      "Your box renders input.destination when bb passes one, and if it crashes bb shows the bundled composer with the same draft",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-composer-replacement",
    "mockupHash": "composer,surface=composer-replacement"
  },
  "provider-bridges": {
    "kind": "surface",
    "id": "provider-bridges",
    "entry": "host",
    "manifestEntry": "bb.host",
    "registration": "export const experimental_providerBridge = experimental_defineProviderBridge({ handleLine, start?, onClose?, onSigterm?, onSigint? }) in bb.host, paired with bb.providers.register(declaration) on the server",
    "propsType": "ProviderBridgeDefinition",
    "slotKind": "additive",
    "stability": "experimental",
    "firstParty": [
      {
        "name": "ACP providers",
        "id": "provider-acp"
      },
      {
        "name": "Claude Code provider",
        "id": "provider-claude-code"
      },
      {
        "name": "Codex provider",
        "id": "provider-codex"
      },
      {
        "name": "Pi provider",
        "id": "provider-pi"
      }
    ],
    "reference": [
      {
        "plugin": "echo-provider",
        "file": "examples/plugins/echo-provider/src/provider-bridge.ts",
        "note": "Smallest complete bridge built with experimental_defineProviderBridge, re-exported from host.ts."
      },
      {
        "plugin": "echo-provider",
        "file": "examples/plugins/echo-provider/provider-bridge.conformance.test.ts",
        "note": "Drives handleLine in-process through experimental_runBridgeConformance with captured stdout."
      },
      {
        "plugin": "provider-acp",
        "file": "plugins/provider-acp/src/host.ts",
        "note": "No bridge code: re-exports experimental_acpProviderBridge as experimental_providerBridge beside a host RPC entry."
      }
    ],
    "rules": [
      "bridge-export-name",
      "bridge-grammar-v3",
      "provider-needs-host",
      "provider-id-immutable",
      "host-no-private-imports",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your bb.host artifact exports experimental_providerBridge, and importing it starts no process or timer",
      "experimental_runBridgeConformance passes every scenario against your bridge in-process",
      "A thread on your provider runs end to end: input.accepted → turn.open → item deltas → turn.boundary",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "surface-provider-bridges",
    "mockupHash": "headless,surface=provider-bridges"
  }
});

/** Keyed by the `app.slots.*` or builder member name. */
export const SLOT_ANNOTATIONS: Readonly<Record<string, Annotation>> = Object.freeze({
  "homepageSection": {
    "kind": "slot",
    "id": "homepageSection",
    "title": "app.slots.homepageSection",
    "summary": "Adds a full-width section to the page bb opens on, below the prompt box. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.homepageSection({ id, title, component })",
    "propsType": "PluginHomepageSectionProps",
    "slotKind": "additive",
    "stability": "stable",
    "symbols": [
      "PluginHomepageSectionRegistration"
    ],
    "firstParty": [],
    "reference": [],
    "rules": [
      "frontend-no-network",
      "no-worker-pool",
      "css-scope",
      "crash-boundary"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your section renders full width under the new-thread prompt box, after bb's own content",
      "projectId === null (no project selected) renders something sensible rather than throwing",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "homepage-section"
    ],
    "guideAnchor": "slot-homepageSection",
    "mockupHash": "home,surface=homepage-section"
  },
  "settingsSection": {
    "kind": "slot",
    "id": "settingsSection",
    "title": "app.slots.settingsSection",
    "summary": "Renders your own React component on the plugin's settings page, below the [fields bb generated](declarative-settings). Use it for anything that is not a value in a form. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.settingsSection({ id, title?, description?, component })",
    "propsType": "PluginSettingsSectionProps",
    "slotKind": "additive",
    "stability": "stable",
    "symbols": [
      "PluginSettingsSectionRegistration"
    ],
    "firstParty": [
      {
        "name": "Account Pooler [Experimental]",
        "id": "account-pool"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Memory",
        "id": "memory"
      },
      {
        "name": "bb connect",
        "id": "connect"
      }
    ],
    "reference": [
      {
        "plugin": "connect",
        "file": "plugins/connect/app.tsx",
        "note": "Registers remote access on the plugin's settings page and a pairing section on the Mobile page. Both load their code lazily."
      },
      {
        "plugin": "keep-awake",
        "file": "plugins/keep-awake/app.tsx",
        "note": "Renders a switch and a machine picker backed by a service the plugin's server entry provides."
      }
    ],
    "rules": [
      "frontend-no-network",
      "no-worker-pool",
      "css-scope",
      "crash-boundary"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your component renders directly below the generated Configuration card",
      "The plugin appears in the settings sidebar even with no declared settings, because the section alone qualifies it",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "settings-section"
    ],
    "guideAnchor": "slot-settingsSection",
    "mockupHash": "settings,surface=settings-section"
  },
  "experimental_appOverlay": {
    "kind": "slot",
    "id": "experimental_appOverlay",
    "title": "app.slots.experimental_appOverlay",
    "summary": "Mounts floating plugin UI across the bb app, outside route-owned layout regions. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_appOverlay({ id, component })",
    "propsType": "ExperimentalAppOverlayProps",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "ExperimentalAppOverlayRegistration",
      "ExperimentalAppOverlayProps"
    ],
    "firstParty": [
      {
        "name": "Browser Automation",
        "id": "browser-automation"
      },
      {
        "name": "Push notifications",
        "id": "push-notifications"
      }
    ],
    "reference": [
      {
        "plugin": "push-notifications",
        "file": "plugins/push-notifications/app.tsx",
        "note": "Mounts a delivery overlay once per app window."
      },
      {
        "plugin": "browser-automation",
        "file": "plugins/browser-automation/app.tsx",
        "note": "Mounts a preview lightbox outside the layout regions."
      }
    ],
    "rules": [
      "overlay-owns-chrome",
      "frontend-no-network",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your overlay mounts once per app window and survives route changes",
      "It positions and hides itself: bb supplies no chrome, no placement and no visibility",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "app-overlay"
    ],
    "guideAnchor": "slot-experimental_appOverlay",
    "mockupHash": "shell,surface=app-overlay"
  },
  "navPanel": {
    "kind": "slot",
    "id": "navPanel",
    "title": "app.slots.navPanel",
    "summary": "Adds a navigation rail destination that opens a page your plugin renders where threads normally appear. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.navPanel({ id, title, icon, path, component, experimental_sidebar?, experimental_usePageTitle?, experimental_useBadge?, experimental_headerTitle?, experimental_hideFromNavigation?, headerContent? })",
    "propsType": "PluginNavPanelProps",
    "slotKind": "additive",
    "stability": "stable",
    "symbols": [
      "PluginNavPanelRegistration",
      "PluginNavPanelProps",
      "PluginNavPanelRegistration.experimental_sidebar",
      "PluginNavPanelRegistration.experimental_usePageTitle",
      "ExperimentalBadge",
      "ExperimentalFixedTabTargetContract",
      "experimental_useAppPanel",
      "ExperimentalPanelController"
    ],
    "firstParty": [
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Skills",
        "id": "bb--skills"
      }
    ],
    "reference": [
      {
        "plugin": "tasks",
        "file": "plugins/tasks/app.tsx",
        "note": "Adds a navigation panel with a useBadge hook, plus a fixed navigation tab for that page and a thread action tab."
      },
      {
        "plugin": "github",
        "file": "plugins/github/app.tsx",
        "note": "Uses headerContent to put controls into the shared app title bar."
      }
    ],
    "rules": [
      "frontend-no-network",
      "shims-devdeps",
      "css-scope",
      "icons-hugeicons",
      "crash-boundary",
      "panel-params-untrusted"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "A navigation rail destination with your icon and title appears and opens /plugins/<plugin-id>/<path>",
      "Deep links into the page work: navigating to /plugins/<plugin-id>/<path>/foo hands your component subPath = \"foo\"",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "nav-panel"
    ],
    "guideAnchor": "slot-navPanel",
    "mockupHash": "shell,surface=nav-panel"
  },
  "experimental_newThreadPanelAction": {
    "kind": "slot",
    "id": "experimental_newThreadPanelAction",
    "title": "app.slots.experimental_newThreadPanelAction",
    "summary": "Adds a plugin tab to the side panel on the new-thread screen. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_newThreadPanelAction({ id, title, icon?, component, layout?, run? })",
    "propsType": "PluginNewThreadPanelProps",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "PluginNewThreadPanelActionRegistration"
    ],
    "firstParty": [],
    "reference": [],
    "rules": [
      "frontend-no-network",
      "panel-params-untrusted",
      "icons-hugeicons",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your row appears in the home screen's Actions list after Open browser and Start terminal",
      "run() opens your tab with the params you pass and projectId may be null",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "new-thread-panel"
    ],
    "guideAnchor": "slot-experimental_newThreadPanelAction",
    "mockupHash": "home,surface=new-thread-panel"
  },
  "pendingInteraction": {
    "kind": "slot",
    "id": "pendingInteraction",
    "title": "app.slots.pendingInteraction",
    "summary": "Asks the person a question in the thread composer and delivers their answer to the agent, even if the original turn has ended. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.pendingInteraction({ id, component }) paired with bb.ui.requestInput({ rendererId: id, … })",
    "propsType": "PluginPendingInteractionProps",
    "slotKind": "replacement",
    "stability": "stable",
    "symbols": [
      "PluginUi",
      "PluginInteractionRequest",
      "PluginInteractionDescription",
      "PluginRowPresentation",
      "PluginPendingInteractionRegistration"
    ],
    "firstParty": [
      {
        "name": "Ask User Question",
        "id": "ask-user-question"
      },
      {
        "name": "Secrets",
        "id": "secrets"
      },
      {
        "name": "Claude Code provider",
        "id": "provider-claude-code"
      },
      {
        "name": "Codex provider",
        "id": "provider-codex"
      },
      {
        "name": "Pi provider",
        "id": "provider-pi"
      },
      {
        "name": "MCP connections [Early access]",
        "id": "bb--mcp-gateway"
      }
    ],
    "reference": [
      {
        "plugin": "ask-user-question",
        "file": "plugins/ask-user-question/src/server.ts",
        "note": "The tool asks a multiple-choice question with interactions.request and waits for the answer. The plugin's app entry renders the form."
      },
      {
        "plugin": "secrets",
        "file": "plugins/secrets/src/server.ts",
        "note": "Asks for credentials from a CLI command and reconciles them into a dotenv file."
      }
    ],
    "rules": [
      "interaction-detached",
      "interaction-limits",
      "secrets-agent-reach",
      "frontend-no-network",
      "crash-boundary"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "While the interaction is pending your form replaces the composer, and submit or cancel resolves the backend promise. The form also works from a parent thread's Active child threads card",
      "Every cancellation reason is handled: user, request-aborted, thread-stopped, thread-deleted, plugin-disposed, server-restarted, timeout",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "pending-interaction"
    ],
    "guideAnchor": "slot-pendingInteraction",
    "mockupHash": "shell,surface=pending-interaction"
  },
  "sidebarFooter": {
    "kind": "slot",
    "id": "sidebarFooter",
    "title": "app.experimental_sidebarFooter.register",
    "summary": "Adds a host-rendered icon item to the bottom of bb's sidebar. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.experimental_sidebarFooter.register({ kind: \"action\", id, label, icon, onActivate } | { kind: \"disclosure\", id, label, icon, component })",
    "propsType": "ExperimentalSidebarFooterDisclosureProps",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "ExperimentalSidebarFooter",
      "ExperimentalSidebarFooterItemBase",
      "ExperimentalSidebarFooterItemRegistration",
      "ExperimentalSidebarFooterActionRegistration",
      "ExperimentalSidebarFooterActionContext",
      "ExperimentalSidebarFooterDisclosureRegistration",
      "ExperimentalSidebarFooterDisclosureProps",
      "ExperimentalSidebarFooterDisclosureController"
    ],
    "firstParty": [
      {
        "name": "Provider usage",
        "id": "bb--provider-usage"
      },
      {
        "name": "Server switcher",
        "id": "bb--server-switcher"
      }
    ],
    "reference": [
      {
        "plugin": "bb--provider-usage",
        "file": "plugins/provider-usage/app.tsx",
        "note": "Adds a footer disclosure beside a settings section, and keeps its data fresh from ctx.effect."
      }
    ],
    "rules": [
      "frontend-no-network",
      "shims-devdeps",
      "icons-hugeicons",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your item appears in the sidebar footer, before Report a bug by default, and the user can reorder or hide it",
      "A disclosure opens above the footer row and closes when another plugin's disclosure opens",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "sidebar-footer"
    ],
    "guideAnchor": "slot-sidebarFooter",
    "mockupHash": "shell,surface=sidebar-footer"
  },
  "experimental_sidebarNavigation": {
    "kind": "slot",
    "id": "experimental_sidebarNavigation",
    "title": "app.slots.experimental_sidebarNavigation",
    "summary": "Replaces bb's navigation controls above the thread list with a component your plugin renders. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_sidebarNavigation({ id, title, description?, placement?, component, headerComponent? })",
    "propsType": "ExperimentalSidebarNavigationProps",
    "slotKind": "exclusive",
    "stability": "experimental",
    "symbols": [
      "ExperimentalSidebarNavigationRegistration",
      "ExperimentalSidebarNavigationProps",
      "ExperimentalSidebarNavigationItem",
      "ExperimentalSidebarNavigationAction",
      "ExperimentalSidebarNavigationIcon",
      "ExperimentalSidebarNavigationShortcut",
      "ExperimentalSidebarNavigationActivationOptions"
    ],
    "firstParty": [
      {
        "name": "Navigation",
        "id": "navigation"
      }
    ],
    "reference": [
      {
        "plugin": "navigation",
        "file": "plugins/navigation/app.tsx",
        "note": "bb's own Rail and Top list: two registrations with placement \"rail\" and \"list\", the Rail adding a headerComponent for New thread."
      }
    ],
    "rules": [
      "frontend-no-network",
      "shims-devdeps",
      "exclusive-slot",
      "crash-boundary",
      "icons-hugeicons",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Settings → Appearance → Navigation lists your plugin and selecting it replaces bb's Rail or Top list with your component",
      "Activating an item through experimental_useSidebarNavigation().actions.activate(id, { target }) opens the same destination bb would have opened, including split placement",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "sidebar-navigation"
    ],
    "guideAnchor": "slot-experimental_sidebarNavigation",
    "mockupHash": "shell,surface=sidebar-navigation"
  },
  "experimental_threadList": {
    "kind": "slot",
    "id": "experimental_threadList",
    "title": "app.slots.experimental_threadList",
    "summary": "Replaces the list of threads in bb's sidebar with a component your plugin renders. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadList({ id, title, description, component })",
    "propsType": "PluginThreadListProps",
    "slotKind": "exclusive",
    "stability": "experimental",
    "symbols": [
      "PluginThreadListRegistration",
      "PluginThreadListProps",
      "experimental_useSidebarThreads",
      "PluginSidebarThreadsState",
      "PluginSidebarThread",
      "PluginSidebarSection",
      "experimental_useSidebarThreadSplit",
      "useSidebarThreadShortcut"
    ],
    "firstParty": [
      {
        "name": "Thread list",
        "id": "thread-list"
      }
    ],
    "reference": [
      {
        "plugin": "thread-list",
        "file": "plugins/thread-list/app.tsx",
        "note": "bb's own sidebar thread list, registered through this slot; a forkable starting point."
      },
      {
        "plugin": "replacement-lab-alpha",
        "file": "examples/plugins/replacement-lab-alpha/app.tsx",
        "note": "A small replacement list with a Crash button that shows what bb does when it throws. Install it with replacement-lab-beta to see two plugins contend for the same slot."
      }
    ],
    "rules": [
      "exclusive-slot",
      "frontend-no-network",
      "thread-list-keyboard",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Settings → Appearance → Sidebar thread list lets the user pick your list, and the sidebar scroll area renders it",
      "Rows carry data-sidebar-thread-shortcut-target and data-sidebar-thread-id so thread.next / thread.previous keep working",
      "When your list crashes, bb shows its bundled list in its place with a Reload action",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "thread-list"
    ],
    "guideAnchor": "slot-experimental_threadList",
    "mockupHash": "shell,surface=thread-list"
  },
  "experimental_browserToolbarAction": {
    "kind": "slot",
    "id": "experimental_browserToolbarAction",
    "title": "app.slots.experimental_browserToolbarAction",
    "summary": "Adds a plugin control to the toolbar of each open Browser tab. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_browserToolbarAction({ id, title, component })",
    "propsType": "ExperimentalPluginBrowserToolbarActionProps",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "ExperimentalPluginBrowserToolbarActionRegistration",
      "ExperimentalPluginBrowserToolbarActionProps",
      "ExperimentalPluginBrowserPage",
      "ExperimentalPluginBrowserPageEvaluateOptions",
      "ExperimentalPluginBrowserPageWorld"
    ],
    "firstParty": [
      {
        "name": "Agent Annotations",
        "id": "agent-annotations"
      }
    ],
    "reference": [
      {
        "plugin": "agent-annotations",
        "file": "plugins/agent-annotations/app.tsx",
        "note": "Adds an Annotate button beside the address bar, drives the page with page.evaluate and page.onMessage, and disables itself when the page is null."
      }
    ],
    "rules": [
      "frontend-no-network",
      "browser-page-null",
      "shims-devdeps",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "The control appears beside the address bar of every built-in Browser tab",
      "Outside the desktop app experimental_page is null and your component still renders without throwing",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "browser-toolbar"
    ],
    "guideAnchor": "slot-experimental_browserToolbarAction",
    "mockupHash": "shell,surface=browser-toolbar"
  },
  "fileOpener": {
    "kind": "slot",
    "id": "fileOpener",
    "title": "app.slots.fileOpener",
    "summary": "Registers a viewer for the file types you name, so bb opens those files there instead of its built-in preview. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.fileOpener({ id, title, extensions, experimental_filenames?, component })",
    "propsType": "PluginFileOpenerProps",
    "slotKind": "replacement",
    "stability": "stable",
    "symbols": [
      "PluginFileOpenerRegistration",
      "PluginFileOpenerProps",
      "PluginFileOpenerSource"
    ],
    "firstParty": [
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "File Editor",
        "id": "monaco-editor"
      }
    ],
    "reference": [
      {
        "plugin": "pdf-preview",
        "file": "plugins/pdf-preview/app.tsx",
        "note": "Minimal file viewer: one fileOpener registration and nothing else."
      },
      {
        "plugin": "monaco-editor",
        "file": "plugins/monaco-editor/app.tsx",
        "note": "A full editor that claims file extensions and whole file names, and adds one command per editor action."
      },
      {
        "plugin": "replacement-lab-alpha",
        "file": "examples/plugins/replacement-lab-alpha/app.tsx",
        "note": "Claims md and mdx, and has a checkbox that renders Original inside its own viewer."
      }
    ],
    "rules": [
      "replacement-original",
      "file-source-kinds",
      "frontend-no-network",
      "crash-boundary"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Opening a file with one of your extensions renders your viewer in the file tab",
      "Settings → Files → File openers lets the user pick another opener for an extension or file name, and yours steps aside",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "file-opener"
    ],
    "guideAnchor": "slot-fileOpener",
    "mockupHash": "shell,surface=file-opener"
  },
  "experimental_sourceCodeRenderer": {
    "kind": "slot",
    "id": "experimental_sourceCodeRenderer",
    "title": "app.slots.experimental_sourceCodeRenderer",
    "summary": "Replaces bb's source-code or diff renderer everywhere that kind of content appears. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_sourceCodeRenderer({ id, title, description?, component })",
    "propsType": "PluginSourceCodeRendererProps",
    "slotKind": "exclusive",
    "stability": "experimental",
    "symbols": [
      "PluginSourceCodeRendererRegistration",
      "PluginSourceCodeRendererProps",
      "PluginDiffRendererRegistration",
      "PluginDiffRendererProps"
    ],
    "firstParty": [],
    "reference": [],
    "rules": [
      "exclusive-slot",
      "replacement-original",
      "diff-patch-complete",
      "frontend-no-network",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Every place bb draws supplied source text — including plugins that call `experimental_SourceCode` — renders through your component",
      "Delegating to `Original` for unsupported paths produces bb's own rendering",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "code-renderers"
    ],
    "guideAnchor": "slot-experimental_sourceCodeRenderer",
    "mockupHash": "shell,surface=code-renderers"
  },
  "experimental_diffRenderer": {
    "kind": "slot",
    "id": "experimental_diffRenderer",
    "title": "app.slots.experimental_diffRenderer",
    "summary": "Replaces bb's source-code or diff renderer everywhere that kind of content appears. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_diffRenderer({ id, title, description?, component })",
    "propsType": "PluginDiffRendererProps",
    "slotKind": "exclusive",
    "stability": "experimental",
    "symbols": [
      "PluginSourceCodeRendererRegistration",
      "PluginSourceCodeRendererProps",
      "PluginDiffRendererRegistration",
      "PluginDiffRendererProps"
    ],
    "firstParty": [],
    "reference": [],
    "rules": [
      "exclusive-slot",
      "replacement-original",
      "diff-patch-complete",
      "frontend-no-network",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Timeline file diffs, the environment diff panel and every `experimental_Diff` caller render through your component",
      "You verify that `patch` and `experimental_fullFileContents` agree before treating the full contents as complete",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "code-renderers"
    ],
    "guideAnchor": "slot-experimental_diffRenderer",
    "mockupHash": "shell,surface=code-renderers"
  },
  "messageDirective": {
    "kind": "slot",
    "id": "messageDirective",
    "title": "app.slots.messageDirective",
    "summary": "Renders your component inside an agent's reply, in place of a marker the agent writes into its message. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.messageDirective({ id, component })",
    "propsType": "PluginMessageDirectiveProps",
    "slotKind": "additive",
    "stability": "stable",
    "symbols": [
      "PluginMessageDirectiveRegistration"
    ],
    "firstParty": [
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "Inline visualizations",
        "id": "inline-vis"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "inline-vis",
        "file": "plugins/inline-vis/app.tsx",
        "note": "Renders workspace or thread-storage HTML and Markdown inline in assistant messages. The same entry also registers a file opener and a code fence renderer."
      },
      {
        "plugin": "workflows",
        "file": "plugins/workflows/src/app.tsx",
        "note": "Renders ::workflow-preview. The run tool in src/server.ts returns the directive text as previewDirective for the agent to put in its reply."
      }
    ],
    "rules": [
      "directive-attrs-untrusted",
      "frontend-no-network",
      "css-scope",
      "crash-boundary"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "An assistant message containing ::<your-id>{…} renders your component instead of the literal text",
      "Malformed attributes fall back to the original source text rather than throwing",
      "When another plugin claims the same directive name, bb shows a plugin picker with the source text until the user picks one",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "message-directives"
    ],
    "guideAnchor": "slot-messageDirective",
    "mockupHash": "shell,surface=message-directives"
  },
  "messageAction": {
    "kind": "slot",
    "id": "messageAction",
    "title": "app.slots.messageAction",
    "summary": "Adds an action to individual messages in a thread. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.messageAction({ id, title, icon?, run } | { id, title, icon?, experimental_item?, experimental_selectionItem?, experimental_useData?, experimental_surfaces?, experimental_placement?, experimental_group?, experimental_order? })",
    "propsType": "PluginMessageActionContext · ExperimentalMessageActionItemInput",
    "slotKind": "additive",
    "stability": "stable",
    "symbols": [
      "PluginMessageActionRegistration"
    ],
    "firstParty": [
      {
        "name": "Side chat",
        "id": "side-chat"
      }
    ],
    "reference": [
      {
        "plugin": "side-chat",
        "file": "plugins/side-chat/app.tsx",
        "note": "Uses the item form: item for messages and selectionItem for selected text, limited to the thread view through surfaces. Both open a side chat about that message."
      },
      {
        "plugin": "thread-chat-demo",
        "file": "examples/plugins/thread-chat-demo/app.tsx",
        "note": "The run form: one messageAction that opens a panel tab for the message."
      }
    ],
    "rules": [
      "frontend-no-network",
      "message-reference",
      "icons-hugeicons",
      "crash-boundary"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your action shows as an icon button in the action row of the messages it applies to, or only in the overflow menu with experimental_placement \"menu\"",
      "Selecting text in an assistant message offers your action too: run receives selectedText, and the item form uses experimental_selectionItem",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "message-actions"
    ],
    "guideAnchor": "slot-messageAction",
    "mockupHash": "shell,surface=message-actions"
  },
  "commands": {
    "kind": "slot",
    "id": "commands",
    "title": "app.commands.register",
    "summary": "Registers a command with app.commands.register and adds a row under Plugins in bb's quick command palette. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.commands.register({ id, title, defaultShortcut?, experimental_keyScope?, isAvailable?, run })",
    "propsType": "PluginCommandContext",
    "slotKind": "additive",
    "stability": "stable",
    "symbols": [
      "PluginAppBuilder.commands",
      "PluginAppCommands",
      "PluginCommandRegistration",
      "PluginCommandContext",
      "PluginCommandShortcut"
    ],
    "firstParty": [
      {
        "name": "File Editor",
        "id": "monaco-editor"
      },
      {
        "name": "Git",
        "id": "bb--git"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      }
    ],
    "reference": [
      {
        "plugin": "monaco-editor",
        "file": "plugins/monaco-editor/app.tsx",
        "note": "Registers one command per editor action with isAvailable gating."
      },
      {
        "plugin": "bb--git",
        "file": "plugins/git/app.tsx",
        "note": "Toggle diff: a Mod+D defaultShortcut, isAvailable on threadId, and run toggling a fixed tab through context.panel."
      },
      {
        "plugin": "tasks",
        "file": "plugins/tasks/app.tsx",
        "note": "New task: a bare \"c\" shortcut that works only on the plugin's own page, through keyScope \"pluginPage\"."
      }
    ],
    "rules": [
      "command-shortcuts",
      "command-isavailable",
      "frontend-no-network",
      "engines-gate"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your command appears in the quick palette (Mod+Shift+P) under the Plugins bucket with your plugin's name",
      "A declared defaultShortcut fires, and the user can rebind it under plugin:<plugin-id>/<command-id>",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "command-palette-actions"
    ],
    "guideAnchor": "slot-commands",
    "mockupHash": "palette,surface=command-palette-actions"
  },
  "experimental_providerIcon": {
    "kind": "slot",
    "id": "experimental_providerIcon",
    "title": "app.slots.experimental_providerIcon",
    "summary": "Adds an agent to bb's model picker and runs the threads started with it. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_providerIcon({ providerKind, providerId, icon })",
    "propsType": "{ className?: string }",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "PluginProviderDeclaration",
      "PluginProviderIconRegistration",
      "experimental_useProviders",
      "PluginProvidersState",
      "ExperimentalPluginProviderEnvContext",
      "ExperimentalPluginProviderEnvEntry",
      "ExperimentalPluginProviderEnvHealthContext",
      "ExperimentalPluginProviderEnvHealth"
    ],
    "firstParty": [],
    "reference": [
      {
        "plugin": "provider-acp",
        "file": "plugins/provider-acp/src/declaration.ts",
        "note": "Declares each ACP agent's name and icon. A React mark registered for the same provider id replaces that icon."
      }
    ],
    "rules": [
      "icons-hugeicons",
      "frontend-no-network",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your React mark replaces the masked logo everywhere that provider is drawn",
      "The component renders inline markup only and inherits color from `className`",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "provider-picker"
    ],
    "guideAnchor": "slot-experimental_providerIcon",
    "mockupHash": "composer,surface=provider-picker"
  },
  "experimental_timelineRenderer": {
    "kind": "slot",
    "id": "experimental_timelineRenderer",
    "title": "app.slots.experimental_timelineRenderer",
    "summary": "Renders the expanded content of plugin-owned timeline entries while bb keeps each entry's header and controls. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_timelineRenderer({ kind, ownsTool?, component })",
    "propsType": "PluginTimelineRendererProps",
    "slotKind": "replacement",
    "stability": "experimental",
    "symbols": [
      "PluginTimelineRendererRegistration",
      "PluginTimelineRendererProps"
    ],
    "firstParty": [
      {
        "name": "MCP connections [Early access]",
        "id": "bb--mcp-gateway"
      }
    ],
    "reference": [
      {
        "plugin": "bb--mcp-gateway",
        "file": "plugins/mcp-gateway/app.tsx",
        "note": "Registers kind \"tool\" with ownsTool, so the rows of its own agent tools render its component in any provider's thread."
      }
    ],
    "rules": [
      "timeline-kind-ownership",
      "replacement-original",
      "frontend-no-network",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Rows whose kind is \"<plugin-id>/<name>\", \"tool\" rows of your own provider, or with ownsTool the rows of your own agent tools in any thread, render your body while bb keeps the row header",
      "Removing the renderer falls back to the declarative base rendering instead of a blank row",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "timeline-renderers"
    ],
    "guideAnchor": "slot-experimental_timelineRenderer",
    "mockupHash": "shell,surface=timeline-renderers"
  },
  "experimental_environmentProviderInputs": {
    "kind": "slot",
    "id": "experimental_environmentProviderInputs",
    "title": "app.slots.experimental_environmentProviderInputs",
    "summary": "Offers plugin-provisioned places a thread can run, picked like any environment. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_environmentProviderInputs({ environmentProviderId, component })",
    "propsType": "PluginEnvironmentProviderInputsProps",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "PluginEnvironments",
      "PluginEnvironmentProviderDeclaration",
      "PluginEnvironmentProviderRequirements",
      "PluginEnvironmentValidateDecision",
      "PluginEnvironmentProviderInputsRegistration",
      "PluginEnvironmentProviderInputsProps",
      "PluginEnvironmentProviderInputsChange",
      "experimental_BranchPicker"
    ],
    "firstParty": [
      {
        "name": "Project checkout",
        "id": "environment-project-checkout"
      },
      {
        "name": "Worktree",
        "id": "environment-git-worktree"
      }
    ],
    "reference": [
      {
        "plugin": "environment-project-checkout",
        "file": "plugins/environment-project-checkout/app.tsx",
        "note": "Registers the inputs control for the Project checkout provider."
      },
      {
        "plugin": "environment-git-worktree",
        "file": "plugins/environment-git-worktree/app.tsx",
        "note": "Registers the Worktree inputs control beside a settings section for warm worktrees."
      }
    ],
    "rules": [
      "frontend-no-network",
      "env-inputs-public",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Selecting your environment provider in New Thread renders your control beside it",
      "`onChange({ status: \"blocked\", reason })` prevents submission until the inputs are valid",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "environment-providers"
    ],
    "guideAnchor": "slot-experimental_environmentProviderInputs",
    "mockupHash": "headless,surface=environment-providers"
  },
  "experimental_machineProviderInputs": {
    "kind": "slot",
    "id": "experimental_machineProviderInputs",
    "title": "app.slots.experimental_machineProviderInputs",
    "summary": "Adds plugin-provisioned machines that compose with environment providers. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_machineProviderInputs({ machineProviderId, component })",
    "propsType": "PluginMachineProviderInputsProps",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "PluginMachines",
      "PluginBbSdk.hosts.experimental_create",
      "PluginBbSdk.hosts.experimental_getEnrollmentCommand",
      "PluginBbSdk.hosts.experimental_listProviders",
      "PluginBbSdk.hosts.experimental_suspend",
      "PluginBbSdk.hosts.experimental_reconcile",
      "PluginBbSdk.hosts.experimental_resume",
      "PluginBbSdk.hosts.experimental_retryCleanup"
    ],
    "firstParty": [
      {
        "name": "Modal Sandbox [Experimental]",
        "id": "environment-modal-sandbox"
      }
    ],
    "reference": [
      {
        "plugin": "environment-modal-sandbox",
        "file": "plugins/environment-modal-sandbox/app.tsx",
        "note": "Registers the inputs control for the Modal sandbox machine provider."
      }
    ],
    "rules": [
      "frontend-no-network",
      "machine-resource-public",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Creating a machine with your provider renders your compact inputs control",
      "Only non-secret configuration and credential references are stored — machine inputs are readable by every plugin",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "machine-providers"
    ],
    "guideAnchor": "slot-experimental_machineProviderInputs",
    "mockupHash": "headless,surface=machine-providers"
  },
  "composer-customize": {
    "kind": "slot",
    "id": "composer-customize",
    "title": "app.composer.customize",
    "summary": "Adds rows to the menu that opens from the + button beside the prompt box. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.composer.customize({ id, scopes?, actions?, banners?, plusMenu?, sendMenu?, richText?, experimental_popups? })",
    "propsType": "ComposerCustomization",
    "slotKind": "additive",
    "stability": "stable",
    "symbols": [
      "ComposerCustomization",
      "ComposerPlusMenuItem",
      "ComposerSendMenuItem",
      "ComposerSubmitOptions"
    ],
    "firstParty": [
      {
        "name": "Drafts",
        "id": "drafts"
      },
      {
        "name": "Send later",
        "id": "scheduled-send"
      }
    ],
    "reference": [
      {
        "plugin": "drafts",
        "file": "plugins/drafts/app.tsx",
        "note": "Adds a send-menu row that submits the draft with plugin data. The dispatch hook in server.ts keeps that message queued."
      },
      {
        "plugin": "scheduled-send",
        "file": "plugins/scheduled-send/app.tsx",
        "note": "Adds a send-menu row that opens a time picker and submits the draft with sendAt."
      }
    ],
    "rules": [
      "composer-scopes",
      "composer-submit-pipeline",
      "composer-inline-cap",
      "frontend-no-network",
      "crash-boundary"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your actions, banners, plus- and send-menu rows and rich-text effects appear only in the scopes you declared",
      "Submitting through `useComposer().submit` carries attachments, mentions and picker selections",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "composer-banners",
      "composer-plus-menu",
      "composer-actions",
      "composer-rich-text",
      "composer-state"
    ],
    "guideAnchor": "slot-composer-customize",
    "mockupHash": "composer,surface=composer-plus-menu"
  },
  "contentScripts": {
    "kind": "slot",
    "id": "contentScripts",
    "title": "app.contentScripts.register",
    "summary": "Runs your code inside the bb window itself, without rendering a UI of its own. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.contentScripts.register({ id, mount(context) })",
    "propsType": "PluginContentScriptContext",
    "slotKind": "additive",
    "stability": "stable",
    "symbols": [
      "PluginContentScriptRegistration",
      "PluginContentScriptContext"
    ],
    "firstParty": [],
    "reference": [
      {
        "plugin": "content-script-example",
        "file": "examples/plugins/content-script/app.ts",
        "note": "Cleanup-complete reference: adds a focus ring, releases it on the abort signal and returns a disposer."
      }
    ],
    "rules": [
      "content-script-trust",
      "mount-timeout",
      "frontend-no-network",
      "dispose-lifo"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "The script mounts once per window, tab and remote client, and its disposer plus the abort signal both release everything",
      "A reload of the plugin disposes the previous generation before the new one mounts — no duplicated listeners",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "content-scripts",
      "thread-row-status"
    ],
    "guideAnchor": "slot-contentScripts",
    "mockupHash": "shell,surface=content-scripts"
  },
  "experimental_icons": {
    "kind": "slot",
    "id": "experimental_icons",
    "title": "app.experimental_icons.register",
    "summary": "Adds or overrides an app icon that any plugin can use by name. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.experimental_icons.register({ name, component })",
    "propsType": "{ className?: string }",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "experimental_Icon",
      "experimental_ProviderIcon",
      "ExperimentalProviderIconProps",
      "ExperimentalIconProps",
      "ExperimentalIconRegistration",
      "ExperimentalAppIcons",
      "PluginAppBuilder.experimental_icons",
      "experimental_NewThreadComposer"
    ],
    "firstParty": [
      {
        "name": "Storage & retention [Experimental]",
        "id": "bb--storage-retention"
      }
    ],
    "reference": [
      {
        "plugin": "bb--storage-retention",
        "file": "plugins/storage-retention/app.tsx",
        "note": "Registers a DatabaseRestore icon and uses it for its navigation panel."
      }
    ],
    "rules": [
      "icons-hugeicons",
      "frontend-no-network",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your name resolves anywhere bb accepts an icon name, shadowing a built-in of the same name",
      "A duplicate name inside your own plugin rejects setup instead of silently winning",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "host-components"
    ],
    "guideAnchor": "slot-experimental_icons",
    "mockupHash": "headless,surface=host-components"
  },
  "experimental_tab": {
    "kind": "slot",
    "id": "experimental_tab",
    "title": "app.slots.experimental_tab",
    "summary": "Add a tab to the side panel next to a thread. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_tab({ id, title, icon, tooltip?, layout?, context: { kind: \"thread\" } | { kind: \"nav-panel\", panelId } | { kind: \"panel\" }, availability: \"fixed\" | \"action\", useVisible?, component, run?, params?, launcher?, usePresentation?, onClose?, experimental_target? })",
    "propsType": "ExperimentalThreadTabProps | PluginNavPanelProps",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "PluginAppSlots.experimental_tab",
      "ExperimentalTabRegistration",
      "ExperimentalTabReference",
      "ExperimentalTabContext",
      "ExperimentalThreadTabProps",
      "ExperimentalThreadTabActionContext",
      "ExperimentalFixedTabTargetContract",
      "ExperimentalPanelController",
      "experimental_useAppPanel",
      "experimental_useTabVisible",
      "experimental_usePanelTabs"
    ],
    "firstParty": [
      {
        "name": "Git",
        "id": "bb--git"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Side chat",
        "id": "side-chat"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "bb--git",
        "file": "plugins/git/app.tsx",
        "note": "The Diff tab: a fixed thread tab with useVisible and a target, toggled by a Mod+D command through context.panel."
      },
      {
        "plugin": "side-chat",
        "file": "plugins/side-chat/app.tsx",
        "note": "A thread action tab with layout \"flush\" whose run opens a side chat through context.panel. Its message action opens the same tab."
      },
      {
        "plugin": "tasks",
        "file": "plugins/tasks/app.tsx",
        "note": "Registers a nav-panel fixed tab for its own page and a thread action tab."
      }
    ],
    "rules": [
      "tab-stays-mounted",
      "panel-params-untrusted",
      "icons-hugeicons",
      "frontend-no-network",
      "shims-devdeps",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "A `fixed` tab shows as a pinned, non-closable tab in the side panel; an `action` tab shows in the side panel's + launcher and opens closable instances",
      "Opening an action tab again with identical params focuses the existing instance, and different params open a sibling",
      "When useVisible returns false the fixed tab or the launcher disappears, and experimental_useTabVisible() is false while the panel is closed or shows another tab",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "thread-panel"
    ],
    "guideAnchor": "slot-experimental_tab",
    "mockupHash": "shell,surface=thread-panel"
  },
  "experimental_threadContextSegment": {
    "kind": "slot",
    "id": "experimental_threadContextSegment",
    "title": "app.slots.experimental_threadContextSegment",
    "summary": "Adds a segment to the context row above an open thread's composer, with optional details below it. bb's parent thread and the Git plugin's changed files draw the same parts through `experimental_threadContextItem`. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadContextSegment({ id, title, group, order?, summary, action?, details?, useVisible? })",
    "propsType": "ExperimentalThreadContextSegmentProps",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "PluginAppSlots.experimental_threadContextSegment",
      "ExperimentalThreadContextSegmentRegistration",
      "ExperimentalThreadContextSegmentProps",
      "ExperimentalThreadContextSegmentInput",
      "ExperimentalThreadContextSegmentReference",
      "experimental_THREAD_CONTEXT_SEGMENT_GROUPS",
      "ExperimentalThreadEnvironment"
    ],
    "firstParty": [],
    "reference": [
      {
        "plugin": "bb--git",
        "file": "plugins/git/ui/segment/ChangedFilesSegment.tsx",
        "note": "The changed-files summary, action and details with their useVisible hook. plugins/git/app.tsx registers them as the banner part of a context item, which has the same shape."
      },
      {
        "plugin": "bb--github-pr-status",
        "file": "plugins/github-pr-status/ui/PullRequestContextSegment.tsx",
        "note": "The pull request summary and action, registered as the banner part of a context item in the pull request group."
      }
    ],
    "rules": [
      "split-instances",
      "frontend-no-network",
      "shims-devdeps",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your summary renders in the context row above an open thread's composer, sorted by group then order among bb's own segments",
      "details shows content only while isExpanded, and expanding your segment collapses the one that was open",
      "useVisible returning false hides the segment and leaves it out of every segment's `segments` prop",
      "The segment shows in every pane. To show the same thing in the thread context card, register an experimental_threadContextItem instead",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "composer-banners"
    ],
    "guideAnchor": "slot-experimental_threadContextSegment",
    "mockupHash": "composer,surface=composer-banners"
  },
  "experimental_threadRowMetadata": {
    "kind": "slot",
    "id": "experimental_threadRowMetadata",
    "title": "app.slots.experimental_threadRowMetadata",
    "summary": "Add a small badge on the metadata line under each thread's title in the sidebar. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadRowMetadata({ id, order?, useData?, component })",
    "propsType": "ExperimentalThreadRowMetadataProps",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "ExperimentalThreadRowMetadataRegistration",
      "ExperimentalThreadRowMetadataProps",
      "ExperimentalThreadRowMetadataDataInput",
      "experimental_ThreadRowMetadata",
      "ExperimentalThreadRowMetadataLineProps"
    ],
    "firstParty": [
      {
        "name": "GitHub PR Status",
        "id": "bb--github-pr-status"
      }
    ],
    "reference": [
      {
        "plugin": "bb--github-pr-status",
        "file": "plugins/github-pr-status/ui/PullRequestRowMetadata.tsx",
        "note": "usePullRequestRows loads every listed thread in one keyed read, and PullRequestRowMetadata only renders the thread and data it is given."
      }
    ],
    "rules": [
      "frontend-no-network",
      "shims-devdeps",
      "icons-hugeicons",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "With Organize → Rows → Metadata turned on, your item shows on the line under the thread title",
      "useData fetches all received threads in one batch, so rows that scroll into view already have their final height",
      "Rendering null for a thread shows nothing on that row, and a crash removes only your item for that row",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "thread-row-metadata"
    ],
    "guideAnchor": "slot-experimental_threadRowMetadata",
    "mockupHash": "shell,surface=thread-row-metadata"
  },
  "threadInfo": {
    "kind": "slot",
    "id": "threadInfo",
    "title": "app.slots.experimental_threadInfoRow · experimental_threadInfoSection",
    "summary": "Add a row to a thread's Info tab details, or a section below them. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadInfoRow({ id, group, order?, component }) · app.slots.experimental_threadInfoSection({ id, group, order?, component })",
    "propsType": "ExperimentalThreadInfoProps",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "ExperimentalThreadInfoRowRegistration",
      "ExperimentalThreadInfoSectionRegistration",
      "ExperimentalThreadInfoProps",
      "experimental_THREAD_INFO_ROW_GROUPS",
      "experimental_THREAD_INFO_SECTION_GROUPS",
      "experimental_DetailRow",
      "experimental_InfoSection",
      "experimental_InfoList",
      "experimental_InfoListRow"
    ],
    "firstParty": [
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "Git",
        "id": "bb--git"
      },
      {
        "name": "GitHub PR Status",
        "id": "bb--github-pr-status"
      }
    ],
    "reference": [
      {
        "plugin": "bb--git",
        "file": "plugins/git/app.tsx",
        "note": "Registers branch, merge-base and git-status rows in the git group, two sections in the changes group and a worktrees section in the related group."
      },
      {
        "plugin": "automations",
        "file": "plugins/automations/app.tsx",
        "note": "AutomationsThreadInfoSection renders one experimental_InfoSection with an experimental_InfoList in the related section group."
      }
    ],
    "rules": [
      "split-instances",
      "frontend-no-network",
      "shims-devdeps",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your row renders in the Info tab's details block at its group and order, drawn with experimental_DetailRow beside bb's Project, Environment and Branch rows",
      "Your section renders below the details block as one experimental_InfoSection, and its collapsed state survives reopening the tab",
      "Returning null hides the row or section for that thread, and with a split layout each pane's Info tab mounts its own instance",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "thread-info"
    ],
    "guideAnchor": "slot-threadInfo",
    "mockupHash": "shell,surface=thread-info"
  },
  "threadContextCard": {
    "kind": "slot",
    "id": "threadContextCard",
    "title": "app.slots.experimental_threadContextCardRow · experimental_threadContextCardSection",
    "summary": "Add a row or a section to the context card of every thread pane. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadContextCardRow({ id, group, order?, component }) · app.slots.experimental_threadContextCardSection({ id, group, order?, component })",
    "propsType": "ExperimentalThreadContextCardProps",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "PluginAppSlots.experimental_threadContextCardRow",
      "PluginAppSlots.experimental_threadContextCardSection",
      "ExperimentalThreadContextCardRowRegistration",
      "ExperimentalThreadContextCardSectionRegistration",
      "ExperimentalThreadContextCardProps",
      "experimental_ThreadContextCardRow",
      "ExperimentalThreadContextCardRowProps"
    ],
    "firstParty": [
      {
        "name": "Git",
        "id": "bb--git"
      },
      {
        "name": "GitHub PR Status",
        "id": "bb--github-pr-status"
      }
    ],
    "reference": [
      {
        "plugin": "bb--git",
        "file": "plugins/git/ui/context-card/GitChangesContextCardRow.tsx",
        "note": "The changes row, drawn with ThreadContextCardRow: line counts as the trailing part and an onClick that opens the Diff tab. plugins/git/app.tsx registers it as the card part of a context item."
      },
      {
        "plugin": "bb--github-pr-status",
        "file": "plugins/github-pr-status/ui/PullRequestContextCardRow.tsx",
        "note": "The pull request row, registered as the card part of the same context item as its banner."
      }
    ],
    "rules": [
      "split-instances",
      "frontend-no-network",
      "shims-devdeps",
      "icons-hugeicons",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "In a pane that shows the thread context card, your row renders among bb's rows, drawn with experimental_ThreadContextCardRow",
      "A section renders one experimental_InfoSection with its label, folds when the user clicks the label, and shows nothing while its component returns null",
      "Panes too narrow for the card show it only in the popover the header button opens, and each split pane mounts its own instance",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "thread-context-card"
    ],
    "guideAnchor": "slot-threadContextCard",
    "mockupHash": "shell,surface=thread-context-card"
  },
  "experimental_threadAction": {
    "kind": "slot",
    "id": "experimental_threadAction",
    "title": "app.slots.experimental_threadAction",
    "summary": "Add an action to every thread menu and the sidebar row's quick actions, or, with placement \"header\", a button in the open thread's header. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadAction({ id, title, icon, group, order?, placement?, useData?, item, experimental_bulkItem? })",
    "propsType": "PluginThreadActionItemInput",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "PluginThreadActionRegistration",
      "PluginThreadActionPlacement",
      "PluginThreadActionDataInput",
      "PluginThreadActionItemInput",
      "PluginThreadActionBulkItemInput",
      "PluginThreadActionTarget",
      "PluginThreadAction",
      "PluginThreadActionChoices",
      "experimental_THREAD_ACTION_GROUPS",
      "experimental_useThreadActions"
    ],
    "firstParty": [
      {
        "name": "Git",
        "id": "bb--git"
      },
      {
        "name": "Push notifications",
        "id": "push-notifications"
      },
      {
        "name": "Thread list",
        "id": "thread-list"
      }
    ],
    "reference": [
      {
        "plugin": "bb--git",
        "file": "plugins/git/ui/commit/commit-action.ts",
        "note": "A placement \"header\" Commit button: useData loads git state for the threadIds it receives, and item returns null when there is nothing to commit."
      },
      {
        "plugin": "push-notifications",
        "file": "plugins/push-notifications/notificationsAction.ts",
        "note": "A menu action whose choices list the notification levels, with the current one shown as detail."
      },
      {
        "plugin": "thread-list",
        "file": "plugins/thread-list/app/rows/moveThreadAction.ts",
        "note": "Move to section as a choice list in the organize group."
      }
    ],
    "rules": [
      "icons-hugeicons",
      "frontend-no-network",
      "shims-devdeps",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your action appears in the thread header's menu, the sidebar row's menu and right-click menu and the compact long-press drawer, in its group",
      "item returns null for threads it does not apply to, and a throw from useData or item drops only this registration",
      "With placement \"header\" the action is a labelled button after the folder's Open button and folds into the thread menu at compact width",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "thread-actions",
      "thread-header"
    ],
    "guideAnchor": "slot-experimental_threadAction",
    "mockupHash": "shell,surface=thread-actions"
  },
  "experimental_composer": {
    "kind": "slot",
    "id": "experimental_composer",
    "title": "app.slots.experimental_composer",
    "summary": "Replace the prompt box with one your plugin draws, everywhere bb shows a composer. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_composer({ id, title, description?, component })",
    "propsType": "ExperimentalComposerProps",
    "slotKind": "exclusive",
    "stability": "experimental",
    "symbols": [
      "ExperimentalComposerRegistration",
      "ExperimentalComposerProps",
      "experimental_useComposerRenderer",
      "ExperimentalComposerRendererApi",
      "experimental_ComposerRoot",
      "useComposer"
    ],
    "firstParty": [
      {
        "name": "Composer",
        "id": "bb--composer"
      }
    ],
    "reference": [
      {
        "plugin": "bb--composer",
        "file": "plugins/composer/app.tsx",
        "note": "bb's own composer, shipped as the bundled Composer plugin through this slot."
      }
    ],
    "rules": [
      "exclusive-slot",
      "frontend-no-network",
      "shims-devdeps",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Settings → Appearance → Composer lists your plugin, and picking it draws your box in a thread, on the New thread screen and in queued and sent message editors",
      "The component reads everything through experimental_useComposerRenderer() and useComposer(); the draft, uploads, history and submission stay bb's",
      "The banners, approval cards and queued messages above the box still render, and other plugins' composer actions and plus-menu rows still work inside it",
      "Your box renders input.destination when bb passes one, and if it crashes bb shows the bundled composer with the same draft",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "composer-replacement"
    ],
    "guideAnchor": "slot-experimental_composer",
    "mockupHash": "composer,surface=composer-replacement"
  },
  "experimental_codeFenceRenderer": {
    "kind": "slot",
    "id": "experimental_codeFenceRenderer",
    "title": "app.slots.experimental_codeFenceRenderer",
    "summary": "Replace fenced code blocks in an agent's reply with live UI. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_codeFenceRenderer({ id, languages, component })",
    "propsType": "ExperimentalCodeFenceRendererProps",
    "slotKind": "exclusive",
    "stability": "experimental",
    "symbols": [
      "ExperimentalCodeFenceRendererRegistration",
      "ExperimentalCodeFenceRendererProps",
      "ExperimentalCodeFenceStatus"
    ],
    "firstParty": [
      {
        "name": "Inline visualizations",
        "id": "inline-vis"
      }
    ],
    "reference": [
      {
        "plugin": "inline-vis",
        "file": "plugins/inline-vis/app.tsx",
        "note": "InlineVisFence claims the inline-vis language, shows a status line while the fence streams, renders Original for an unclosed or empty fence, and has a Show source button."
      }
    ],
    "rules": [
      "replacement-original",
      "frontend-no-network",
      "shims-devdeps",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "A fence in an assistant reply whose info-string language you claimed renders your component, which keeps its state while the reply streams",
      "status \"streaming\", \"closed\" and \"unclosed\" are all handled, and a fence that does not parse renders Original",
      "Fences in user messages, file previews and plugin Markdown keep bb's code block",
      "When another plugin claims the same language, Settings → Appearance lets the user pick which one renders it",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "code-fence-renderers"
    ],
    "guideAnchor": "slot-experimental_codeFenceRenderer",
    "mockupHash": "shell,surface=code-fence-renderers"
  },
  "experimental_messageMetadata": {
    "kind": "slot",
    "id": "experimental_messageMetadata",
    "title": "app.slots.experimental_messageMetadata",
    "summary": "Add React metadata above conversation messages or in their hover action row. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_messageMetadata({ id, placement?, component })",
    "propsType": "ExperimentalMessageMetadataProps",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "ExperimentalMessageMetadataRegistration",
      "ExperimentalMessageMetadataContext",
      "ExperimentalMessageMetadataProps",
      "ExperimentalMessageMetadataPlacement"
    ],
    "firstParty": [],
    "reference": [
      {
        "plugin": "bb--core",
        "file": "apps/app/src/core-contributions/message-time.tsx",
        "note": "bb's own message time: an actionRow registration that returns null on touch screens."
      }
    ],
    "rules": [
      "message-reference",
      "frontend-no-network",
      "shims-devdeps",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "With placement \"above\" (the default) your component renders over the message, aligned to its side",
      "With placement \"actionRow\" it shows and hides with the message's actions, before them on user messages and after the overflow menu on assistant messages",
      "The component reads only message identity, createdAt and turnId, never streaming text, and its effects clean up when the message leaves view",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "message-metadata"
    ],
    "guideAnchor": "slot-experimental_messageMetadata",
    "mockupHash": "shell,surface=message-metadata"
  },
  "internal_DO_NOT_USE_setupGuideSection": {
    "kind": "slot",
    "id": "internal_DO_NOT_USE_setupGuideSection",
    "title": "app.slots.internal_DO_NOT_USE_setupGuideSection",
    "summary": "Internal to bb's bundled connect plugin, not part of the plugin API: it renders a row in the first-run setup guide's \"Where you use bb\" group. It is not offered to third-party plugins and may change or disappear in any release, so do not register it from your plugin.",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.internal_DO_NOT_USE_setupGuideSection({ id, component }) — internal to bb's connect plugin; do not use",
    "propsType": "InternalDoNotUseSetupGuideSectionProps",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "InternalDoNotUseSetupGuideSectionRegistration"
    ],
    "firstParty": [
      {
        "name": "bb connect",
        "id": "connect"
      }
    ],
    "reference": [
      {
        "plugin": "connect",
        "file": "plugins/connect/app.tsx",
        "note": "The only caller: registers the remote-access row of the first-run setup guide."
      }
    ],
    "rules": [
      "internal-do-not-use",
      "frontend-no-network",
      "crash-boundary"
    ],
    "doneWhen": [
      "Your plugin does not call `app.slots.internal_DO_NOT_USE_setupGuideSection`",
      "To put remote-access or setup UI in front of the user, use a supported slot such as `app.slots.settingsSection` instead"
    ],
    "surfaces": [],
    "guideAnchor": "slot-internal_DO_NOT_USE_setupGuideSection",
    "mockupHash": null
  },
  "experimental_threadHeaderRow": {
    "kind": "slot",
    "id": "experimental_threadHeaderRow",
    "title": "app.slots.experimental_threadHeaderRow",
    "summary": "Adds a full-width row under the header of every thread pane, above the timeline. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadHeaderRow({ id, order?, component })",
    "propsType": "ExperimentalThreadHeaderRowProps",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "PluginAppSlots.experimental_threadHeaderRow",
      "ExperimentalThreadHeaderRowRegistration",
      "ExperimentalThreadHeaderRowProps"
    ],
    "firstParty": [
      {
        "name": "Conductor layout",
        "id": "conductor"
      }
    ],
    "reference": [
      {
        "plugin": "conductor",
        "file": "plugins/conductor/app.tsx",
        "note": "Adds a row of tabs, one per thread that shares the workspace."
      }
    ],
    "rules": [
      "split-instances",
      "frontend-no-network",
      "css-scope",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your row spans the pane under the thread header and above the timeline, sorted by order with other plugins' rows",
      "Returning null takes no space, and with a split layout each pane's row shows its own thread",
      "A crash removes only your row for that thread",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "thread-header-row"
    ],
    "guideAnchor": "slot-experimental_threadHeaderRow",
    "mockupHash": "shell,surface=thread-header-row"
  },
  "experimental_threadHeaderTitle": {
    "kind": "slot",
    "id": "experimental_threadHeaderTitle",
    "title": "app.slots.experimental_threadHeaderTitle",
    "summary": "Replaces the thread title text in the header of every thread pane. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadHeaderTitle({ id, component })",
    "propsType": "ExperimentalThreadHeaderTitleProps",
    "slotKind": "exclusive",
    "stability": "experimental",
    "symbols": [
      "PluginAppSlots.experimental_threadHeaderTitle",
      "ExperimentalThreadHeaderTitleRegistration",
      "ExperimentalThreadHeaderTitleProps"
    ],
    "firstParty": [
      {
        "name": "Conductor layout",
        "id": "conductor"
      }
    ],
    "reference": [
      {
        "plugin": "conductor",
        "file": "plugins/conductor/app.tsx",
        "note": "Replaces the title with a breadcrumb of the project and the workspace, beside a header row that shows the threads as tabs."
      }
    ],
    "rules": [
      "exclusive-slot",
      "split-instances",
      "frontend-no-network",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Settings → Appearance → Thread header title lists your plugin, and picking it draws your component where the thread title was in every pane",
      "The thread menu, header buttons and pane controls stay in place, and renaming the thread still shows bb's rename field",
      "A crash shows bb's own title for that thread",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "thread-header-title"
    ],
    "guideAnchor": "slot-experimental_threadHeaderTitle",
    "mockupHash": "shell,surface=thread-header-title"
  },
  "experimental_threadRailOutline": {
    "kind": "slot",
    "id": "experimental_threadRailOutline",
    "title": "app.slots.experimental_threadRailOutline",
    "summary": "Replaces bb's thread outline at the top of the rail beside a conversation. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadRailOutline({ id, component })",
    "propsType": "ExperimentalThreadRailOutlineProps",
    "slotKind": "exclusive",
    "stability": "experimental",
    "symbols": [
      "PluginAppSlots.experimental_threadRailOutline",
      "ExperimentalThreadRailOutlineRegistration",
      "ExperimentalThreadRailOutlineProps",
      "experimental_useConversationOutline",
      "experimental_useTimelineViewport"
    ],
    "firstParty": [],
    "reference": [
      {
        "plugin": "bb--core",
        "file": "apps/app/src/core-contributions/thread-outline.tsx",
        "note": "bb's own outline: experimental_threadRailOutline with a component loaded through experimental_lazy."
      },
      {
        "plugin": "bb--core",
        "file": "apps/app/src/core-contributions/components/ThreadOutline.tsx",
        "note": "The outline component: reads the conversation outline and the messages in view, and jumps to a message on click."
      }
    ],
    "rules": [
      "exclusive-slot",
      "split-instances",
      "frontend-no-network",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Settings → Appearance → Thread outline lists your plugin, and picking it draws your outline beside the conversation",
      "Marks follow the messages in view, and clicking one calls navigate.toThread with its messageSeq to reveal it in place",
      "A crash shows bb's own outline",
      "While the pane is too narrow for the rail your component stays mounted with visible false, and it stops its reads",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "thread-rail"
    ],
    "guideAnchor": "slot-experimental_threadRailOutline",
    "mockupHash": "shell,surface=thread-rail"
  },
  "experimental_threadRail": {
    "kind": "slot",
    "id": "experimental_threadRail",
    "title": "app.slots.experimental_threadRail",
    "summary": "Adds an item to the rail beside a conversation, under the outline. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadRail({ id, order?, component })",
    "propsType": "ExperimentalThreadRailProps",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "PluginAppSlots.experimental_threadRail",
      "ExperimentalThreadRailRegistration",
      "ExperimentalThreadRailProps",
      "experimental_useTimelineViewport"
    ],
    "firstParty": [],
    "reference": [],
    "rules": [
      "split-instances",
      "frontend-no-network",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your rail item stacks under the outline in its order, and a crash removes only that item",
      "While the pane is too narrow for the rail your component stays mounted with visible false, and it stops its reads",
      "With a split layout each pane's rail shows its own thread",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "thread-rail"
    ],
    "guideAnchor": "slot-experimental_threadRail",
    "mockupHash": "shell,surface=thread-rail"
  },
  "experimental_threadContextItem": {
    "kind": "slot",
    "id": "experimental_threadContextItem",
    "title": "app.slots.experimental_threadContextItem",
    "summary": "Adds one piece of thread context and lets bb place it in the row above the composer or in the thread context card. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_threadContextItem({ id, title, group, order?, banner?: { summary, action?, details?, useVisible? }, card?: { row } | { section } })",
    "propsType": "ExperimentalThreadContextSegmentProps · ExperimentalThreadContextCardProps",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "PluginAppSlots.experimental_threadContextItem",
      "ExperimentalThreadContextItemRegistration",
      "ExperimentalThreadContextItemBanner",
      "ExperimentalThreadContextItemCard",
      "ExperimentalThreadContextSegmentProps",
      "ExperimentalThreadContextCardProps"
    ],
    "firstParty": [
      {
        "name": "Git",
        "id": "bb--git"
      },
      {
        "name": "GitHub PR Status",
        "id": "bb--github-pr-status"
      },
      {
        "name": "MCP connections [Early access]",
        "id": "bb--mcp-gateway"
      }
    ],
    "reference": [
      {
        "plugin": "bb--core",
        "file": "apps/app/src/core-contributions/parent-thread.tsx",
        "note": "bb's parent thread: one item with a banner part and a card row."
      },
      {
        "plugin": "bb--git",
        "file": "plugins/git/app.tsx",
        "note": "Changed files as an item with a banner and a card row, and worktrees as an item with only a card section."
      }
    ],
    "rules": [
      "split-instances",
      "frontend-no-network",
      "icons-hugeicons",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "In a pane wide enough for the thread context card, your card part shows in the card and the banner part does not repeat it",
      "In a narrow pane, on a phone or inside a panel, your banner part shows in the context row above the composer",
      "An item without a card part keeps its banner in both kinds of pane, and one component's crash leaves the rest working",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "thread-context-card",
      "composer-banners"
    ],
    "guideAnchor": "slot-experimental_threadContextItem",
    "mockupHash": "shell,surface=thread-context-card"
  },
  "experimental_terminalRenderer": {
    "kind": "slot",
    "id": "experimental_terminalRenderer",
    "title": "app.slots.experimental_terminalRenderer",
    "summary": "Draws the inside of a terminal: its text, cursor, selection and search. With this, a plugin can:",
    "entry": "app",
    "manifestEntry": "bb.app",
    "registration": "app.slots.experimental_terminalRenderer({ id, title, description?, component, preload? })",
    "propsType": "ExperimentalTerminalRendererProps",
    "slotKind": "exclusive",
    "stability": "experimental",
    "symbols": [
      "ExperimentalTerminalRendererRegistration",
      "ExperimentalTerminalRendererProps",
      "ExperimentalTerminalSession",
      "ExperimentalTerminalConnection",
      "ExperimentalTerminalAppearance"
    ],
    "firstParty": [
      {
        "name": "Terminals",
        "id": "bb--terminals"
      }
    ],
    "reference": [
      {
        "plugin": "bb--terminals",
        "file": "plugins/terminals/app.tsx",
        "note": "bb's own terminal renderer, with a preload that loads its modules before the first terminal shows."
      },
      {
        "plugin": "bb--terminals",
        "file": "plugins/terminals/src/TerminalView.tsx",
        "note": "The component: connects to the session and draws its text, search and selection."
      }
    ],
    "rules": [
      "exclusive-slot",
      "frontend-no-network",
      "shims-devdeps",
      "crash-boundary",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Settings → Appearance → Terminal lists your renderer, and picking it draws the inside of every terminal while bb keeps the tabs and the shell",
      "You call connect for the session and close the connection when session.id changes",
      "dispatchAppCommandKey gets each key first, and a key bb used never reaches the program",
      "A crash shows bb's own terminal",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "code-renderers"
    ],
    "guideAnchor": "slot-experimental_terminalRenderer",
    "mockupHash": "shell,surface=code-renderers"
  }
});

/** Keyed by the `BbPluginApi` member name. */
export const NAMESPACE_ANNOTATIONS: Readonly<Record<string, Annotation>> = Object.freeze({
  "pluginId": {
    "kind": "namespace",
    "id": "pluginId",
    "title": "bb.pluginId",
    "summary": "",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.pluginId",
    "propsType": null,
    "slotKind": null,
    "stability": "stable",
    "symbols": [],
    "firstParty": [],
    "reference": [],
    "rules": [
      "backend-full-trust"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Self-filtering uses `bb.pluginId` instead of a hardcoded string, so renaming the package cannot silently break it",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "api-pluginId",
    "mockupHash": null
  },
  "log": {
    "kind": "namespace",
    "id": "log",
    "title": "bb.log",
    "summary": "",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.log.{debug,info,warn,error}(message)",
    "propsType": null,
    "slotKind": null,
    "stability": "stable",
    "symbols": [],
    "firstParty": [],
    "reference": [],
    "rules": [
      "backend-full-trust"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "`bb plugin logs <id> -f` shows your lines, prefixed `[plugin:<id>]`",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "api-log",
    "mockupHash": null
  },
  "settings": {
    "kind": "namespace",
    "id": "settings",
    "title": "bb.settings",
    "summary": "Declares the settings your plugin needs as plain data; bb renders the form for them on the plugin's settings page and stores the values. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.settings.define(descriptors) → { get, experimental_set, onChange }",
    "propsType": null,
    "slotKind": null,
    "stability": "mixed",
    "symbols": [
      "PluginSettings",
      "PluginSettingsHandle",
      "PluginSettingDescriptor",
      "PluginSettingsState"
    ],
    "firstParty": [
      {
        "name": "Custom instructions",
        "id": "custom-instructions"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Provider retry",
        "id": "provider-retry"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "custom-instructions",
        "file": "plugins/custom-instructions/server.ts",
        "note": "Declares one multiline setting with a length schema that takes effect live, and moves a legacy kv value into it with saveSettings."
      },
      {
        "plugin": "github",
        "file": "plugins/github/server.ts",
        "note": "Validates a string setting with a zod superRefine that names every invalid entry."
      }
    ],
    "rules": [
      "settings-load-once",
      "settings-secrets",
      "backend-full-trust",
      "dispose-lifo"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "bb renders your fields on the plugin page and `bb plugin config <id> set <key> <value>` writes them",
      "A `secret: true` value never reaches the frontend",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "declarative-settings"
    ],
    "guideAnchor": "api-settings",
    "mockupHash": "settings,surface=declarative-settings"
  },
  "storage": {
    "kind": "namespace",
    "id": "storage",
    "title": "bb.storage",
    "summary": "Stores the plugin's data on the bb server. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.storage.kv.* · bb.storage.database() · bb.storage.migrate(db, statements) · bb.storage.experimental_directory()",
    "propsType": null,
    "slotKind": null,
    "stability": "stable",
    "symbols": [
      "PluginStorage"
    ],
    "firstParty": [
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "Custom instructions",
        "id": "custom-instructions"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Memory",
        "id": "memory"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "Side chat",
        "id": "side-chat"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "memory",
        "file": "plugins/memory/server.ts",
        "note": "Owns a SQLite schema through migrate() and queries it directly."
      },
      {
        "plugin": "side-chat",
        "file": "plugins/side-chat/server.ts",
        "note": "A small SQLite table plus kv keys under one prefix, which it lists to drop the stale ones."
      }
    ],
    "rules": [
      "kv-value-cap",
      "migrations-append-only",
      "storage-not-a-boundary",
      "dispose-lifo"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Data survives reload and restart",
      "A second migration appends a statement instead of editing an applied one",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "storage"
    ],
    "guideAnchor": "api-storage",
    "mockupHash": "headless,surface=storage"
  },
  "http": {
    "kind": "namespace",
    "id": "http",
    "title": "bb.http",
    "summary": "Connects the plugin's own UI, its server code, and outside services. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.http.route(method, path, handler, { auth?, experimental_oauthScope? }) · bb.http.experimental_websocket(path, handler, { auth? }) · bb.http.experimental_caller(context)",
    "propsType": null,
    "slotKind": null,
    "stability": "mixed",
    "symbols": [
      "PluginRpc",
      "PluginRpcMethodContract",
      "PluginBbSdk.plugins.experimental_discoverRpc",
      "PluginHttp",
      "PluginRealtime",
      "useRpc"
    ],
    "firstParty": [
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "Custom instructions",
        "id": "custom-instructions"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Inline visualizations",
        "id": "inline-vis"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Memory",
        "id": "memory"
      },
      {
        "name": "Provider retry",
        "id": "provider-retry"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "Side chat",
        "id": "side-chat"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "tasks",
        "file": "plugins/tasks/attachments/index.ts",
        "note": "Upload, download and delete routes. Only the upload route takes a token; the other two keep the default local auth."
      },
      {
        "plugin": "slack-bot",
        "file": "examples/plugins/slack-bot/server.ts",
        "note": "auth: \"none\" webhook that verifies the Slack signature inside the handler."
      }
    ],
    "rules": [
      "http-exact-match",
      "backend-full-trust",
      "secrets-agent-reach"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your route answers at `/api/v1/plugins/<id>/http<path>` with the auth mode you declared",
      "A `token` route rejects a wrong or missing `x-bb-plugin-token`",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "wire"
    ],
    "guideAnchor": "api-http",
    "mockupHash": "headless,surface=wire"
  },
  "rpc": {
    "kind": "namespace",
    "id": "rpc",
    "title": "bb.rpc",
    "summary": "Connects the plugin's own UI, its server code, and outside services. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.rpc.register(contract, handlers, { experimental_discoverable?, experimental_description? })",
    "propsType": null,
    "slotKind": null,
    "stability": "mixed",
    "symbols": [
      "PluginRpc",
      "PluginRpcMethodContract",
      "PluginBbSdk.plugins.experimental_discoverRpc",
      "PluginHttp",
      "PluginRealtime",
      "useRpc"
    ],
    "firstParty": [
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "Custom instructions",
        "id": "custom-instructions"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Inline visualizations",
        "id": "inline-vis"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Memory",
        "id": "memory"
      },
      {
        "name": "Provider retry",
        "id": "provider-retry"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "Side chat",
        "id": "side-chat"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [],
    "rules": [
      "frontend-no-network",
      "rpc-strict-json",
      "backend-full-trust"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "`useRpc<typeof rpcContract>().call(...)` from `app.tsx` reaches your handler with validated input",
      "Invalid input returns `{ ok: false, error: { code: \"invalid_input\", issues } }` instead of throwing",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "wire"
    ],
    "guideAnchor": "api-rpc",
    "mockupHash": "headless,surface=wire"
  },
  "realtime": {
    "kind": "namespace",
    "id": "realtime",
    "title": "bb.realtime",
    "summary": "Connects the plugin's own UI, its server code, and outside services. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.realtime.publish(channel, payload)",
    "propsType": null,
    "slotKind": null,
    "stability": "stable",
    "symbols": [
      "PluginRpc",
      "PluginRpcMethodContract",
      "PluginBbSdk.plugins.experimental_discoverRpc",
      "PluginHttp",
      "PluginRealtime",
      "useRpc"
    ],
    "firstParty": [
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "Custom instructions",
        "id": "custom-instructions"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Inline visualizations",
        "id": "inline-vis"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Memory",
        "id": "memory"
      },
      {
        "name": "Provider retry",
        "id": "provider-retry"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "Side chat",
        "id": "side-chat"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "concurrency-limit",
        "file": "plugins/concurrency-limit/server.ts",
        "note": "After every write it refreshes its configuration state and emits a changed event, so open windows read the new values."
      }
    ],
    "rules": [
      "realtime-broadcast",
      "frontend-no-network"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Every open window refetches after a write, without polling",
      "Nothing secret rides in the payload — the signal reaches every connected client",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "wire"
    ],
    "guideAnchor": "api-realtime",
    "mockupHash": "headless,surface=wire"
  },
  "background": {
    "kind": "namespace",
    "id": "background",
    "title": "bb.background",
    "summary": "Runs code on the bb server when no window is open. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.background.service(name, { start(signal) }) · bb.background.schedule(name, cron, fn)",
    "propsType": null,
    "slotKind": null,
    "stability": "stable",
    "symbols": [
      "PluginBackground"
    ],
    "firstParty": [
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Provider retry",
        "id": "provider-retry"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "Side chat",
        "id": "side-chat"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "automations",
        "file": "plugins/automations/src/server.ts",
        "note": "A sweep service that reconciles running automations, then sleeps until the next sweep or until it is stopped."
      },
      {
        "plugin": "environment-modal-sandbox",
        "file": "plugins/environment-modal-sandbox/server.ts",
        "note": "A one-minute schedule that suspends idle machines."
      }
    ],
    "rules": [
      "service-abort-sleep",
      "schedule-only-while-loaded",
      "needs-configuration-error",
      "dispose-lifo"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "`bb plugin list` shows the service running and the schedule's last status",
      "Reload stops the service inside the 5 s window",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "background"
    ],
    "guideAnchor": "api-background",
    "mockupHash": "headless,surface=background"
  },
  "cli": {
    "kind": "namespace",
    "id": "cli",
    "title": "bb.cli",
    "summary": "Registers a top-level `bb <name>` command, available in the terminal and to agents. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.cli.register(defineCli({ name, summary, commands }))",
    "propsType": null,
    "slotKind": null,
    "stability": "stable",
    "symbols": [
      "PluginCli",
      "PluginCliResult",
      "defineCli",
      "cliCommand",
      "PluginCliError",
      "PluginCliSpec"
    ],
    "firstParty": [
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "Custom instructions",
        "id": "custom-instructions"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Memory",
        "id": "memory"
      },
      {
        "name": "Provider retry",
        "id": "provider-retry"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "Secrets",
        "id": "secrets"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "concurrency-limit",
        "file": "plugins/concurrency-limit/server.ts",
        "note": "defineCli and cliCommand with typed options, and a CliError whose hint names the command to run next."
      },
      {
        "plugin": "tasks",
        "file": "plugins/tasks/cli/index.ts",
        "note": "Grouped command paths such as \"project create\"."
      }
    ],
    "rules": [
      "cli-runs-on-server",
      "cli-output-cap",
      "cli-argv"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "With defineCli, `bb <name> --help` and `bb <name> <command> --help` print your options",
      "`bb <name> <command> --json` prints a machine-readable envelope",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "cli"
    ],
    "guideAnchor": "api-cli",
    "mockupHash": "headless,surface=cli"
  },
  "agents": {
    "kind": "namespace",
    "id": "agents",
    "title": "bb.agents",
    "summary": "Adds tools, skills, and instructions to the agent sessions bb runs. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.agents.registerTool(...) · bb.agents.configure(...) · bb.agents.contributeInstructions(...)",
    "propsType": null,
    "slotKind": null,
    "stability": "stable",
    "symbols": [
      "PluginAgents",
      "PluginAgentToolContext",
      "PluginRowPresentation",
      "PluginRowLabels"
    ],
    "firstParty": [
      {
        "name": "Ask User Question",
        "id": "ask-user-question"
      },
      {
        "name": "Custom instructions",
        "id": "custom-instructions"
      },
      {
        "name": "Memory",
        "id": "memory"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "workflows",
        "file": "plugins/workflows/src/server.ts",
        "note": "Registers a run tool and a result tool, and narrows the result tool's parameters when bb asks for the session's configuration."
      },
      {
        "plugin": "ask-user-question",
        "file": "plugins/ask-user-question/src/server.ts",
        "note": "Leaves its tool out when the provider supports user questions natively."
      },
      {
        "plugin": "agent-enrichment",
        "file": "examples/plugins/agent-enrichment/server.ts",
        "note": "bb.agents.registerTool with a bb.agents.configure callback that selects tools per session."
      }
    ],
    "rules": [
      "tools-next-session",
      "tool-name-global",
      "instructions-cap",
      "tool-output-bounded",
      "secrets-agent-reach"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "A fresh thread lists your tool and executes it with validated parameters",
      "Tool instructions stay under 4096 characters, contributed and configure instructions under 32,768, and land in the documented order",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "agent-tools"
    ],
    "guideAnchor": "api-agents",
    "mockupHash": "headless,surface=agent-tools"
  },
  "providers": {
    "kind": "namespace",
    "id": "providers",
    "title": "bb.providers",
    "summary": "Adds an agent to bb's model picker and runs the threads started with it. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.providers.register(declaration) → { dispose } · experimental_contributeEnv(...) · experimental_contributeEnvHealth(...)",
    "propsType": null,
    "slotKind": null,
    "stability": "mixed",
    "symbols": [
      "contextSnapshotSchema",
      "ContextSnapshot",
      "ContextCategory",
      "ContextEntry",
      "PluginProviderDeclaration",
      "PluginProviderIconRegistration"
    ],
    "firstParty": [
      {
        "name": "ACP providers",
        "id": "provider-acp"
      },
      {
        "name": "Claude Code provider",
        "id": "provider-claude-code"
      },
      {
        "name": "Codex provider",
        "id": "provider-codex"
      },
      {
        "name": "Pi provider",
        "id": "provider-pi"
      },
      {
        "name": "bb harness",
        "id": "bb--harness"
      }
    ],
    "reference": [
      {
        "plugin": "echo-provider",
        "file": "examples/plugins/echo-provider/server.ts",
        "note": "Registers one provider with bb.providers.register and pairs it with the bridge exported from host.ts."
      },
      {
        "plugin": "provider-acp",
        "file": "plugins/provider-acp/src/declaration.ts",
        "note": "Builds one declaration per ACP agent. The shared ACP bridge ships from src/host.ts."
      },
      {
        "plugin": "echo-provider",
        "file": "examples/plugins/echo-provider/src/provider-bridge.ts",
        "note": "Smallest complete bridge: handshake, a session start and the minimal turn loop."
      }
    ],
    "rules": [
      "provider-needs-host",
      "provider-id-immutable",
      "provider-derive-sync",
      "bridge-grammar-v3"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your provider appears in the composer picker and a thread runs on it end to end",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "provider-picker"
    ],
    "guideAnchor": "api-providers",
    "mockupHash": "composer,surface=provider-picker"
  },
  "ui": {
    "kind": "namespace",
    "id": "ui",
    "title": "bb.ui",
    "summary": "Asks the person a question in the thread composer and delivers their answer to the agent, even if the original turn has ended. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.ui.requestInput(request, { signal }) · bb.ui.registerMentionProvider(provider)",
    "propsType": null,
    "slotKind": null,
    "stability": "stable",
    "symbols": [
      "PluginUi",
      "PluginInteractionRequest",
      "PluginInteractionDescription",
      "PluginRowPresentation",
      "PluginPendingInteractionRegistration"
    ],
    "firstParty": [
      {
        "name": "Ask User Question",
        "id": "ask-user-question"
      },
      {
        "name": "Secrets",
        "id": "secrets"
      },
      {
        "name": "Claude Code provider",
        "id": "provider-claude-code"
      },
      {
        "name": "Codex provider",
        "id": "provider-codex"
      },
      {
        "name": "Pi provider",
        "id": "provider-pi"
      },
      {
        "name": "MCP connections [Early access]",
        "id": "bb--mcp-gateway"
      }
    ],
    "reference": [
      {
        "plugin": "ask-user-question",
        "file": "plugins/ask-user-question/src/server.ts",
        "note": "The tool asks a multiple-choice question with interactions.request and waits for the answer. The plugin's app entry renders the form."
      },
      {
        "plugin": "secrets",
        "file": "plugins/secrets/src/server.ts",
        "note": "Asks for credentials from a CLI command and reconciles them into a dotenv file."
      }
    ],
    "rules": [
      "interaction-detached",
      "interaction-limits",
      "mention-search-timebox",
      "mention-resolve-blocks",
      "secrets-agent-reach"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "A pending interaction replaces the composer and resolves your promise on submit or cancel",
      "Your mention section appears under its trigger and `resolve()` attaches context at send time",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "pending-interaction"
    ],
    "guideAnchor": "api-ui",
    "mockupHash": "shell,surface=pending-interaction"
  },
  "events": {
    "kind": "namespace",
    "id": "events",
    "title": "bb.events",
    "summary": "Runs server code when a thread changes state. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.events.on(event, handler), 19 events",
    "propsType": null,
    "slotKind": null,
    "stability": "mixed",
    "symbols": [
      "PluginEvents",
      "PluginThreadEventPayloads",
      "PluginTurnFailedEvent"
    ],
    "firstParty": [
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "Provider retry",
        "id": "provider-retry"
      },
      {
        "name": "Push notifications",
        "id": "push-notifications"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "provider-retry",
        "file": "plugins/provider-retry/server.ts",
        "note": "Listens for a failed turn and retries it by reference: threads.retry with the failed request's id, a send time and a reason."
      },
      {
        "plugin": "tasks",
        "file": "plugins/tasks/lifecycle/index.ts",
        "note": "Follows created, active and settled events to update the task linked to a thread."
      },
      {
        "plugin": "slack-bot",
        "file": "examples/plugins/slack-bot/server.ts",
        "note": "bb.events.on(\"thread.idle\") posts the agent's last reply back to Slack."
      }
    ],
    "rules": [
      "events-are-announcements",
      "events-see-everything",
      "message-cancelled-only-signal"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your handler reacts to real transitions and never tries to block them",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "thread-events"
    ],
    "guideAnchor": "api-events",
    "mockupHash": "headless,surface=thread-events"
  },
  "experimental_hooks": {
    "kind": "namespace",
    "id": "experimental_hooks",
    "title": "bb.experimental_hooks",
    "summary": "Answers the admission checkpoint for ordinary sends, eligible queued messages, and retries before they reach a provider. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.experimental_hooks.on(\"message.dispatch\" | \"thread.delete_finalize\", handler) · recheck(\"message.dispatch\")",
    "propsType": null,
    "slotKind": null,
    "stability": "experimental",
    "symbols": [
      "PluginHooks",
      "PluginHookSignatures",
      "MessageDispatchHookContext",
      "PluginDispatchEnvironmentIntent",
      "MessageDispatchHookDecision"
    ],
    "firstParty": [
      {
        "name": "Concurrency limit",
        "id": "concurrency-limit"
      },
      {
        "name": "Drafts",
        "id": "drafts"
      }
    ],
    "reference": [
      {
        "plugin": "drafts",
        "file": "plugins/drafts/server.ts",
        "note": "The shortest complete hook: waits on its own submissions until the user presses Send now."
      },
      {
        "plugin": "concurrency-limit",
        "file": "plugins/concurrency-limit/server.ts",
        "note": "Counts running threads, waits with a reason, and asks for a recheck when capacity frees up."
      }
    ],
    "rules": [
      "hook-fail-closed",
      "hook-idempotent",
      "hook-no-amendment",
      "send-now-bypass",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "A held message shows your reason on the queued card and clears when you `recheck`",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "dispatch-hook",
      "delete-finalize-hook"
    ],
    "guideAnchor": "api-experimental_hooks",
    "mockupHash": "headless,surface=dispatch-hook"
  },
  "experimental_environments": {
    "kind": "namespace",
    "id": "experimental_environments",
    "title": "bb.experimental_environments",
    "summary": "Offers plugin-provisioned places a thread can run, picked like any environment. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.experimental_environments.register({ apiVersion: 2, … } | composition) · recheck()",
    "propsType": null,
    "slotKind": null,
    "stability": "experimental",
    "symbols": [
      "PluginEnvironments",
      "PluginEnvironmentProviderDeclaration",
      "PluginEnvironmentProviderRequirements",
      "PluginEnvironmentValidateDecision",
      "PluginEnvironmentProviderInputsRegistration",
      "PluginEnvironmentProviderInputsProps"
    ],
    "firstParty": [
      {
        "name": "Project checkout",
        "id": "environment-project-checkout"
      },
      {
        "name": "Personal folder",
        "id": "environment-personal-workspace"
      },
      {
        "name": "Worktree",
        "id": "environment-git-worktree"
      }
    ],
    "reference": [
      {
        "plugin": "environment-personal-workspace",
        "file": "plugins/environment-personal-workspace/server.ts",
        "note": "The smallest provider: requires projectless, one host call to create the folder and one to remove it."
      },
      {
        "plugin": "environment-git-worktree",
        "file": "plugins/environment-git-worktree/server.ts",
        "note": "Per-attempt path keys, locate() for an existing worktree, adopt() for a prebuilt one, and setup(path) before the branch is named."
      }
    ],
    "rules": [
      "env-create-idempotent",
      "env-failure-terminal",
      "env-inputs-public",
      "env-hooks-owned-by-core",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your provider appears in the New Thread environment picker and provisions a workspace",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "environment-providers"
    ],
    "guideAnchor": "api-experimental_environments",
    "mockupHash": "headless,surface=environment-providers"
  },
  "experimental_machines": {
    "kind": "namespace",
    "id": "experimental_machines",
    "title": "bb.experimental_machines",
    "summary": "Adds plugin-provisioned machines that compose with environment providers. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.experimental_machines.register(declaration) · bootstrap(request) · getResource(hostId)",
    "propsType": null,
    "slotKind": null,
    "stability": "experimental",
    "symbols": [
      "PluginMachines",
      "PluginBbSdk.hosts.experimental_create",
      "PluginBbSdk.hosts.experimental_getEnrollmentCommand",
      "PluginBbSdk.hosts.experimental_listProviders",
      "PluginBbSdk.hosts.experimental_suspend",
      "PluginBbSdk.hosts.experimental_reconcile"
    ],
    "firstParty": [
      {
        "name": "Modal Sandbox [Experimental]",
        "id": "environment-modal-sandbox"
      }
    ],
    "reference": [
      {
        "plugin": "environment-modal-sandbox",
        "file": "plugins/environment-modal-sandbox/providers/register.ts",
        "note": "The only bundled machine provider. create allocates a sandbox and bootstraps its daemon; suspend, resume, remove and reconcileCleanup sit beside it, with the composition that puts it in the environment picker."
      }
    ],
    "rules": [
      "machine-checkpoint",
      "machine-needs-composition",
      "machine-resource-public",
      "machine-idle-is-yours",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "A created machine enrolls a daemon that connects back to the server",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "machine-providers"
    ],
    "guideAnchor": "api-experimental_machines",
    "mockupHash": "headless,surface=machine-providers"
  },
  "experimental_serverAccess": {
    "kind": "namespace",
    "id": "experimental_serverAccess",
    "title": "bb.experimental_serverAccess",
    "summary": "Registers server access for enrolment and ongoing machine runtime requests. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.experimental_serverAccess.register(declaration) · recheck() · listenOn(addresses)",
    "propsType": null,
    "slotKind": null,
    "stability": "experimental",
    "symbols": [
      "PluginServerAccess",
      "ServerAccessProviderDeclaration",
      "ServerAccessGrant"
    ],
    "firstParty": [
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "Tailscale",
        "id": "bb--tailscale"
      },
      {
        "name": "Local network",
        "id": "bb--local-network"
      }
    ],
    "reference": [
      {
        "plugin": "connect",
        "file": "plugins/connect/src/server-access.ts",
        "note": "Stores the machine code as an intent in kv before redeeming it, so release can settle or revoke an acquisition that was interrupted."
      },
      {
        "plugin": "bb--tailscale",
        "file": "plugins/tailscale/src/plugin.ts",
        "note": "Registers the tailnet as a second route, next to connect and the Local network plugin."
      }
    ],
    "rules": [
      "access-acquire-idempotent",
      "access-release-null-grant",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "A new machine reaches the server through your grant",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "server-access"
    ],
    "guideAnchor": "api-experimental_serverAccess",
    "mockupHash": "headless,surface=server-access"
  },
  "status": {
    "kind": "namespace",
    "id": "status",
    "title": "bb.status",
    "summary": "Reports that the plugin cannot run until someone configures it, so bb can say so instead of the plugin failing silently. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.status.needsConfiguration(message)",
    "propsType": null,
    "slotKind": null,
    "stability": "stable",
    "symbols": [
      "PluginStatusApi"
    ],
    "firstParty": [
      {
        "name": "GitHub",
        "id": "github"
      }
    ],
    "reference": [
      {
        "plugin": "github",
        "file": "plugins/github/server.ts",
        "note": "A background service throws a NeedsConfigurationError when gh is missing or signed out, and bb marks the plugin instead of restarting the service."
      },
      {
        "plugin": "slack-bot",
        "file": "examples/plugins/slack-bot/server.ts",
        "note": "Calls bb.status.needsConfiguration from the factory while its tokens are missing."
      }
    ],
    "rules": [
      "status-cleared-on-load",
      "needs-configuration-error"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "An unconfigured plugin shows your message instead of failing to load",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "plugin-status"
    ],
    "guideAnchor": "api-status",
    "mockupHash": "plugins,surface=plugin-status"
  },
  "server": {
    "kind": "namespace",
    "id": "server",
    "title": "bb.server",
    "summary": "Calls bb's own API from the plugin's server code. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.server.loopbackBaseUrl · experimental_appUrl · experimental_dataDir · experimental_tunnelMarker",
    "propsType": null,
    "slotKind": null,
    "stability": "mixed",
    "symbols": [
      "BbPluginApi",
      "PluginServerApi"
    ],
    "firstParty": [
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Inline visualizations",
        "id": "inline-vis"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Provider retry",
        "id": "provider-retry"
      },
      {
        "name": "Push notifications",
        "id": "push-notifications"
      },
      {
        "name": "Secrets",
        "id": "secrets"
      },
      {
        "name": "Side chat",
        "id": "side-chat"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [],
    "rules": [
      "sdk-bind-gated",
      "backend-full-trust"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "`loopbackBaseUrl` is read from a handler or service, never from the factory in a harness",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "bb-sdk"
    ],
    "guideAnchor": "api-server",
    "mockupHash": "headless,surface=bb-sdk"
  },
  "hosts": {
    "kind": "namespace",
    "id": "hosts",
    "title": "bb.hosts",
    "summary": "Runs the plugin's code on an enrolled machine, not only on the bb server. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.hosts.experimental_client({ contract, experimental_signals }) · ensureSharedPortTunnel · declareSharedPorts",
    "propsType": null,
    "slotKind": null,
    "stability": "mixed",
    "symbols": [
      "PluginHosts",
      "experimental_killProcessesWithCwdUnder",
      "experimental_sanitizeInheritedChildProcessEnv",
      "ExperimentalSanitizeInheritedChildProcessEnvArgs",
      "experimental_spawnPortableOutputProcess"
    ],
    "firstParty": [
      {
        "name": "Project checkout",
        "id": "environment-project-checkout"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Personal folder",
        "id": "environment-personal-workspace"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "Worktree",
        "id": "environment-git-worktree"
      }
    ],
    "reference": [
      {
        "plugin": "keep-awake",
        "file": "plugins/keep-awake/server.ts",
        "note": "Calls its machine service on every connected host to hold a wake lock, and retries when that worker exits unexpectedly."
      },
      {
        "plugin": "environment-git-worktree",
        "file": "plugins/environment-git-worktree/host.ts",
        "note": "Streams progress back to the server entry as progress events that carry an operationId."
      },
      {
        "plugin": "echo-provider",
        "file": "examples/plugins/echo-provider/host.ts",
        "note": "A host entry built with experimental_defineHostEntry, next to an exported provider bridge."
      }
    ],
    "rules": [
      "host-call-not-in-factory",
      "host-limits",
      "host-worker-exit",
      "host-no-private-imports",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "A call from a handler reaches your `bb.host` worker and returns validated output",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "host-workers"
    ],
    "guideAnchor": "api-hosts",
    "mockupHash": "headless,surface=host-workers"
  },
  "experimental_aiServices": {
    "kind": "namespace",
    "id": "experimental_aiServices",
    "title": "bb.experimental_aiServices",
    "summary": "Lets a plugin answer bb's own helper-model calls — the short model calls behind thread titles and commit messages, and the microphone button's transcription. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.experimental_aiServices.register({ id, displayName, complete?, transcribe?, status? }) → { dispose }",
    "propsType": null,
    "slotKind": null,
    "stability": "experimental",
    "symbols": [
      "PluginAiServices",
      "PluginAiServiceDeclaration"
    ],
    "firstParty": [
      {
        "name": "bb cloud AI",
        "id": "bb-ai"
      },
      {
        "name": "Codex provider",
        "id": "provider-codex"
      }
    ],
    "reference": [
      {
        "plugin": "provider-codex",
        "file": "plugins/provider-codex/src/ai-service.ts",
        "note": "Registers complete and transcribe, each reaching the machine through its host client and throwing on failure."
      },
      {
        "plugin": "bb-ai",
        "file": "plugins/bb-ai/src/server.ts",
        "note": "Registers complete, transcribe and status for bb cloud."
      }
    ],
    "rules": [
      "ai-failures-rejected",
      "ai-signal-timeout",
      "ai-reserved-ids",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Settings → AI services (or `bb settings ai-services set <task> <value>`) lists your service and the task runs through it",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "ai-services"
    ],
    "guideAnchor": "api-experimental_aiServices",
    "mockupHash": "headless,surface=ai-services"
  },
  "sdk": {
    "kind": "namespace",
    "id": "sdk",
    "title": "bb.sdk",
    "summary": "Calls bb's own API from the plugin's server code. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.sdk.<area>.<method>(...) — threads, projects, environments, hosts, files, terminals, skills, plugins, theme, system",
    "propsType": null,
    "slotKind": null,
    "stability": "mixed",
    "symbols": [
      "BbPluginApi",
      "PluginServerApi"
    ],
    "firstParty": [
      {
        "name": "Automations",
        "id": "automations"
      },
      {
        "name": "Docs",
        "id": "simple-notes"
      },
      {
        "name": "GitHub",
        "id": "github"
      },
      {
        "name": "Inline visualizations",
        "id": "inline-vis"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Provider retry",
        "id": "provider-retry"
      },
      {
        "name": "Push notifications",
        "id": "push-notifications"
      },
      {
        "name": "Secrets",
        "id": "secrets"
      },
      {
        "name": "Side chat",
        "id": "side-chat"
      },
      {
        "name": "Tasks",
        "id": "tasks"
      },
      {
        "name": "Workflows",
        "id": "workflows"
      }
    ],
    "reference": [
      {
        "plugin": "side-chat",
        "file": "plugins/side-chat/server.ts",
        "note": "Forks hidden threads and lists them back by originPluginId."
      },
      {
        "plugin": "concurrency-limit",
        "file": "plugins/concurrency-limit/server.ts",
        "note": "Reads the running threads with listRunning() and listens for host changes."
      }
    ],
    "rules": [
      "sdk-bind-gated",
      "sdk-hidden-threads",
      "sdk-attribution",
      "backend-full-trust"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Threads you spawn are attributed to your plugin and cleaned up in a `finally`",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "bb-sdk"
    ],
    "guideAnchor": "api-sdk",
    "mockupHash": "headless,surface=bb-sdk"
  },
  "onDispose": {
    "kind": "namespace",
    "id": "onDispose",
    "title": "bb.onDispose",
    "summary": "",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.onDispose(hook) — LIFO",
    "propsType": null,
    "slotKind": null,
    "stability": "stable",
    "symbols": [],
    "firstParty": [],
    "reference": [],
    "rules": [
      "dispose-lifo",
      "backend-full-trust"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Reload leaves no timers, sockets or watchers behind; `bb plugin list` never reports `degraded`",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "api-onDispose",
    "mockupHash": null
  },
  "onInstall": {
    "kind": "namespace",
    "id": "onInstall",
    "title": "bb.onInstall",
    "summary": "",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.onInstall(handler) — once, after a fresh install",
    "propsType": null,
    "slotKind": null,
    "stability": "stable",
    "symbols": [
      "BbPluginApi.onInstall"
    ],
    "firstParty": [],
    "reference": [],
    "rules": [
      "on-install-once",
      "sdk-bind-gated",
      "backend-full-trust"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "The handler is registered while the server entry loads, and the fake plugin host's `install()` runs it in a test",
      "It runs once after a fresh install and not again on update, reload, enable or server restart; bb's bundled plugins never run it",
      "A throwing handler is logged and the install still succeeds; the handler finishes well inside the 30-second install wait",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "background"
    ],
    "guideAnchor": "api-onInstall",
    "mockupHash": "headless,surface=background"
  },
  "internal_DO_NOT_USE_recordPluginUse": {
    "kind": "namespace",
    "id": "internal_DO_NOT_USE_recordPluginUse",
    "title": "bb.internal_DO_NOT_USE_recordPluginUse",
    "summary": "Internal to bb's first-party plugins, not part of the plugin API: it counts one meaningful use of the calling plugin's own UI as a `plugin_use`, the way a successful tool call or CLI command is counted. It is not offered to third-party plugins and may change or disappear in any release, so do not call it from your plugin.",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.internal_DO_NOT_USE_recordPluginUse() — internal to bb's first-party plugins; do not use",
    "propsType": null,
    "slotKind": null,
    "stability": "experimental",
    "symbols": [],
    "firstParty": [
      {
        "name": "Agent Annotations",
        "id": "agent-annotations"
      },
      {
        "name": "File Editor",
        "id": "monaco-editor"
      },
      {
        "name": "Prompt Library",
        "id": "bb--prompt-library"
      }
    ],
    "reference": [
      {
        "plugin": "monaco-editor",
        "file": "plugins/monaco-editor/server.ts",
        "note": "Records a use after a saved file. Prompt Library and Agent Annotations do the same after an inserted prompt and a saved annotation."
      }
    ],
    "rules": [
      "internal-do-not-use",
      "backend-full-trust"
    ],
    "doneWhen": [
      "Your plugin does not call `bb.internal_DO_NOT_USE_recordPluginUse`"
    ],
    "surfaces": [],
    "guideAnchor": "api-internal_DO_NOT_USE_recordPluginUse",
    "mockupHash": null
  },
  "experimental_experiment": {
    "kind": "namespace",
    "id": "experimental_experiment",
    "title": "bb.experimental_experiment",
    "summary": "",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.experimental_experiment(key) → boolean",
    "propsType": null,
    "slotKind": null,
    "stability": "experimental",
    "symbols": [],
    "firstParty": [
      {
        "name": "Local network",
        "id": "bb--local-network"
      }
    ],
    "reference": [
      {
        "plugin": "bb--local-network",
        "file": "plugins/local-network/server.ts",
        "note": "Registers nothing while the serverRoutes experiment is off."
      }
    ],
    "rules": [
      "experimental-churn",
      "backend-full-trust"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "The factory reads the key and registers nothing while the experiment is off",
      "Turning it on in Settings → Experiments or with `bb settings experiment <key> true` reloads the plugin, and your surfaces appear",
      "A key this bb does not know reads as false",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [],
    "guideAnchor": "api-experimental_experiment",
    "mockupHash": null
  },
  "internal_DO_NOT_USE_terminalShells": {
    "kind": "namespace",
    "id": "internal_DO_NOT_USE_terminalShells",
    "title": "bb.internal_DO_NOT_USE_terminalShells",
    "summary": "Internal to bb's first-party plugins, not part of the plugin API: the shells behind bb's terminals, for the plugin that lists them. It is not offered to third-party plugins and may change or disappear in any release, so do not use it in your plugin.",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.internal_DO_NOT_USE_terminalShells — internal to bb's first-party plugins; do not use",
    "propsType": null,
    "slotKind": null,
    "stability": "experimental",
    "symbols": [],
    "firstParty": [
      {
        "name": "Terminals",
        "id": "bb--terminals"
      }
    ],
    "reference": [
      {
        "plugin": "bb--terminals",
        "file": "plugins/terminals/server.ts",
        "note": "The only user: keeps the list of terminals in its own database and runs it on bb's shells."
      }
    ],
    "rules": [
      "internal-do-not-use",
      "backend-full-trust"
    ],
    "doneWhen": [
      "Your plugin does not use `bb.internal_DO_NOT_USE_terminalShells`"
    ],
    "surfaces": [],
    "guideAnchor": "api-internal_DO_NOT_USE_terminalShells",
    "mockupHash": null
  },
  "internal_DO_NOT_USE_database": {
    "kind": "namespace",
    "id": "internal_DO_NOT_USE_database",
    "title": "bb.internal_DO_NOT_USE_database",
    "summary": "Internal to bb's first-party plugins, not part of the plugin API: it opens the calling plugin's tables in bb's own database. It is not offered to third-party plugins and may change or disappear in any release, so do not use it in your plugin.",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.internal_DO_NOT_USE_database — internal to bb's first-party plugins; do not use",
    "propsType": null,
    "slotKind": null,
    "stability": "experimental",
    "symbols": [],
    "firstParty": [
      {
        "name": "Prompt history",
        "id": "bb--prompt-history"
      }
    ],
    "reference": [
      {
        "plugin": "bb--prompt-history",
        "file": "plugins/prompt-history/server.ts",
        "note": "The only user: opens its prompt history table in bb's database."
      }
    ],
    "rules": [
      "internal-do-not-use",
      "backend-full-trust"
    ],
    "doneWhen": [
      "Your plugin does not use `bb.internal_DO_NOT_USE_database`"
    ],
    "surfaces": [],
    "guideAnchor": "api-internal_DO_NOT_USE_database",
    "mockupHash": null
  },
  "internal_DO_NOT_USE_onThreadWrite": {
    "kind": "namespace",
    "id": "internal_DO_NOT_USE_onThreadWrite",
    "title": "bb.internal_DO_NOT_USE_onThreadWrite",
    "summary": "Internal to bb's first-party plugins, not part of the plugin API: it runs a listener inside the transaction that changes a thread. It is not offered to third-party plugins and may change or disappear in any release, so do not use it in your plugin.",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.internal_DO_NOT_USE_onThreadWrite(event, listener) — internal to bb's first-party plugins; do not use",
    "propsType": null,
    "slotKind": null,
    "stability": "experimental",
    "symbols": [],
    "firstParty": [
      {
        "name": "Prompt history",
        "id": "bb--prompt-history"
      }
    ],
    "reference": [
      {
        "plugin": "bb--prompt-history",
        "file": "plugins/prompt-history/server.ts",
        "note": "The only user: records a sent message, and rewinds the history when a thread is rewound."
      }
    ],
    "rules": [
      "internal-do-not-use",
      "backend-full-trust"
    ],
    "doneWhen": [
      "Your plugin does not use `bb.internal_DO_NOT_USE_onThreadWrite`"
    ],
    "surfaces": [],
    "guideAnchor": "api-internal_DO_NOT_USE_onThreadWrite",
    "mockupHash": null
  }
});

/** Capabilities that span several surfaces and both entries. */
export const ADVANCED_ANNOTATIONS: Readonly<Record<string, Annotation>> = Object.freeze({
  "providers": {
    "kind": "advanced",
    "id": "providers",
    "title": "Agent provider + provider bridge",
    "summary": "Adds an agent to bb's model picker and runs the threads started with it. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.providers.register(declaration) + experimental_defineProviderBridge in the bb.host artifact, or experimental_placement: \"server\" + experimental_serverBridge",
    "propsType": "PluginProviderDeclaration",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "contextSnapshotSchema",
      "ContextSnapshot",
      "ContextCategory",
      "ContextEntry",
      "PluginProviderDeclaration",
      "PluginProviderIconRegistration",
      "experimental_useProviders",
      "PluginProvidersState"
    ],
    "firstParty": [
      {
        "name": "ACP providers",
        "id": "provider-acp"
      },
      {
        "name": "Claude Code provider",
        "id": "provider-claude-code"
      },
      {
        "name": "Codex provider",
        "id": "provider-codex"
      },
      {
        "name": "Pi provider",
        "id": "provider-pi"
      },
      {
        "name": "bb harness",
        "id": "bb--harness"
      }
    ],
    "reference": [
      {
        "plugin": "echo-provider",
        "file": "examples/plugins/echo-provider/server.ts",
        "note": "Registers one provider with bb.providers.register and pairs it with the bridge exported from host.ts."
      },
      {
        "plugin": "provider-acp",
        "file": "plugins/provider-acp/src/declaration.ts",
        "note": "Builds one declaration per ACP agent. The shared ACP bridge ships from src/host.ts."
      },
      {
        "plugin": "echo-provider",
        "file": "examples/plugins/echo-provider/src/provider-bridge.ts",
        "note": "Smallest complete bridge: handshake, a session start and the minimal turn loop."
      }
    ],
    "rules": [
      "provider-needs-host",
      "provider-id-immutable",
      "bridge-grammar-v3",
      "provider-derive-sync",
      "host-no-private-imports"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "A thread runs end to end on your provider with a correct turn loop",
      "`experimental_runBridgeConformance` passes against your bridge",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "provider-picker"
    ],
    "guideAnchor": "adv-providers",
    "mockupHash": "composer,surface=provider-picker"
  },
  "acp": {
    "kind": "advanced",
    "id": "acp",
    "title": "ACP agents and dialects",
    "summary": "Adds an agent to bb's model picker and runs the threads started with it. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.providers.register(acpProviderDeclaration(agent)) with experimental_acpProviderBridge",
    "propsType": "PluginProviderDeclaration",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "contextSnapshotSchema",
      "ContextSnapshot",
      "ContextCategory",
      "ContextEntry",
      "PluginProviderDeclaration",
      "PluginProviderIconRegistration",
      "experimental_useProviders",
      "PluginProvidersState"
    ],
    "firstParty": [
      {
        "name": "ACP providers",
        "id": "provider-acp"
      },
      {
        "name": "Claude Code provider",
        "id": "provider-claude-code"
      },
      {
        "name": "Codex provider",
        "id": "provider-codex"
      },
      {
        "name": "Pi provider",
        "id": "provider-pi"
      }
    ],
    "reference": [
      {
        "plugin": "provider-acp",
        "file": "plugins/provider-acp/src/declaration.ts",
        "note": "Builds one declaration per ACP agent. The shared ACP bridge ships from src/host.ts."
      },
      {
        "plugin": "echo-provider",
        "file": "examples/plugins/echo-provider/src/provider-bridge.ts",
        "note": "Smallest complete bridge: handshake, a session start and the minimal turn loop."
      }
    ],
    "rules": [
      "provider-needs-host",
      "provider-id-immutable",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your ACP agent appears as its own provider id and launches with its declared launch spec",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "provider-picker"
    ],
    "guideAnchor": "adv-acp",
    "mockupHash": "composer,surface=provider-picker"
  },
  "environments": {
    "kind": "advanced",
    "id": "environments",
    "title": "Environment providers",
    "summary": "Offers plugin-provisioned places a thread can run, picked like any environment. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.experimental_environments.register({ apiVersion: 2, id, displayName, description, icon, requires?, inputs?, policy?, locate?, validate?, create, restore?, remove } | composition)",
    "propsType": "PluginEnvironmentProviderDefinition",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "PluginEnvironments",
      "PluginEnvironmentProviderDeclaration",
      "PluginEnvironmentProviderRequirements",
      "PluginEnvironmentValidateDecision",
      "PluginEnvironmentProviderInputsRegistration",
      "PluginEnvironmentProviderInputsProps",
      "PluginEnvironmentProviderInputsChange",
      "experimental_BranchPicker"
    ],
    "firstParty": [
      {
        "name": "Project checkout",
        "id": "environment-project-checkout"
      },
      {
        "name": "Personal folder",
        "id": "environment-personal-workspace"
      },
      {
        "name": "Worktree",
        "id": "environment-git-worktree"
      }
    ],
    "reference": [
      {
        "plugin": "environment-personal-workspace",
        "file": "plugins/environment-personal-workspace/server.ts",
        "note": "The smallest provider: requires projectless, one host call to create the folder and one to remove it."
      },
      {
        "plugin": "environment-git-worktree",
        "file": "plugins/environment-git-worktree/server.ts",
        "note": "Per-attempt path keys, locate() for an existing worktree, adopt() for a prebuilt one, and setup(path) before the branch is named."
      }
    ],
    "rules": [
      "env-create-idempotent",
      "env-failure-terminal",
      "env-inputs-public",
      "env-hooks-owned-by-core"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "A thread provisions a workspace through your provider and retires it under core's policy",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "environment-providers"
    ],
    "guideAnchor": "adv-environments",
    "mockupHash": "headless,surface=environment-providers"
  },
  "machines": {
    "kind": "advanced",
    "id": "machines",
    "title": "Machine providers, server access and bootstrap",
    "summary": "Adds plugin-provisioned machines that compose with environment providers. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.experimental_machines.register(...) + bb.experimental_machines.bootstrap(...) + bb.experimental_serverAccess.register(...)",
    "propsType": "PluginMachineProviderDefinition",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "PluginMachines",
      "PluginBbSdk.hosts.experimental_create",
      "PluginBbSdk.hosts.experimental_getEnrollmentCommand",
      "PluginBbSdk.hosts.experimental_listProviders",
      "PluginBbSdk.hosts.experimental_suspend",
      "PluginBbSdk.hosts.experimental_reconcile",
      "PluginBbSdk.hosts.experimental_resume",
      "PluginBbSdk.hosts.experimental_retryCleanup"
    ],
    "firstParty": [
      {
        "name": "Modal Sandbox [Experimental]",
        "id": "environment-modal-sandbox"
      }
    ],
    "reference": [
      {
        "plugin": "environment-modal-sandbox",
        "file": "plugins/environment-modal-sandbox/providers/register.ts",
        "note": "The only bundled machine provider. create allocates a sandbox and bootstraps its daemon; suspend, resume, remove and reconcileCleanup sit beside it, with the composition that puts it in the environment picker."
      }
    ],
    "rules": [
      "machine-checkpoint",
      "machine-needs-composition",
      "machine-resource-public",
      "access-acquire-idempotent"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Creating a machine enrolls a daemon, and removing it cleans up by durable key",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "machine-providers"
    ],
    "guideAnchor": "adv-machines",
    "mockupHash": "headless,surface=machine-providers"
  },
  "host-workers": {
    "kind": "advanced",
    "id": "host-workers",
    "title": "Host workers",
    "summary": "Runs the plugin's code on an enrolled machine, not only on the bb server. With this, a plugin can:",
    "entry": "host",
    "manifestEntry": "bb.host",
    "registration": "experimental_defineHostEntry({ contract, handlers, dispose }) + bb.hosts.experimental_client(...)",
    "propsType": "ExperimentalHostRpcContext",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "PluginHosts",
      "experimental_killProcessesWithCwdUnder",
      "experimental_sanitizeInheritedChildProcessEnv",
      "ExperimentalSanitizeInheritedChildProcessEnvArgs",
      "experimental_spawnPortableOutputProcess"
    ],
    "firstParty": [
      {
        "name": "Project checkout",
        "id": "environment-project-checkout"
      },
      {
        "name": "Keep Awake",
        "id": "keep-awake"
      },
      {
        "name": "Personal folder",
        "id": "environment-personal-workspace"
      },
      {
        "name": "bb connect",
        "id": "connect"
      },
      {
        "name": "Worktree",
        "id": "environment-git-worktree"
      }
    ],
    "reference": [
      {
        "plugin": "keep-awake",
        "file": "plugins/keep-awake/server.ts",
        "note": "Calls its machine service on every connected host to hold a wake lock, and retries when that worker exits unexpectedly."
      },
      {
        "plugin": "environment-git-worktree",
        "file": "plugins/environment-git-worktree/host.ts",
        "note": "Streams progress back to the server entry as progress events that carry an operationId."
      },
      {
        "plugin": "echo-provider",
        "file": "examples/plugins/echo-provider/host.ts",
        "note": "A host entry built with experimental_defineHostEntry, next to an exported provider bridge."
      }
    ],
    "rules": [
      "host-call-not-in-factory",
      "host-limits",
      "host-worker-exit",
      "host-no-private-imports"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "`dist/host.js` is built, digest-verified and run by the daemon on the target machine",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "host-workers"
    ],
    "guideAnchor": "adv-host-workers",
    "mockupHash": "headless,surface=host-workers"
  },
  "ai-services": {
    "kind": "advanced",
    "id": "ai-services",
    "title": "AI services",
    "summary": "Lets a plugin answer bb's own helper-model calls — the short model calls behind thread titles and commit messages, and the microphone button's transcription. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.experimental_aiServices.register({ id, displayName, complete?, transcribe?, status? })",
    "propsType": "PluginAiServiceDeclaration",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "PluginAiServices",
      "PluginAiServiceDeclaration"
    ],
    "firstParty": [
      {
        "name": "bb cloud AI",
        "id": "bb-ai"
      },
      {
        "name": "Codex provider",
        "id": "provider-codex"
      }
    ],
    "reference": [
      {
        "plugin": "provider-codex",
        "file": "plugins/provider-codex/src/ai-service.ts",
        "note": "Registers complete and transcribe, each reaching the machine through its host client and throwing on failure."
      },
      {
        "plugin": "bb-ai",
        "file": "plugins/bb-ai/src/server.ts",
        "note": "Registers complete, transcribe and status for bb cloud."
      }
    ],
    "rules": [
      "ai-failures-rejected",
      "ai-signal-timeout",
      "ai-reserved-ids",
      "experimental-churn"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "bb's thread titles, commit messages and voice input run through your service when it is picked in Settings → AI services",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "ai-services"
    ],
    "guideAnchor": "adv-ai-services",
    "mockupHash": "headless,surface=ai-services"
  },
  "desktop-browsers": {
    "kind": "advanced",
    "id": "desktop-browsers",
    "title": "Desktop browser control",
    "summary": "Controls a selected desktop window through bb.sdk.experimental_desktopBrowsers. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.sdk.experimental_desktopBrowsers.*",
    "propsType": "ExperimentalDesktopBrowsersArea",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "ExperimentalDesktopBrowsersArea",
      "ExperimentalDesktopBrowserScope",
      "ExperimentalDesktopBrowserLease",
      "ExperimentalDesktopBrowserCreateInput",
      "ExperimentalDesktopBrowserAcquireInput",
      "ExperimentalDesktopBrowsersArea.listImportSources",
      "ExperimentalDesktopBrowsersArea.importCookies"
    ],
    "firstParty": [
      {
        "name": "Browser Automation",
        "id": "browser-automation"
      }
    ],
    "reference": [
      {
        "plugin": "browser-automation",
        "file": "plugins/browser-automation/server.ts",
        "note": "The only consumer: scope → createTab → acquireControl → openConnection, with min() over every expiry."
      }
    ],
    "rules": [
      "browser-lease-ttl",
      "browser-host-match"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your automation drives a real desktop tab and releases control without closing the user's tabs",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "desktop-browsers"
    ],
    "guideAnchor": "adv-desktop-browsers",
    "mockupHash": "headless,surface=desktop-browsers"
  },
  "thread-metadata": {
    "kind": "advanced",
    "id": "thread-metadata",
    "title": "Thread plugin metadata",
    "summary": "Stores namespaced plugin JSON for a thread without automatically exposing it to the model. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "bb.sdk.threads.getPluginMetadata / updatePluginMetadata",
    "propsType": "ThreadPluginMetadataResult",
    "slotKind": "additive",
    "stability": "mixed",
    "symbols": [
      "PluginBbSdk",
      "PluginAgentConfigurationContext",
      "ReadonlyJsonValue",
      "BbPluginApi"
    ],
    "firstParty": [],
    "reference": [],
    "rules": [
      "metadata-untrusted",
      "metadata-size",
      "metadata-frozen-in-configure"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Your namespace travels with the thread and is treated as untrusted input when read back",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "thread-plugin-metadata"
    ],
    "guideAnchor": "adv-thread-metadata",
    "mockupHash": "headless,surface=thread-plugin-metadata"
  },
  "record-mode": {
    "kind": "advanced",
    "id": "record-mode",
    "title": "Bridge record mode",
    "summary": "Adds an agent to bb's model picker and runs the threads started with it. With this, a plugin can:",
    "entry": "server",
    "manifestEntry": "bb.server",
    "registration": "BB_PROVIDER_BRIDGE_RECORD_DIR=<dir> + experimental_recordProviderChildIo(child, { threadId })",
    "propsType": "PluginProviderDeclaration",
    "slotKind": "additive",
    "stability": "experimental",
    "symbols": [
      "contextSnapshotSchema",
      "ContextSnapshot",
      "ContextCategory",
      "ContextEntry",
      "PluginProviderDeclaration",
      "PluginProviderIconRegistration",
      "experimental_useProviders",
      "PluginProvidersState"
    ],
    "firstParty": [
      {
        "name": "ACP providers",
        "id": "provider-acp"
      },
      {
        "name": "Claude Code provider",
        "id": "provider-claude-code"
      },
      {
        "name": "Codex provider",
        "id": "provider-codex"
      },
      {
        "name": "Pi provider",
        "id": "provider-pi"
      }
    ],
    "reference": [
      {
        "plugin": "provider-acp",
        "file": "plugins/provider-acp/src/declaration.ts",
        "note": "Builds one declaration per ACP agent. The shared ACP bridge ships from src/host.ts."
      },
      {
        "plugin": "echo-provider",
        "file": "examples/plugins/echo-provider/src/provider-bridge.ts",
        "note": "Smallest complete bridge: handshake, a session start and the minimal turn loop."
      }
    ],
    "rules": [
      "bridge-grammar-v3",
      "host-no-private-imports"
    ],
    "doneWhen": [
      "`bb plugin build` completes without errors",
      "`bb plugin install .` then `bb plugin dev` loads the plugin — `bb plugin list` shows it `running`",
      "Both bridge boundaries are recorded as NDJSON you can replay in conformance tests",
      "Disabling the plugin (`bb plugin disable <id>`) returns bb to its previous behaviour with no leftovers"
    ],
    "surfaces": [
      "provider-picker"
    ],
    "guideAnchor": "adv-record-mode",
    "mockupHash": "composer,surface=provider-picker"
  }
});

/**
 * The corpus names some slots the way the guide presents them; `data/slots.json`
 * names them the way `PluginAppSlots` and `PluginAppBuilder` do. The sidebar
 * footer is one managed region behind two members, and `commandPaletteAction` is
 * a deprecated door onto the same command registry as `app.commands`.
 */
export const SLOT_ALIASES: Readonly<Record<string, string>> = Object.freeze({
  experimental_sidebarFooter: "sidebarFooter",
  sidebarFooterAction: "sidebarFooter",
  composer: "composer-customize",
  commandPaletteAction: "commands",
  experimental_threadInfoRow: "threadInfo",
  experimental_threadInfoSection: "threadInfo",
  experimental_threadContextCardRow: "threadContextCard",
  experimental_threadContextCardSection: "threadContextCard",
});

const BY_KIND = {
  surface: SURFACE_ANNOTATIONS,
  slot: SLOT_ANNOTATIONS,
  namespace: NAMESPACE_ANNOTATIONS,
  advanced: ADVANCED_ANNOTATIONS,
} as const;

/**
 * Ids are unique within a kind but not across kinds — `providers` is both a
 * `bb` namespace and an advanced capability — so lookups take both.
 */
export function annotationFor(kind: AnnotationKind, id: string): Annotation | null {
  const bucket = BY_KIND[kind];
  return bucket[id] ?? (kind === "slot" ? (bucket[SLOT_ALIASES[id] ?? ""] ?? null) : null);
}

export function annotationsOfKind(kind: AnnotationKind): Annotation[] {
  return Object.values(BY_KIND[kind]);
}

export function allAnnotations(): Annotation[] {
  return Object.values(BY_KIND).flatMap((bucket) => Object.values(bucket));
}
