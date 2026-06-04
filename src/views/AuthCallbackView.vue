<script setup lang="ts">
import {computed, onMounted, ref} from 'vue'
import {useRoute, useRouter} from 'vue-router'
import {useSignStore} from '@/stores/sign'

const route = useRoute()
const router = useRouter()
const sign = useSignStore()
const error = ref('')

const statusText = computed(() => (error.value ? error.value : '正在同步用户信息'))

function readQueryValue(key: string) {
  const value = route.query[key]
  return Array.isArray(value) ? value[0] || '' : value || ''
}

onMounted(async () => {
  const token = readQueryValue('token')

  if (!token) {
    error.value = '授权回调缺少 token，请重新登录。'
    return
  }

  try {
    sign.setToken(token)
    await sign.fetchUser()

    await router.replace({
      name: 'center',
    })
  } catch (caughtError) {
    await sign.signOut()
    error.value = caughtError instanceof Error ? caughtError.message : '同步用户信息失败，请重新登录。'
  }
})
</script>

<template>
  <main class="grid min-h-screen place-items-center bg-[#05070d] px-5 text-white">
    <div
        class="w-full max-w-md rounded-lg border border-white/10 bg-white/10 p-8 text-center shadow-[0_0_80px_rgba(34,211,238,0.2)] backdrop-blur-xl">
      <div class="mx-auto mb-6 h-16 w-16 animate-spin rounded-full border-2 border-cyan-200/20 border-t-cyan-200"></div>
      <h1 class="text-2xl font-black">授权处理中</h1>
      <p class="mt-3 text-sm text-white/60">{{ statusText }}</p>
      <button
          v-if="error"
          class="mt-6 rounded-lg bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950"
          type="button"
          @click="router.replace({ name: 'home' })"
      >
        返回登录
      </button>
    </div>
  </main>
</template>
