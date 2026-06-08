<template>
  <div class="about">
    <h1>{{ t('about.title') }}</h1>
    <div class="info-card">
      <h3>{{ t('about.structureTitle') }}</h3>
      <ul>
        <li><strong>api/</strong> - {{ t('about.api') }}</li>
        <li><strong>assets/</strong> - {{ t('about.assets') }}</li>
        <li><strong>components/</strong> - {{ t('about.components') }}</li>
        <li><strong>composables/</strong> - {{ t('about.composables') }}</li>
        <li><strong>layout/</strong> - {{ t('about.layout') }}</li>
        <li><strong>router/</strong> - {{ t('about.router') }}</li>
        <li><strong>stores/</strong> - {{ t('about.stores') }}</li>
        <li><strong>utils/</strong> - {{ t('about.utils') }}</li>
        <li><strong>views/</strong> - {{ t('about.views') }}</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<style lang="scss" scoped>
.about {
  max-width: $page-max-width;
  margin: 0 auto;
}

h1 {
  font-size: $font-size-lg;
  color: $header-bg;
  margin-bottom: $spacing-lg;
}

.info-card {
  @include card;

  h3 {
    font-size: $font-size-md;
    color: $text-primary;
    margin-bottom: $spacing-md;
  }

  ul {
    list-style: none;
    padding: 0;
  }

  li {
    padding: $spacing-sm 0;
    font-size: $font-size-sm;
    color: $text-secondary;
    border-bottom: 1px solid $border-color;

    &:last-child {
      border-bottom: none;
    }
  }

  strong {
    color: $primary-color;
  }
}
</style>
