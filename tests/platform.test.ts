import { describe, expect, it } from 'vitest'
import { PLATFORM_LABELS, STOP_SHORTCUT_ACCELERATOR, labelsFor } from '../src/main/platform'
import type { PlatformLabels } from '../src/shared/ipc'

const KEYS: Array<keyof PlatformLabels> = [
  'showFolder',
  'trashName',
  'stopIcon',
  'stopShortcut',
  'settingsShortcut'
]

describe('labelsFor', () => {
  it.each(['mac', 'windows'] as const)('has every label, filled in, for %s', (platform) => {
    const labels = labelsFor(platform)
    expect(Object.keys(labels).sort()).toEqual([...KEYS].sort())
    for (const key of KEYS) expect(labels[key].trim()).not.toBe('')
  })

  it('differs between macOS and Windows in every label', () => {
    const mac = labelsFor('mac')
    const windows = labelsFor('windows')
    for (const key of KEYS) expect(windows[key], key).not.toBe(mac[key])
  })

  it('uses the names of each platform', () => {
    expect(labelsFor('mac')).toEqual({
      showFolder: 'Open in Finder',
      trashName: 'Trash',
      stopIcon: 'Dock icon',
      stopShortcut: '⌃⌥⌘R',
      settingsShortcut: '⌘,'
    })
    expect(labelsFor('windows')).toEqual({
      showFolder: 'Show in File Explorer',
      trashName: 'Recycle Bin',
      stopIcon: 'tray icon',
      stopShortcut: 'Ctrl+Alt+Shift+R',
      settingsShortcut: 'Ctrl+,'
    })
  })

  it('names the same keys as the Stop shortcut that is registered', () => {
    // The tests run where neither platform flag is set, so both sets are checked against the
    // accelerator spelled out for each platform.
    expect(STOP_SHORTCUT_ACCELERATOR).toMatch(/^Control\+Alt\+(Command|Shift)\+R$/)
    expect(labelsFor('mac').stopShortcut).toBe('⌃⌥⌘R')
    expect(labelsFor('windows').stopShortcut).toBe('Ctrl+Alt+Shift+R')
  })
})

describe('PLATFORM_LABELS', () => {
  it('is the set of one of the two platforms', () => {
    expect([labelsFor('mac'), labelsFor('windows')]).toContainEqual(PLATFORM_LABELS)
  })
})
