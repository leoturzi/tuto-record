import { globalShortcut } from 'electron'
import { STOP_SHORTCUT_ACCELERATOR } from './platform'

/**
 * Registers the Stop shortcut, which differs per platform (see `STOP_SHORTCUT_ACCELERATOR`; when idle it only brings the window back; it never starts a
 * Recording). Returns false when another app already owns it.
 */
export function registerStopShortcut(onPress: () => void): boolean {
  return globalShortcut.register(STOP_SHORTCUT_ACCELERATOR, onPress)
}

export function unregisterShortcuts(): void {
  globalShortcut.unregisterAll()
}
