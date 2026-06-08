<template>
  <section class="login-page">
    <div class="login-shell">
      <div class="login-intro" aria-hidden="true">
        <p class="eyebrow">Vue Demo</p>
        <h1>欢迎回来</h1>
        <p class="intro-text">登录后继续管理你的项目数据、状态和页面内容。</p>
        <div class="status-panel">
          <span class="status-dot"></span>
          <span>多端访问已就绪</span>
        </div>
      </div>

      <form class="login-form" @submit.prevent="handleSubmit">
        <div class="form-heading">
          <p class="eyebrow">Account</p>
          <h2>登录</h2>
        </div>

        <label class="field">
          <span>账号</span>
          <input
            v-model.trim="form.account"
            type="text"
            name="account"
            autocomplete="username"
            placeholder="请输入手机号或邮箱"
          />
        </label>

        <label class="field">
          <span>密码</span>
          <input
            v-model="form.password"
            type="password"
            name="password"
            autocomplete="current-password"
            placeholder="请输入密码"
          />
        </label>

        <div class="form-options">
          <label class="remember">
            <input v-model="form.remember" type="checkbox" />
            <span>记住我</span>
          </label>
          <a href="#" @click.prevent>忘记密码</a>
        </div>

        <button class="submit-btn" type="submit" :disabled="isSubmitting">
          {{ isSubmitting ? '登录中...' : '登录' }}
        </button>

        <p v-if="message" class="form-message" role="status">{{ message }}</p>
      </form>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'

const form = reactive({
  account: '',
  password: '',
  remember: true
})

const isSubmitting = ref(false)
const message = ref('')

function handleSubmit() {
  message.value = ''

  if (!form.account || !form.password) {
    message.value = '请填写账号和密码'
    return
  }

  isSubmitting.value = true

  window.setTimeout(() => {
    isSubmitting.value = false
    message.value = `欢迎，${form.account}`
  }, 500)
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: calc(100vh - #{$header-height} - #{$spacing-lg * 2});
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(16px, 4vw, 48px);
  color: #182235;
  background:
    linear-gradient(135deg, rgba(66, 184, 131, 0.14), rgba(36, 99, 235, 0.08)),
    #f3f7fb;
}

.login-shell {
  width: min(100%, 980px);
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(320px, 420px);
  min-height: 560px;
  overflow: hidden;
  border: 1px solid rgba(24, 34, 53, 0.08);
  border-radius: $radius-md;
  background: $bg-white;
  box-shadow: 0 24px 70px rgba(24, 34, 53, 0.12);
}

.login-intro {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: $spacing-md;
  padding: clamp(32px, 6vw, 64px);
  color: $bg-white;
  background:
    linear-gradient(rgba(26, 26, 46, 0.68), rgba(26, 26, 46, 0.78)),
    url('https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80')
      center / cover;

  h1 {
    max-width: 420px;
    font-size: clamp(36px, 5vw, 58px);
    line-height: 1.08;
    font-weight: 800;
  }
}

.eyebrow {
  color: $primary-color;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: uppercase;
}

.intro-text {
  max-width: 420px;
  color: rgba(255, 255, 255, 0.82);
  font-size: $font-size-md;
}

.status-panel {
  display: inline-flex;
  width: fit-content;
  align-items: center;
  gap: $spacing-sm;
  margin-top: $spacing-lg;
  padding: 10px 14px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: $radius-md;
  background: rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
}

.status-dot {
  width: 9px;
  height: 9px;
  flex: 0 0 auto;
  border-radius: 50%;
  background: $primary-color;
  box-shadow: 0 0 0 5px rgba(66, 184, 131, 0.18);
}

.login-form {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 18px;
  padding: clamp(28px, 5vw, 52px);
}

.form-heading {
  margin-bottom: $spacing-sm;

  h2 {
    margin-top: 6px;
    color: $header-bg;
    font-size: 30px;
    line-height: 1.2;
  }
}

.field {
  display: grid;
  gap: $spacing-sm;
  color: $text-secondary;
  font-size: $font-size-sm;
  font-weight: 600;

  input {
    width: 100%;
    height: 48px;
    border: 1px solid #dce3ea;
    border-radius: $radius-md;
    padding: 0 14px;
    color: $text-primary;
    font-size: $font-size-base;
    outline: none;
    transition:
      border-color 0.2s,
      box-shadow 0.2s;

    &:focus {
      border-color: $primary-color;
      box-shadow: 0 0 0 4px rgba(66, 184, 131, 0.16);
    }
  }
}

.form-options {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $spacing-md;
  color: $text-muted;
  font-size: $font-size-sm;

  a {
    color: $primary-hover;
    font-weight: 600;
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
  border-radius: $radius-md;
  background: $primary-color;
  color: $bg-white;
  font-size: $font-size-base;
  font-weight: 700;
  cursor: pointer;
  transition:
    background 0.2s,
    transform 0.2s;

  &:hover:not(:disabled) {
    background: $primary-hover;
    transform: translateY(-1px);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.72;
  }
}

.form-message {
  min-height: 24px;
  color: $primary-hover;
  font-size: $font-size-sm;
  text-align: center;
}

@media (max-width: 760px) {
  .login-page {
    min-height: calc(100vh - #{$header-height});
    padding: $spacing-md;
    align-items: flex-start;
  }

  .login-shell {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .login-intro {
    min-height: 190px;
    padding: $spacing-lg;

    h1 {
      font-size: 32px;
    }
  }

  .intro-text {
    font-size: $font-size-sm;
  }

  .status-panel {
    display: none;
  }

  .login-form {
    padding: $spacing-lg;
  }
}

@media (max-width: 420px) {
  .form-options {
    align-items: flex-start;
    flex-direction: column;
    gap: $spacing-sm;
  }
}
</style>
