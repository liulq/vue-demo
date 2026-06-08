<template>
  <div id="app-layout">
    <header class="app-header">
      <nav class="nav-bar">
        <div class="nav-links">
          <RouterLink to="/" class="nav-link">{{ t('nav.home') }}</RouterLink>
          <RouterLink to="/about" class="nav-link">{{ t('nav.about') }}</RouterLink>
          <RouterLink to="/login" class="nav-link">{{ t('nav.login') }}</RouterLink>
        </div>
        <button class="lang-btn" @click="toggleLocale">{{ t('lang.switch') }}</button>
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
import { RouterLink, RouterView } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { computed,ref } from 'vue'
import { useRoute } from 'vue-router'
import router from './router'

const { t, locale } = useI18n()
const route = useRoute()

const cachedViews = computed(() => {
  return router.getRoutes()
    .filter((r) => r.meta.keepAlive)
    .map((r) => r.name)
})

function toggleLocale() {
  locale.value = locale.value === 'zh-CN' ? 'en' : 'zh-CN'
  localStorage.setItem('locale', locale.value)
}
// 利用你学过的泛型语法，为响应式数据指定类型
const count = ref<number>(0); 
const message = ref<string>('Hello Vue3');
const a:[number,string]=[1,'ss'];
console.log(count,message,a);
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

.lang-btn {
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

  .app-main {
    padding: 0;
  }
}
</style>
