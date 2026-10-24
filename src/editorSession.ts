export const EDITOR_SESSION_KEY = 'lc_editor_session'

export function hasEditorSession() {
  try {
    return sessionStorage.getItem(EDITOR_SESSION_KEY) === '1'
  } catch {
    return false
  }
}

export function setEditorSession(active: boolean) {
  try {
    if (active) sessionStorage.setItem(EDITOR_SESSION_KEY, '1')
    else sessionStorage.removeItem(EDITOR_SESSION_KEY)
  } catch {
    // Private mode can block storage. The tools stay hidden.
  }
}
