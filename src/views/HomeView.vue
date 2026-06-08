<template>
  <div class="home">
    <h1>{{ t('home.title') }}</h1>
    <p class="desc">{{ t('home.desc') }}</p>

    <div class="counter-card">
      <h2>{{ t('home.counterTitle') }}</h2>
      <p>{{ t('home.currentCount', { count: counter.count }) }}</p>
      <p>{{ t('home.doubleCount', { count: counter.doubleCount }) }}</p>
      <div class="btn-group">
        <button @click="counter.decrement">-</button>
        <button @click="counter.increment">+</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { useCounterStore } from '@/stores/counter'

const { t } = useI18n()
const counter = useCounterStore()
</script>

<style lang="scss" scoped>
.home {
  max-width: $page-max-width;
  margin: 0 auto;
  text-align: center;
}

h1 {
  font-size: $font-size-lg;
  color: $header-bg;
  margin-bottom: $spacing-sm;
}

.desc {
  color: $text-muted;
  margin-bottom: $spacing-xl;
}

.counter-card {
  @include card;

  h2 {
    font-size: $font-size-md;
    color: $text-primary;
    margin-bottom: $spacing-md * 0.75;
  }

  p {
    font-size: $font-size-base;
    color: $text-secondary;
    margin: $spacing-sm 0;
  }
}

.btn-group {
  display: flex;
  justify-content: center;
  gap: $spacing-md;
  margin-top: $spacing-md;

  button {
    width: 44px;
    height: 44px;
    border: none;
    border-radius: $radius-md;
    background: $primary-color;
    color: $bg-white;
    font-size: 20px;
    font-weight: bold;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
      background: $primary-hover;
    }
  }
}
</style>
