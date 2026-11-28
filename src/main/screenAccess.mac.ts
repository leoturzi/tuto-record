// macOS only: calls CoreGraphics to show the Screen Recording prompt.

const CORE_GRAPHICS = '/System/Library/Frameworks/CoreGraphics.framework/CoreGraphics'

/**
 * Calls CoreGraphics' `CGRequestScreenCaptureAccess`, the system call made for this purpose.
 * Electron does not expose it, and `desktopCapturer.getSources` fails without prompting on recent
 * macOS versions. The call shows the Screen Recording prompt (once) and adds the app to the
 * Screen Recording list. Returns true only if access was already granted.
 *
 * `koffi` is loaded here, not when the module loads, so importing this file on Windows (where
 * the app ships without `koffi`) does nothing.
 */
export async function requestScreenCaptureAccess(): Promise<boolean> {
  const { default: koffi } = await import('koffi')
  const lib = koffi.load(CORE_GRAPHICS)
  const request = lib.func('bool CGRequestScreenCaptureAccess()')
  return request() as boolean
}
