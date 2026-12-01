// The docs pages, in reading order. Each mirrors one section of the product
// README at the pinned release; `readme` is that section's anchor.
export type DocId = 'how-it-works' | 'requirements' | 'install' | 'day-to-day' | 'verify' | 'limits';

export interface DocPage {
	id: DocId;
	href: string;
	label: string;
	/** Crumb shown after "docs /". */
	crumb: string;
	/** The top bar item this page marks as current, if any. */
	top?: 'install' | 'day-to-day' | 'verify' | 'limits';
	/** README section heading and its GitHub anchor. */
	readme: { heading: string; anchor: string };
}

export const DOCS: DocPage[] = [
	{ id: 'how-it-works', href: '/docs/', label: 'How it works', crumb: 'how it works', readme: { heading: 'How it works', anchor: 'how-it-works' } },
	{ id: 'requirements', href: '/docs/requirements/', label: 'Requirements', crumb: 'requirements', top: 'install', readme: { heading: 'Requirements', anchor: 'requirements' } },
	{ id: 'install', href: '/docs/install/', label: 'Install', crumb: 'install', top: 'install', readme: { heading: 'Install', anchor: 'install' } },
	{ id: 'day-to-day', href: '/docs/day-to-day/', label: 'Day to day', crumb: 'day to day', top: 'day-to-day', readme: { heading: 'Day to day', anchor: 'day-to-day' } },
	{ id: 'verify', href: '/docs/verify/', label: 'What verify checks', crumb: 'verify', top: 'verify', readme: { heading: 'What verify checks', anchor: 'what-verify-checks' } },
	{ id: 'limits', href: '/docs/limits/', label: 'Not in v0.1', crumb: 'not in v0.1', top: 'limits', readme: { heading: 'Not in v0.1', anchor: 'not-in-v01' } },
];
