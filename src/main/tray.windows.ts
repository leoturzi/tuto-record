// Windows only: there is no Dock, so a tray icon shows that a Recording is on and stops it.
import { Tray } from 'electron'
import trayIcon from '../../resources/tray-windows.png?asset'

export interface RecordingTray {
  /** Shows the icon with the Capture count in its tooltip; '' removes the icon. */
  showCount(text: string): void
}

/** The tooltip while recording, for example "tuto-record: Recording, 3 Captures. Click to stop." */
function tooltipFor(count: string): string {
  const n = Number(count)
  return `tuto-record: Recording, ${n} ${n === 1 ? 'Capture' : 'Captures'}. Click to stop.`
}

/**
 * Nothing happens when this module is imported, and the `Tray` is only created by the first
 * `showCount` call, so the file is safe to import on macOS.
 */
export function createRecordingTray(onClick: () => void): RecordingTray {
  let tray: Tray | null = null

  return {
    showCount(text) {
      if (text === '') {
        tray?.destroy()
        tray = null
        return
      }
      if (!tray) {
        tray = new Tray(trayIcon)
        tray.on('click', onClick)
      }
      tray.setToolTip(tooltipFor(text))
    }
  }
}
