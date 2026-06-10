<template>
  <section class="login-page">
    <div class="login-shell">
      <aside class="visual-panel" :aria-label="t('login.brand')">
        <img class="visual-image" :src="loginVisual" alt="" />
        <div class="visual-content">
          <span class="brand-mark">{{ t('login.brand') }}</span>
          <h1>{{ t('login.heroTitle') }}</h1>
          <p>{{ t('login.heroDesc') }}</p>
        </div>
      </aside>

      <main class="form-panel">
        <form class="login-form" @submit.prevent="handleSubmit">
          <div class="form-title">
            <p>{{ t('login.mode') }}</p>
            <h2>{{ t('login.title') }}</h2>
          </div>

          <label class="field">
            <span>{{ t('login.account') }}</span>
            <input
              v-model.trim="form.username"
              :class="{ 'is-error': errors.username }"
              type="text"
              name="username"
              autocomplete="username"
              :placeholder="t('login.accountPlaceholder')"
              :aria-invalid="Boolean(errors.username)"
              aria-describedby="username-error"
              @input="clearError('username')"
            />
            <span v-if="errors.username" id="username-error" class="field-error">
              {{ errors.username }}
            </span>
          </label>

          <label class="field">
            <span>{{ t('login.password') }}</span>
            <input
              v-model="form.password"
              :class="{ 'is-error': errors.password }"
              type="password"
              name="password"
              autocomplete="current-password"
              :placeholder="t('login.passwordPlaceholder')"
              :aria-invalid="Boolean(errors.password)"
              aria-describedby="password-error"
              @input="clearError('password')"
            />
            <span v-if="errors.password" id="password-error" class="field-error">
              {{ errors.password }}
            </span>
          </label>

          <div class="form-row">
            <label class="remember">
              <input v-model="form.remember" type="checkbox" />
              <span>{{ t('login.remember') }}</span>
            </label>
            <a href="#" @click.prevent>{{ t('login.forgot') }}</a>
          </div>

          <button class="submit-btn" type="submit" :disabled="isSubmitting">
            {{ isSubmitting ? t('login.submitting') : t('login.submit') }}
          </button>

          <p v-if="message" class="form-message" role="status">{{ message }}</p>
        </form>
      </main>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import loginVisual from '@/assets/images/login-workspace.png'
import { useAuthStore } from '@/stores/auth'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  username: '',
  password: '',
  remember: true
})

const errors = reactive({
  username: '',
  password: ''
})

const isSubmitting = ref(false)
const message = ref('')

function clearError(field) {
  errors[field] = ''
  message.value = ''
}

async function handleSubmit() {
  message.value = ''
  errors.username = ''
  errors.password = ''

  if (!form.username) {
    errors.username = t('login.accountRequired')
  }

  if (!form.password) {
    errors.password = t('login.passwordRequired')
  }

  if (errors.username || errors.password) {
    return
  }

  try {
    isSubmitting.value = true
    await authStore.signIn(
      {
        username: form.username,
        password: form.password
      },
      form.remember
    )
    router.replace(route.query.redirect || '/')
  } catch (error) {
    message.value = error.response?.data?.message || error.message || t('login.requiredMessage')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: clamp(20px, 5vw, 56px);
  background: #eef4f8;
}

.login-shell {
  width: min(100%, 1040px);
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(360px, 440px);
  overflow: hidden;
  border: 1px solid #d9e4ea;
  border-radius: $radius-md;
  background: $bg-white;
  box-shadow: 0 22px 56px rgba(24, 34, 53, 0.14);
}

.visual-panel {
  position: relative;
  min-height: 620px;
  overflow: hidden;
  background: #102338;
}

.visual-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.visual-panel::after {
  position: absolute;
  inset: 0;
  content: '';
  background: linear-gradient(
    180deg,
    rgba(16, 35, 56, 0.12) 0%,
    rgba(16, 35, 56, 0.76) 100%
  );
}

.visual-content {
  position: absolute;
  right: clamp(24px, 5vw, 56px);
  bottom: clamp(24px, 5vw, 56px);
  left: clamp(24px, 5vw, 56px);
  z-index: 1;
  color: $bg-white;

  h1 {
    margin-top: $spacing-md;
    font-size: 46px;
    line-height: 1.12;
    font-weight: 800;
  }

  p {
    max-width: 360px;
    margin-top: $spacing-sm;
    color: rgba(255, 255, 255, 0.82);
    font-size: $font-size-md;
  }
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  min-height: 30px;
  padding: 5px 10px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: $radius-sm;
  background: rgba(16, 35, 56, 0.34);
  color: rgba(255, 255, 255, 0.92);
  font-size: 12px;
  font-weight: 700;
}

.form-panel {
  display: flex;
  align-items: center;
  padding: clamp(32px, 5vw, 56px);
}

.login-form {
  width: 100%;
  display: grid;
  gap: 18px;
}

.form-title {
  margin-bottom: $spacing-md;

  p {
    color: $primary-hover;
    font-size: $font-size-sm;
    font-weight: 700;
  }

  h2 {
    margin-top: 4px;
    color: $header-bg;
    font-size: 30px;
    line-height: 1.2;
  }
}

.field {
  display: grid;
  gap: 8px;
  color: $text-secondary;
  font-size: $font-size-sm;
  font-weight: 700;
}

.field input {
  width: 100%;
  height: 48px;
  border: 1px solid #cfdbe3;
  border-radius: $radius-sm;
  padding: 0 14px;
  background: #fbfcfd;
  color: $text-primary;
  font-size: $font-size-base;
  outline: none;
  transition:
    border-color 0.2s,
    box-shadow 0.2s,
    background 0.2s;

  &:focus {
    border-color: $primary-color;
    background: $bg-white;
    box-shadow: 0 0 0 4px rgba(66, 184, 131, 0.14);
  }
}

.field input.is-error {
  border-color: #d93025;
  background: #fffafa;

  &:focus {
    border-color: #d93025;
    box-shadow: 0 0 0 4px rgba(217, 48, 37, 0.12);
  }
}

.field-error {
  color: #d93025;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
}

.form-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $spacing-md;
  color: $text-muted;
  font-size: $font-size-sm;

  a {
    color: $primary-hover;
    font-weight: 700;
  }
}

.remember {
  display: inline-flex;
  align-items: center;
  gap: $spacing-sm;
  cursor: pointer;

  input {
    width: 16px;
    height: 16px;
    accent-color: $primary-color;
  }
}

.submit-btn {
  width: 100%;
  height: 50px;
  border: 0;
  border-radius: $radius-sm;
  background: #243b53;
  color: $bg-white;
  font-size: $font-size-base;
  font-weight: 800;
  cursor: pointer;
  transition:
    background 0.2s,
    transform 0.2s;

  &:hover:not(:disabled) {
    background: #1d3044;
    transform: translateY(-1px);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.72;
  }
}

.form-message {
  min-height: 22px;
  color: $primary-hover;
  font-size: $font-size-sm;
  text-align: center;
}

@media (max-width: 820px) {
  .login-page {
    min-height: 100vh;
    padding: $spacing-md;
    place-items: start center;
  }

  .login-shell {
    grid-template-columns: 1fr;
  }

  .visual-panel {
    min-height: 220px;
  }

  .visual-content {
    h1 {
      font-size: 32px;
    }

    p {
      font-size: $font-size-sm;
    }
  }

  .form-panel {
    padding: $spacing-lg;
  }
}

@media (max-width: 420px) {
  .login-page {
    padding: 12px;
  }

  .visual-panel {
    min-height: 176px;
  }

  .brand-mark {
    min-height: 28px;
  }

  .form-title h2 {
    font-size: 26px;
  }

  .form-row {
    align-items: flex-start;
    flex-direction: column;
    gap: $spacing-sm;
  }
}
</style>
