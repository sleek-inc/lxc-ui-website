// The docs pages, in reading order. Each mirrors one part of the product's
// docs at DOCS_RELEASE (src/release.ts): `source` names the file in the lxc-ui
// repository, the heading it is mirrored from, and that heading's anchor. It is
// a record for whoever re-mirrors the docs; pages do not show it (Tista,
// 2026-12-02: a "this page mirrors" line read as confusing).
export type DocId = 'how-it-works' | 'requirements' | 'install' | 'day-to-day' | 'networking' | 'verify';

export interface DocPage {
	id: DocId;
	href: string;
	label: string;
	/** Crumb shown after "docs /". */
	crumb: string;
	/** The top bar item this page marks as current, if any. */
	top?: 'install' | 'day-to-day' | 'verify';
	/** The lxc-ui file this page mirrors, its heading, and the heading's GitHub anchor (none for a whole file). */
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
