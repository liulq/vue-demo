import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { login as loginApi, logout as logoutApi } from '@/api'
import { clearAuth, getToken, getUser, setAuth } from '@/utils/auth'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(getToken())
  const user = ref(getUser())

  const isLoggedIn = computed(() => Boolean(token.value))
  const userLabel = computed(() => user.value?.name || user.value?.account || 'User')

  function restoreAuth() {
    token.value = getToken()
    user.value = getUser()
  }

  async function signIn(credentials, remember = true) {
    const result = await loginApi(credentials)
    const nextToken = result?.token || result?.accessToken

    if (!nextToken) {
      throw new Error('Login response missing token')
    }

    const nextUser = result?.user || { account: credentials.account }

    setAuth({ token: nextToken, user: nextUser }, remember)
    token.value = nextToken
    user.value = nextUser

    return nextUser
  }

  async function signOut() {
    try {
      if (token.value) {
        await logoutApi()
      }
    } finally {
      clearAuth()
      token.value = null
      user.value = null
    }
  }

  return {
    token,
    user,
    isLoggedIn,
    userLabel,
    restoreAuth,
    signIn,
    signOut
  }
})
