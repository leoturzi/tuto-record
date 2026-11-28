import { screen } from 'electron'
import { uIOhook, type UiohookMouseEvent } from 'uiohook-napi'
import { inDip, toClick, type ClickEvent, type ClickSource } from './click'
import { IS_WINDOWS } from './platform'

const debug = process.env['TUTO_DEBUG'] === '1'

/**
 * Debug only: logs the hook's position next to the cursor's position in points and next to what
 * `screenToDipPoint` makes of the hook's. On a 150% Windows display, `hook` is 1.5 times `cursor`
 * if the hook reports physical pixels, and `dip` should then equal `cursor`. Captures still use
 * the hook's position as it is until this has been measured on Windows.
 */
function logPosition(click: ClickEvent): void {
  const cursor = screen.getCursorScreenPoint()
  // Windows: `screenToDipPoint` converts physical pixels to points, and it exists only on
  // Windows and Linux. macOS: the hook already reports points, so there is nothing to convert.
  const dip = inDip(click, (p) => (IS_WINDOWS ? screen.screenToDipPoint(p) : p))
  console.log(
    `CLICK hook=${click.x},${click.y} cursor=${cursor.x},${cursor.y} dip=${dip.x},${dip.y}`
  )
}

/** Global mouse hook. Only start it once Accessibility is granted. */
export function createClickListener(): ClickSource {
  let handler: ((event: UiohookMouseEvent) => void) | null = null

  return {
    start(onClick: (click: ClickEvent) => void) {
      if (handler) return
      handler = (event) => {
        const click = toClick(event, Date.now())
        if (!click) return
        if (debug) logPosition(click)
        onClick(click)
      }
      uIOhook.on('mousedown', handler)
      uIOhook.start()
    },
    stop() {
      if (!handler) return
      uIOhook.off('mousedown', handler)
      handler = null
      uIOhook.stop()
    }
  }
}
