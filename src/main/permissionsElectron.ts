import { desktopCapturer, screen, shell, systemPreferences } from 'electron'
import { createPermissionService, type PermissionService } from './permissions'
import { requestScreenCaptureAccess } from './screenAccess.mac'
import { IS_MAC } from './platform'

const debug = (msg: string): void => {
  if (process.env['TUTO_DEBUG'] === '1') console.log(msg)
}

async function probeWithDesktopCapturer(): Promise<void> {
  // Ask for a real-size thumbnail: a token-size one may never read the screen's pixels.
  const { size, scaleFactor } = screen.getPrimaryDisplay()
  await desktopCapturer.getSources({
    types: ['screen'],
    thumbnailSize: {
      width: Math.round(size.width * scaleFactor),
      height: Math.round(size.height * scaleFactor)
    }
  })
}

export function createElectronPermissionService(): PermissionService {
  return createPermissionService({
    // macOS: Accessibility and Screen Recording must be granted, and these calls read and request
    // them. Windows: there is nothing to grant, so the calls are never needed (the answers below
    // only keep the service total).
    required: IS_MAC,
    isAccessibilityTrusted: (prompt) =>
      IS_MAC ? systemPreferences.isTrustedAccessibilityClient(prompt) : true,
    getScreenStatus: () => (IS_MAC ? systemPreferences.getMediaAccessStatus('screen') : 'granted'),
    requestScreenCapture: async () => {
      try {
        debug(`PROBE CGRequestScreenCaptureAccess -> ${await requestScreenCaptureAccess()}`)
      } catch (err) {
        debug(`PROBE CGRequestScreenCaptureAccess failed: ${String(err)}`)
        // Last resort: on older macOS versions this call shows the prompt itself.
        await probeWithDesktopCapturer()
      }
    },
    openExternal: (url) => shell.openExternal(url)
  })
}
