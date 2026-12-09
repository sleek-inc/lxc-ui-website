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
// SHA-256 of verify-iso.sh as published in OS_RELEASE. The site pins it, so the
// checker is not trusted only because it came with the ISO.
export const OS_VERIFIER_SHA256 = 'a6e8ec0d77e6c4b00b1900d56f6bb75a4b8096c9a5056a6a69a05f6b44b094d9';
const OS_FILES = [OS_ISO, 'SHA256SUMS', 'SHA256SUMS.mldsa87.sig', 'SHA256SUMS.ed25519.sig', 'verify-iso.sh'];
// One command from any folder: fetch the release, check the checker against the
// pinned hash, check the ISO. The hash step uses OpenSSL because verify-iso.sh needs it
// anyway; Arch has no shasum on a plain PATH and macOS has no sha256sum before 14.
export const OS_GET_COMMAND =
	`mkdir lxcui-${OS_RELEASE} && cd lxcui-${OS_RELEASE} && ` +
	`curl -fL --proto =https --remote-name-all ${OS_REPO}/releases/download/${OS_RELEASE}/{${OS_FILES.join(',')}} && ` +
	`openssl dgst -sha256 verify-iso.sh | grep -q ${OS_VERIFIER_SHA256} && ` +
	`bash verify-iso.sh ${OS_ISO} || echo "STOP: not verified, do not boot this ISO"`;
/** The offline root key's fingerprint, built into verify-iso.sh and lxc-uictl. */
export const ROOT_FINGERPRINT = '42792a8affe7fc31d48d841640c15ab9';
/** A path in the distro repo at OS_RELEASE. */
export const atOsRelease = (path: string) => `${OS_REPO}/tree/${OS_RELEASE}/${path}`;
