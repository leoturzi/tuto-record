import { describe, expect, it } from 'vitest'
import { buildRecorderView } from '../src/renderer/src/recorder-bar/recorderView'
import { labelsFor } from '../src/main/platform'
import type { RecorderStatus } from '../src/shared/ipc'

const idle: RecorderStatus = { phase: 'idle', count: 0, error: null, shortcutOk: true }

// The labels only change the shortcut warning; the rest of the view is the same on both.
const mac = labelsFor('mac')

describe('buildRecorderView', () => {
  it('offers Start in the middle of an empty Tutorial, enabled only when ready', () => {
    expect(buildRecorderView(idle, true, 'empty', mac).primary).toEqual({
      action: 'start',
      label: 'Start recording',
      enabled: true,
      placement: 'empty-state'
    })
    expect(buildRecorderView(idle, false, 'empty', mac).primary?.enabled).toBe(false)
  })

  it('offers Record again in the header once the Tutorial has images', () => {
    expect(buildRecorderView(idle, true, 'has-images', mac).primary).toEqual({
      action: 'record-again',
      label: 'Record again',
      enabled: true,
      placement: 'header'
    })
  })

  it('offers nothing without a selected Tutorial', () => {
    expect(buildRecorderView(idle, false, 'none', mac).primary).toBeNull()
  })

  it('disables the button while starting, where it was', () => {
    const empty = buildRecorderView({ ...idle, phase: 'starting' }, true, 'empty', mac).primary
    expect(empty).toMatchObject({ enabled: false, placement: 'empty-state' })
    expect(empty?.label).toMatch(/starting/i)
    const full = buildRecorderView({ ...idle, phase: 'starting' }, true, 'has-images', mac).primary
    expect(full).toMatchObject({ action: 'record-again', enabled: false, placement: 'header' })
  })

  it('offers Stop while recording and shows the count', () => {
    const view = buildRecorderView({ ...idle, phase: 'recording', count: 3 }, true, 'empty', mac)
    expect(view.primary).toMatchObject({ action: 'stop', label: 'Stop recording', enabled: true })
    expect(view.summary).toMatch(/3 captures/)
  })

  it('uses the singular for one click', () => {
    const view = buildRecorderView({ ...idle, phase: 'recording', count: 1 }, true, 'empty', mac)
    expect(view.summary).toMatch(/1 capture /)
  })

  it('summarises the last Recording once stopped', () => {
    expect(buildRecorderView({ ...idle, count: 5 }, true, 'has-images', mac).summary).toBe(
      'Last recording: 5 captures.'
    )
    expect(buildRecorderView(idle, true, 'empty', mac).summary).toBeNull()
  })

  it('shows an error instead of a summary', () => {
    const view = buildRecorderView(
      { ...idle, count: 2, error: 'Disk full' },
      true,
      'has-images',
      mac
    )
    expect(view.error).toBe('Disk full')
    expect(view.summary).toBeNull()
  })

  it.each(['mac', 'windows'] as const)(
    'warns when the shortcut is taken, with the %s shortcut and stop icon',
    (platform) => {
      const labels = labelsFor(platform)
      const warning = buildRecorderView(
        { ...idle, shortcutOk: false },
        true,
        'empty',
        labels
      ).shortcutWarning
      expect(warning).toBe(
        `The shortcut ${labels.stopShortcut} is already used by another app. Stop a Recording by clicking the ${labels.stopIcon}.`
      )
      expect(buildRecorderView(idle, true, 'empty', labels).shortcutWarning).toBeNull()
    }
  )

  it('names the Dock icon on macOS and the tray icon on Windows', () => {
    const view = (platform: 'mac' | 'windows'): string | null =>
      buildRecorderView({ ...idle, shortcutOk: false }, true, 'empty', labelsFor(platform))
        .shortcutWarning
    expect(view('mac')).toMatch(/⌃⌥⌘R.*Dock icon/)
    expect(view('windows')).toMatch(/Ctrl\+Alt\+Shift\+R.*tray icon/)
  })
})
