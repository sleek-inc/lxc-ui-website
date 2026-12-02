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
export const DOCS_RELEASE = 'v0.2.0';

/** A file in the product repo at the release the docs mirror. */
export const atRelease = (path: string) => `${REPO}/blob/${DOCS_RELEASE}/${path}`;
/** A directory in the product repo at the release the docs mirror. */
export const treeAtRelease = (path: string) => `${REPO}/tree/${DOCS_RELEASE}/${path}`;
