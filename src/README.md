# Source and development guide (`src`)

How to build, install, run and troubleshoot tuto-record, and where the code lives. For what the app does and how to use it, see the [project README](../README.md).

## Where things are

| Folder                           | What it is                                                                                                                                  |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| [`main`](main/README.md)         | The main process: permissions, click hook, capture, Projects, Groups and Tutorials on disk, preview images, windows, recorder state machine |
| [`renderer`](renderer/README.md) | The user interface of the main window and the Settings window, one folder per part of the UI                                                |
| [`preload`](preload/README.md)   | The bridge that exposes `window.api` to the renderer                                                                                        |
| [`shared`](shared/README.md)     | The IPC contract (channels and types), paths, and the name and image rules, used by all three                                               |

The app icons and signing resources are in [`../build`](../build/README.md) and [`../resources`](../resources/README.md). The release workflow is in [`../.github`](../.github/README.md). Unit tests are in `tests/` at the project root; each folder's README says which test covers which module. Each README documents its own folder only; the rule is in [CLAUDE.md](../CLAUDE.md).

## Setup

Use Node 22 (the LTS the release workflow builds with) and npm.

### macOS

```bash
npm install
```

On an Apple Silicon Mac whose Node runs as x64 (Rosetta; check with `node -p process.arch`), `npm install` fetches x64 binaries. Add the arm64 ones once:

```bash
npm install --no-save --os=darwin --cpu=arm64 sharp koffi
```

```bash
npm_config_arch=arm64 npx install-electron
```

Using an arm64 Node avoids both steps.

### Windows

Use PowerShell or Command Prompt on Windows itself, **not WSL**: a Windows package must be built with a Windows Node, so that npm installs the Windows binaries (`sharp`, `uiohook-napi`).

```powershell
npm ci
```

```powershell
npm run dev
```

The Windows package is also built by GitHub Actions (see [`.github`](../.github/README.md)), so you do not need a Windows machine to get one.

## Scripts

| Command                | What it does                           |
| ---------------------- | -------------------------------------- |
| `npm run dev`          | Start in development mode              |
| `npm run build:unpack` | Build `dist/mac-arm64/tuto-record.app` |
| `npm run build:mac`    | Build the `.app` and a `.dmg`          |
| `npm run build:win`    | Build the portable `.exe` (x64)        |
| `npm run typecheck`    | Type-check main, preload and renderer  |
| `npm run lint`         | ESLint and Prettier                    |
| `npm test`             | Unit tests (Vitest)                    |

## Run

Run the packaged app. It appears as **tuto-record** in System Settings → Privacy & Security:

```bash
open dist/mac-arm64/tuto-record.app
```

After changing code, rebuild it first:

```bash
npm run build:unpack
```

Dev mode is quicker for editing, but it is not the real app: it runs the stock **Electron** app (bundle ID `com.github.Electron`), never tuto-record's permissions, and macOS attributes its permissions to whatever launched it. If your terminal or IDE already has Accessibility and Screen Recording, the dev app inherits them, shows no prompts and may not appear in the lists at all. Its window is titled **Tuto-Record (Development)** so you can tell it apart from the installed app. Test permissions with the packaged app.

```bash
npm run dev
```

## Build and install

`npm run build:mac` builds the app and a disk image, both Apple Silicon only:

```bash
npm run build:mac
```

Open `dist/tuto-record-0.3.2.dmg` and drag **tuto-record** into **Applications**. The app is ad-hoc signed (by `build/adhocSign.cjs`), not notarized, so macOS blocks the first launch of a copy that was downloaded or sent to you. On macOS 15 (Sequoia) and later, open it once and then press **Open Anyway** under System Settings → Privacy & Security (right-click → **Open** no longer works there); on macOS 14 and earlier, right-click the app and choose **Open**. A copy you built yourself is not quarantined and opens normally.

`npm run build:win` builds `dist/tuto-record-<version>.exe`, a portable app for Windows 10 and 11 (x64): one file you run, with nothing to install (an installer is planned for a later version). It is not signed, so Windows SmartScreen warns on the first run (**More info** → **Run anyway**). Build it on Windows, or let [GitHub Actions](../.github/README.md) do it.

**What goes into the app.** `files` in [`electron-builder.yml`](../electron-builder.yml) is an allow-list: `out/**`, `resources/**` and `package.json`, plus the production `node_modules` that electron-builder adds itself, minus the binaries of the other platform. Anything else in the project folder stays out, including local folders such as test recordings with screenshots. If the app needs a new file at runtime, add it to the list; do not replace the list with exclusions.

**The list is under `mac:` and `win:`, not at the top.** A platform's `files` replaces a top-level `files` (only the `node_modules` patterns of the two are merged), so a top-level allow-list would stop applying without an error, and the whole project folder would be packed. So each platform holds the whole list: keep the allow-list part identical in both. Each platform also excludes the other's native binaries (`sharp`, `koffi`, `uiohook-napi`); Windows leaves out `koffi` entirely, because only the macOS code calls it.

Check the result before publishing:

```bash
npx asar list dist/mac-arm64/tuto-record.app/Contents/Resources/app.asar | grep -v '^/node_modules'
```

```powershell
npx asar list dist\win-unpacked\resources\app.asar | Select-String -NotMatch '^[\\/]node_modules'
```

Only `out`, `resources` and `package.json` should appear. The only `.node` file next to the app should be `uiohook-napi/prebuilds/darwin-arm64` on macOS and `win32-x64` on Windows (and `sharp`'s own binaries).

The `.app` is about 290 MB and the `.dmg` about 116 MB. Most of it is Electron itself (the Chromium framework alone is about 250 MB), which any Electron app carries. The build keeps only the English language files and excludes the binaries for other platforms and for Intel Macs.

### Publish a release

Releases are how people get the app: a GitHub Release tagged `v<version>` on `main`, with the macOS `.dmg` and the Windows `.exe` attached, built from the same commit by the [release workflow](../.github/README.md). After the version bump is merged:

1. Tag and push: `git switch main && git pull && git tag v0.4.0 && git push origin v0.4.0`.
2. Wait for the workflow (Actions tab → Release). It builds both packages and drafts the Release with both files and their checksums. It refuses a tag that does not match `package.json`.
3. Open the draft, replace the `TODO`s with the notes below, and publish it.

There is one version number for every platform (see [CLAUDE.md](../CLAUDE.md#versions-and-releases)), so the notes say what changed on each platform, in its own section:

```md
## macOS

- Fixed … (or: No changes. You don't need to update.)

## Windows

- Fixed … (or: No changes. You don't need to update.)

## Install

(the install steps from the project README, including Open Anyway on macOS 15)

## Checksums

(the workflow fills in the SHA-256 of each file)
```

## Troubleshooting

**tuto-record is missing from a permission list, or a prompt never appears.** Reset the app's permissions and launch it again:

```bash
tccutil reset Accessibility com.tuto-record.app
```

```bash
tccutil reset ScreenCapture com.tuto-record.app
```

**Permissions look enabled in System Settings but the app says they are missing.** macOS ties permissions to the app's code signature. An ad-hoc signature changes on every build, so the old entry no longer matches. After each rebuild, reset both permissions with the commands above, then launch the app and grant them again.

To avoid that, you can sign with a stable self-signed code-signing certificate instead: create one in your login keychain, set `identity: <its name>` in `electron-builder.yml` and remove the `afterPack` line, and click **Always Allow** when `codesign` asks to use its private key (clicking **Allow** makes it ask again for every file).

**Debug logging.** Launch through `open` so macOS attributes permissions to the app, not your shell:

```bash
open -n --env TUTO_DEBUG=1 --stdout /tmp/tuto.log --stderr /tmp/tuto.log dist/mac-arm64/tuto-record.app
```

## Editor setup

[VS Code](https://code.visualstudio.com/) with the [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) and [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) extensions.
