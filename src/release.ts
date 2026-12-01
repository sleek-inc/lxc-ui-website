// The product release this site documents. Every pinned URL derives from it,
// so a new release changes this one line (and the README facts it mirrors).
export const RELEASE = 'v0.1.1';
export const REPO = 'https://github.com/sleek-inc/lxc-ui';
export const REPO_PATH = 'sleek-inc/lxc-ui';
export const INSTALL_URL = `https://raw.githubusercontent.com/${REPO_PATH}/${RELEASE}/install.sh`;
export const INSTALL_COMMAND = `curl -fsSL ${INSTALL_URL} | sudo bash`;

/** A file in the product repo at the pinned release. */
export const atRelease = (path: string) => `${REPO}/blob/${RELEASE}/${path}`;
/** A directory in the product repo at the pinned release. */
export const treeAtRelease = (path: string) => `${REPO}/tree/${RELEASE}/${path}`;
