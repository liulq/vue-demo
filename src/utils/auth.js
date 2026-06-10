const TOKEN_KEY = 'vue_demo_token'
const USER_KEY = 'vue_demo_user'

function readJson(value) {
  if (!value) {
    return null
  }

  try {
    return JSON.parse(value)
  } catch {
    return null
  }
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY)
}

export function getUser() {
  return readJson(localStorage.getItem(USER_KEY)) || readJson(sessionStorage.getItem(USER_KEY))
}

export function setAuth(auth, remember = true) {
  const storage = remember ? localStorage : sessionStorage
  const staleStorage = remember ? sessionStorage : localStorage

  staleStorage.removeItem(TOKEN_KEY)
  staleStorage.removeItem(USER_KEY)

  storage.setItem(TOKEN_KEY, auth.token)
  storage.setItem(USER_KEY, JSON.stringify(auth.user || {}))
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
  sessionStorage.removeItem(TOKEN_KEY)
  sessionStorage.removeItem(USER_KEY)
}
