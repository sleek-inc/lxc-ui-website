// The images a new LXC UI install offers tenants: config.Defaults() in lxc-ui
// at DOCS_RELEASE (src/release.ts), documented in its docs/operating.md under
// "Images tenants can launch". LXC UI OS installs the latest LXC UI release,
// so a new OS install offers the same list.
export const IMAGES: { aliases: string[]; name: string }[] = [
	{ aliases: ['ubuntu/24.04', 'ubuntu/26.04'], name: 'Ubuntu LTS' },
	{ aliases: ['debian/13'], name: 'Debian' },
	{ aliases: ['alpine/3.25'], name: 'Alpine Linux' },
	{ aliases: ['fedora/45'], name: 'Fedora' },
	{ aliases: ['archlinux'], name: 'Arch Linux' },
	{ aliases: ['rockylinux/10', 'almalinux/10'], name: 'Rocky Linux, AlmaLinux' },
	{ aliases: ['opensuse/16.1'], name: 'openSUSE Leap' },
];
