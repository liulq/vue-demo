<template>
  <section class="dashboard">
    <div class="overview">
      <div>
        <p class="eyebrow">{{ t('dashboard.eyebrow') }}</p>
        <h1>{{ t('dashboard.title', { name: authStore.userLabel }) }}</h1>
        <p class="summary">{{ t('dashboard.summary') }}</p>
      </div>
      <div class="status-block">
        <span>{{ t('dashboard.authStatus') }}</span>
        <strong>{{ t('dashboard.authenticated') }}</strong>
      </div>
    </div>

    <div class="metrics">
      <article v-for="item in metrics" :key="item.label" class="metric-card">
        <span>{{ item.label }}</span>
        <strong>{{ item.value }}</strong>
        <small>{{ item.note }}</small>
      </article>
    </div>

    <div class="workbench">
      <section class="panel">
        <h2>{{ t('dashboard.nextTitle') }}</h2>
        <ul>
          <li v-for="item in nextSteps" :key="item">{{ item }}</li>
        </ul>
      </section>

      <section class="panel panel-dark">
        <h2>{{ t('dashboard.apiTitle') }}</h2>
        <p>{{ t('dashboard.apiDesc') }}</p>
        <code>Authorization: Bearer {{ maskedToken }}</code>
      </section>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'

const { t } = useI18n()
const authStore = useAuthStore()

const metrics = computed(() => [
  {
    label: t('dashboard.metricRoutes'),
    value: '3',
    note: t('dashboard.metricRoutesNote')
  },
  {
    label: t('dashboard.metricAuth'),
    value: '401',
    note: t('dashboard.metricAuthNote')
  },
  {
    label: t('dashboard.metricStorage'),
    value: '2',
    note: t('dashboard.metricStorageNote')
  }
])

const nextSteps = computed(() => [
  t('dashboard.nextUser'),
  t('dashboard.nextMenu'),
  t('dashboard.nextPermission')
])

const maskedToken = computed(() => {
  if (!authStore.token) {
    return '••••••'
  }

  return `${authStore.token.slice(0, 6)}...${authStore.token.slice(-4)}`
})
</script>

<style lang="scss" scoped>
.dashboard {
  width: min(100%, 1120px);
  margin: 0 auto;
  display: grid;
  gap: $spacing-lg;
}

.overview {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px;
  gap: $spacing-lg;
  align-items: end;
  padding: $spacing-xl;
  border: 1px solid #dce5ea;
  border-radius: $radius-md;
  background:
    linear-gradient(135deg, rgba(66, 184, 131, 0.12), rgba(36, 59, 83, 0.08)),
    $bg-white;

  h1 {
    margin-top: 6px;
    color: $header-bg;
    font-size: 34px;
    line-height: 1.18;
  }
}

.eyebrow {
  color: $primary-hover;
  font-size: $font-size-sm;
  font-weight: 800;
}

.summary {
  max-width: 620px;
  margin-top: $spacing-sm;
  color: $text-secondary;
}

.status-block {
  display: grid;
  gap: 6px;
  padding: $spacing-md;
  border: 1px solid rgba(66, 184, 131, 0.22);
  border-radius: $radius-sm;
  background: rgba(255, 255, 255, 0.72);

  span {
    color: $text-muted;
    font-size: $font-size-xs;
    font-weight: 700;
  }

  strong {
    color: $primary-hover;
    font-size: $font-size-md;
  }
}

.metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: $spacing-md;
}

.metric-card,
.panel {
  border: 1px solid #dce5ea;
  border-radius: $radius-md;
  background: $bg-white;
}

.metric-card {
  min-height: 132px;
  display: grid;
  align-content: space-between;
  padding: $spacing-lg;

  span,
  small {
    color: $text-muted;
  }

  strong {
    color: $header-bg;
    font-size: 32px;
    line-height: 1;
  }
}

.workbench {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(320px, 0.8fr);
  gap: $spacing-md;
}

.panel {
  padding: $spacing-lg;

  h2 {
    color: $header-bg;
    font-size: $font-size-md;
    margin-bottom: $spacing-md;
  }

  ul {
    display: grid;
    gap: $spacing-sm;
    padding-left: 18px;
    color: $text-secondary;
  }

  p {
    color: rgba(255, 255, 255, 0.72);
    margin-bottom: $spacing-md;
  }

  code {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    padding: 12px;
    border-radius: $radius-sm;
    background: rgba(255, 255, 255, 0.1);
    color: #d7f5e6;
  }
}

.panel-dark {
  background: #243b53;

  h2 {
    color: $bg-white;
  }
}

@media (max-width: 820px) {
  .overview,
  .workbench {
    grid-template-columns: 1fr;
  }

  .metrics {
    grid-template-columns: 1fr;
  }
}
</style>
