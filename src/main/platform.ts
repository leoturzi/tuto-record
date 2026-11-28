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
