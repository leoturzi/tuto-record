import { BrowserWindow, Menu, type WebContents } from 'electron'
import type { CreateAction, RowAction } from '../shared/ipc'
import { IS_MAC, IS_WINDOWS, PLATFORM_LABELS } from './platform'

/**
 * The application menu, with **Settings…** (⌘, on macOS, Ctrl+, on Windows). Both platforms keep
 * the standard Edit menu, so copy, paste, select all and undo work in text fields.
 */
export function installMenu(openSettings: () => void): void {
  const settings = { label: 'Settings…', accelerator: 'CommandOrControl+,', click: openSettings }
  let template: Electron.MenuItemConstructorOptions[] = []

  if (IS_MAC) {
    // macOS: apps have an app menu (About, Settings…, Hide, Quit), and ⌘C, ⌘V, ⌘A and ⌘Z in
    // text fields only work through the Edit menu's roles.
    template = [
      {
        role: 'appMenu',
        submenu: [
          { role: 'about' },
          { type: 'separator' },
          settings,
          { type: 'separator' },
          { role: 'services' },
          { type: 'separator' },
          { role: 'hide' },
          { role: 'hideOthers' },
          { role: 'unhide' },
          { type: 'separator' },
          { role: 'quit' }
        ]
      },
      { role: 'editMenu' },
      { role: 'windowMenu' }
    ]
  }
  if (IS_WINDOWS) {
    // Windows: there is no app menu, and the `appMenu`, `services` and `hide` roles exist only
    // on macOS, so Settings… and Quit go in a File menu. The menu bar stays hidden until Alt is
    // pressed (`autoHideMenuBar` in windows.ts).
    template = [
      { label: 'File', submenu: [settings, { type: 'separator' }, { role: 'quit' }] },
      { role: 'editMenu' }
    ]
  }
  Menu.setApplicationMenu(Menu.buildFromTemplate(template))
}

/** One choice in a popup menu; `null` draws a separator. */
type Choice<T> = { label: string; value: T } | null

/**
 * Pops up a native menu at a point in the sender's window. Resolves to the chosen value, or null
 * when the menu closes without a choice.
 */
function popup<T>(
  sender: WebContents,
  x: number,
  y: number,
  choices: Choice<T>[]
): Promise<T | null> {
  return new Promise((resolve) => {
    let choice: T | null = null
    const menu = Menu.buildFromTemplate(
      choices.map((c) =>
        c === null
          ? { type: 'separator' as const }
          : { label: c.label, click: () => (choice = c.value) }
      )
    )
    const window = BrowserWindow.fromWebContents(sender) ?? undefined
    menu.popup({
      window,
      x: Math.round(x),
      y: Math.round(y),
      // The item's click runs before the menu reports that it closed.
      callback: () => resolve(choice)
    })
  })
}

/** The ⋯ menu of a sidebar row: Rename, Move to Trash (Recycle Bin on Windows). */
export function showRowActions(
  sender: WebContents,
  x: number,
  y: number
): Promise<RowAction | null> {
  return popup<RowAction>(sender, x, y, [
    { label: 'Rename', value: 'rename' },
    null,
    { label: `Move to ${PLATFORM_LABELS.trashName}`, value: 'trash' }
  ])
}

/** The + menu of a Project or Group row: New Tutorial, New Group. */
export function showCreateActions(
  sender: WebContents,
  x: number,
  y: number
): Promise<CreateAction | null> {
  return popup<CreateAction>(sender, x, y, [
    { label: 'New Tutorial', value: 'tutorial' },
    { label: 'New Group', value: 'group' }
  ])
}
