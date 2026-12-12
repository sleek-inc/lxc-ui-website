// The docs pages, in reading order. Each mirrors one part of the product's
// docs at DOCS_RELEASE (src/release.ts): `source` names the file in the lxc-ui
// repository, the heading it is mirrored from, and that heading's anchor. It is
// a record for whoever re-mirrors the docs; pages do not show it (Tista,
// 2026-12-02: a "this page mirrors" line read as confusing).
export type DocId = 'how-it-works' | 'requirements' | 'install' | 'day-to-day' | 'networking' | 'verify';
/** LXC UI OS pages, under /os/docs/. They mirror sleek-inc/lxc-ui-distro at OS_RELEASE. */
export type OsDocId = 'os-download' | 'os-agent' | 'os-install' | 'os-answers' | 'os-first-boot' | 'os-updates';

export interface DocPage {
	id: DocId | OsDocId;
	href: string;
	label: string;
	/** Crumb shown after "docs /". */
	crumb: string;
	/** The top bar item this page marks as current, if any. */
	top?: 'install' | 'day-to-day' | 'verify' | 'os-download' | 'os-install' | 'os-answers' | 'os-updates';
	/** The file this page mirrors (in lxc-ui, or in lxc-ui-distro for OS pages), its heading, and the heading's GitHub anchor (none for a whole file). */
	source: { file: string; heading: string; anchor?: string };
}

export const DOCS: DocPage[] = [
	{ id: 'how-it-works', href: '/docs/', label: 'How it works', crumb: 'how it works', source: { file: 'docs/security.md', heading: 'How it works', anchor: 'how-it-works' } },
	{ id: 'requirements', href: '/docs/requirements/', label: 'Requirements', crumb: 'requirements', top: 'install', source: { file: 'docs/install.md', heading: 'Requirements', anchor: 'requirements' } },
	{ id: 'install', href: '/docs/install/', label: 'Install', crumb: 'install', top: 'install', source: { file: 'docs/install.md', heading: 'Install', anchor: 'install' } },
	{ id: 'day-to-day', href: '/docs/day-to-day/', label: 'Day to day', crumb: 'day to day', top: 'day-to-day', source: { file: 'docs/operating.md', heading: 'Day to day' } },
	{ id: 'networking', href: '/docs/networking/', label: 'Networking', crumb: 'networking', source: { file: 'docs/networking.md', heading: 'Networking' } },
	{ id: 'verify', href: '/docs/verify/', label: 'What verify checks', crumb: 'verify', top: 'verify', source: { file: 'docs/security.md', heading: 'What verify checks', anchor: 'what-verify-checks' } },
];

export const OS_DOCS: DocPage[] = [
	{ id: 'os-download', href: '/os/docs/download/', label: 'Download and check', crumb: 'download', top: 'os-download', source: { file: 'README.md', heading: 'Download and verify', anchor: 'download-and-verify' } },
	{ id: 'os-agent', href: '/os/docs/agent/', label: 'With an agent', crumb: 'agent', top: 'os-install', source: { file: 'plugins/lxc-ui-os/README.md (in lxc-ui, main)', heading: 'LXC UI OS plugin for Claude Code' } },
	{ id: 'os-install', href: '/os/docs/install/', label: 'Install', crumb: 'install', top: 'os-install', source: { file: 'README.md', heading: 'What is here', anchor: 'what-is-here' } },
	{ id: 'os-answers', href: '/os/docs/answers/', label: 'Answers file', crumb: 'answers', top: 'os-answers', source: { file: 'docs/answers.md', heading: 'Install answers' } },
	{ id: 'os-first-boot', href: '/os/docs/first-boot/', label: 'First boot and login', crumb: 'first boot', top: 'os-install', source: { file: 'docs/building.md', heading: 'Status', anchor: 'status' } },
	{ id: 'os-updates', href: '/os/docs/updates/', label: 'Updates', crumb: 'updates', top: 'os-updates', source: { file: 'cmd/lxcui-install/update.go', heading: 'lxcui-update' } },
];
