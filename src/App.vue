<template>
  <RouterView v-if="isBlankLayout" />

  <div v-else id="app-layout">
    <header class="app-header">
      <nav class="nav-bar">
        <div class="nav-links">
          <RouterLink to="/dashboard" class="nav-link">{{ t('nav.dashboard') }}</RouterLink>
          <RouterLink to="/about" class="nav-link">{{ t('nav.about') }}</RouterLink>
        </div>
        <div class="nav-actions">
          <span class="user-chip">{{ authStore.userLabel }}</span>
          <button class="lang-btn" @click="toggleLocale">{{ t('lang.switch') }}</button>
          <button class="logout-btn" @click="handleLogout">{{ t('nav.logout') }}</button>
        </div>
      </nav>
    </header>
    <main class="app-main">
      <RouterView v-slot="{ Component }">
        <KeepAlive :include="cachedViews">
          <component :is="Component" :key="$route.fullPath" />
        </KeepAlive>
      </RouterView>
    </main>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import router from './router'
import { useAuthStore } from '@/stores/auth'

const { t, locale } = useI18n()
const route = useRoute()
const authStore = useAuthStore()

authStore.restoreAuth()

const isBlankLayout = computed(() => route.meta.layout === 'blank')

const cachedViews = computed(() => {
  return router
    .getRoutes()
    .filter((r) => r.meta.keepAlive)
    .map((r) => r.name)
})

function toggleLocale() {
  locale.value = locale.value === 'zh-CN' ? 'en' : 'zh-CN'
  localStorage.setItem('locale', locale.value)
}

async function handleLogout() {
  await authStore.signOut()
  router.replace({
    name: 'Login',
    query: { redirect: route.fullPath }
  })
}
</script>

<style lang="scss" scoped>
#app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background-color: $header-bg;
  padding: 0 $spacing-lg;
}

.nav-bar {
  @include flex-between;
  min-height: $header-height;
  gap: $spacing-md;
}

.nav-links {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-lg;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
}

.user-chip {
  max-width: 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: $spacing-xs $spacing-sm;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: $radius-sm;
  color: $text-light;
  font-size: $font-size-xs;
  font-weight: 700;
}

.lang-btn,
.logout-btn {
  padding: $spacing-xs $spacing-md;
  border: 1px solid $primary-color;
  border-radius: $radius-sm;
  background: transparent;
  color: $primary-color;
  font-size: $font-size-xs;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: $primary-color;
    color: $bg-white;
  }
}

.logout-btn {
  border-color: rgba(255, 255, 255, 0.2);
  color: $text-light;

  &:hover {
    border-color: $primary-color;
  }
}

.nav-link {
  color: $text-light;
  text-decoration: none;
  font-size: $font-size-sm;
  font-weight: 500;
  transition: color 0.2s;

  &:hover,
  &.router-link-active {
    color: $primary-color;
  }
}

.app-main {
  flex: 1;
  padding: $spacing-lg;
}

@media (max-width: 640px) {
  .app-header {
    padding: $spacing-sm $spacing-md;
  }

  .nav-bar {
    align-items: flex-start;
    flex-direction: column;
  }

  .nav-links {
    width: 100%;
    gap: $spacing-md;
  }

  .nav-actions {
    width: 100%;
    flex-wrap: wrap;
  }

  .app-main {
    padding: 0;
  }
}
</style>
