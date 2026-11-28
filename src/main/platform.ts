import type { PlatformLabels } from '../shared/ipc'

/**
 * The only place in the app that reads `process.platform`. Everywhere else, check `IS_MAC` or
 * `IS_WINDOWS` by name, never "not macOS" to mean Windows, and say in a comment what each
 * platform does and why (see "macOS and Windows" in src/main/README.md).
 *
 * The app supports macOS and Windows. On any other platform (for example Linux, only used to run
 * the unit tests) both are false.
 */
export const IS_MAC = process.platform === 'darwin'
export const IS_WINDOWS = process.platform === 'win32'

/**
 * The Stop shortcut, as an Electron accelerator. macOS: Control+Option+Command+R. Windows: there
 * is no Command key and the Windows key is reserved by the system, so Control+Alt+Shift+R. Both
 * combinations are unlikely to clash with another app. (Elsewhere, only unit tests run: macOS's.)
 */
export const STOP_SHORTCUT_ACCELERATOR = IS_WINDOWS
  ? 'Control+Alt+Shift+R'
  : 'Control+Alt+Command+R'

/**
 * The words the UI uses for operating-system things. The platform is an argument so tests can
 * check both sets. macOS: Finder, Trash, the Dock, ⌘. Windows: File Explorer, Recycle Bin, the
 * tray, Ctrl. (`stopShortcut` must name the same keys as `STOP_SHORTCUT_ACCELERATOR`.)
 */
export function labelsFor(platform: 'mac' | 'windows'): PlatformLabels {
  if (platform === 'windows') {
    return {
      showFolder: 'Show in File Explorer',
      trashName: 'Recycle Bin',
      stopIcon: 'tray icon',
      stopShortcut: 'Ctrl+Alt+Shift+R',
      settingsShortcut: 'Ctrl+,'
    }
  }
  return {
    showFolder: 'Open in Finder',
    trashName: 'Trash',
    stopIcon: 'Dock icon',
    stopShortcut: '⌃⌥⌘R',
    settingsShortcut: '⌘,'
  }
}

/** The labels for the platform the app is running on (macOS's elsewhere, like the shortcut). */
export const PLATFORM_LABELS = labelsFor(IS_WINDOWS ? 'windows' : 'mac')
