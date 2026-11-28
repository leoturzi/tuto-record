/**
 * Longest name one folder may have, in UTF-8 bytes: APFS (macOS) allows 255 bytes, NTFS
 * (Windows) 255 characters, so 255 bytes fits both.
 */
export const MAX_NAME_BYTES = 255

function utf8Length(text: string): number {
  let bytes = 0
  for (const char of text) {
    const code = char.codePointAt(0)!
    bytes += code < 0x80 ? 1 : code < 0x800 ? 2 : code < 0x10000 ? 3 : 4
  }
  return bytes
}

/**
 * Characters no name may contain. `/` and `:` are not allowed on macOS; Windows also refuses the
 * rest, plus control characters. One rule for both platforms, so a Projects folder synced between
 * a Mac and a PC (Dropbox, OneDrive, a USB drive) never holds a name the other side cannot open.
 */
// eslint-disable-next-line no-control-regex
const FORBIDDEN_CHARACTERS = /[<>:"/\\|?*\u0000-\u001f]/

/**
 * Names Windows reserves for devices, with or without an extension (`con`, `CON.txt`).
 * The superscript digits are reserved too.
 */
const WINDOWS_RESERVED =
  /^(con|prn|aux|nul|com[1-9\u00b9\u00b2\u00b3]|lpt[1-9\u00b9\u00b2\u00b3])$/i

/**
 * Checks the characters of a Project, Group or Tutorial name, without looking at other names.
 * Null when it can be a folder name on macOS and on Windows, otherwise a short message.
 * Only used for new names and renames: folders that already exist are listed whatever their name.
 */
export function checkNameCharacters(name: string): string | null {
  const trimmed = name.trim()
  if (trimmed === '') return 'Enter a name.'
  if (FORBIDDEN_CHARACTERS.test(trimmed)) return `Names can't contain < > : " / \\ | ? or *.`
  if (trimmed.startsWith('.')) return "Names can't start with a dot."
  // Windows silently drops a trailing dot, so the folder would not have the name the user typed.
  if (trimmed.endsWith('.')) return "Names can't end with a dot."
  if (WINDOWS_RESERVED.test(trimmed.split('.')[0].trimEnd()))
    return 'That name is reserved by Windows.'
  if (utf8Length(trimmed) > MAX_NAME_BYTES) return 'That name is too long.'
  return null
}

/**
 * Null when `name` (trimmed) can be used for a folder among `siblings`, otherwise a short message.
 * Names are compared ignoring case, because APFS (macOS) and NTFS (Windows) are case-insensitive
 * by default.
 * `current` is the item's own name when renaming, so a case-only change ("git" → "Git") is allowed.
 */
export function validateName(name: string, siblings: string[], current?: string): string | null {
  const problem = checkNameCharacters(name)
  if (problem) return problem
  const wanted = name.trim().toLowerCase()
  const own = current?.toLowerCase()
  const taken = siblings.some((sibling) => {
    const lower = sibling.toLowerCase()
    return lower === wanted && lower !== own
  })
  return taken ? 'That name is already used.' : null
}
