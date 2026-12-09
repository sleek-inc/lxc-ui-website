export const REPO = 'https://github.com/sleek-inc/lxc-ui';
export const REPO_PATH = 'sleek-inc/lxc-ui';

// The install command always fetches the installer from the latest GitHub
// release (Tista, 2026-12-02). Every release ships install.sh as an asset with
// LXCUI_TAG set to that release, so the script installs exactly the release it
// came from after checking its SHA-256. A new release needs no change here.
export const LATEST_RELEASE_URL = `${REPO}/releases/latest`;
export const INSTALL_URL = `${REPO}/releases/latest/download/install.sh`;
export const INSTALL_COMMAND = `curl -fsSL ${INSTALL_URL} | sudo bash`;

// The product release whose README and docs/ the docs pages mirror, and that
// fact source links and console screenshots point into. It is not shown as the
// release people install, and no page names it; move it forward when the docs
// are mirrored from a newer release.
export const DOCS_RELEASE = 'v0.5.0';

/** A file in the product repo at the release the docs mirror. */
export const atRelease = (path: string) => `${REPO}/blob/${DOCS_RELEASE}/${path}`;
/** A directory in the product repo at the release the docs mirror. */
export const treeAtRelease = (path: string) => `${REPO}/tree/${DOCS_RELEASE}/${path}`;

// LXC UI OS, the distribution based on Arch Linux (repo sleek-inc/lxc-ui-distro).
// Its pages mirror that repo's README and docs/ at OS_RELEASE; move it forward
// when they are re-mirrored from a newer release. The ISO (about 1 GB) is a
// GitHub release asset, too big for Pages; verify-iso.sh checks it against the
// post-quantum signature chain, whatever carried the download.
export const OS_REPO = 'https://github.com/sleek-inc/lxc-ui-distro';
export const OS_RELEASE = 'v0.1.3';
export const OS_ISO = `lxcui-${OS_RELEASE}-x86_64.iso`;
export const OS_ISO_SIZE = '1.03 GB';
export const OS_RELEASE_URL = `${OS_REPO}/releases/tag/${OS_RELEASE}`;
export const OS_ISO_URL = `${OS_REPO}/releases/download/${OS_RELEASE}/${OS_ISO}`;
/** The distro's GitHub Pages site: signed release files and the get script. */
export const OS_PAGES = 'https://sleek-inc.github.io/lxc-ui-distro';
// Downloads the latest ISO and checks it up to the offline root, in one short line.
export const OS_GET_COMMAND = `curl -fsSL ${OS_PAGES}/get.sh | bash`;
/** The offline root key's fingerprint, built into verify-iso.sh and lxc-uictl. */
export const ROOT_FINGERPRINT = '42792a8affe7fc31d48d841640c15ab9';
/** A path in the distro repo at OS_RELEASE. */
export const atOsRelease = (path: string) => `${OS_REPO}/tree/${OS_RELEASE}/${path}`;

/**
 * Something that stops a fresh install of OS_RELEASE today, shown on /os/
 * before the download. Set to null when nothing does.
 */
export const OS_HOLD: { title: string; text: string } | null = {
	title: 'Fresh installs wait at Validate for now.',
	text: 'Arch moved sqlite to 3.55.0 on 9 December 2026, and Incus cannot start with it until Arch ships cowsql 1.15.9-2 or newer. The installer sees this and stops before it touches a disk. The hold lifts by itself; no new ISO is needed.',
};
