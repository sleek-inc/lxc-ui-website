// The LXC UI OS machine: every box, every path, and the rule on each path.
// Mirrors the distro's README, docs and code at OS_RELEASE; `src` names the
// package in sleek-inc/lxc-ui-distro that enforces or checks the path.

export type Status = 'enf' | 'part' | 'cf' | 'loc' | 'gap';
export type SigKind = 'pq' | 'cl' | 'na';

export const statusName: Record<Status, string> = {
	enf: 'Enforced',
	part: 'Hybrid, not refusable',
	cf: 'Cloudflare controls',
	loc: 'Local, no network crypto',
	gap: 'Classical signatures',
};

export interface Node {
	id: string;
	x: number;
	y: number;
	w: number;
	h: number;
	t: string;
	s: string;
	sel: string;
	ext?: boolean;
	temp?: boolean;
	tag?: string;
}

export const nodes: Node[] = [
	{ id: 'browser', x: 20, y: 20, w: 180, h: 60, t: 'Tenant browser', s: 'logs in via Access', ext: true, sel: 'browser' },
	{ id: 'admin', x: 20, y: 260, w: 180, h: 60, t: 'Admin laptop', s: 'mldsa44-ed25519 keys', ext: true, sel: 'ssh' },
	{ id: 'vpnpeer', x: 20, y: 360, w: 180, h: 60, t: 'Tailnet devices', s: 'Tailscale 1.106+', ext: true, sel: 'vpn' },
	{ id: 'edge', x: 1000, y: 20, w: 180, h: 100, t: 'Cloudflare edge', s: 'Access + Tunnel', tag: 'JWT RS256', ext: true, sel: 'browser' },
	{ id: 'cfapi', x: 1000, y: 200, w: 180, h: 64, t: 'Cloudflare API', s: '+ Access JWKS', ext: true, sel: 'cfapi' },
	{ id: 'mirror', x: 1000, y: 330, w: 180, h: 90, t: 'Stock Arch mirrors', s: 'hybrid handshake only', ext: true, sel: 'mirror' },
	{ id: 'rel', x: 1000, y: 470, w: 180, h: 90, t: 'Release keys', s: 'ISO, tools, app sums', ext: true, sel: 'release' },
	{ id: 'ctr', x: 280, y: 150, w: 130, h: 60, t: 'Containers', s: 'tenant projects', sel: 'incus' },
	{ id: 'incus', x: 450, y: 150, w: 130, h: 60, t: 'Incus', s: '127.0.0.1:8443', tag: 'ECDSA certs', sel: 'incus' },
	{ id: 'lxcui', x: 620, y: 150, w: 130, h: 60, t: 'lxc-ui', s: 'user lxcui', sel: 'jwks' },
	{ id: 'cfd', x: 790, y: 150, w: 130, h: 60, t: 'cloudflared', s: 'QUIC, PQ strict', sel: 'tunnel' },
	{ id: 'sshd', x: 280, y: 260, w: 130, h: 60, t: 'sshd 10.6p2', s: 'PQ kex + PQ keys', sel: 'ssh' },
	{ id: 'nft', x: 450, y: 260, w: 130, h: 60, t: 'nftables', s: 'drop inbound', sel: 'socket' },
	{ id: 'fb', x: 620, y: 260, w: 130, h: 60, t: 'First boot', s: 'one-time unit', temp: true, sel: 'token' },
	{ id: 'uictl', x: 790, y: 260, w: 130, h: 60, t: 'lxc-uictl', s: 'edge, verify', sel: 'cfapi' },
	{ id: 'vpn', x: 280, y: 360, w: 130, h: 60, t: 'tailscaled', s: 'ML-KEM-768 hybrid', tag: 'control X25519', sel: 'vpn' },
	{ id: 'esh', x: 450, y: 360, w: 130, h: 60, t: 'initramfs sshd', s: 'PQ unlock, no TPM', temp: true, sel: 'unlock' },
	{ id: 'tok', x: 620, y: 360, w: 130, h: 60, t: 'CF token', s: 'sealed, deleted', temp: true, sel: 'token' },
	{ id: 'pac', x: 790, y: 360, w: 130, h: 60, t: 'pacman', s: 'hybrid TLS only', tag: 'GnuPG', sel: 'mirror' },
	{ id: 'kern', x: 280, y: 486, w: 640, h: 50, t: 'linux-lxcui', s: 'AppArmor · cgroup v2 · lockdown · ML-DSA-87 signed modules', sel: 'kernel' },
	{ id: 'sb', x: 280, y: 552, w: 204, h: 68, t: 'UEFI Secure Boot', s: 'on: owner keys; off: warn', tag: 'RSA-2048', sel: 'boot' },
	{ id: 'uki', x: 498, y: 552, w: 204, h: 68, t: 'systemd-boot + UKI', s: 'signed, measured PCR 11', sel: 'boot' },
	{ id: 'luks', x: 716, y: 552, w: 204, h: 68, t: 'LUKS2 unlock', s: 'TPM2, or PQ SSH if none', tag: 'TPM RSA/ECC', sel: 'unlock' },
];

export interface Wire {
	id: string;
	k: 'enf' | 'cf' | 'part' | 'loc';
	d: string;
	bi?: boolean;
	nohit?: boolean;
	label?: [number, number, string];
}

export const wires: Wire[] = [
	{ id: 'browser', k: 'cf', d: 'M200,50 H1000', label: [600, 40, 'X25519MLKEM768 when the browser offers it'] },
	{ id: 'tunnel', k: 'enf', d: 'M1000,100 H962 V180 H920', bi: true },
	{ id: 'socket', k: 'loc', d: 'M790,180 H750' },
	{ id: 'incus', k: 'enf', d: 'M620,180 H580', bi: true },
	{ id: 'incus', k: 'loc', d: 'M450,180 H410', nohit: true },
	{ id: 'jwks', k: 'enf', d: 'M685,210 V232 H1000' },
	{ id: 'cfapi', k: 'enf', d: 'M920,290 H975 V252 H1000' },
	{ id: 'ssh', k: 'enf', d: 'M200,290 H280', bi: true },
	{ id: 'vpn', k: 'part', d: 'M200,390 H280', bi: true },
	{ id: 'mirror', k: 'enf', d: 'M920,390 H1000' },
	{ id: 'token', k: 'loc', d: 'M685,360 V320' },
	{ id: 'token', k: 'loc', d: 'M750,290 H790', nohit: true },
	{ id: 'boot', k: 'loc', d: 'M484,586 H498', nohit: true },
	{ id: 'boot', k: 'loc', d: 'M702,586 H716', nohit: true },
];

export interface Item {
	t: string;
	st: Status;
	/** Key exchange on this path, one line. */
	kx: string;
	sigk: SigKind;
	/** Label for a post-quantum signature. */
	sigl?: string;
	sum: string;
	cfg: string;
	sig: string;
	chk: string;
	/** Package in the distro repo, or a note on who owns the rule. */
	src?: string;
}

export const items: Record<string, Item> = {
	tunnel: {
		t: 'Cloudflare edge to cloudflared',
		st: 'enf',
		kx: 'PQ hybrid over QUIC, strict',
		sigk: 'cl',
		sum: 'Outbound QUIC to UDP 7844. With post-quantum on, the tunnel may only agree keys with PQ hybrids, and protocol: quic stops the silent fallback to HTTP/2, where PQ is not offered.',
		cfg: '# /etc/cloudflared/config.yml (written by lxc-uictl)\nprotocol: quic\npost-quantum: true',
		sig: 'Tunnel certificates are classical; there is nothing to choose yet.',
		chk: 'Validate tests outbound UDP 7844 and stops the install if it is blocked. The PQC checks confirm the connections registered over QUIC.',
		src: 'internal/netcheck',
	},
	browser: {
		t: 'Tenant browser to Cloudflare edge',
		st: 'cf',
		kx: 'Hybrid if the browser offers it',
		sigk: 'cl',
		sum: 'Cloudflare negotiates X25519MLKEM768 with any browser that offers it. It cannot refuse classical browsers today, so this leg is outside what the system can enforce.',
		cfg: '# no setting exists on the host:\n# this leg ends at Cloudflare, not at the machine',
		sig: 'Edge certificates are classical. Access signs the login token with RS256, which only Cloudflare can change.',
		chk: 'Mitigation: short Access sessions, and the token only ever travels inside TLS that is hybrid on the host side.',
	},
	jwks: {
		t: 'lxc-ui to the Access signing keys',
		st: 'enf',
		kx: 'Hybrid only, TLS 1.3',
		sigk: 'cl',
		sum: 'lxc-ui fetches Cloudflare Access signing keys to check the token on every request. Go ignores openssl.cnf, so the pin lives in LXC UI’s own code.',
		cfg: '// lxc-ui, internal/identity/jwks.go\nMinVersion:       tls.VersionTLS13,\nCurvePreferences: []tls.CurveID{\n  tls.X25519MLKEM768,\n  tls.SecP384r1MLKEM1024,\n},',
		sig: 'The keys it fetches verify RS256 tokens: classical, and Cloudflare’s to change.',
		chk: 'A test against a server limited to X25519 must fail.',
		src: 'lxc-ui v0.3.0 or newer',
	},
	incus: {
		t: 'lxc-ui to the Incus API',
		st: 'enf',
		kx: 'Hybrid only, loopback',
		sigk: 'cl',
		sum: 'TLS 1.3 on 127.0.0.1:8443 with a pinned server certificate. lxc-ui offers hybrids only, so every session is hybrid. It needs Incus 7.0 or newer: 6.0 builds cannot negotiate ML-KEM.',
		cfg: '// lxc-ui, internal/incus/api.go\nMinVersion:       tls.VersionTLS13,\nCurvePreferences: []tls.CurveID{\n  tls.X25519MLKEM768,\n  tls.SecP384r1MLKEM1024,\n},',
		sig: 'Tenant client certificates are ECDSA P-384. They never leave the host and the socket is loopback only, so there is nothing to record.',
		chk: 'Covered by LXC UI’s own tests and its 19 checks.',
		src: 'lxc-ui v0.3.0 or newer',
	},
	ssh: {
		t: 'Admin laptop to sshd',
		st: 'enf',
		kx: 'mlkem768x25519, sntrup761x25519 only',
		sigk: 'pq',
		sigl: 'ML-DSA-44 + Ed25519',
		sum: 'OpenSSH 10.6p2 or newer, with its settings checked after every update. Key exchange is PQ hybrid only, and host keys, admin keys and SSH CAs are ssh-mldsa44-ed25519. RSA, ECDSA and plain Ed25519 are refused.',
		cfg: '# /etc/ssh/sshd_config.d/10-pqc.conf\nKexAlgorithms mlkem768x25519-sha256,sntrup761x25519-sha512\nHostKeyAlgorithms ssh-mldsa44-ed25519\nPubkeyAcceptedAlgorithms ssh-mldsa44-ed25519\nCASignatureAlgorithms ssh-mldsa44-ed25519\nHostKey /etc/ssh/ssh_host_mldsa44-ed25519_key',
		sig: 'Post-quantum hybrid signatures for host keys, admin keys and CAs. ML-DSA-44 is the only PQ size OpenSSH offers; the Ed25519 half stays as a backstop. Admin laptops need OpenSSH 10.6 or newer.',
		chk: 'A client offering only curve25519-sha256, or only an ssh-ed25519 host key, is refused. Only the mldsa44-ed25519 host key exists.',
		src: 'internal/sysconf',
	},
	unlock: {
		t: 'Disk unlock: TPM2, or PQ early-boot SSH',
		st: 'enf',
		kx: 'mlkem768x25519 on the SSH path',
		sigk: 'pq',
		sigl: 'ML-DSA-44 + Ed25519',
		sum: 'A TPM is used when present, never assumed. Without one, the LUKS passphrase is typed at the console or over SSH from the initramfs, which runs OpenSSH 10.6p2 with the same PQ-only settings as the main sshd.',
		cfg: '# TPM found\nsystemd-cryptenroll --tpm2-device=auto --tpm2-pcrs=7 \\\n  --tpm2-public-key=pcr11.pem\n\n# no TPM: initramfs sshd\nKexAlgorithms mlkem768x25519-sha256,sntrup761x25519-sha512\nHostKeyAlgorithms ssh-mldsa44-ed25519\nPubkeyAcceptedAlgorithms ssh-mldsa44-ed25519',
		sig: 'TPM sealing is RSA or ECC: classical, and a local attack only. The SSH path is post-quantum hybrid. Disk data is AES-256-XTS with argon2id, which needs no PQ change.',
		chk: 'Validate detects the TPM and picks the path. The initramfs has its own host key, separate from the main one, because it sits on the unencrypted boot partition.',
		src: 'internal/boot',
	},
	mirror: {
		t: 'pacman to stock Arch mirrors',
		st: 'enf',
		kx: 'Hybrid only, TLS 1.3',
		sigk: 'cl',
		sum: 'There is no project mirror. pacman goes through libcurl and OpenSSL, so the hybrid-only policy makes any classical mirror fail closed. A probe at install, and weekly after, keeps only mirrors that complete an X25519MLKEM768 handshake and are in sync.',
		cfg: '# /etc/ssl/openssl.cnf (PQC policy)\nMinProtocol = TLSv1.3\nGroups = *X25519MLKEM768:SecP384r1MLKEM1024:SecP256r1MLKEM768\n\n# /etc/pacman.d/mirrorlist: written by the probe\nServer = https://fastly.mirror.pkgbuild.com/$repo/os/$arch\n# never: geo.mirror.pkgbuild.com (X25519 only)',
		sig: 'Arch package signatures are GnuPG: classical, verified with SigLevel = Required. Listed below as a gap.',
		chk: 'Validate stops the install if no mirror passes the hybrid handshake.',
		src: 'internal/mirrors',
	},
	cfapi: {
		t: 'lxc-uictl to the Cloudflare API',
		st: 'enf',
		kx: 'Hybrid only, TLS 1.3',
		sigk: 'cl',
		sum: 'The one-time Cloudflare token travels here at first boot, to create the tunnel, the Access application and the DNS record. Like every TLS client in LXC UI, this one accepts only hybrid ML-KEM groups.',
		cfg: '// lxc-ui: the same pin as the Incus and Access clients\nMinVersion:       tls.VersionTLS13,\nCurvePreferences: []tls.CurveID{\n  tls.X25519MLKEM768,\n  tls.SecP384r1MLKEM1024,\n},',
		sig: 'Cloudflare API certificates are classical.',
		chk: 'Validate probes the token over the same hybrid TLS before any disk is touched, and never prints or logs it.',
		src: 'internal/cloudflare',
	},
	vpn: {
		t: 'Tailnet devices to the host',
		st: 'part',
		kx: 'ML-KEM-768 hybrid when both peers are 1.106+',
		sigk: 'cl',
		sum: 'Tailscale is the only VPN. Two devices that both run 1.106 or newer add an ML-KEM-768 exchange to WireGuard’s handshake. If either side is older the pair falls back to classical WireGuard, and Tailscale has no setting to refuse that.',
		cfg: '# host: Tailscale 1.106 or newer\ntailscale up --auth-key=<sealed credential> \\\n  --ssh=false --webclient=false\n\n# tailnet policy, in your Tailscale admin console:\n"postures": {"posture:pq": ["node:tsVersion >= \'1.106\'"]}',
		sig: 'The control plane uses classical X25519, and Tailnet Lock signs with Ed25519. SSH inside the tailnet is still PQ end to end, because sshd only speaks ML-KEM hybrids and ssh-mldsa44-ed25519 keys.',
		chk: 'LXC UI’s verify fails the host if Tailscale is older than 1.106, or if Tailscale SSH, the web client, Serve or Funnel is on. Refusing older peers is a posture rule in your tailnet, not on the host.',
		src: 'internal/firstboot',
	},
	boot: {
		t: 'Boot chain',
		st: 'gap',
		kx: 'Not applicable',
		sigk: 'cl',
		sum: 'Secure Boot can be on or off. With a TPM, the installer enrolls the machine owner’s keys plus the option ROM hashes from the TPM event log, so no Microsoft key is trusted. Without a TPM, Microsoft’s keys are kept so signed firmware still loads. There is no shim.',
		cfg: '# Secure Boot on (firmware in setup mode)\nsbctl create-keys && sbctl enroll-keys\nsbctl sign /efi/EFI/Linux/lxcui.efi\n# Secure Boot off: a warning at install\n# and in lxc-uictl status',
		sig: 'Classical by firmware design: UEFI only verifies RSA-2048. Signed modules and kernel lockdown hold either way.',
		chk: 'sbctl status and bootctl status.',
		src: 'internal/boot',
	},
	kernel: {
		t: 'Kernel and modules',
		st: 'enf',
		kx: 'Not applicable',
		sigk: 'pq',
		sigl: 'ML-DSA-87',
		sum: 'linux-lxcui is built in CI from Arch’s exact linux release. Every module is signed with ML-DSA-87, using a key made for that build and thrown away, and the kernel refuses unsigned modules. AppArmor is switched on from the command line, which Arch leaves off.',
		cfg: 'CONFIG_MODULE_SIG_KEY_TYPE_MLDSA_87=y\nCONFIG_MODULE_SIG_FORCE=y\nCONFIG_MODULE_SIG_ALL=y\n# kernel command line\nlsm=landlock,lockdown,yama,integrity,apparmor,bpf',
		sig: 'Post-quantum: the one place the running system itself verifies PQ signatures on code.',
		chk: 'Loading an unsigned module is refused. The installer and updater check the build’s two signatures and refuse an older build.',
		src: 'internal/kernel',
	},
	token: {
		t: 'The one-time Cloudflare token',
		st: 'loc',
		kx: 'Carried over hybrid TLS only',
		sigk: 'na',
		sum: 'Read from the answers into memory, sealed as an encrypted systemd credential inside the encrypted disk, used once by the first-boot unit, then deleted. The Tailscale auth key takes the same route.',
		cfg: '# first-boot unit\nLoadCredentialEncrypted=cf-token:/etc/credstore.encrypted/cf-token\nLoadCredentialEncrypted=ts-authkey:/etc/credstore.encrypted/ts-authkey',
		sig: 'Never on disk in the clear, never kept after first boot. Revoke it in Cloudflare afterwards.',
		chk: 'The answers file on the stick is blanked once both secrets are sealed. Cloud provider metadata cannot be wiped from inside the machine.',
		src: 'internal/firstboot',
	},
	release: {
		t: 'Release signing',
		st: 'enf',
		kx: 'Not applicable',
		sigk: 'pq',
		sigl: 'SLH-DSA, ML-DSA-87',
		sum: 'An offline SLH-DSA-SHA2-256s + Ed25519 root signs only the release keyring. The keyring lists the ML-DSA-87 + Ed25519 release key, which signs the SHA256SUMS of the ISO, every kernel build, the distro tools and every LXC UI release, each with a release line so an older signed file cannot be swapped in.',
		cfg: 'SLH-DSA-SHA2-256s + Ed25519 root (offline)\n  └ KEYRING, both signatures\n      └ ML-DSA-87 + Ed25519 release key\n          └ SHA256SUMS: ISO and distro tools\n          └ SHA256SUMS: each linux-lxcui build\n          └ SHA256SUMS: each LXC UI release',
		sig: 'Post-quantum, with our own keys. The installer and updater require both signatures on everything they fetch.',
		chk: 'The machine checks the keyring with OpenSSL every day. A lower serial, or changed content under the same serial, is refused.',
		src: 'internal/release',
	},
	socket: {
		t: 'cloudflared to lxc-ui, and the firewall',
		st: 'loc',
		kx: 'Local socket, none needed',
		sigk: 'na',
		sum: 'Plain HTTP on a local unix socket, mode 0660. No network crypto is involved. The nftables table drops all inbound traffic except SSH, so the tunnel is the only way in.',
		cfg: '/run/lxc-ui/http.sock     # socket-activated\n/etc/lxc-ui/firewall.nft  # loaded before the network',
		sig: 'Not applicable.',
		chk: 'LXC UI’s 19 checks: no listener beyond loopback except sshd.',
		src: 'lxc-ui',
	},
};

/** The order of the table and of the schematic’s tour. */
export const order = ['tunnel', 'browser', 'jwks', 'incus', 'ssh', 'unlock', 'mirror', 'cfapi', 'vpn', 'boot', 'kernel', 'token', 'release', 'socket'];

export interface Gap {
	t: string;
	why: string;
	mit: string;
	when: string;
	/** Who alone can close it, when that is not us. */
	only?: 'Cloudflare' | 'Tailscale';
}

export const gaps: Gap[] = [
	{ t: 'Cloudflare Access tokens are RS256', why: 'Cloudflare signs Access login tokens with RSA only, and lxc-ui must accept them.', mit: 'Short sessions. The token only travels inside hybrid TLS.', when: 'Cloudflare offers an ML-DSA token algorithm.', only: 'Cloudflare' },
	{ t: 'Classical browsers can reach Access', why: 'Cloudflare logs the negotiated group but has no rule to refuse classical clients.', mit: 'Tell tenants to use a current browser: all current ones offer X25519MLKEM768.', when: 'Cloudflare adds a rule on the key exchange group.', only: 'Cloudflare' },
	{ t: 'Secure Boot verifies RSA', why: 'UEFI firmware checks RSA-2048. PQC is only proposed for the next UEFI specification.', mit: 'Owner keys when on, a warning when off. Measured boot, ML-DSA-87 modules and lockdown either way.', when: 'Firmware ships ML-DSA support.' },
	{ t: 'TPM 2.0 is RSA and ECC only', why: 'No post-quantum TPM ships in hardware, and not every machine has a TPM.', mit: 'Only an attacker on the TPM bus at boot is exposed. Machines without a TPM unlock over PQ early-boot SSH.', when: 'A post-quantum TPM specification ships.' },
	{ t: 'Arch package signatures', why: 'pacman verifies packages with GnuPG, which has no PQ signatures.', mit: 'Hybrid TLS to every mirror, and only mirrors that pass it.', when: 'pacman gains a PQC signature backend.' },
	{ t: 'Browser certificates', why: 'No public CA issues ML-DSA certificates.', mit: 'Key exchange at the edge is already hybrid, so recorded traffic stays protected.', when: 'Cloudflare ships PQ edge certificates.' },
	{ t: 'Tenant certificates are ECDSA P-384', why: 'ML-DSA client certificates in Incus are untested.', mit: 'They never leave the host, and Incus listens on loopback only.', when: 'Incus accepts ML-DSA certificates.' },
	{ t: 'Third-party HTTPS without ML-KEM', why: 'github.com, api.github.com, archlinux.org and cloudflared’s update server offered no ML-KEM group when measured.', mit: 'Nothing on the host needs them: releases come from GitHub Pages, keyrings come through the mirrors, and cloudflared’s self-update is off.', when: 'Each endpoint measures hybrid.' },
	{ t: 'Container images download over plain HTTP', why: 'Incus fetches image files over HTTP first and tries HTTPS only if that fails. The mirror that images.linuxcontainers.org sent the downloads to offered no ML-KEM group when measured.', mit: 'The files are public. Incus checks each one against the SHA-256 in the image index, which it fetches from images.linuxcontainers.org over hybrid ML-KEM, and refuses a file that does not match. An observer learns only which image was pulled.', when: 'Incus downloads images over HTTPS and the image mirrors measure hybrid.' },
	{ t: 'Tailscale’s control plane is X25519', why: 'Traffic between a device and Tailscale’s coordination server uses classical X25519.', mit: 'It carries keys and policy, not your traffic. SSH over the tailnet is PQ end to end anyway.', when: 'Tailscale ships PQ for the control plane.', only: 'Tailscale' },
	{ t: 'Older Tailscale peers fall back', why: 'A pair where either side runs a version before 1.106 uses plain WireGuard, and no setting refuses it.', mit: 'The host stays at 1.106 or newer. A posture rule in your tailnet keeps older devices away from it.', when: 'Tailscale adds a require-PQ option.', only: 'Tailscale' },
];
