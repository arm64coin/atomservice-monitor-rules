# AtomService Monitor release workflow

User requires downloadable, versioned releases for important changes to apps or rules.
Follow RELEASING.md. Preserve existing releases and their assets. Include compatible APK, Scriptable JS, signed rules, installation instructions, manifest, checksums and a restore ZIP when publishing a bundle.
Never publish .signing, .rules-signing, private keys, passwords or user caches. Verify nested archives too. Keep Android APK signing key unchanged for updates. Rules require the existing pinned signing key and a higher revision. Do not modify Focus Class.
