# GitHub Actions (`.github`)

| File                                             | What it is                                                                            |
| ------------------------------------------------ | ------------------------------------------------------------------------------------- |
| [`workflows/release.yml`](workflows/release.yml) | Builds the macOS and Windows packages from one commit, and drafts the GitHub Release. |

## `release.yml`

| Trigger                                     | What runs                                                                                                                                                                              |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A tag `v*` (for example `v0.4.0`)           | `mac` (`macos-14`, Apple Silicon: `npm ci`, `npm run build:mac`, uploads the `.dmg`), `windows` (`windows-latest`: `npm ci`, `npm run build:win`, uploads the `.exe`), then `release`. |
| A push to a `feat/**` or `claude/**` branch | `windows` only, as an artifact. This is how a branch gets a Windows build to try. No Release.                                                                                          |
| Run workflow, by hand                       | `mac` and `windows`, as artifacts. No Release. (The button only exists once this file is on `main`.)                                                                                   |

- **`release`** runs only for a tag, after both builds. It checks that the tag equals `v` plus the version in `package.json`, writes `SHA256SUMS.txt`, and creates a **draft** Release with both files, the checksums and a notes skeleton (`## macOS`, `## Windows`, `## Install`, `## Checksums`). The notes are written by hand before publishing; see [Publish a release](../src/README.md#publish-a-release).
- **One Node version**, `NODE_VERSION` at the top of the file (22). Keep it in step with Setup in [`src/README.md`](../src/README.md#setup). Actions are pinned to a major version.
- **Permissions:** `contents: read` for everything; only `release` has `contents: write`.
- **Nothing is signed or notarized.** The macOS app is ad-hoc signed by `build/adhocSign.cjs`; the Windows `.exe` is unsigned.
- The workflow cannot be run here, only on GitHub. To check a package it built, download the artifact and follow "What goes into the app" in [`src/README.md`](../src/README.md#build-and-install).
