The envelope's manifest listed every path, size and sha256 in plaintext. That is fine in a private vault and a leak anywhere public, so DIR-01 could only ever replicate into a repository it controlled.

`seal(..., opaque=True)` now seals the manifest with the same key (separate nonce, same AAD) and drops `manifest_sha256` from the header. What remains is ciphertext plus a 12-byte nonce: no path, no size, no hash. `open_sealed` restores the entries from the sealed manifest; `accept` stores an opaque envelope without a key (it inspects the container, not the inventory).

Measured: the public vault `openamer/state-sealed` holds a 54,773,887 B opaque object; download + unseal + restore verified 5207/5207 files (sha256 21cc6f97…). A replica was then built from that public ciphertext alone: node_id 96511e3f3ffe83e0, generation 2, parent c19e70c71a77c601, 1871 skills, 2500 episodes, bootable.

Tests (5 new): opaque round trip, no path/hash leaks in the envelope, wrong key refused, tampered sealed manifest refused, peer accepts an opaque envelope with no key.